// Is every Monster Puzzle fair? This file never looks at how a maker works. It reads what the child sees (words and picture), solves it by
// trying everything, and checks: it can be solved, there is one answer (or the board takes every right one), it fits the grade, it can be done by touch.
// usage: node test/school_puzzle.test.mjs [samples per week, normal 40] [maker or week]
import { rng } from '../js/math.js';
import { puzzleFor, harderFor, puzzleShelf, puzzleName, puzzleWeeks, make } from '../js/school/puzzles.js';
import { allWeeks } from '../js/school/plan.js';
import { GENS, check, spoken } from '../js/school/gen.js';
import { checkSpec, fits, read, act, draw, normal, kinds, blanks } from '../js/school/boards.js';
const N = +process.argv[2] || 40,
  only = process.argv[3];

// ---------- small tools of its own ----------
const near = (a, b) => Math.abs(a - b) < 1e-6,
  R = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i),
  add = (l) => l.reduce((a, b) => a + b, 0),
  mult = (l) => l.reduce((a, b) => a * b, 1);
const val = (t) => {
  if (typeof t === 'number') return t;
  const m = /^(?:(\d+) )?(\d+)[/÷](\d+)$/.exec(t);
  return m ? +(m[1] || 0) + m[2] / m[3] : /^[\d.]+$/.test(t) ? +t : NaN;
};
const perms = (l) => (l.length < 2 ? [l] : l.flatMap((x, i) => perms([...l.slice(0, i), ...l.slice(i + 1)]).map((p) => [x, ...p])));
const nums = (t) => (String(t).match(/\d[\d,]*(?:\.\d+)?/g) || []).map((v) => +v.replace(/,/g, ''));
// Reads a line of maths, times and divide first.
const calc = (t) => {
  let s = 0,
    sign = 1,
    p = null,
    op = '×';
  for (const w of t.split(' '))
    if (w === '+' || w === '−') {
      s += sign * p;
      p = null;
      op = '×';
      sign = w === '+' ? 1 : -1;
    } else if (w === '×' || w === '÷') op = w;
    else p = p === null ? val(w) : op === '÷' ? p / val(w) : p * val(w);
  return s + sign * p;
};
// Linear equations: { x: 1, y: 1, '=': 7 }. Gives the one solution, or null when there are none or many.
function solve(eqs, names) {
  const m = eqs.map((e) => [...names.map((n) => e[n] || 0), e['=']]);
  let k = 0;
  for (let c = 0; c < names.length; c++) {
    let p = -1;
    for (let i = k; i < m.length; i++) if (Math.abs(m[i][c]) > 1e-7 && (p < 0 || Math.abs(m[i][c]) > Math.abs(m[p][c]))) p = i;
    if (p < 0) return null;
    [m[k], m[p]] = [m[p], m[k]];
    m[k] = m[k].map((v) => v / m[k][c]);
    m.forEach((r, i) => {
      if (i !== k && r[c]) {
        const f = r[c];
        r.forEach((_, j) => {
          r[j] -= f * m[k][j];
        });
      }
    });
    k++;
  }
  if (m.slice(k).some((r) => Math.abs(r.at(-1)) > 1e-6)) return null;
  return Object.fromEntries(names.map((n, i) => [n, m[i].at(-1)]));
}
// Numbers in boxes joined by sums or products. Products become sums of logarithms, all numbers here are bigger than zero.
function boxes(cells, rules, times) {
  const L = times ? Math.log : (v) => v,
    E = times ? Math.exp : (v) => v,
    eqs = [];
  for (const k in cells) if (cells[k] !== null) eqs.push({ [k]: 1, '=': L(cells[k]) });
  for (const [parts, sum] of rules) {
    const e = { '=': 0 };
    parts.forEach((p) => {
      e[p] = (e[p] || 0) + 1;
    });
    if (typeof sum === 'number') e['='] = L(sum);
    else e[sum] = (e[sum] || 0) - 1;
    eqs.push(e);
  }
  const names = [...new Set([...Object.keys(cells), ...rules.flatMap(([p, s]) => [...p, ...(typeof s === 'string' ? [s] : [])])])],
    s = solve(eqs, names);
  return s && Object.fromEntries(Object.entries(s).map(([k, v]) => [k, E(v)]));
}
const typed = (b, l) => read({ ...b, fill: l.map((v) => String(Math.round(v * 1e6) / 1e6)) }),
  last = (p) => p.steps.at(-1).b;
const nearby = (i, j) => [
  [i, j + 1],
  [i + 1, j],
  [i, j - 1],
  [i - 1, j],
];
function allPaths(g, a, b, free = () => true, longest = 99, cap = 60000) {
  const out = [],
    key = (c) => c.join(),
    go = (p, seen) => {
      const e = p.at(-1);
      if (out.length > cap) return;
      if (key(e) === key(b)) {
        out.push(p);
        return;
      }
      if (p.length > longest) return;
      for (const c of nearby(...e)) if (g[c[0]]?.[c[1]] !== undefined && !seen.has(key(c)) && free(c)) go([...p, c], new Set([...seen, key(c)]));
    };
  go([a], new Set([key(a)]));
  return out;
}
class Bad extends Error {}
const must = (ok, why) => {
  if (!ok) throw new Bad(why);
};
// The puzzle has one answer, it is the one shown at the end, the board takes it, and it does not take a wrong one.
function oneFill(p, want) {
  must(
    want.every((v) => Number.isFinite(v) && v >= 0),
    `solution ${want}`,
  );
  must(check(p, typed(p.b, want)).ok, `the board refuses ${want}`);
  for (let i = 0; i < want.length; i++)
    for (const d of [1, 10])
      must(
        !check(
          p,
          typed(
            p.b,
            want.map((v, j) => (j === i ? v + d : v)),
          ),
        ).ok,
        'a wrong number is taken',
      );
}

// ---------- one solver for every kind of picture ----------
const SOLVE = {
  tower(p) {
    const { rows, op } = p.b,
      c = {},
      name = (i, j) => `${i}_${j}`,
      rules = [];
    rows.forEach((r, i) =>
      r.forEach((v, j) => {
        c[name(i, j)] = v;
        if (i < rows.length - 1) rules.push([[name(i + 1, j), name(i + 1, j + 1)], name(i, j)]);
      }),
    );
    const s = boxes(c, rules, op === '×');
    must(s, 'more than one tower');
    oneFill(
      p,
      rows.flatMap((r, i) => r.map((v, j) => (v === null ? s[name(i, j)] : null))).filter((v) => v !== null),
    );
    return Object.values(s);
  },
  ring(p) {
    const { corners, edges, op } = p.b,
      c = {};
    corners.forEach((v, i) => {
      c['c' + i] = v;
    });
    edges.forEach((v, i) => {
      c['e' + i] = v;
    });
    const s = boxes(
      c,
      edges.map((_, i) => [['c' + i, 'c' + ((i + 1) % corners.length)], 'e' + i]),
      op === '×',
    );
    must(s, 'more than one ring');
    oneFill(
      p,
      [...corners.map((v, i) => (v === null ? s['c' + i] : null)), ...edges.map((v, i) => (v === null ? s['e' + i] : null))].filter(
        (v) => v !== null,
      ),
    );
    return Object.values(s);
  },
  lines(p) {
    const L = {
        vee: [
          [0, 1, 2],
          [2, 3, 4],
        ],
        plus: [
          [1, 0, 2],
          [3, 0, 4],
        ],
        tri: [
          [0, 3, 1],
          [1, 4, 2],
          [2, 5, 0],
        ],
        wheel: [
          [1, 0, 2],
          [3, 0, 4],
          [5, 0, 6],
        ],
      }[p.b.shape],
      n = p.b.cards.length,
      stay = p.b.stay || [];
    let good = 0;
    for (const q of perms(R(0, n - 1))) {
      if (stay.some((i) => p.b.put[i] !== q[i])) continue;
      const sums = L.map((l) => add(l.map((i) => p.b.cards[q[i]]))),
        ok = sums.every((v) => near(v, p.b.goal ?? sums[0]));
      if (ok) good++;
      if (ok || good % 7 === 3) must(check(p, read({ ...p.b, put: q })).ok === ok, 'board and rule do not agree');
    }
    must(good, 'cannot be solved');
    return p.b.cards;
  },
  cells(p) {
    const { g, rule } = p.b,
      open = g.flatMap((r, i) => r.map((v, j) => (v === null ? [i, j] : null)).filter(Boolean)),
      n = (i, j) => `${i}_${j}`;
    if (rule === 'sums') {
      const c = {},
        rules = [],
        goal = p.b.mute ? 'm' : p.b.goal;
      g.forEach((r, i) =>
        r.forEach((v, j) => {
          c[n(i, j)] = v;
        }),
      );
      g.forEach((r, i) => {
        const s = goal ?? p.b.sumR[i];
        if (s != null) rules.push([r.map((_, j) => n(i, j)), s]);
      });
      g[0].forEach((_, j) => {
        const s = goal ?? p.b.sumC[j];
        if (s != null) rules.push([g.map((_, i) => n(i, j)), s]);
      });
      if (p.b.diag) rules.push([g.map((_, i) => n(i, i)), goal], [g.map((_, i) => n(i, g.length - 1 - i)), goal]);
      const s = boxes(c, rules, p.b.op === '×');
      must(s, 'more than one square');
      oneFill(
        p,
        open.map(([i, j]) => s[n(i, j)]),
      );
      return Object.values(s);
    }
    if (rule === 'scrap') {
      let base = null;
      g.forEach((r, i) =>
        r.forEach((v, j) => {
          if (typeof v === 'number') base = v - (i * 10 + j) * (p.b.step || 1);
        }),
      );
      const l = open.map(([i, j]) => base + (i * 10 + j) * (p.b.step || 1)),
        cols = g.flatMap((r, i) =>
          r
            .map((v, j) => (v === '#' ? null : Math.round((base + (i * 10 + j) * (p.b.step || 1)) / (p.b.step || 1)) - 1 - j))
            .filter((v) => v !== null),
        );
      must(new Set(cols.map((v) => ((v % 10) + 10) % 10)).size === 1, 'the piece runs over the edge of the chart');
      oneFill(p, l);
      return l;
    }
    if (rule === 'snake') {
      const all = g.flat().length,
        step = p.b.step || 1,
        fixed = {},
        low = Math.min(...g.flat().filter((v) => v !== null)),
        found = [];
      const first =
        nums(p.ask).find(
          (v) =>
            v <= low + 1e-9 &&
            (v !== step || /Count by/.test(p.ask) === false || nums(p.ask).filter((q) => q === step).length > 1 || !/Count by/.test(p.ask)),
        ) ?? low;
      g.forEach((r, i) =>
        r.forEach((v, j) => {
          if (v !== null) fixed[Math.round((v - first) / step)] = [i, j].join();
        }),
      );
      const go = (q) => {
        const k = q.length;
        if (found.length > 1) return;
        if (k === all) {
          found.push(q);
          return;
        }
        for (const c of k ? nearby(...q[k - 1]) : g.flatMap((r, i) => r.map((_, j) => [i, j]))) {
          if (g[c[0]]?.[c[1]] === undefined || q.some((x) => x.join() === c.join())) continue;
          if (fixed[k] ? fixed[k] === c.join() : g[c[0]][c[1]] === null) go([...q, c]);
        }
      };
      go([]);
      must(found.length === 1, `${found.length} snakes`);
      const l = open.map((c) => first + found[0].findIndex((q) => q.join() === c.join()) * step);
      oneFill(p, l);
      return [first, first + (all - 1) * step];
    }
    // latin: every row is one order of 1 to n
    const N1 = g.length,
      rowsOf = g.map((r) => perms(R(1, N1)).filter((q) => q.every((v, j) => r[j] === null || r[j] === v))),
      out = [];
    const cage = (q) =>
      (p.b.cages || []).every((c) => {
        const v = c.c.map(([i, j]) => q[i][j]),
          t = nums(c.t)[0],
          s = c.t.replace(/[\d]/g, ''),
          d = v.slice().sort((a, b) => b - a);
        return s === '−' ? d[0] - d[1] === t : s === '÷' ? d[0] / d[1] === t : s === '×' ? mult(v) === t : add(v) === t;
      });
    const go = (q) => {
      if (q.length === N1) {
        if (cage(q)) out.push(q);
        return;
      }
      for (const r of rowsOf[q.length])
        if (!q.some((w) => w.some((v, j) => v === r[j]))) {
          const k = [...q, r];
          if (p.b.box && k.length % 2 === 0 && [0, 2].some((j) => new Set([k.at(-1)[j], k.at(-1)[j + 1], k.at(-2)[j], k.at(-2)[j + 1]]).size < 4))
            continue;
          go(k);
        }
    };
    go([]);
    must(out.length === 1, `${out.length} ways to fill it`);
    const l = open.map(([i, j]) => out[0][i][j]);
    if (p.mode === 'fill') oneFill(p, l);
    else
      must(
        check(p, read({ ...p.b, put: l })).ok && !check(p, read({ ...p.b, put: l.map((v, i) => (i ? v : (v % N1) + 1)) })).ok,
        'the board is wrong',
      );
    return [N1];
  },
  walk(p) {
    const { g, from, to } = p.b,
      t = (c) => g[c[0]][c[1]],
      asleep = new Set((p.b.sleep || []).map((c) => c.join())),
      took = (q) => check(p, read({ ...p.b, path: q })).ok;
    if (/exactly \d+ hops/.test(p.ask)) {
      const [a, b, hops] = nums(p.ask),
        l = allPaths(g, from, to, (c) => !asleep.has(c.join()), hops);
      must(near(t(from), a) && near(t(to), b), 'wrong start or end in the words');
      must(l.some((q) => q.length - 1 === hops) && l.filter((q) => q.length - 1 === hops).every(took), 'no way with that many hops');
      must(!l.some((q) => q.length - 1 < hops), 'it can be done in fewer hops');
      return g.flat();
    }
    if (/bigger number/.test(p.ask)) {
      const l = allPaths(g, from, to),
        good = l.filter((q) => q.every((c, i) => !i || val(t(c)) > val(t(q[i - 1])) + 1e-9));
      must(good.length >= 1 && good.length <= 2, `${good.length} ways up`);
      l.slice(0, 60)
        .concat(good)
        .forEach((q) => must(took(q) === good.includes(q), 'board and rule do not agree'));
      return g.flat().map(val);
    }
    if (/make exactly|get exactly/.test(p.ask)) {
      const goal = nums(p.ask).at(-1),
        l = allPaths(g, from, to),
        good = l.filter((q) => near((/Multiply/.test(p.ask) ? mult : add)(q.map((c) => val(t(c)))), goal));
      must(good.length >= 1 && good.length <= 3, `${good.length} trails`);
      l.slice(0, 80)
        .concat(good)
        .forEach((q) => must(took(q) === good.includes(q), 'board and rule do not agree'));
      return g.flat();
    }
    const rule = /Step only on (.+)\.$/.exec(p.ask)[1],
      k = nums(rule)[0],
      prime = (v) => v > 1 && R(2, v - 1).every((d) => v % d),
      frac = /equal to (.+)$/.exec(rule),
      sum = (v) => calc(String(v).replace(/[+−×÷]/g, ' $& '));
    const fine = /^even/.test(rule)
      ? (v) => v % 2 === 0
      : /^odd/.test(rule)
        ? (v) => v % 2 === 1
        : /bigger than/.test(rule)
          ? (v) => v > k
          : /ten and some more/.test(rule)
            ? (v) => v > 10 && v < 20
            : /tens$/.test(rule)
              ? (v) => Math.floor(v / 10) === k
              : /count by|multiples/.test(rule)
                ? (v) => v % k === 0
                : /prime/.test(rule)
                  ? prime
                  : /factors/.test(rule)
                    ? (v) => k % v === 0
                    : /stones that make/.test(rule)
                      ? (v) => near(sum(v), k)
                      : frac
                        ? (v) => near(val(v), val(frac[1]))
                        : /smaller than 1\/2/.test(rule)
                          ? (v) => val(v) < 0.5 - 1e-9
                          : /round to/.test(rule)
                            ? (v) => {
                                const u = puzzleArgs(p).unit;
                                return near(Math.floor(v / u + 0.5 + 1e-9) * u, k);
                              }
                            : null;
    must(fine, 'nobody knows the rule ' + rule);
    const l = allPaths(g, from, to, (c) => fine(t(c)));
    must(fine(t(from)) && l.length === 1, `${l.length} safe ways`);
    must(took(l[0]), 'the board refuses the safe way');
    g.forEach((r, i) => r.forEach((v, j) => must(fine(v) === l[0].some((c) => c.join() === [i, j].join()), `stone ${v} is not what it says`)));
    return g.flat().map((v) => (typeof v === 'string' ? (nums(v), sum(v)) : v));
  },
  pairs(p) {
    const { g, goal, op } = p.b,
      out = [],
      cells = g.flatMap((r, i) => r.map((_, j) => [i, j]));
    must(nums(p.ask).at(-1) === val(goal), 'goal in the words');
    const go = (l, used) => {
      if (out.length > 20) return;
      const c = cells.find((q) => !used.has(q.join()));
      if (!c) {
        out.push(l);
        return;
      }
      for (const q of nearby(...c))
        if (
          g[q[0]]?.[q[1]] !== undefined &&
          !used.has(q.join()) &&
          near((op === '×' ? mult : add)([val(g[c[0]][c[1]]), val(g[q[0]][q[1]])]), val(goal))
        )
          go([...l, [c, q].sort((a, b) => a[0] - b[0] || a[1] - b[1])], new Set([...used, c.join(), q.join()]));
    };
    go([], new Set());
    must(out.length >= 1 && out.length <= 3, `${out.length} ways to pair`);
    out.forEach((l) => must(check(p, read({ ...p.b, put: l })).ok, 'the board refuses a right way'));
    must(!check(p, read({ ...p.b, put: out[0].slice(1) })).ok, 'somebody is alone');
    return g.flat().map(val);
  },
  fence(p) {
    const { r, c, nums: n } = p.b,
      out = [],
      used = Array(r * c).fill(0);
    const go = (l) => {
      if (out.length > 1) return;
      const s = used.indexOf(0);
      if (s < 0) {
        out.push(l);
        return;
      }
      const i = Math.floor(s / c),
        j = s % c;
      for (let h = 1; i + h <= r; h++)
        for (let w = 1; j + w <= c; w++) {
          const cells = R(0, h * w - 1).map((k) => (i + Math.floor(k / w)) * c + j + (k % w)),
            in_ = n.filter(([a, b]) => cells.includes(a * c + b));
          if (cells.some((k) => used[k]) || in_.length !== 1 || in_[0][2] !== h * w) continue;
          cells.forEach((k) => {
            used[k] = 1;
          });
          go([...l, [i, j, h, w]]);
          cells.forEach((k) => {
            used[k] = 0;
          });
        }
    };
    go([]);
    must(out.length === 1, `${out.length} ways to fence`);
    must(check(p, read({ ...p.b, boxes: out[0] })).ok && !check(p, read({ ...p.b, boxes: out[0].slice(1) })).ok, 'the board is wrong');
    return n.map((q) => q[2]);
  },
  paint(p) {
    const on = last(p).on,
      key = new Set(on.map((c) => c.join())),
      whole = (l) => {
        const k = new Set(l.map((c) => c.join())),
          seen = [l[0].join()];
        for (const s of seen)
          for (const q of nearby(...s.split(',').map(Number))) if (k.has(q.join()) && !seen.includes(q.join())) seen.push(q.join());
        return seen.length === l.length;
      };
    if (p.b.want.twins) {
      const rest = p.b.land.filter((c) => !key.has(c.join())),
        shapes = (l) => {
          let q = l,
            out = [];
          for (let f = 0; f < 2; f++) {
            for (let t = 0; t < 4; t++) {
              q = q.map(([i, j]) => [j, -i]);
              const a = Math.min(...q.map((c) => c[0])),
                b = Math.min(...q.map((c) => c[1]));
              out.push(
                q
                  .map(([i, j]) => [i - a, j - b].join())
                  .sort()
                  .join(' '),
              );
            }
            q = q.map(([i, j]) => [i, -j]);
          }
          return out;
        };
      must(
        on.every((c) => p.b.land.some((q) => q.join() === c.join())) && whole(on) && whole(rest) && shapes(on).includes(shapes(rest)[0]),
        'the two pieces are not twins',
      );
      must(check(p, read({ ...p.b, on: rest })).ok, 'the other half is just as good');
      must(!check(p, read({ ...p.b, on: on.slice(1) })).ok, 'a wrong cut is taken');
      return [on.length];
    }
    const [area, per] = nums(p.ask),
      around = add(on.map((c) => nearby(...c).filter((q) => !key.has(q.join())).length));
    must(
      on.length === area && around === per && whole(on) && on.every(([i, j]) => i >= 0 && j >= 0 && i < p.b.h && j < p.b.w),
      'that pen is not right',
    );
    must(!check(p, read({ ...p.b, on: on.slice(1) })).ok, 'a small pen is taken');
    return [area, per];
  },
  mix(p) {
    const ask = p.b.ask,
      top = 24,
      step = puzzleArgs(p).step || 1,
      times = JSON.stringify(p.b.sums || '').includes('×');
    if (!times) {
      // only plus and minus: solve it as equations
      const eqs = [],
        side = (l, k, e) => {
          let s = 1;
          for (const w of l)
            if (w === '−') s = -1;
            else if (w === '+') s = 1;
            else if (ask.includes(w)) e[w] = (e[w] || 0) + k * s;
            else e['='] -= k * s * +w;
        };
      const eq = (a, b) => {
        const e = { '=': 0 };
        side(a, 1, e);
        side(b, -1, e);
        eqs.push(e);
      };
      for (const [a, b] of p.b.scales || []) eq(a, b);
      for (const t of p.b.sums || []) {
        const [a, b] = t.split(' = ');
        eq(a.split(' '), b.split(' '));
      }
      if (p.b.table) {
        p.b.table.forEach((r, i) => p.b.sumR[i] != null && eq(r, [p.b.sumR[i]]));
        p.b.table[0].forEach(
          (_, j) =>
            p.b.sumC[j] != null &&
            eq(
              p.b.table.map((r) => r[j]),
              [p.b.sumC[j]],
            ),
        );
      }
      const s = solve(eqs, ask);
      if (s) {
        oneFill(
          p,
          ask.map((q) => s[q]),
        );
        return [...Object.values(s), ...(p.b.sumR || []), ...(p.b.scales || []).flat(2).filter(Number)];
      }
      must(p.b.table, 'more than one answer'); // a table may need whole numbers to be the only answer
    }
    const good = [],
      go = (l) => {
        if (l.length === ask.length) {
          const v = Object.fromEntries(ask.map((q, i) => [q, l[i] * step])),
            ok = p.b.table
              ? p.b.table.every((r, i) => p.b.sumR[i] == null || near(add(r.map((q) => v[q])), p.b.sumR[i])) &&
                p.b.table[0].every((_, j) => p.b.sumC[j] == null || near(add(p.b.table.map((r) => v[r[j]])), p.b.sumC[j]))
              : p.b.sums.every((t) => {
                  const [a, b] = t.split(' = ').map((q) =>
                    calc(
                      q
                        .split(' ')
                        .map((w) => v[w] ?? w)
                        .join(' '),
                    ),
                  );
                  return near(a, b);
                });
          if (ok) good.push(l.map((x) => x * step));
          return;
        }
        for (let k = 1; k <= top; k++) go([...l, k]);
      };
    go([]);
    must(good.length === 1, `${good.length} answers`);
    oneFill(p, good[0]);
    return good[0];
  },
  digits(p) {
    const all = [...p.b.rows, p.b.res],
      L = [...new Set(all.join('').match(/[A-Z]/g) || [])].sort(),
      n = L.length || all.join('').split('_').length - 1,
      told = /([A-Z]) is (\d)\./.exec(p.ask),
      good = [];
    const go = (l) => {
      if (good.length > 1) return;
      if (l.length === n) {
        let k = 0;
        const t = all.map((s) => [...s].map((c) => (c === '_' ? l[k++] : L.includes(c) ? l[L.indexOf(c)] : c)).join(''));
        if (t.some((s) => /^0\d/.test(s))) return;
        const [a, b, c] = t.map(Number);
        if (near(p.b.op === '+' ? a + b : p.b.op === '-' ? a - b : a * b, c)) good.push(l);
        return;
      }
      for (let d = 0; d < 10; d++) if (!(L.length && l.includes(d)) && !(told && L[l.length] === told[1] && d !== +told[2])) go([...l, d]);
    };
    go([]);
    must(good.length === 1, `${good.length} answers`);
    must(
      check(p, read({ ...p.b, fill: good[0].map(String) })).ok &&
        !check(p, read({ ...p.b, fill: good[0].map((v, i) => String(i ? v : (v + 1) % 10)) })).ok,
      'the board is wrong',
    );
    return all.filter((s) => /^[\d.]+$/.test(s)).map(Number);
  },
  slots(p) {
    const n = p.b.t.split('□').length - 1,
      best = /biggest|smallest/.exec(p.ask)?.[0],
      all = [];
    const go = (l) => {
      if (l.length === n) {
        let i = 0;
        const t = p.b.t.replace(/□/g, () => p.b.cards[l[i++]]);
        if (/(^| )0\d/.test(t)) return;
        if (best) all.push([l, calc(t)]);
        else {
          const [a, s, b] = t.split(/ ([=<>]) /),
            x = calc(a),
            y = calc(b);
          all.push([l, s === '=' ? near(x, y) : s === '<' ? x < y : x > y]);
        }
        return;
      }
      p.b.cards.forEach((_, i) => {
        if (!l.includes(i)) go([...l, i]);
      });
    };
    go([]);
    const v = all.map((q) => q[1]).filter((q) => q >= 0),
      top = best && (best === 'biggest' ? Math.max(...v) : Math.min(...v)),
      good = all.filter((q) => (best ? near(q[1], top) : q[1]));
    must(good.length, 'cannot be made');
    all
      .filter((_, i) => i % 5 === 0 || good.includes(all[i]))
      .forEach((q) => must(check(p, read({ ...p.b, put: q[0] })).ok === good.includes(q), 'board and rule do not agree'));
    return best ? [top] : p.b.cards;
  },
  target(p) {
    const goal = nums(p.ask)[0],
      ways = [],
      go = (l, log) => {
        if (ways.length > 3) return;
        if (l.length === 1) {
          if (l[0] === goal) ways.push(log);
          return;
        }
        l.forEach((a, i) =>
          l.forEach((b, j) => {
            if (i === j) return;
            const rest = l.filter((_, k) => k !== i && k !== j);
            for (const o of p.b.ops) {
              const v = o === '+' ? a + b : o === '×' ? a * b : o === '−' ? a - b : a / b;
              if (v >= 0 && Number.isInteger(v)) go([...rest, v], [...log, [a, o, b, v]]);
            }
          }),
        );
      };
    go(p.b.nums, []);
    must(ways.length, 'cannot be made');
    // and now with a finger: card, sign, card
    let s = normal(p.b);
    for (const [a, o, b] of ways[0]) {
      const l = () => s.hist.at(-1) || s.nums.map((v) => ({ v })),
        i = l().findIndex((q) => q.v === a),
        j = l().findIndex((q, k) => q.v === b && k !== i);
      for (const id of ['c' + i, 'o' + o, 'c' + j]) {
        const q = act(s, { type: 'tap', id });
        must(q, 'cannot touch ' + id);
        s = q;
      }
    }
    must(check(p, read(s)).ok, 'the board refuses a right way');
    return [goal, ...p.b.nums];
  },
  chain(p) {
    const v = p.b.vals.slice();
    for (let i = p.b.ops.length - 1; i >= 0; i--) {
      const [o, k] = p.b.ops[i].split(' ');
      v[i] = o === '+' ? v[i + 1] - k : o === '−' ? v[i + 1] + +k : o === '×' ? v[i + 1] / k : v[i + 1] * k;
    }
    oneFill(p, v.slice(0, -1));
    return v;
  },
  table(p) {
    const rows = p.b.rows,
      full = rows.filter((r) => r[0] !== null && r[1] !== null),
      D = full.map(([a, b]) => b - a),
      one = D.every((d) => near(d, D[0])),
      k = (full[0][1] - full[1][1]) / (full[0][0] - full[1][0]),
      m = full[0][1] - k * full[0][0];
    must(full.length >= 3 && full.every(([a, b]) => near(k * a + m, b)), 'no rule fits');
    must(!one || near(k, 1), 'two rules fit');
    const want = rows.filter((r) => r.includes(null)).map(([a, b]) => (a === null ? (b - m) / k : k * a + m));
    must(p.ans.fill.length === want.length && want.every((v, i) => near(v, p.ans.fill[i])), `should be ${want}`);
    must(check(p, { fill: want.map((v) => Math.round(v * 1e6) / 1e6) }).ok, 'refused');
    return rows
      .flat()
      .filter((v) => v !== null)
      .concat(want);
  },
  logic(p) {
    const { who, what, more, clues } = p.b,
      O = perms(R(0, who.length - 1)),
      order = /^1st/.test(what[0]),
      W = (t) => who.indexOf(t),
      sz = (v) => val(v);
    const rules = clues.map((t) => {
      let m;
      const up = /taller|faster|heavier|louder/,
        down = /shorter|slower|lighter|quieter/,
        most = /not the (tallest|fastest|heaviest|loudest)/,
        least = /not the (shortest|slowest|lightest|quietest)/;
      if (order) {
        m = /^(\w+) is (\w+) than (\w+)\.$/.exec(t);
        if (m && up.test(m[2])) return ([a]) => a[W(m[1])] < a[W(m[3])];
        if (m && down.test(m[2])) return ([a]) => a[W(m[1])] > a[W(m[3])];
        m = /^(\w+) is/.exec(t);
        if (most.test(t)) return ([a]) => a[W(m[1])] !== 0;
        if (least.test(t)) return ([a]) => a[W(m[1])] !== who.length - 1;
      }
      const T = (x) => what.indexOf(x),
        M = (x) => (more || []).findIndex((v) => near(sz(v), sz(x))),
        at = (l, v) => l.indexOf(v);
      if ((m = /^The one who (?:has|ate) the (\w+) \w+ ([\d/]+) /.exec(t))) return ([a, b]) => b[at(a, T(m[1]))] === M(m[2]);
      if ((m = /^(\w+) or (\w+) (?:has|ate) the (\w+)\.$/.exec(t))) return ([a]) => [W(m[1]), W(m[2])].includes(at(a, T(m[3])));
      if ((m = /^(\w+) (?:does not have|did not eat) the (\w+)\.$/.exec(t)) && T(m[2]) >= 0) return ([a]) => a[W(m[1])] !== T(m[2]);
      if ((m = /^(\w+) (?:has|ate) the (\w+)\.$/.exec(t))) return ([a]) => a[W(m[1])] === T(m[2]);
      if ((m = /^(\w+) .*twice as .* as (\w+)\.$/.exec(t))) return ([, b]) => near(sz(more[b[W(m[1])]]), 2 * sz(more[b[W(m[2])]]));
      if ((m = /^(\w+) .*more .*than (\w+)\.$/.exec(t))) return ([, b]) => sz(more[b[W(m[1])]]) > sz(more[b[W(m[2])]]) + 1e-9;
      if ((m = /^(\w+) did not \w+ ([\d/]+) /.exec(t))) return ([, b]) => b[W(m[1])] !== M(m[2]);
      throw new Bad('nobody understands: ' + t);
    });
    const good = (more ? O.flatMap((a) => O.map((b) => [a, b])) : O.map((a) => [a])).filter((c) => rules.every((f) => f(c)));
    must(good.length === 1, `${good.length} answers`);
    must(
      JSON.stringify(p.ans.pick) === JSON.stringify(good[0][0]) && (!more || JSON.stringify(p.ans.pick2) === JSON.stringify(good[0][1])),
      'the answer is wrong',
    );
    let s = normal(p.b);
    good[0].forEach((l, q) =>
      l.forEach((j, i) => {
        for (let k = 0; k < 2 && s.put[q][i][j] !== 1; k++) s = act(s, { type: 'tap', id: `m${q}_${i}_${j}` });
      }),
    );
    must(check(p, read(s)).ok, 'it cannot be ticked');
    return (more || []).map(val);
  },
  clues(p) {
    const l = p.b.list;
    if (/Who did it/.test(p.ask)) {
      const who = l.map((q) => q.who),
        says = l.map(({ who: me, t }) => {
          let m;
          if (/I did not/.test(t)) return (c) => c !== me;
          if ((m = /^(\w+) did it!/.exec(t))) return (c) => c === m[1];
          if ((m = /not (\w+)\./.exec(t))) return (c) => c !== m[1];
          if ((m = /was (\w+) or (\w+)\./.exec(t))) return (c) => c === m[1] || c === m[2];
          throw new Bad('nobody understands ' + t);
        });
      const good = who.filter((c) =>
        /did it is lying/.test(p.ask) ? says.every((f, i) => f(c) === (who[i] !== c)) : says.filter((f) => f(c)).length === 1,
      );
      must(good.length === 1 && who[p.ans.on] === good[0], `it could be ${good}`);
      must(check(p, read(act(p.b, { type: 'tap', id: 'q' + p.ans.on }))).ok, 'cannot be tapped');
      return [];
    }
    if (/at the start/.test(p.ask)) {
      const t = l.map((q) => q),
        part = (s) =>
          /half/.test(s)
            ? 1 / 2
            : /third/.test(s)
              ? 1 / 3
              : /fourth/.test(s)
                ? 1 / 4
                : /fifth/.test(s)
                  ? 1 / 5
                  : /sixth/.test(s)
                    ? 1 / 6
                    : val(/\d+\/\d+/.exec(s)[0]),
        eat = t.slice(0, -1).map(part),
        end = nums(t.at(-1))[0];
      const good = R(1, 2000).filter((n) => {
        let v = n;
        for (const f of eat) {
          if (!near(v * f, Math.round(v * f))) return false;
          v -= Math.round(v * f);
        }
        return v === end;
      });
      must(good.length === 1 && good[0] === p.ans, `should be ${good}`);
      return [p.ans];
    }
    const digs = (v) => [...String(v)].map(Number),
      seat = { hundreds: 0, tens: 1, ones: 2 };
    const rule = (t) => {
      let m;
      const k = nums(t);
      if (/^I am less than/.test(t)) return (v) => v < k[0];
      if (/^(I am|There are) more than/.test(t)) return (v) => v > k[0];
      if (/^I am \d+ or \d+/.test(t)) return (v) => k.includes(v);
      if (/^I am not \d/.test(t)) return (v) => v !== k[0];
      if (/^I am between/.test(t)) return (v) => v > k[0] && v < k[1];
      if (/digits together make/.test(t)) return (v) => add(digs(v)) === k[0];
      if (/^I have \d tens?/.test(t)) return (v) => Math.floor(v / 10) === k[0];
      if (/^I have \d ones?/.test(t)) return (v) => v % 10 === k[0];
      if ((m = /^My (tens|ones) digit is the bigger/.exec(t)))
        return (v) => v > 9 && (m[1] === 'tens' ? digs(v)[0] > digs(v)[1] : digs(v)[1] > digs(v)[0]);
      if (/Both my digits/.test(t)) return (v) => v > 9 && digs(v)[0] === digs(v)[1];
      if (/^I am odd/.test(t)) return (v) => v % 2 === 1;
      if (/^I am even/.test(t)) return (v) => v % 2 === 0;
      if (/count by|multiple of/.test(t)) return (v) => v % k[0] === 0;
      if (/^I round to/.test(t)) return (v) => Math.floor(v / 10 + 0.5) * 10 === k[0];
      if (/prime/.test(t)) return (v) => v > 1 && R(2, v - 1).every((d) => v % d);
      if (/factor of/.test(t)) return (v) => k[0] % v === 0;
      if ((m = /^My (\w+) digit is two times my (\w+) digit/.exec(t))) return (v) => digs(v)[seat[m[1]]] === 2 * digs(v)[seat[m[2]]];
      if ((m = /^My (\w+) digit is (\d) more than my (\w+) digit/.exec(t))) return (v) => digs(v)[seat[m[1]]] - digs(v)[seat[m[3]]] === +m[2];
      if ((m = /^My (\w+) digit is (\d)\./.exec(t))) return (v) => digs(v)[seat[m[1]]] === +m[2];
      if (/groups of \d+, nothing/.test(t)) return (v) => v % k[0] === 0;
      if (/groups of/.test(t)) return (v) => v % k[0] === k[1];
      throw new Bad('nobody understands: ' + t);
    };
    const f = l.map(rule),
      from = p.b.from ?? 100,
      to = p.b.to ?? 999,
      lies = /fib/.test(p.ask) ? 1 : 0,
      good = R(from, to).filter((v) => f.filter((q) => !q(v)).length === lies);
    must(good.length === 1, `${good.length} numbers fit: ${good.slice(0, 4)}`);
    if (p.mode === 'num') {
      must(p.ans === good[0], `should be ${good}`);
      return [good[0]];
    }
    must(
      f.every((q) => R(from, to).filter(q).length > 1),
      'one clue gives it all away',
    );
    let s = normal(p.b);
    for (let i = 0; i < 2; i++) s = act(s, { type: 'tap', id: 'n' + good[0] });
    must(check(p, read(s)).ok, 'cannot be ringed');
    return [to];
  },
  stack(p) {
    const plan = p.b.plan,
      sum2 = add(plan.flat());
    if (p.mode === 'num') {
      must(p.ans === sum2, 'wrong count');
      must(
        plan.every((r, i) => r.every((v, j) => v >= (plan[i + 1]?.[j] ?? 0) && v >= (r[j + 1] ?? 0))),
        'a tower hides behind another one',
      );
      must(plan.flat().length > 1 && p.steps.at(-1).b, 'no picture');
      return [p.ans];
    }
    const g = last(p).plan,
      C = g[0].length,
      front = R(0, C - 1).map((j) => Math.max(...g.map((r) => r[j]))),
      side = g.map((r) => Math.max(...r)).reverse();
    must(
      JSON.stringify(front) === JSON.stringify(p.b.front) &&
        JSON.stringify(side) === JSON.stringify(p.b.side) &&
        add(g.flat()) === nums(p.ask)[0] &&
        p.b.n === nums(p.ask)[0],
      'the towers do not fit the shadows',
    );
    let s = normal(p.b);
    g.forEach((r, i) =>
      r.forEach((v, j) =>
        R(1, v).forEach(() => {
          s = act(s, { type: 'tap', id: `f${i}_${j}` });
        }),
      ),
    );
    must(check(p, read(s)).ok && !check(p, read(p.b)).ok, 'cannot be built');
    return [p.b.n];
  },
  figs(p) {
    const { as, r, c } = p.b,
      tri = (n) => (n * (n + 1)) / 2,
      n = as === 'squares' ? add(R(1, Math.min(r, c)).map((k) => (r - k + 1) * (c - k + 1))) : as === 'rects' ? tri(r) * tri(c) : tri(c) * r;
    must(p.ans === n, `should be ${n}`);
    return [n];
  },
  flap(p) {
    const { rows, cols, dots, how, cover } = p.b;
    if (how === 'blanket') {
      const seen = dots.filter((d) => !cover.includes(d)).length;
      must(nums(p.ask)[0] === dots.length && p.ans === dots.length - seen, 'wrong count');
      return [dots.length];
    }
    const on = dots.map((d) => {
        let i = Math.floor(d / cols),
          j = d % cols;
        if (how === 'down' && i < rows / 2) i = rows - 1 - i;
        if (how === 'over' && j >= cols / 2) j = cols - 1 - j;
        return i * cols + j;
      }),
      n = new Set(on).size;
    must(p.ans === (/two dots/.test(p.ask) ? on.length - n : n), 'wrong count');
    return [dots.length];
  },
  pour(p) {
    const [a, b] = p.b.sizes,
      goal = nums(p.ask)[0];
    must(nums(p.say).filter((v) => v === a || v === b).length >= 2, 'the sizes are not told');
    let edge = [[normal(p.b), 0]];
    const seen = new Set(['0,0']);
    while (edge.length) {
      const next = [];
      for (const [s, k] of edge) {
        if (check(p, read(s)).ok) {
          must(s.now.includes(goal) && k > 1, 'too easy');
          return [a, b];
        }
        for (const id of ['fill0', 'fill1', 'dump0', 'dump1', 'go0', 'go1']) {
          const q = act(s, { type: 'tap', id });
          if (q && !seen.has(q.now.join())) {
            seen.add(q.now.join());
            next.push([q, k + 1]);
          }
        }
      }
      edge = next;
    }
    throw new Bad('cannot be poured');
  },
  coins(p) {
    const V = { p: 1, c2: 2, n: 5, d: 10, q: 20, h: 50 },
      t = p.b.tray,
      cents = p.ans.cents,
      all = [],
      go = (i, left, w) => {
        if (i === t.length) {
          if (!left) all.push(w);
          return;
        }
        for (let k = 0; k * V[t[i]] <= left; k++) go(i + 1, left - k * V[t[i]], { ...w, [t[i]]: k });
      },
      count = (w) => add(Object.values(w));
    must(new RegExp(cents < 100 ? `${cents}¢` : `[€$]1\\.${String(cents % 100).padStart(2, '0')}`).test(p.ask), 'price in the words');
    go(0, cents, {});
    const n = /as few/.test(p.ask) ? Math.min(...all.map(count)) : nums(p.ask.replace(/\S+ with/, 'with'))[0],
      good = all.filter((w) => count(w) === n);
    must(good.length === 1 && p.ans.count === n, `${good.length} ways to pay`);
    let s = p.b;
    for (const k in good[0])
      for (let i = 0; i < good[0][k]; i++) {
        const node =
          draw(s).nodes.find((q) => q.on && String(q.id ?? q.k).includes('t' + k)) ||
          draw(s).nodes.find((q) => q.on && new RegExp(`tray.*${k}|^t.?${k}$`).test(String(q.id ?? q.k)));
        must(node, 'no such coin in the tray');
        s = act(s, { type: 'tap', id: node.id ?? node.k, x: node.x, y: node.y });
        must(s, 'cannot pay');
      }
    must(check(p, read(s)).ok, 'the board refuses the right coins');
    return [];
  },
  clock(p) {
    const clues = p.ask.replace(/ Set the clock!$/, '').split(/(?<=\.) (?=[A-Z0-9])/),
      m0 = (h, m) => (h % 12) * 60 + m,
      when = (t) => {
        const q = /(\d+)(?::(\d\d)| o'clock)/.exec(t);
        return m0(+q[1], +(q[2] || 0));
      },
      W = (t) => (/half an hour|Half an hour/.test(t) ? 30 : /hour and a half/.test(t) ? 90 : /hours?/.test(t) ? 60 * nums(t)[0] : nums(t)[0]);
    const rule = (t) => {
        const k = nums(t);
        if (/^In /.test(t)) return (h, m) => (m0(h, m) + W(t.split(' it ')[0])) % 720 === when(t.split(' it ')[1]);
        if (/ ago it was/.test(t)) return (h, m) => (when(t.split(' ago ')[1]) + W(t.split(' ago ')[0])) % 720 === m0(h, m);
        if (/long hand points at the/.test(t)) return (h, m) => m / 5 === k[0] % 12;
        if (/short hand is between/.test(t)) return (h, m) => m > 0 && h === k[0];
        if (/hour is between/.test(t)) return (h) => h > k[0] && h < k[1];
        if (/hour is not/.test(t)) return (h) => h !== k[0];
        if (/more than 6/.test(t)) return (h) => h > 6;
        if (/hour is \d+ or less/.test(t)) return (h) => h <= k[0];
        if (/hour is \d+ or more/.test(t)) return (h) => h >= k[0];
        if (/same spot/.test(t)) return (h, m) => h === 12 && !m;
        if (/one straight line/.test(t)) return (h, m) => h === 6 && !m;
        if (/square corner/.test(t)) return (h, m) => !m && (h === 3 || h === 9);
        throw new Bad('nobody understands: ' + t);
      },
      f = clues.map(rule),
      good = R(1, 12)
        .flatMap((h) => R(0, 60 / p.b.snap - 1).map((q) => [h, q * p.b.snap]))
        .filter(([h, m]) => f.every((q) => q(h, m)));
    must(good.length === 1 && good[0][0] === p.ans.h && good[0][1] === p.ans.m, `it could be ${good.slice(0, 3).join(' or ')}`);
    must(!check(p, read(p.b)).ok, 'the clock already shows it');
    must(check(p, read({ ...p.b, h: p.ans.h, m: p.ans.m })).ok, 'refused');
    return [];
  },
  grid(p) {
    const M = p.b.max,
      rule = (t) => {
        const k = nums(t);
        return /together make/.test(t)
          ? (x, y) => x + y === k[0]
          : /^Across is \d+ more/.test(t)
            ? (x, y) => x - y === k[0]
            : /^Up is \d+ more/.test(t)
              ? (x, y) => y - x === k[0]
              : /same number/.test(t)
                ? (x, y) => x === y
                : /^Across is two times/.test(t)
                  ? (x, y) => x === 2 * y && y > 0
                  : /^Up is two times/.test(t)
                    ? (x, y) => y === 2 * x && x > 0
                    : /times up is/.test(t)
                      ? (x, y) => x * y === k[0]
                      : /^Up is more/.test(t)
                        ? (x, y) => y > k[0]
                        : /^Up is less/.test(t)
                          ? (x, y) => y < k[0]
                          : /odd/.test(t)
                            ? (x) => x % 2 === 1
                            : /even/.test(t)
                              ? (x) => x % 2 === 0
                              : must(false, 'nobody understands: ' + t);
      };
    const f = p.ask
        .replace(/ Where is it\?$/, '')
        .split(/(?<=\.) /)
        .map(rule),
      good = R(0, M)
        .flatMap((x) => R(0, M).map((y) => [x, y]))
        .filter((q) => f.every((r) => r(...q)));
    must(good.length === 1 && good[0][0] === p.ans.x && good[0][1] === p.ans.y, `it could be ${good.length} spots`);
    return [M];
  },
  bins(p) {
    const l = p.b.list,
      f = p.ask
        .replace(/ Which one\?$/, '')
        .split(/(?<=\.) /)
        .map((t) => {
          const no = / not /.test(t),
            w = t.replace(/^It is (not )?(an? )?/, '').replace('.', '');
          return (q) => (q.t === w || q.c === w || q.size === w) !== no;
        }),
      good = l.map((q, i) => (f.every((r) => r(q)) ? i : -1)).filter((i) => i >= 0);
    must(good.length === 1 && good[0] === p.ans.on[0], `${good.length} of them fit`);
    return [];
  },
  angle(p) {
    const W = /right angle/.test(p.say) ? 90 : 180,
      k = nums(p.ask)[0],
      x = /times as big/.test(p.ask) ? W / (k + 1) : (W - k) / 2;
    must(near(x, p.ans) && add(p.b.whole) === W, `should be ${x}`);
    return [];
  },
};
const puzzleArgs = (p) => p.args;

// ---------- does it fit the grade? ----------
// The biggest number a child of this week has met, and signs and words that come later.
const LIMIT = [
  ['0-19', 10],
  ['0-27', 30],
  ['1-01', 100],
  ['1-13', 30],
  ['1-21', 100],
  ['2-05', 120],
  ['3-32', 1000],
  ['4-03', 1000],
  ['4-10', 1e6],
  ['9-99', 1e7],
];
const limitOf = (id) => LIMIT.find(([to]) => id < to)[1];
const LATER = [
  ['2-34', /\bodd\b|\beven\b/],
  ['2-08', /count by 5s/],
  ['3-03', /[×÷]|multipl|divide/i],
  ['3-13', /round to/],
  ['3-23', /\d\/\d|\b(third|fourth|fifth)s?\b|□\/□/],
  ['4-09', /factor|multiple of|prime/],
  ['4-29', /\d\.\d/],
  ['4-33', /degrees/],
  ['5-18', /across and up/i],
  ['1-18', /o'clock/],
  ['1-24', /half past|hand is between/],
  ['2-26', /20-cent|50-cent|quarter/],
];
function level(p, id, seen) {
  const text = [p.ask, p.say, JSON.stringify(p.b), ...p.steps.map((s) => s.say)].join(' ');
  for (const [from, re] of LATER) if (id < from && re.test(text)) throw new Bad(`${re.exec(text)[0]} comes later than week ${id}`);
  const big = Math.max(0, ...seen.filter(Number.isFinite));
  must(big <= limitOf(id), `${big} is too big for week ${id}`);
}
// ---------- words and pictures ----------
const texts = (p) => [p.ask, p.say, ...p.slips.map((s) => s.say), ...p.steps.map((s) => s.say)];
function words(p) {
  must(p.ask.length <= 88, `question has ${p.ask.length} letters`);
  must(p.hints.length >= 2 && p.hints.length <= 3 && p.aha?.say && p.tale?.length <= 110, 'needs 2 or 3 hints, an aha and a short story');
  for (const t of texts(p)) {
    must(typeof t === 'string' && t.trim() && !/undefined|NaN|null|\[object|Infinity|—|–|  /.test(t), 'broken words: ' + t);
    must(!/[□=×÷+<>−*_{}[\]°¢€$^]|\d\/\d/.test(spoken(t)), 'reads badly: ' + spoken(t));
    must(t.length <= 420, 'too long: ' + t.length);
  }
  // a hint must not say the answer
  if (typeof p.ans === 'number' && p.ans > 9)
    for (const h of p.hints)
      must(!nums(h.say).includes(p.ans) || nums(p.ask + JSON.stringify(p.b)).includes(p.ans), 'the hint tells the answer: ' + h.say);
}
function pictures(p) {
  for (const b of [p.b, ...p.steps.map((s) => s.b), ...p.slips.map((s) => s.b)].filter(Boolean)) {
    const e = checkSpec(b);
    must(!e.length, 'picture: ' + e);
  }
  const d = draw(p.b),
    keys = d.nodes.map((n) => n.k);
  must(new Set(keys).size === keys.length, 'two pieces with one name');
  for (const n of d.nodes) {
    must(Number.isFinite(n.x ?? 0) && Number.isFinite(n.y ?? 0) && !/NaN|undefined|Infinity/.test(n.svg), `broken piece ${n.k}`);
    must((n.x ?? 0) >= -4 && (n.x ?? 0) <= d.w + 4 && (n.y ?? 0) >= -4 && (n.y ?? 0) <= d.h + 4, `piece ${n.k} is off the board`);
  }
  must(d.h >= 90 && d.h <= 470, `picture is ${d.h} tall`);
  if (p.b.hands && MINE.includes(p.b.k))
    for (const n of d.nodes) if (n.on && n.hit) must(Math.min(...n.hit) >= 20.5, `${n.k} is too small to touch: ${n.hit}`);
  if (p.b.hands) must(!check(p, read(p.b)).ok, 'already done');
}
const MINE = [
  'cells',
  'walk',
  'pairs',
  'fence',
  'paint',
  'tower',
  'ring',
  'lines',
  'mix',
  'digits',
  'chain',
  'logic',
  'clues',
  'target',
  'pour',
  'stack',
  'figs',
  'flap',
  'slots',
];
// Does a finger get there? The finished picture is drawn again from the start, touch by touch.
function finger(p) {
  const end = last(p),
    b = p.b;
  let s = normal(b);
  const at = (k) => {
      const n = draw(s).nodes.find((q) => q.k === k);
      must(n, 'nothing at ' + k);
      return n;
    },
    go = (e) => {
      const q = act(s, e);
      must(q, `nothing happens at ${JSON.stringify(e)}`);
      s = q;
    };
  if (b.k === 'walk')
    end.path.slice(1).forEach(([i, j]) => {
      const n = at(`s${i}_${j}`);
      go({ type: 'slide', id: n.k, x: n.x, y: n.y });
    });
  else if (b.k === 'pairs')
    end.put.forEach((q) =>
      q.forEach(([i, j]) => {
        const n = at(`c${i}_${j}`);
        go({ type: 'slide', first: true, id: n.k, x: n.x, y: n.y });
        act(s, { type: 'end', x: n.x, y: n.y });
      }),
    );
  else if (b.k === 'fence')
    end.boxes.forEach(([i, j, h, w]) => {
      const u = Math.min(80, 392 / b.r, 620 / b.c),
        x0 = (640 - u * b.c) / 2,
        P = (a, c) => ({ x: x0 + (c + 0.5) * u, y: 12 + (a + 0.5) * u });
      go({ type: 'slide', first: true, id: 'bg', ...P(i, j) });
      if (h * w > 1) go({ type: 'slide', id: 'bg', ...P(i + h - 1, j + w - 1) });
      go({ type: 'end', id: 'bg', ...P(i + h - 1, j + w - 1) });
    });
  else if (b.k === 'paint')
    end.on.forEach(([i, j]) => {
      const n = at(`c${i}_${j}`);
      go({ type: 'slide', first: true, id: n.k, x: n.x, y: n.y });
      go({ type: 'end', id: n.k, x: n.x, y: n.y });
    });
  else if (b.k === 'lines' || b.k === 'slots')
    end.put.forEach((c, i) => {
      if (c === null || s.put[i] === c) return;
      const n = at((b.k === 'lines' ? 's' : 'b') + i);
      go({ type: 'drop', id: 't' + c, x: n.x + 5, y: n.y - 6 });
    });
  else if (b.hands === 'spin') {
    const g = end.g,
      open = b.g.flatMap((r, i) => r.map((v, j) => (v === null ? g[i][j] : null)).filter(Boolean));
    open.forEach((v, i) => R(1, v).forEach(() => go({ type: 'tap', id: 'spin:' + i })));
  } else return false;
  must(check(p, read(s)).ok, 'touched it all, still not right');
  return true;
}
// A clumsy finger may tap anywhere, any number of times: nothing breaks.
function clumsy(k) {
  let z = 7;
  const r = () => (z = (z * 16807) % 2147483647) / 2147483647;
  for (const ex of [kinds[k].exh].filter(Boolean)) {
    let q = ex;
    for (let i = 0; i < 400; i++) {
      const d = draw(q),
        l = d.nodes.filter((n) => n.on),
        n = l[Math.floor(r() * l.length)];
      if (!n) break;
      const how = n.on === 'slide' ? ['slide', 'end'][Math.floor(r() * 2)] : n.on === 'carry' && r() < 0.6 ? 'drop' : 'tap',
        m = act(q, { type: how, first: r() < 0.4, id: n.id ?? n.k, x: r() * d.w, y: r() * d.h });
      if (m) {
        q = m;
        const e = checkSpec(JSON.parse(JSON.stringify(q)));
        must(!e.length, `${k} breaks after a tap: ${e}`);
      }
    }
  }
}

// ---------- run ----------
let made = 0,
  solved = 0,
  touched = 0,
  errs = 0;
const said = {},
  tell = (where, p, e) => {
    errs++;
    const key = where.split(' ')[1] + e.message.slice(0, 30);
    said[key] = (said[key] || 0) + 1;
    if (said[key] < 3 && errs < 60)
      console.log(
        `${where}: ${e instanceof Bad ? e.message : e.stack.split('\n').slice(0, 3).join(' ')}\n     ${p?.ask || ''}  ${JSON.stringify(p?.b || {}).slice(0, 260)}`,
      );
  };
const weekList = puzzleWeeks(),
  all = allWeeks().map((w) => w.id);
if (!only) {
  if (all.some((id) => !puzzleFor(id)) || weekList.length !== 216)
    tell('weeks puzzles', null, new Bad(`weeks without a puzzle: ${all.filter((id) => !puzzleFor(id))}`));
  for (const k of MINE)
    try {
      clumsy(k);
    } catch (e) {
      tell(`board ${k}`, null, e);
    }
  for (const id of all)
    if (/Monster Puzzle/.test(puzzleName(puzzleFor(id)[0])) || puzzleShelf(id).some((q) => q.week >= id))
      tell(`${id} shelf`, null, new Bad('name or shelf'));
}
const jobs = [
    ...weekList.map((id) => [id, puzzleFor(id), true]),
    ...weekList.map((id) => [id, harderFor(id), false]),
    ...Object.keys(GENS)
      .filter((n) => GENS[n].file === 'Monster puzzles')
      .flatMap((n) => GENS[n].ex.map((a) => ['ex', [n, a], false])),
  ].filter(([id, g]) => !only || id === only || g[0] === only),
  slow = {};
for (const [id, g, exact] of jobs) {
  const keys = new Set(),
    many = exact ? N : Math.ceil(N / 4);
  for (const a in g[1]) if (!(a in GENS[g[0]].args)) tell(`${id} ${g[0]}`, null, new Bad('no argument ' + a));
  for (let i = 0; i < many; i++) {
    let p = null;
    try {
      const t = performance.now();
      p = make(...g, rng(i * 7919 + 17 + jobs.length));
      slow[g[0]] = Math.max(slow[g[0]] || 0, performance.now() - t);
      made++;
      keys.add(p.key);
      words(p);
      pictures(p);
      const seen = SOLVE[p.b.k](p);
      solved++;
      if (exact) level(p, id, seen);
      if (p.b.hands && !['fill'].includes(p.b.hands) && finger(p)) touched++;
      if (p.ans?.solved) must(read({ ...last(p) }).solved, 'the picture at the end is not finished');
    } catch (e) {
      tell(`${id} ${g[0]} ${JSON.stringify(g[1])}`, p, e);
    }
  }
  if (exact && keys.size < 3 && many > 9 && !['shape_count'].includes(g[0])) tell(`${id} ${g[0]}`, null, new Bad(`only ${keys.size} different ones`));
}
console.log(
  `${new Set(jobs.map((j) => j[1][0])).size} kinds, ${made} puzzles made, ${solved} solved again by other code, ${touched} finished by a robot finger, slowest ${Object.entries(
    slow,
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([k, v]) => `${k} ${Math.round(v)}ms`)
    .join(', ')}, ${errs} wrong`,
);
void [blanks, fits];
process.exit(errs ? 1 : 0);
