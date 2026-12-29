// gen/story.js: word problems. Funny monster stories for every kind of situation, always read aloud,
// always with a bar model he can build (fit) and a worked picture. The story words live in gen/words.js.
import { GENS, section } from './def.js';
import {
  ri,
  pick,
  chance,
  shuffle,
  until,
  slip,
  names,
  plural,
  some,
  commas,
  rnd,
  sum,
  parts,
  fracWord,
  lcm,
  gcd,
  FOOD,
  STUFF,
  BEASTS,
} from './kit.js';
import { moneyText } from '../boards/measure.js';
import { addSlips, subSlips, carries } from './add.js';
import { mulSlips, divSlips, bigMulSteps, split } from './mult.js';
import { JOIN, LEAVE, PARTS, COMP, TWO, BOTH, GROUPS, MULTI, EXTRA, DECS, FRACS, COPIES, SOME, PIECE, SCOOPS, SPLIT, WEIGH } from './words.js';
const def = section('Word problems'),
  M = '−',
  X = '×',
  D = '÷',
  GEMS = ['gem', 'key', 'shell', 'button', 'marble', 'acorn', 'star'];
// {n:x} becomes "8 cookies", {xs} the plural, {A} and {B} two names. Every other {key} is looked up.
export const fill = (t, o) =>
  t.replace(/\{(\w+)(?::x)?\}/g, (m, k) =>
    m.endsWith(':x}') ? some(o[k], o.x) : k === 'xs' ? plural(o.x) : typeof o[k] === 'number' ? commas(o[k]) : o[k],
  );
const all = { food: FOOD, stuff: STUFF, beast: BEASTS.filter((b) => b !== 'worm'), gems: GEMS };
const setup = (r, f) => {
  const [A, B] = names(r, 2, true);
  return { A, B, x: f.x in all ? pick(r, all[f.x]) : f.x || pick(r, STUFF) };
};
// Only stories where the amount makes sense: nobody puts 800 pigs on a roof.
const fitting = (r, l, m) => {
  const ok = l.filter((f) => (f.lim ?? 100) >= m);
  return pick(r, ok.length ? ok : l.filter((f) => (f.lim ?? 100) >= Math.max(...l.map((q) => q.lim ?? 100))));
};
const kidN = (r, a, dflt) => {
  const m = a.max ?? dflt;
  return [a.min ?? (m > 20 ? Math.floor(m / 5) : 2), m];
};

export const bar2 = (total, ps, nm, o = {}) => ({ k: 'bar', type: 'parts', total, parts: ps, ...(nm ? { names: nm } : {}), ...o });
// What the story looks like as an empty bar with cards to drag, and which places are right.
export const fitParts = (total, p, q, nm) => ({
  b: { k: 'bar', type: 'parts', total: null, parts: [null, null], ...(nm ? { names: nm } : {}), chips: shuffleQ([total, p, q]), hands: 'fit' },
  ans: nm ? { total, parts: [p, q] } : { total, sorted: [String(p), String(q)].sort() },
});
export const shuffleQ = (l) => [...l].sort((x, y) => (x === '?' ? 1 : y === '?' ? -1 : x - y));
const NUMS = {
  tens: 'true: only whole tens, like 40 and 30',
  regroup: 'false: never a new ten or a broken ten, true: always, zero: the big number ends in 0',
  fact: 'small: a part of 1 to 3, double: both parts the same or one apart, nine: a part is 9, teen: ten and some more, past10: two parts under ten make more than ten',
  whole: 'the big number itself, like 10 or [6, 7]',
  extra: 'true: one more number in the story that nobody needs (grade 3 and up)',
};
const FACT = {
  small: (x, y) => Math.min(x, y) <= 3,
  double: (x, y) => Math.abs(x - y) < 2,
  nine: (x, y) => x === 9 || y === 9,
  teen: (x, y) => (x === 10 && y < 10) || (y === 10 && x < 10),
  past10: (x, y) => x < 10 && y < 10 && x + y > 10,
};
// Do these two parts fit the wishes: a trade, no trade, a whole that ends in 0, or one kind of fact?
const partsOk = ({ regroup: w, fact, whole }, x, y) =>
  (w == null || w === 'any' || (w === 'zero' ? x % 10 && !((x + y) % 10) : w ? (x % 10) + (y % 10) >= 10 : !carries(x, y).length)) &&
  (!fact || FACT[fact](x, y)) &&
  (!whole || [].concat(whole).includes(x + y));
const join = (r, a, find, dflt = 20) => {
  const [lo, m] = kidN(r, a, dflt),
    st = a.tens ? 10 : 1,
    M1 = Math.floor(m / st);
  return until(
    r,
    () => {
      const n = ri(r, Math.max(a.tens ? 3 : 4, a.tens ? 3 : lo + 1, Math.ceil(M1 * 0.35)), M1),
        big = m > 20 && !a.tens,
        x = ri(r, a.tens ? 1 : big ? Math.max(2, Math.floor(n * 0.2)) : 2, n - (a.tens ? 1 : big ? 3 : 2));
      return [x * st, (n - x) * st, n * st];
    },
    ([x, y]) => partsOk(a, x, y),
  );
};
const tenSlip = (a, v) => a.tens && slip('digit-only', v / 10, 'Those are tens! How much are that many tens?');
// Every story ends here. With extra, one more sentence with a number nobody needs goes in before the question.
export const story = (r, o, a = {}, who = {}) => {
  if (!a.extra) return { story: true, ...o };
  const used = (o.ask.match(/\d[\d,]*/g) || []).map((v) => +v.replace(/,/g, '')),
    e = until(
      r,
      () => ri(r, 2, 12),
      (v) => !used.includes(v) && v !== o.ans,
    ),
    x = fill(pick(r, EXTRA), { A: who.A || names(r, 1, true)[0], B: who.B || names(r, 1, true)[0], e }),
    S = o.ask.match(/[^.?!]+[.?!]+/g).map((t) => t.trim()),
    at = Math.max(1, S.length - 1);
  return {
    story: true,
    ...o,
    ask: [...S.slice(0, at), x, ...S.slice(at)].join(' '),
    extra: e,
    slips: [...(typeof o.ans === 'number' ? [slip('extra-number', o.ans + e), slip('extra-number', o.ans - e)] : []), ...o.slips],
  };
};

def('story_join', {
  c: ['K.OA.A.2', '1.OA.A.1', '2.OA.A.1', '4.OA.A.3', '3.NBT.A.2'],
  about: 'Some, then some more come. Find the end, the change, or the start.',
  args: { max: 'biggest number', min: 'smallest', find: 'result, change, start or any', ...NUMS },
  ex: [{ max: 10 }, { max: 20, find: 'change' }, { max: 100, find: 'start' }, { max: 90, tens: true }, { max: 99, regroup: false }],
  run(r, a) {
    const f = fitting(r, JOIN, a.max ?? 20),
      [x, y, n] = join(r, a),
      o = { ...setup(r, f), a: x, b: y, n },
      k = a.find === 'any' ? pick(r, ['result', 'change', 'start']) : a.find || 'result',
      t = { result: [f.s, f.c, f.q], change: [f.s, f.c0, f.r, f.qc], start: [f.s0, f.c, f.r, f.qs] }[k],
      ans = { result: n, change: y, start: x }[k],
      g = { result: ['?', x, y], change: [n, x, '?'], start: [n, '?', y] }[k];
    return story(
      r,
      {
        ask: fill(t.join(' '), o),
        ans,
        sit: 'join',
        find: k,
        fit: fitParts(g[0], g[1], g[2], ['first', 'more']),
        slips:
          k === 'result'
            ? [tenSlip(a, n), ...addSlips(x, y)]
            : [
                slip('added', n + (k === 'change' ? x : y)),
                slip('used-total', n),
                slip('same-number', k === 'change' ? x : y),
                slip('off-by-one', ans + 1),
                slip('off-by-one', ans - 1),
                n > 20 && slip('forgot-ten', ans + 10),
                tenSlip(a, ans),
              ],
        steps: [
          {
            say: k === 'result' ? 'Two parts come together. We want the whole.' : `${n} is the whole. We know one part.`,
            b: bar2(g[0], [g[1], g[2]], ['first', 'more']),
          },
          {
            say: k === 'result' ? `${x} plus ${y} is ${n}.` : `${n} take away ${k === 'change' ? x : y} is ${ans}.`,
            b: bar2(n, [x, y], ['first', 'more'], { cap: k === 'result' ? `${x} + ${y} = ${n}` : `${n} ${M} ${k === 'change' ? x : y} = ${ans}` }),
          },
        ],
      },
      a,
      o,
    );
  },
});
def('story_leave', {
  c: ['K.OA.A.2', '1.OA.A.1', '2.OA.A.1', '4.OA.A.3', '3.NBT.A.2'],
  about: 'Some go away. Find the end, the change, or the start.',
  args: { max: 'biggest number', min: 'smallest', find: 'result, change, start or any', ...NUMS },
  ex: [{ max: 10 }, { max: 20, find: 'change' }, { max: 100, find: 'start' }, { max: 90, tens: true }, { max: 99, regroup: false }],
  run(r, a) {
    const f = fitting(r, LEAVE, a.max ?? 20),
      [p, q, n] = join(r, a),
      [x, l] = a.fact === 'small' && p > q ? [q, p] : [p, q], // hopping back 1, 2 or 3: the small part goes away
      o = { ...setup(r, f), a: x, l, n },
      k = a.find === 'any' ? pick(r, ['result', 'change', 'start']) : a.find || 'result',
      t = { result: [f.s, f.c, f.q], change: [f.s, f.c0, f.r, f.qc], start: [f.s0, f.c, f.r, f.qs] }[k],
      ans = { result: l, change: x, start: n }[k],
      g = { result: [n, x, '?'], change: [n, '?', l], start: ['?', x, l] }[k],
      nm = ['gone', 'left'];
    return story(
      r,
      {
        ask: fill(t.join(' '), o),
        ans,
        sit: 'leave',
        find: k,
        fit: fitParts(g[0], g[1], g[2], nm),
        slips:
          k === 'result'
            ? [tenSlip(a, l), ...subSlips(n, x)]
            : k === 'change'
              ? [
                  slip('added', n + l),
                  slip('used-total', n),
                  slip('same-number', l, 'That is how many are left.'),
                  slip('off-by-one', x + 1),
                  slip('off-by-one', x - 1),
                ]
              : [
                  slip('subtracted', Math.abs(x - l), 'There were more at the start. Put them back together.'),
                  slip('same-number', l),
                  slip('same-number', x),
                  slip('off-by-one', n + 1),
                ],
        steps: [
          {
            say:
              k === 'start'
                ? 'Put both parts back together to find the start.'
                : `${n} is the whole. ${k === 'result' ? `${x} went away.` : `${l} are left.`}`,
            b: bar2(g[0], [g[1], g[2]], nm),
          },
          {
            say: k === 'start' ? `${x} plus ${l} is ${n}.` : `${n} take away ${k === 'result' ? x : l} is ${ans}.`,
            b: bar2(n, [x, l], nm, { cap: k === 'start' ? `${x} + ${l} = ${n}` : `${n} ${M} ${k === 'result' ? x : l} = ${ans}` }),
          },
        ],
      },
      a,
      o,
    );
  },
});
def('story_parts', {
  c: ['K.OA.A.2', '1.OA.A.1', '2.OA.A.1', '3.NBT.A.2'],
  about: 'Two parts and a whole. Nothing moves.',
  args: { max: 'biggest number', min: 'smallest', find: 'whole, part or any', ...NUMS },
  ex: [
    { max: 10, find: 'whole' },
    { max: 100, find: 'part' },
    { max: 100, find: 'whole', extra: true },
  ],
  run(r, a) {
    const f = fitting(r, PARTS, a.max ?? 20),
      [x, y, n] = join(r, a),
      o = { ...setup(r, f), a: x, b: y, n },
      w = a.find === 'whole' || (a.find !== 'part' && chance(r, 0.5)),
      nm = f.nm.map((t) => fill(t, o)),
      ans = w ? n : y;
    return story(
      r,
      {
        ask: fill(w ? `${f.w} ${f.q}` : `${f.p} ${f.qp}`, o),
        ans,
        sit: 'parts',
        find: w ? 'whole' : 'part',
        fit: w ? fitParts('?', x, y, nm) : fitParts(n, x, '?', nm),
        slips: w
          ? addSlips(x, y)
          : [
              slip('added', n + x),
              slip('used-total', n),
              slip('same-number', x),
              slip('off-by-one', y + 1),
              n % 10 < x % 10 && n > 20 && slip('kept-ten', y + 10),
              tenSlip(a, y),
            ],
        steps: [
          { say: w ? 'We know both parts. We want the whole.' : 'We know the whole and one part.', b: bar2(w ? '?' : n, [x, w ? y : '?'], nm) },
          {
            say: w ? `${x} plus ${y} is ${n}.` : `${n} take away ${x} is ${y}.`,
            b: bar2(n, [x, y], nm, { cap: w ? `${x} + ${y} = ${n}` : `${n} ${M} ${x} = ${y}` }),
          },
        ],
      },
      a,
      o,
    );
  },
});
def('story_compare', {
  c: ['1.OA.A.1', '2.OA.A.1', '3.NBT.A.2', '4.OA.A.2'],
  about: 'How many more, how many fewer, who has the bigger one.',
  args: {
    max: 'biggest number',
    find: 'diff, big, small or any',
    words: 'more, fewer or any',
    hard: 'true: the words point the wrong way ("that is 3 more than Blip")',
    ...NUMS,
  },
  ex: [
    { max: 20, find: 'diff' },
    { max: 20, find: 'big' },
    { max: 100, find: 'small', words: 'fewer' },
    { max: 50, find: 'big', hard: true },
  ],
  run(r, a) {
    const f = fitting(r, COMP, Math.min(100, a.max ?? 20)),
      [, m] = kidN(r, a, 20),
      st = a.tens ? 10 : 1,
      [n, d, s] = until(
        r,
        () => {
          const n = ri(r, Math.max(a.tens ? 3 : 5, Math.ceil((m / st) * 0.35)), Math.floor(m / st)),
            d = ri(r, a.tens ? 1 : 2, Math.max(2, Math.floor(n * 0.6)));
          return [n * st, d * st, (n - d) * st];
        },
        ([, d, s]) => d !== s && partsOk(a, d, s),
      ),
      o = { ...setup(r, f), n, s, d },
      dd = f.do || 'did',
      more = a.words === 'more' || (a.words !== 'fewer' && chance(r, 0.6)),
      k = a.find && a.find !== 'any' ? a.find : pick(r, ['diff', 'big', 'small']);
    let t, ans, sl;
    const V = f.v;
    if (k === 'diff') {
      t = chance(r, 0.5) || !more ? `{A} ${V} {n:x}. {B} ${V} {s}.` : `{B} ${V} {s:x}. {A} ${V} {n}.`;
      t += !more
        ? ` How many fewer ${dd} {B} ${f.d} than {A}?`
        : f.v === 'has' && chance(r, 0.6)
          ? ' {B} wants just as many as {A}. How many more does {B} need?'
          : ` How many more ${dd} {A} ${f.d} than {B}?`;
      ans = d;
      sl = [slip('added', n + s), slip('used-total', n), slip('same-number', s), slip('off-by-one', d + 1), slip('off-by-one', d - 1)];
    } else if (k === 'big') {
      t = a.hard
        ? `{B} ${V} {s:x}. That is {d} fewer than {A}. How many ${dd} {A} ${f.d}?`
        : `{B} ${V} {s:x}. {A} ${V} {d} more than {B}. How many ${dd} {A} ${f.d}?`;
      ans = n;
      sl = [
        slip(
          'subtracted',
          Math.abs(s - d),
          a.hard ? 'Fewer is about the other one. So this one has more!' : 'This one has more, so the number is bigger.',
        ),
        slip('same-number', s),
        slip('same-number', d),
        slip('off-by-one', n + 1),
      ];
    } else {
      t = a.hard
        ? `{A} ${V} {n:x}. That is {d} more than {B}. How many ${dd} {B} ${f.d}?`
        : `{A} ${V} {n:x}. {B} ${V} {d} fewer. How many ${dd} {B} ${f.d}?`;
      ans = s;
      sl = [
        slip('added', n + d, a.hard ? 'More is about the other one. So this one has less!' : 'Fewer means less. The number gets smaller.'),
        slip('used-total', n),
        slip('same-number', d, 'That is the difference.'),
        slip('off-by-one', s + 1),
      ];
    }
    const rows = (N, S, q) => ({
        k: 'bar',
        type: 'compare',
        rows: [
          { n: o.A, v: N },
          { n: o.B, v: S },
        ],
        diff: q,
        big: 0,
      }),
      g = [k === 'big' ? '?' : n, k === 'small' ? '?' : s, k === 'diff' ? '?' : d];
    return story(
      r,
      {
        ask: fill(t, o),
        ans,
        sit: 'compare',
        find: k,
        fit: { b: { ...rows(null, null, null), sizes: [n, s], chips: shuffleQ(g), hands: 'fit' }, ans: { rows: [g[0], g[1]], diff: g[2] } },
        slips: sl,
        steps: [
          { say: `Line them up. ${o.A} has the longer bar.`, b: { ...rows(...g), sizes: [n, s] } },
          {
            say: k === 'big' ? `${s} plus ${d} is ${n}.` : k === 'small' ? `${n} take away ${d} is ${s}.` : `${n} take away ${s} is ${d}.`,
            b: { ...rows(n, s, d), cap: k === 'big' ? `${s} + ${d} = ${n}` : k === 'small' ? `${n} ${M} ${d} = ${s}` : `${n} ${M} ${s} = ${d}` },
          },
        ],
      },
      a,
      o,
    );
  },
});
def('story_three', {
  c: ['1.OA.A.2'],
  about: 'Three numbers to add in a story.',
  args: { max: 'biggest answer' },
  ex: [{ max: 20 }],
  run(r, a) {
    const m = a.max ?? 20,
      l = until(
        r,
        () => [ri(r, 2, 9), ri(r, 2, 9), ri(r, 2, 9)],
        (v) => sum(v) <= m,
      ),
      n = sum(l),
      [A] = names(r, 1, true),
      x = pick(r, FOOD),
      T = pick(r, [
        `${A} eats ${some(l[0], x)} for breakfast, ${l[1]} for lunch and ${l[2]} for dinner. BURP! How many ${plural(x)} is that?`,
        `A monster has ${l[0]} red spots, ${l[1]} blue spots and ${l[2]} green spots. How many spots does it have?`,
        `${A} finds ${l[0]} bugs under a rock, ${l[1]} on a leaf and ${l[2]} in a sock. How many bugs did ${A} find?`,
        `${A} burps ${l[0]} times, then ${l[1]} times, then ${l[2]} times. How many burps is that?`,
        `A cake has ${l[0]} cherries, ${l[1]} grapes and ${l[2]} worms on it. How many things are on the cake?`,
        `${l[0]} frogs, ${l[1]} cats and ${l[2]} pigs wait for the bus. How many animals are waiting?`,
      ]);
    return story(r, {
      ask: T,
      ans: n,
      sit: 'three',
      find: 'whole',
      slips: [slip('missed-one', l[0] + l[1]), slip('missed-one', l[1] + l[2]), slip('missed-one', l[0] + l[2]), slip('off-by-one', n + 1)],
      steps: [
        { say: 'Three parts. Add them all, easy pairs first.', b: { k: 'bar', type: 'parts', total: '?', parts: l } },
        { say: `${l.join(' and ')} is ${n}.`, b: { k: 'bar', type: 'parts', total: n, parts: l } },
      ],
    });
  },
});

// ---------- two steps ----------
def('story_two', {
  c: ['2.OA.A.1', '3.OA.D.8', '3.NBT.A.2'],
  about: 'Two steps with adding and taking away.',
  args: { max: 'biggest number', compare: 'true: "5 more than" and then together', extra: NUMS.extra },
  ex: [{ max: 50 }, { max: 100, compare: true }],
  run(r, a) {
    const m = a.max ?? 100;
    if (a.compare) {
      const [A, B] = names(r, 2, true),
        x = pick(r, STUFF),
        s = ri(r, Math.ceil(m / 10), Math.floor(m / 3)),
        d = ri(r, 2, Math.max(3, Math.floor(m / 6))),
        b = s + d;
      return story(r, {
        ask: fill(pick(r, BOTH), { A, B, x, s, d }),
        ans: s + b,
        sit: 'compare-total',
        find: 'whole',
        slips: [
          slip('one-step', b, `That is just ${B}. Now put both together.`),
          slip('one-step', s + d + d === s + b ? null : s + d + d),
          slip('off-by-one', s + b + 1),
          slip('off-by-ten', s + b + 10, 'Check the tens again.'),
        ],
        steps: [
          {
            say: `First find ${B}: ${s} plus ${d} is ${b}.`,
            b: {
              k: 'bar',
              type: 'compare',
              rows: [
                { n: A, v: s },
                { n: B, v: b },
              ],
              diff: d,
            },
          },
          { say: `Now both together: ${s} plus ${b} is ${s + b}.`, b: bar2(s + b, [s, b], [A, B]) },
        ],
      });
    }
    const f = pick(r, TWO),
      [x, y, z] = until(
        r,
        () => [ri(r, Math.ceil(m / 5), m), ri(r, 2, Math.ceil(m / 3)), ri(r, 2, Math.ceil(m / 3))],
        ([x, y, z]) => {
          const p = x + f.ops[0] * y,
            q = p + f.ops[1] * z;
          return p > 1 && q > 0 && p <= m && q <= m && (!f.ok || f.ok(x, y, z));
        },
      ),
      p = x + f.ops[0] * y,
      n = p + f.ops[1] * z,
      o = { ...setup(r, f), a: x, b: y, c: z },
      sg = (v) => (v > 0 ? '+' : M);
    return story(
      r,
      {
        ask: fill(f.t, o),
        ans: n,
        sit: 'two',
        find: f.ops.join(),
        slips: [
          slip('one-step', p),
          slip('wrong-way', x + f.ops[0] * y - f.ops[1] * z, 'The second part goes the other way. Read it again.'),
          slip('wrong-way', x - f.ops[0] * y + f.ops[1] * z, 'The first part goes the other way. Read it again.'),
          slip('off-by-one', n + 1),
        ],
        steps: [
          {
            say: `First: ${x} ${f.ops[0] > 0 ? 'plus' : 'take away'} ${y} is ${p}.`,
            b: f.ops[0] > 0 ? bar2(p, [x, y]) : bar2(x, [p, y], ['left', 'gone']),
          },
          {
            say: `Then: ${p} ${f.ops[1] > 0 ? 'plus' : 'take away'} ${z} is ${n}.`,
            b: {
              ...(f.ops[1] > 0 ? bar2(n, [p, z]) : bar2(p, [n, z], ['left', 'gone'])),
              cap: `${x} ${sg(f.ops[0])} ${y} ${sg(f.ops[1])} ${z} = ${n}`,
            },
          },
        ],
      },
      a,
      o,
    );
  },
});

// ---------- groups ----------
const smallN = (r, a, m) =>
  until(
    r,
    () => [ri(r, 2, Math.min(10, a.g ?? 10)), ri(r, 2, Math.min(12, a.s ?? 10))],
    ([g, s]) => g * s <= m && (!a.t || a.t.includes(g) || a.t.includes(s)),
  );
def('story_groups', {
  c: ['3.OA.A.1', '3.OA.A.2', '3.OA.A.3', '4.OA.A.2', '4.NBT.B.5'],
  about: 'Equal groups: how many in all, in each, or how many groups.',
  args: {
    max: 'biggest total',
    find: 'total, each, groups or any',
    t: 'tables to use',
    big: 'true: two-digit groups, like 7 bags of 38. both: 24 bags of 38, always asks for the total',
    tens: 'true: whole tens in every group, like 6 bags of 40',
    hundreds: 'true: whole hundreds in every group',
    extra: NUMS.extra,
  },
  ex: [
    { max: 30, find: 'total' },
    { max: 50, find: 'each' },
    { max: 100, find: 'groups' },
    { big: true, find: 'total' },
    { big: 'both' },
    { tens: true, find: 'total' },
  ],
  run(r, a) {
    const u = a.hundreds ? 100 : a.tens ? 10 : 0,
      [g, s] = u
        ? until(
            r,
            () => [ri(r, 2, 9), u * ri(r, 2, 9)],
            ([g, s]) => g * s <= (a.max ?? 9999) && (!a.t || a.t.includes(g) || a.t.includes(s / u)),
          )
        : a.big
          ? [a.big === 'both' ? ri(r, 12, 45) : ri(r, 3, 9), ri(r, 12, 48)]
          : smallN(r, a, a.max ?? 50),
      n = g * s,
      f = pick(
        r,
        GROUPS.filter((q) => (q.slim ?? 9999) >= s),
      ),
      o = { ...setup(r, f), g, s, n },
      k = a.big === 'both' ? 'total' : a.find && a.find !== 'any' ? a.find : pick(r, ['total', 'each', 'groups']),
      ans = { total: n, each: s, groups: g }[k],
      bar = (T, E, gv) => ({ k: 'bar', type: 'equal', total: T, each: E, g, gword: f.g, ...gv });
    return story(
      r,
      {
        ask: fill({ total: f.t, each: f.e, groups: f.q }[k], o),
        ans,
        ...(g > 12 ? { sum: [g, 'x', s] } : {}), // the steps show boxes, so help lines need the sum itself
        sit: 'groups',
        find: k,
        // more than 12 groups do not fit in a bar
        fit: g <= 12 && {
          b: {
            k: 'bar',
            type: 'equal',
            total: null,
            each: null,
            g: Math.min(g, 12),
            gword: f.g,
            ghide: true,
            chips: shuffleQ([k === 'total' ? '?' : n, k === 'each' ? '?' : s, k === 'groups' ? '?' : g]),
            hands: 'fit',
          },
          ans: { total: k === 'total' ? '?' : n, each: k === 'each' ? '?' : s, g: k === 'groups' ? '?' : g },
        },
        slips: [
          u && k === 'total' && slip('digit-only', n / u, `That is ${g} times ${s / u}. But it was ${u === 10 ? 'tens' : 'hundreds'}!`),
          u && k === 'total' && slip('extra-zero', n * 10),
          u && k !== 'total' && slip('extra-zero', k === 'each' ? s / 10 : g * 10),
          ...(k === 'total' ? mulSlips(g, s) : divSlips(n, k === 'each' ? g : s)),
        ],
        steps:
          g > 12
            ? bigMulSteps(g, s)
            : [
                {
                  say:
                    k === 'total' ? `${g} groups, and ${s} in each one.` : k === 'each' ? `Share ${n} between ${g}.` : `How many ${s}s fit in ${n}?`,
                  b: k === 'groups' ? { k: 'eq', t: `□ ${X} ${s} = ${n}` } : bar(k === 'total' ? '?' : n, k === 'each' ? '?' : s),
                },
                {
                  say: k === 'total' ? `${g} times ${s} is ${n}.` : `${n} divided by ${k === 'each' ? g : s} is ${ans}.`,
                  b: { ...bar(n, s), cap: k === 'total' ? `${g} ${X} ${s} = ${n}` : `${n} ${D} ${k === 'each' ? g : s} = ${ans}` },
                },
              ],
      },
      a,
      o,
    );
  },
});
const ROWS = [
  [
    'flower',
    '{A} plants {g} rows of flowers, with {s} in every row. How many flowers is that?',
    "{A}'s garden has {n} flowers in {g} equal rows. How many are in each row?",
    '{A} plants {n} flowers, {s} in every row. How many rows?',
  ],
  [
    'egg',
    'An egg box has {g} rows with {s} eggs in each. How many eggs fit in it?',
    'An egg box holds {n} eggs in {g} equal rows. How many eggs are in one row?',
    'An egg box holds {n} eggs. There are {s} in every row. How many rows?',
  ],
  [
    'cookie',
    "{A}'s cookie tray has {g} rows of {s}. How many cookies can {A} gobble?",
    '{A} puts {n} cookies on a tray in {g} equal rows. How many are in each row?',
    '{A} puts {n} cookies on a tray, {s} in every row. How many rows?',
  ],
  [
    'frog',
    '{g} rows of frogs march in a parade, {s} in every row. How many frogs march?',
    '{n} frogs march in {g} equal rows. How many frogs are in each row?',
    '{n} frogs march in a parade, {s} in every row. How many rows?',
  ],
  [
    'star',
    'A sticker page has {g} rows of {s} stars. How many stars is that?',
    'A sticker page has {n} stars in {g} equal rows. How many stars are in each row?',
    'A sticker page has {n} stars, {s} in every row. How many rows?',
  ],
  [
    'monster',
    'The burp show has {g} rows of {s} seats, and every seat is full. How many monsters are watching?',
    '{n} monsters watch the burp show in {g} equal rows. How many sit in each row?',
    '{n} monsters watch the burp show, {s} in every row. How many rows are full?',
  ],
];
def('story_array', {
  c: ['3.OA.A.3', '2.OA.C.4', '3.MD.C.7'],
  about: 'Rows and columns in a story.',
  args: {
    max: 'biggest total',
    find: 'total, each (in a row), rows or any',
    r: 'most rows',
    c: 'most in a row',
    t: 'tables to use',
    extra: NUMS.extra,
  },
  ex: [
    { r: 5, c: 5, find: 'total' },
    { max: 60, find: 'each' },
    { max: 60, find: 'rows' },
  ],
  run(r, a) {
    const [g, s] = until(
        r,
        () => [ri(r, 2, Math.min(10, a.r ?? 10)), ri(r, 2, Math.min(12, a.c ?? 10))],
        ([g, s]) => g * s <= (a.max ?? (a.r && a.c ? 120 : 40)) && (!a.t || a.t.includes(g) || a.t.includes(s)),
      ),
      n = g * s,
      [A, B] = names(r, 2, true),
      k = a.find === 'any' ? pick(r, ['total', 'each', 'rows']) : a.find || 'total',
      [x, ...T] = pick(r, ROWS),
      ans = { total: n, each: s, rows: g }[k],
      pic = { k: 'array', r: g, c: s, thing: x, nums: true };
    return story(
      r,
      {
        ask: fill(T[{ total: 0, each: 1, rows: 2 }[k]], { A, g, s, n }),
        ans,
        sit: 'array',
        find: k,
        slips: k === 'total' ? mulSlips(g, s) : divSlips(n, k === 'each' ? g : s),
        steps:
          k === 'rows'
            ? [
                { say: `One row of ${s} is out already. Keep going until all ${n} are out.`, b: { ...pic, shown: 1 } },
                { say: `${g} rows. That uses up all ${n}.`, b: pic },
              ]
            : [
                {
                  say: k === 'total' ? 'Draw one row at a time.' : `Deal them out into ${g} rows, one for you, one for you!`,
                  b: { ...pic, shown: 1 },
                },
                { say: k === 'total' ? `${g} rows of ${s} is ${n}.` : `${g} rows, and ${s} in each one.`, b: pic },
              ],
      },
      a,
      { A, B },
    );
  },
});
def('story_times', {
  c: ['4.OA.A.1', '4.OA.A.2'],
  about: 'So many times as long, as heavy, as loud.',
  args: { max: 'biggest number', find: 'big, small, times or any' },
  ex: [{ max: 60, find: 'big' }, { max: 100, find: 'small' }, { find: 'times' }],
  run(r, a) {
    const [x, k] = until(
        r,
        () => [ri(r, 3, 15), ri(r, 2, 9)],
        ([x, k]) => x * k <= (a.max ?? 90),
      ),
      n = x * k,
      f = a.find && a.find !== 'any' ? a.find : pick(r, ['big', 'small', 'times']),
      [A, B] = names(r, 2, true),
      [s, u, as] = pick(r, [
        [' tail', 'inches', 'long'],
        [' tongue', 'inches', 'long'],
        [' tower', 'blocks', 'tall'],
        [' sandwich', 'inches', 'long'],
      ]),
      P = `${A}'s${s}`,
      Q = `${B}'s`;
    const T = {
        big: `${P} is ${x} ${u} ${as}. ${Q} is ${k} times as ${as}. How ${as} is ${Q}?`,
        small: `${Q}${s} is ${n} ${u} ${as}. That is ${k} times as ${as} as ${A}'s. How ${as} is ${A}'s?`,
        times: `${P} is ${x} ${u} ${as}. ${Q} is ${n} ${u} ${as}. How many times as ${as} is ${Q}?`,
      }[f],
      ans = { big: n, small: x, times: k }[f],
      bar = (S, B2) => ({
        k: 'bar',
        type: 'times',
        rows: [
          { n: A, v: S },
          { n: B, v: B2, x: k },
        ],
      });
    return story(r, {
      ask: T,
      ans,
      sit: 'times',
      find: f,
      slips: {
        big: [slip('added-not-times', x + k, `${k} times as ${as} is not ${k} more.`), slip('one-group-less', n - x)],
        small: [slip('wrong-way', n * k, `${A}'s is the small one.`), slip('subtracted', n - k)],
        times: [slip('subtracted', n - x, 'That is how much more. How many times does it fit?'), slip('off-by-one', k + 1)],
      }[f],
      steps: [
        { say: `${B}'s is ${f === 'times' ? 'made of copies' : `${k} copies`} of ${A}'s.`, b: bar(f === 'small' ? '?' : x, f === 'big' ? '?' : n) },
        { say: { big: `${k} times ${x} is ${n}.`, small: `${n} divided by ${k} is ${x}.`, times: `${n} divided by ${x} is ${k}.` }[f], b: bar(x, n) },
      ],
    });
  },
});
def('story_left', {
  c: ['4.OA.A.3', '4.NBT.B.6'],
  about: 'Leftovers: what do they mean in this story?',
  args: { max: 'biggest number', ask: 'up (one more is needed), down (only full ones) or left (how many left over)' },
  ex: [
    { max: 50, ask: 'up' },
    { max: 50, ask: 'down' },
    { max: 80, ask: 'left' },
  ],
  run(r, a) {
    const k = a.ask || pick(r, ['up', 'down', 'left']),
      [s, q, m] = until(
        r,
        () => {
          const s = ri(r, 3, 9);
          return [s, ri(r, 2, 11), ri(r, 1, s - 1)];
        },
        ([s, q, m]) => s * q + m <= (a.max ?? 60),
      ),
      n = s * q + m,
      [A] = names(r, 1, true),
      T = {
        up: [
          `${n} monsters want to cross the lake. Each boat holds ${s}. How many boats do they need?`,
          `${n} socks must be washed. ${s} fit in the washer at a time. How many loads is that?`,
          `${n} frogs go to camp. ${s} sleep in each tent. How many tents do they need?`,
          `${A} wants to send ${n} rubber chickens. ${s} fit in a box. How many boxes does ${A} need?`,
          `${n} pigs wait for the elevator. ${s} fit in at a time. How many trips does it take?`,
        ],
        down: [
          `${A} has ${n} buttons. A silly coat needs ${s}. How many whole coats can ${A} make?`,
          `Eggs go in boxes of ${s}. There are ${n} eggs. How many boxes are full?`,
          `One dragon ride costs ${s} gems. ${A} has ${n} gems. How many rides can ${A} take?`,
          `A monster car needs ${s} wheels. ${A} has ${n} wheels. How many cars can ${A} finish?`,
        ],
        left: [
          `${A} shares ${n} cookies between ${s} monsters, the same for each. The dog gets what is left. How many cookies is that?`,
          `${n} bugs line up in rows of ${s}. How many bugs do not fit in a full row?`,
          `${A} cuts ${n} inches of ribbon into pieces of ${s} inches. How many inches are left over?`,
          `${A} packs ${n} rocks, ${s} in each bag. How many rocks do not go in a full bag?`,
        ],
      }[k],
      ans = { up: q + 1, down: q, left: m }[k],
      ask = pick(r, T);
    return story(r, {
      ask,
      ans,
      sit: 'left',
      find: k,
      slips: {
        up: [
          slip('ignored-left', q, `${m} would be left behind! They need one too.`),
          slip('same-number', m, 'Those are the leftovers. How many groups?'),
          slip('off-by-one', q + 2),
        ],
        down: [
          slip('ignored-left', q + 1, 'The last one is not full. Count only the full ones.'),
          slip('same-number', m, 'Those are the leftovers.'),
        ],
        left: [
          slip(
            'ignored-left',
            q,
            / shares /.test(ask) ? 'That is how many each one gets. What is left over?' : 'That is how many groups are full. What is left over?',
          ),
          slip('off-by-one', m + 1),
          slip('subtracted', s - m, 'That is how many are missing for one more.'),
        ],
      }[k],
      steps: [
        {
          say: `${q} groups of ${s} is ${q * s}. ${m} left over.`,
          b: q <= 12 && s <= 9 ? { k: 'groups', g: q, s, left: m, thing: 'cookie', box: 'plate' } : { k: 'eq', t: `${n} ${D} ${s} = ${q} R ${m}` },
        },
        {
          say: { up: `The ${m} left over need one more. So ${q + 1}.`, down: `Only full ones count. So ${q}.`, left: `${m} left over.` }[k],
          b: { k: 'eq', t: `${n} ${D} ${s} = ${q} R ${m}` },
        },
      ],
    });
  },
});
def('story_multi', {
  c: ['3.OA.D.8', '4.OA.A.3'],
  about: 'Two steps, with times or dividing in one of them.',
  args: { max: 'biggest number', big: 'true: two-digit groups, for grades 4 and 5, like 7 bags of 48', extra: NUMS.extra },
  ex: [{ max: 60 }, { max: 100 }, { max: 100, extra: true }, { big: true }],
  run(r, a) {
    const f = pick(
        r,
        MULTI.filter((q) => !a.big || !q.slim),
      ),
      m = a.max ?? (a.big ? 900 : 100),
      [g, s, b] = until(
        r,
        () => (a.big ? [ri(r, 3, 12), ri(r, 14, 68), ri(r, 13, 95)] : [ri(r, 2, 9), ri(r, 2, 10), ri(r, 2, 20)]),
        ([g, s, b]) => g * s + b <= m && g * s - b > 1 && s <= (f.slim ?? 99),
      ),
      [mid, n, op] = f.f(g, s, b),
      o = { ...setup(r, f), g, s, b, T: f.T?.(g, s, b), p: f.p?.(g, s, b) };
    const start = o.T ?? o.p;
    return story(
      r,
      {
        ask: fill(f.t, o),
        ans: n,
        sit: 'multi',
        find: op,
        slips: [
          mid !== n && slip('one-step', mid),
          op === '/'
            ? slip(
                'missed-one',
                Math.round(start / g) * g === start ? start / g : null,
                `You shared the ${start}. But first something else happens in the story.`,
              )
            : slip('added', g + s + b, 'It says that many in EACH. That is times.'),
          slip(
            'wrong-way',
            op === '+' ? g * s - b : op === '-' && start == null ? g * s + b : null,
            'Right idea, but check if some come or some go.',
          ),
          slip('off-by-one', n + 1),
          slip('off-by-one', n - 1),
        ],
        steps:
          op === '/'
            ? [
                {
                  say: o.T != null ? `First: ${o.T} take away ${b} is ${mid}.` : `First: ${o.p} plus ${b} is ${mid}.`,
                  b: o.T != null ? bar2(o.T, [mid, b], ['left', 'gone']) : bar2(mid, [o.p, b]),
                },
                { say: `Then share: ${mid} divided by ${g} is ${s}.`, b: { k: 'bar', type: 'equal', total: mid, each: s, g, gword: 'parts' } },
              ]
            : [
                { say: `First: ${g} times ${s} is ${mid}.`, b: { k: 'bar', type: 'equal', total: mid, each: s, g, gword: 'groups' } },
                {
                  say: `Then: ${o.T != null ? `${o.T} take away ${mid}` : `${mid} ${op === '+' ? 'plus' : 'take away'} ${b}`} is ${n}.`,
                  b: o.T != null ? bar2(o.T, [mid, n], ['spent', 'left']) : op === '+' ? bar2(n, [mid, b]) : bar2(mid, [n, b], ['left', 'gone']),
                },
              ],
      },
      a,
      o,
    );
  },
});

// ---------- stories about measuring ----------
const ONE_U = { centimeters: 'centimeter', inches: 'inch', feet: 'foot', meters: 'meter' };
def('story_length', {
  c: ['2.MD.B.5', '2.MD.A.4', '3.NBT.A.2'],
  about: 'Lengths: put together, cut off, or compare.',
  args: {
    max: 'biggest number',
    min: 'smallest whole length',
    unit: 'cm, in, ft or m',
    op: '+ or - (left out: mixed)',
    regroup: NUMS.regroup,
    extra: NUMS.extra,
  },
  ex: [{ max: 50 }, { max: 99, op: '+', regroup: true }],
  run(r, a) {
    const m = a.max ?? 60,
      u = { cm: 'centimeters', in: 'inches', ft: 'feet', m: 'meters' }[a.unit || pick(r, ['cm', 'in', 'ft'])],
      [n, x, y] = until(
        r,
        () => {
          const n = ri(r, a.min ?? Math.ceil(m / 3), m),
            x = ri(r, 3, n - 3);
          return [n, x, n - x];
        },
        ([, x, y]) => partsOk({ regroup: a.regroup }, x, y),
      ),
      [A, B] = names(r, 2, true),
      k = a.op ? pick(r, a.op === '+' ? [0, 5] : [1, 2, 3, 4, 6]) : ri(r, 0, 6),
      one = ONE_U[u],
      T = [
        [`${A}'s worm is ${x} ${u} long. ${B}'s worm is ${y} ${u} long. They lie down in one long line. How long is the line?`, n, 'join'],
        [`${A} has a ${n} ${one} ribbon. ${B} snips off ${x} ${u}. How long is it now?`, y, 'leave'],
        [`${A}'s tongue is ${n} ${u} long. ${B}'s tongue is ${x} ${u} long. How much longer is ${A}'s tongue?`, y, 'diff'],
        [`A snake was ${x} ${u} long. It grew! Now it is ${n} ${u} long. How much did it grow?`, y, 'diff'],
        [`${A}'s noodle is ${n} ${u} long. SLURP! ${x} ${u} are gone. How much noodle still hangs out?`, y, 'leave'],
        [`${A} digs a tunnel ${x} ${u} long, takes a nap, and digs ${y} ${u} more. How long is the tunnel?`, n, 'join'],
        [`${A} throws a stinky sock ${n} ${u}. ${B} throws one ${x} ${u}. How much farther does ${A}'s sock fly?`, y, 'diff'],
      ][k];
    return story(
      r,
      {
        ask: T[0],
        ans: T[1],
        unit: u,
        sit: 'length',
        find: T[2],
        slips: T[2] === 'join' ? addSlips(x, y) : subSlips(n, x),
        steps: [
          {
            say: T[2] === 'join' ? 'Two parts in one line.' : 'We know the long one and a part of it.',
            b:
              T[2] === 'join'
                ? bar2('?', [x, y])
                : T[2] === 'diff'
                  ? {
                      k: 'bar',
                      type: 'compare',
                      rows: [
                        { n: 'long', v: n },
                        { n: 'short', v: x },
                      ],
                      diff: '?',
                    }
                  : bar2(n, [x, '?']),
          },
          {
            say: T[2] === 'join' ? `${x} plus ${y} is ${n} ${u}.` : `${n} take away ${x} is ${y} ${u}.`,
            b: { k: 'eq', t: T[2] === 'join' ? `${x} + ${y} = ${n}` : `${n} ${M} ${x} = ${y}` },
          },
        ],
      },
      a,
      { A, B },
    );
  },
});
const SHOP = [
  ['a stinky sock', 1],
  ['a donut', 2],
  ['a balloon', 1],
  ['a whoopee cushion', 4],
  ['a rubber chicken', 6],
  ['a bag of slime', 3],
  ['a monster mask', 8],
];
// Whole dollars, two prices or one price and change. The bigger the money, the bigger the toys.
const TOYS = [
  'a rubber chicken',
  'a monster mask',
  'a singing fish',
  'a slime cannon',
  'a robot sock',
  'a jelly bed',
  'a pogo stick',
  'a burp machine',
  'a mud slide',
];
function dollarStory(r, a) {
  const [x, y, n] = join(r, { max: 50, ...a }),
    [A, B] = names(r, 2, true),
    [p, q] = shuffle(r, TOYS),
    $ = (v) => `€${commas(v)}`,
    cap = (t) => t[0].toUpperCase() + t.slice(1),
    k = ri(r, 0, 3),
    [t, ans, up, nm] = [
      [`${A} buys ${p} for ${$(x)} and ${q} for ${$(y)}. How many euros does ${A} pay?`, n, true, ['first', 'second']],
      [`${A} has ${$(n)}. ${cap(p)} costs ${$(x)}. How many euros are left?`, y, false, ['spent', 'left']],
      [`${cap(p)} costs ${$(n)}. ${A} has only ${$(x)}. How many more euros does ${A} need?`, y, false, ['has', 'needs']],
      [`${A} saves ${$(x)}. Then ${B} finds ${$(y)} under the couch. How many euros do they have together?`, n, true, [A, B]],
    ][k];
  return story(r, {
    ask: t,
    ans,
    unit: ans === 1 ? 'euro' : 'euros',
    sit: 'money',
    find: up ? 'join' : 'leave',
    fit: up ? fitParts('?', x, y, nm) : fitParts(n, x, '?', nm),
    slips: up ? addSlips(x, y) : subSlips(n, x),
    steps: [
      {
        say: up ? 'Two parts. Put the euros together.' : `${$(n)} is the whole. ${$(x)} is one part.`,
        b: bar2(up ? '?' : n, [x, up ? y : '?'], nm),
      },
      {
        say: up ? `${x} plus ${y} is ${n}.` : `${n} take away ${x} is ${y}.`,
        b: bar2(n, [x, y], nm, { cap: up ? `${$(x)} + ${$(y)} = ${$(n)}` : `${$(n)} ${M} ${$(x)} = ${$(y)}` }),
      },
    ],
  });
}
def('story_money', {
  c: ['2.MD.C.8', '4.MD.A.2', '5.NBT.B.7'],
  about: 'Buying silly things: how much in all, or how much is left.',
  args: {
    max: 'biggest amount in cents (in dollars when dollars is true)',
    cents: 'true: small prices in cents only',
    dollars: 'true: whole dollars only',
    regroup: NUMS.regroup,
  },
  ex: [{ cents: true, max: 100 }, { dollars: true, max: 100 }, { max: 2000 }],
  run(r, a) {
    if (a.dollars) return dollarStory(r, a);
    const [i, j] = shuffle(r, SHOP).slice(0, 2),
      [A] = names(r, 1, true),
      c = !!a.cents,
      st = 5,
      m = a.max ?? (c ? 100 : 2000),
      left = chance(r, 0.5);
    if (c) {
      const small = m <= 20, // pennies for the little ones, nickels and dimes later
        n = small ? ri(r, 4, m) : st * ri(r, 6, Math.floor(m / st)),
        x = small ? ri(r, 1, n - 1) : st * ri(r, 1, n / st - 1),
        y = n - x;
      return story(
        r,
        left
          ? {
              ask: `${A} has ${n} cents. ${i[0][0].toUpperCase() + i[0].slice(1)} costs ${x} cents. How many cents are left?`,
              ans: y,
              unit: 'cents',
              sit: 'money',
              find: 'leave',
              slips: subSlips(n, x),
              steps: [
                { say: `Start with ${n}. Spend ${x}.`, b: bar2(n, [x, '?'], ['spent', 'left']) },
                { say: `${y} cents left.`, b: bar2(n, [x, y], ['spent', 'left']) },
              ],
            }
          : {
              ask: `${A} buys ${i[0]} for ${x} cents and ${j[0]} for ${y} cents. How many cents is that?`,
              ans: n,
              unit: 'cents',
              sit: 'money',
              find: 'join',
              slips: addSlips(x, y),
              steps: [
                { say: 'Put both prices together.', b: bar2('?', [x, y]) },
                { say: `${n} cents.`, b: bar2(n, [x, y]) },
              ],
            },
      );
    }
    const p = i[1] * 100 + 5 * ri(r, 1, 19),
      q = j[1] * 100 + 5 * ri(r, 1, 19),
      t = p + q,
      pay = [500, 1000, 2000].find((v) => v > p) || 2000;
    return story(
      r,
      left
        ? {
            ask: `${A} buys ${i[0]} for ${moneyText(p)} and pays with ${moneyText(pay).replace('.00', '')}. How much change?`,
            type: 'money',
            ans: moneyText(pay - p),
            sit: 'money',
            find: 'leave',
            slips: [slip('kept-ten', moneyText(pay - p + 100)), slip('used-total', moneyText(p)), slip('added', moneyText(pay + p))],
            steps: [
              { say: `Count up from ${moneyText(p)}.`, b: { k: 'line', from: 0, to: pay, step: pay / 20, label: 5, marks: [p] } },
              { say: `The change is ${moneyText(pay - p)}.`, b: { k: 'eq', t: `${moneyText(pay)} ${M} ${moneyText(p)} = ${moneyText(pay - p)}` } },
            ],
          }
        : {
            ask: `${A} buys ${i[0]} for ${moneyText(p)} and ${j[0]} for ${moneyText(q)}. How much is that?`,
            type: 'money',
            ans: moneyText(t),
            sit: 'money',
            find: 'join',
            slips: [slip('forgot-ten', moneyText(t - 100)), slip('subtracted', p !== q ? moneyText(Math.abs(p - q)) : null)],
            steps: [
              { say: 'Euros with euros, cents with cents.', b: { k: 'eq', t: `${moneyText(p)} + ${moneyText(q)}` } },
              { say: `That is ${moneyText(t)}.`, b: { k: 'eq', t: `${moneyText(p)} + ${moneyText(q)} = ${moneyText(t)}` } },
            ],
          },
    );
  },
});
def('story_measure', {
  c: ['3.MD.A.2', '4.MD.A.2'],
  about: 'Grams, kilograms and liters in a story, with all four operations.',
  args: { op: '+, -, x or /', unit: 'g, kg or L', max: 'biggest number for + and -' },
  ex: [{ op: 'x' }, { op: '/' }, {}],
  run(r, a) {
    const op = a.op || pick(r, ['+', '-', 'x', '/']),
      u = a.unit || pick(r, ['kg', 'g', 'L']),
      U = { kg: 'kilograms', g: 'grams', L: 'liters' }[u],
      [A] = names(r, 1, true),
      W = pick(
        r,
        u === 'L'
          ? [
              ['slime juice', 'bucket'],
              ['mud soup', 'pot'],
              ['swamp water', 'jug'],
            ]
          : u === 'g'
            ? [
                ['cheese', 'box'],
                ['glitter', 'bag'],
                ['bird seed', 'cup'],
              ]
            : [
                ['cheese', 'box'],
                ['gravel', 'bag'],
                ['jelly beans', 'crate'],
              ],
      );
    let T, ans, sl, eq;
    if (op === 'x' || op === '/') {
      const g = ri(r, 2, 9),
        s = u === 'g' ? 10 * ri(r, 2, 9) : ri(r, 2, 10),
        n = g * s;
      T = fill(pick(r, WEIGH[op]), { A, U, W: W[0], box: W[1], g, s, n, boxes: some(g, W[1]) });
      ans = op === 'x' ? n : s;
      sl = op === 'x' ? mulSlips(g, s) : divSlips(n, g);
      eq = op === 'x' ? `${g} ${X} ${s} = ${n}` : `${n} ${D} ${g} = ${s}`;
    } else {
      const n = u === 'g' ? 10 * ri(r, 20, Math.max(25, Math.floor((a.max ?? 900) / 10))) : ri(r, 20, Math.max(25, a.max ?? 90)),
        x = u === 'g' ? 10 * ri(r, 3, n / 10 - 3) : ri(r, 3, n - 3),
        y = n - x;
      T = fill(pick(r, WEIGH[op]), { A, U, W: W[0], box: W[1], n, x, y });
      ans = op === '+' ? n : y;
      sl = op === '+' ? addSlips(x, y) : subSlips(n, x);
      eq = op === '+' ? `${x} + ${y} = ${n}` : `${n} ${M} ${x} = ${y}`;
    }
    return story(r, {
      ask: T,
      ans,
      unit: u,
      sit: 'measure',
      find: op,
      slips: sl,
      steps: [
        {
          say: { '+': 'Two parts go together.', '-': 'Some of it goes away.', x: 'The same amount, again and again.', '/': 'Share it evenly.' }[op],
          b: { k: 'eq', t: eq.replace(/= .*/, '= □') },
        },
        { say: `The answer is ${ans} ${U}.`, b: { k: 'eq', t: eq } },
      ],
    });
  },
});
// Two floors that touch: the longer one is the sum, so it is one cut away from an L or a long rectangle.
function twoFloors(r, a) {
  const m = a.max ?? 9,
    h = ri(r, 3, Math.min(9, m)),
    [w, v] = until(
      r,
      () => [ri(r, 2, m), ri(r, 2, m)],
      ([x, y]) => x !== y && x + y <= 12,
    ),
    [A, B] = names(r, 2, true),
    n = (w + v) * h,
    tiles = { k: 'array', as: 'tiles', r: h, c: w + v, cutc: w };
  return story(r, {
    ask: pick(r, [
      `${A}'s mud pit is ${w} meters by ${h} meters. ${B} digs another one right next to it, ${v} meters by ${h} meters. How many square meters of mud is that in all?`,
      `A room has two rugs, side by side. One is ${w} meters by ${h} meters, the other is ${v} meters by ${h} meters. How many square meters do they cover?`,
      `${A} paints a wall that is ${w} meters wide and ${h} meters tall. ${B} paints the next one, ${v} meters wide and ${h} meters tall. How many square meters get painted?`,
    ]),
    ans: n,
    unit: 'square meters',
    sit: 'two-areas',
    find: 'area',
    slips: [
      slip('one-step', w * h, 'That is just the first one. Now add the other one.'),
      slip('one-step', v * h, 'That is just the second one. Now add the first one.'),
      slip('half-around', w + v + h, 'Those are the sides added up. Area is rows times columns.'),
    ],
    steps: [
      { say: `First each one: ${w} times ${h} is ${w * h}, and ${v} times ${h} is ${v * h}.`, b: tiles },
      { say: `Then together: ${w * h} plus ${v * h} is ${n}.`, b: { k: 'eq', t: `${w * h} + ${v * h} = ${n}` } },
    ],
  });
}
def('story_area', {
  c: ['4.MD.A.3', '3.MD.C.7', '3.MD.D.8'],
  about: 'Fences and floors: area or perimeter in a story.',
  args: { of: 'area, perimeter, any or two (two rectangles side by side)', max: 'longest side', min: 'shortest side' },
  ex: [{}, { of: 'two', max: 8 }, { of: 'area', min: 12, max: 40 }],
  run(r, a) {
    if (a.of === 'two') return twoFloors(r, a);
    const w = ri(r, a.min ?? 3, a.max ?? 10),
      h = ri(r, a.min ?? 2, a.max ?? 10),
      big = Math.max(w, h) > 12,
      [A] = names(r, 1, true),
      ar = a.of === 'area' || (a.of !== 'perimeter' && chance(r, 0.5)),
      P = 2 * (w + h),
      T = ar
        ? pick(r, [
            `${A}'s mud pit is ${w} meters long and ${h} meters wide. How many square meters of mud is that?`,
            `${A} covers a floor with tiles that are one square meter. The floor is ${w} meters by ${h} meters. How many tiles?`,
            `${A} paints a wall green. It is ${w} meters wide and ${h} meters tall. How many square meters get painted?`,
            `A giant pancake is ${w} meters by ${h} meters. How many square meters of pancake is that?`,
          ])
        : pick(r, [
            `${A} puts a fence all around a mud pit. It is ${w} meters long and ${h} meters wide. How many meters of fence?`,
            `A bug walks all the way around a rug that is ${w} meters long and ${h} meters wide. How many meters does it walk?`,
            `${A} puts lights around the edge of a stage. It is ${w} meters by ${h} meters. How many meters of lights?`,
            `A pig runs once around its pen. The pen is ${w} meters long and ${h} meters wide. How many meters is that?`,
          ]);
    return story(r, {
      ask: T,
      ans: ar ? w * h : P,
      unit: ar ? 'square meters' : 'meters',
      sit: 'area',
      find: ar ? 'area' : 'perimeter',
      slips: ar
        ? [slip('area-perimeter', P), slip('half-around', w + h, 'That is just two sides added.')]
        : [slip('area-perimeter', w * h), slip('half-around', w + h)],
      steps: [
        {
          say: ar ? 'Covering the inside is area.' : 'Going around the edge is perimeter.',
          b: big
            ? { k: 'array', as: 'area', rows: ar ? split(h) : [h], cols: ar ? split(w) : [w], hide: true }
            : { k: 'array', as: 'tiles', r: h, c: w, blankin: !ar, sides: [`${w} m`, `${h} m`] },
        },
        {
          say: ar ? `${w} times ${h} is ${w * h}.` : `${w}, ${h}, ${w} and ${h} is ${P}.`,
          b: { k: 'eq', t: ar ? `${w} ${X} ${h} = ${w * h}` : `${w} + ${h} + ${w} + ${h} = ${P}` },
        },
      ],
    });
  },
});
def('story_volume', {
  c: ['5.MD.C.5'],
  about: 'Packing boxes: volume in a story.',
  args: { max: 'longest side' },
  ex: [{}],
  run(r, a) {
    const m = a.max ?? 8,
      l = ri(r, 3, m),
      w = ri(r, 2, m),
      h = ri(r, 2, 6),
      [A] = names(r, 1, true),
      n = l * w * h,
      ask = pick(r, [
        `${A} fills a box with cheese cubes. ${l} fit along the long side, ${w} along the short side, and it is ${h} layers tall. How many cubes?`,
        `A box of gum is ${l} cubes long, ${w} cubes wide and ${h} cubes tall. How many cubes of gum can ${A} chew?`,
        `${A}'s fish tank is ${l} feet long, ${w} feet wide and ${h} feet tall. How many cubic feet of slime does it hold?`,
        `${A} builds a wall of sugar cubes, ${l} long, ${w} deep and ${h} high. How many cubes does the mouse get to eat?`,
      ]),
      feet = /cubic feet/.test(ask);
    return story(r, {
      ask,
      ans: n,
      unit: feet ? 'cubic feet' : 'cubes',
      sit: 'volume',
      find: 'volume',
      slips: [slip('one-layer', l * w), slip('added-sides', l + w + h), slip('one-group-less', n - l * w, 'One layer got left out.')],
      steps: [
        { say: `One layer is ${l} times ${w}: ${l * w}.`, b: { k: 'cubes', l, w, h, shown: 1, open: true } },
        { say: `${h} layers of ${l * w} is ${n}.`, b: { k: 'cubes', l, w, h, lab: true, ...(feet ? { unit: 'ft' } : {}) } },
      ],
    });
  },
});

// ---------- stories with fractions and decimals ----------
const F = (n, d) => (n % d === 0 ? n / d : `${n}/${d}`);
def('story_frac', {
  c: ['4.NF.B.3', '5.NF.A.2'],
  about: 'Adding and taking away fractions in a story.',
  args: { op: '+ or -', unlike: 'true: different bottoms', d: 'bottoms to use' },
  ex: [{ op: '+' }, { op: '-', unlike: true }],
  run(r, a) {
    const l = a.d || (a.unlike ? [2, 3, 4, 6, 8] : [4, 5, 6, 8, 10]),
      op = a.op || pick(r, ['+', '-']),
      [n1, d1, n2, d2] = until(
        r,
        () => {
          const d1 = pick(r, l),
            d2 = a.unlike ? pick(r, l) : d1;
          return [ri(r, 1, d1 - 1), d1, ri(r, 1, d2 - 1), d2];
        },
        ([n1, d1, n2, d2]) =>
          (a.unlike ? d1 !== d2 && gcd(n1, d1) === 1 && gcd(n2, d2) === 1 : true) &&
          lcm(d1, d2) <= 24 &&
          (op === '+' ? n1 / d1 + n2 / d2 <= 1 : n1 / d1 > n2 / d2),
      ),
      L = lcm(d1, d2),
      p = (n1 * L) / d1,
      q = (n2 * L) / d2,
      n = op === '+' ? p + q : p - q,
      [A, B] = names(r, 2, true),
      T = fill(pick(r, FRACS[op]), { A, B, p: `${n1}/${d1}`, q: `${n2}/${d2}` });
    return story(r, {
      ask: T,
      type: 'frac',
      ans: F(n, L),
      sit: 'frac',
      find: op,
      slips: [
        slip('tops-and-bottoms', op === '+' ? `${n1 + n2}/${d1 + d2}` : d1 !== d2 && n1 !== n2 ? `${Math.abs(n1 - n2)}/${Math.abs(d1 - d2)}` : null),
        a.unlike &&
          slip('top-only', op === '+' ? `${n1 + n2}/${L}` : `${Math.abs(n1 - n2)}/${L}`, 'You changed the bottoms. The tops must change too.'),
        slip(op === '+' ? 'subtracted' : 'added', op === '+' ? (p !== q ? `${Math.abs(p - q)}/${L}` : null) : `${p + q}/${L}`),
      ],
      steps: [
        {
          say: a.unlike ? `Cut the pieces the same: ${parts(L)}.` : `They are all ${parts(L)}.`,
          b: {
            k: 'fbar',
            bars: [
              { n: p, d: L },
              { n: q, d: L, c: 'pink' },
            ],
          },
        },
        {
          say: `${p} ${op === '+' ? 'plus' : 'take away'} ${q} is ${n}. ${fracWord(n, L)}.`,
          b: {
            k: 'fbar',
            bars: [op === '+' ? { n, d: L, segs: [p, q] } : { n: p, d: L, cross: q }],
            cap: `${p}/${L} ${op === '+' ? '+' : M} ${q}/${L} = ${n}/${L}`,
          },
        },
      ],
    });
  },
});
def('story_frac_mul', {
  c: ['4.NF.B.4', '5.NF.B.6'],
  about: 'So many times a fraction, or a fraction of something.',
  args: { form: 'copies (5 × 2/3) or of (2/3 of 12) or piece (a fraction of a fraction)' },
  ex: [{ form: 'copies' }, { form: 'of' }, { form: 'piece' }],
  run(r, a) {
    const f = a.form || pick(r, ['copies', 'of']),
      [A] = names(r, 1, true),
      d = pick(r, [2, 3, 4, 5, 6, 8]),
      n = ri(r, 1, d - 1);
    if (f === 'copies') {
      const k = ri(r, 2, 6),
        N = k * n;
      const [t, unit] = pick(r, COPIES);
      return story(r, {
        ask: fill(t, { A, f: `${n}/${d}`, k }),
        type: 'frac',
        ans: F(N, d),
        unit,
        sit: 'fracmul',
        find: f,
        slips: [
          slip('tops-and-bottoms', `${N}/${k * d}`, 'The pieces do not get smaller. There are just more of them.'),
          slip('added-not-times', `${k + n}/${d}`),
        ],
        steps: [
          { say: `${k} copies of ${fracWord(n, d)}.`, b: { k: 'fbar', bars: Array.from({ length: Math.min(5, k) }, () => ({ n, d })) } },
          { say: `${N} ${parts(d, N)}.`, b: N <= d * 4 ? { k: 'fbar', bars: [{ n: N, d }] } : { k: 'eq', t: `${k} ${X} ${n}/${d} = ${N}/${d}` } },
        ],
      });
    }
    if (f === 'piece') {
      const e = pick(r, [2, 3, 4, 5]),
        m = ri(r, 1, e - 1);
      return story(r, {
        ask: fill(pick(r, PIECE), { A, p: `${n}/${d}`, q: `${m}/${e}` }),
        type: 'frac',
        ans: `${n * m}/${d * e}`,
        sit: 'fracmul',
        find: f,
        slips: [
          slip('tops-and-bottoms', `${n + m}/${d + e}`, 'This is a piece OF a piece. That is times.'),
          slip('same-number', `${m}/${e}`, 'That is a part of a part. How much of the whole thing is it?'),
        ],
        steps: [
          {
            say: `${n}/${d} this way, and ${m}/${e} of it that way.`.replace(`${n}/${d}`, fracWord(n, d)).replace(`${m}/${e}`, fracWord(m, e)),
            b: { k: 'array', as: 'frac', rows: [m, e], cols: [n, d] },
          },
          {
            say: `${n * m} little boxes out of ${d * e}.`,
            b: { k: 'array', as: 'frac', rows: [m, e], cols: [n, d], cap: `${m}/${e} ${X} ${n}/${d} = ${n * m}/${d * e}` },
          },
        ],
      });
    }
    const q = ri(r, 2, 8),
      N = d * q,
      f1 = pick(r, SOME),
      o = setup(r, f1);
    return story(r, {
      ask: fill(f1.t, { ...o, A, N, f: `${n}/${d}` }),
      type: 'int',
      ans: n * q,
      sit: 'fracmul',
      find: f,
      slips: [
        n > 1 && slip('one-step', q, `That is one ${parts(d, 1)}. We want ${n}.`),
        slip('count-white', N - n * q, 'Those are all the other ones.'),
        slip('subtracted', N - n),
      ],
      steps: [
        { say: `Share ${N} into ${d} parts. ${q} in each.`, b: { k: 'bar', type: 'equal', total: N, each: q, g: d, gword: 'parts' } },
        {
          say: `Take ${n} part${n > 1 ? 's' : ''}: ${n * q}.`,
          b: { k: 'bar', type: 'equal', total: N, each: q, g: d, gword: 'parts', cap: `${n} ${X} ${q} = ${n * q}` },
        },
      ],
    });
  },
});
def('story_frac_div', {
  c: ['5.NF.B.7', '5.NF.B.3'],
  about: 'Dividing with one-piece fractions in a story.',
  args: { form: 'whole (how many 1/4 cups in 3 cups) or unit (share 1/3 between 4)' },
  ex: [{ form: 'whole' }, { form: 'unit' }],
  run(r, a) {
    const f = a.form || pick(r, ['whole', 'unit']),
      d = ri(r, 2, 6),
      k = ri(r, 2, 6),
      [A] = names(r, 1, true),
      [scoop, one, many] = pick(r, SCOOPS);
    return story(
      r,
      f === 'whole'
        ? {
            ask: fill(scoop, { A, k, f: `1/${d}` }),
            ans: k * d,
            type: 'int',
            sit: 'fracdiv',
            find: f,
            slips: [
              slip('flip-frac', `${k}/${d}`, `Tiny pieces, so there are lots of ${many}!`),
              slip('added', k + d),
              slip('one-step', d, `That is just one ${one}. How many are there?`),
            ],
            steps: [
              { say: `One ${one} is enough for ${d} ${many}.`, b: { k: 'fbar', bars: [{ n: d, d }], nolab: true } },
              { say: `There are ${k}. ${k} times ${d} is ${k * d} ${many}!`, b: { k: 'eq', t: `${k} ${D} 1/${d} = ${k * d}` } },
            ],
          }
        : {
            ask: fill(pick(r, SPLIT), { A, k, f: `1/${d}` }),
            type: 'frac',
            ans: `1/${d * k}`,
            sit: 'fracdiv',
            find: f,
            slips: [slip('flip-frac', `${k}/${d}`, 'Each piece is tiny, smaller than what we started with.'), slip('added', `1/${d + k}`)],
            steps: [
              { say: `Cut that ${parts(d, 1)} into ${k}.`, b: { k: 'array', as: 'frac', rows: [1, k], cols: [1, d] } },
              { say: `Each piece is ${fracWord(1, d * k)}.`, b: { k: 'eq', t: `1/${d} ${D} ${k} = 1/${d * k}` } },
            ],
          },
    );
  },
});
// The whole work of a decimal story. Times and sharing are done in tenths, then the tenths go back to wholes.
function decSteps(op, { x, y, hi, lo, k, n, ans, eq }) {
  const T = (v) => Math.round(v * 10),
    start = { k: 'eq', t: `${eq} = □` };
  if (op === '+' || op === '-') {
    const [a, b] = op === '+' ? [x, y] : [hi, lo];
    return [
      {
        say: `${op === '+' ? 'Put them together' : 'Take the small one away from the big one'}. ${eq.replace('+', 'and').replace(M, 'take away')}.`,
        b: start,
      },
      { say: 'Dot under dot, so tenths are under tenths. Start with the tenths.', b: { k: 'column', op, a, b, step: 0 } },
      { say: `The answer is ${ans}.`, b: { k: 'column', op, a, b } },
    ];
  }
  if (op === 'x')
    return [
      { say: `The same ${x}, again and again: ${k} groups of ${x}.`, b: start },
      {
        say: `${x} is ${T(x)} tenths. ${k} times ${T(x)} tenths is ${k * T(x)} tenths.`,
        b: { k: 'eq', lines: [`${x} = ${T(x)}/10`, `${k} ${X} ${T(x)} = ${k * T(x)}`] },
      },
      { say: `${k * T(x)} tenths is ${ans}.`, b: { k: 'eq', lines: [`${k * T(x)}/10 = ${ans}`, `${eq} = ${ans}`] } },
    ];
  return [
    { say: `Share ${n} evenly between ${k}.`, b: start },
    {
      say: `${n} is ${T(n)} tenths. ${T(n)} tenths shared by ${k} is ${T(x)} tenths.`,
      b: { k: 'eq', lines: [`${n} = ${T(n)}/10`, `${T(n)} ${D} ${k} = ${T(x)}`] },
    },
    { say: `${T(x)} tenths is ${x}. Check it: ${k} times ${x} is ${n}.`, b: { k: 'eq', lines: [`${eq} = ${x}`, `${k} ${X} ${x} = ${n}`] } },
  ];
}
// 2.3 × 1.4 and 4.8 ÷ 0.6 in a story: a dot on both sides.
function bothDots(r, op, A) {
  const x = rnd(op === 'x' ? ri(r, 11, 49) / 10 : ri(r, 2, 9) / 10),
    y = op === 'x' ? rnd(pick(r, [12, 13, 14, 18, 21, 22, 23, 24, 28, 31, 32]) / 10) : ri(r, 3, 12),
    T = (v) => Math.round(v * 10),
    n = rnd(x * y),
    ask = (l, o) => fill(pick(r, l), { A, ...o });
  if (op === 'x' && !(T(x) % 5)) return bothDots(r, op, A); // no 2.0, and no 2.5 that could round both ways
  if (op === 'x')
    return {
      ask: ask(DECS.xx, { x: String(x), y: String(y) }),
      ans: n,
      find: 'area',
      slips: [slip('point-slide', rnd(n * 10)), slip('point-slide', rnd(n / 10, 4)), slip('added-not-times', rnd(x + y))],
      steps: [
        {
          say: `Guess first. ${x} is about ${Math.round(x)} and ${y} is about ${Math.round(y)}, so around ${Math.round(x) * Math.round(y)}.`,
          b: { k: 'eq', t: `${Math.round(x)} ${X} ${Math.round(y)} = ${Math.round(x) * Math.round(y)}` },
        },
        { say: `Hide the dots. ${T(x)} times ${T(y)} is ${commas(T(x) * T(y))}.`, b: { k: 'column', op: 'x', a: T(x), b: T(y) } },
        { say: `Tenths times tenths makes hundredths. So it is ${n}, close to the guess.`, b: { k: 'eq', t: `${x} ${X} ${y} = ${n}` } },
      ],
    };
  return {
    ask: ask(DECS['//'], { x: String(x), n: String(n) }),
    ans: y,
    find: 'fit',
    slips: [
      slip('point-slide', rnd(y / 10)),
      slip('point-slide', y * 10),
      slip('wrong-way', rnd(n * x), 'That is times. We ask how many small ones fit.'),
    ],
    steps: [
      { say: `How many times does ${x} fit in ${n}?`, b: { k: 'eq', t: `${n} ${D} ${x} = □` } },
      {
        say: `Count both in tenths. ${n} is ${T(n)} tenths, and ${x} is ${T(x)} tenths.`,
        b: {
          k: 'table',
          head: ['number', 'tenths'],
          rows: [
            [String(n), T(n)],
            [String(x), T(x)],
          ],
        },
      },
      {
        say: `${T(n)} divided by ${T(x)} is ${y}. So ${y} of them fit.`,
        b: { k: 'eq', lines: [`${T(n)} ${D} ${T(x)} = ${y}`, `${n} ${D} ${x} = ${y}`] },
      },
    ],
  };
}
def('story_dec', {
  c: ['5.NBT.B.7', '4.MD.A.2'],
  about: 'Decimals in a story.',
  args: { op: '+, -, x or /', both: 'true, for x and /: a dot on both sides (2.3 × 1.4, 4.8 ÷ 0.6)' },
  ex: [{ op: '+' }, { op: 'x' }, { op: 'x', both: true }, { op: '/', both: true }],
  run(r, a) {
    const op = a.op || pick(r, ['+', '-', 'x', '/']),
      [A, B] = names(r, 2, true),
      two = a.both && /[x/]/.test(op) && bothDots(r, op, A);
    if (two) return story(r, { type: 'dec', sit: 'dec', ...two });
    const [x, y] = until(
        r,
        () => [rnd(ri(r, 11, 95) / 10), rnd(ri(r, 11, 95) / 10)],
        ([p, q]) => p !== q && (p % 1 || q % 1),
      ),
      k = ri(r, 2, 6),
      hi = Math.max(x, y),
      lo = Math.min(x, y);
    const n = op === '/' ? rnd(x * k) : 0,
      T = fill(pick(r, DECS[op]), { A, B, x: String(x), y: String(y), hi: String(hi), lo: String(lo), n: String(n), k });
    const [ans, eq, bad] = {
      '+': () => [rnd(x + y), `${x} + ${y}`, [slip('forgot-ten', rnd(x + y - 1)), slip('point-slide', rnd((x + y) * 10))]],
      '-': () => [rnd(hi - lo), `${hi} ${M} ${lo}`, [slip('added', rnd(hi + lo)), slip('kept-ten', rnd(hi - lo + 1))]],
      x: () => [rnd(x * k), `${k} ${X} ${x}`, [slip('added-not-times', rnd(x + k)), slip('point-slide', rnd(x * k * 10))]],
      '/': () => [x, `${n} ${D} ${k}`, [slip('point-slide', rnd(x * 10)), slip('subtracted', rnd(n - k))]],
    }[op]();
    return story(r, { ask: T, type: 'dec', ans, sit: 'dec', find: op, slips: bad, steps: decSteps(op, { x, y, hi, lo, k, n, ans, eq }) });
  },
});
const TIMES = [
  ['The monster cartoon starts at {s} and lasts {d}.', 'When is it over?'],
  ['{A} starts to dig a hole at {s}. It takes {d}.', 'When is the hole done?'],
  ['Mud soup goes in the oven at {s}. It has to cook for {d}.', 'When is it ready?'],
  ['{A} falls asleep at {s} and snores for {d}.', 'When does {A} wake up?'],
];
def('story_time', {
  c: ['3.MD.A.1', '4.MD.A.2', '2.MD.C.7'],
  about: 'When is it over, or how long did it take?',
  args: { max: 'longest in minutes', step: '1, 5, 15 or 30', cross: 'true: past the hour, false: never', find: 'end or long' },
  ex: [
    { max: 30, cross: false },
    { max: 50, cross: true, find: 'long' },
  ],
  run(r, a) {
    const long = a.find === 'long' || (a.find !== 'end' && chance(r, 0.4)),
      p = GENS[long ? 'time_between' : 'time_later'].run(r, { max: a.max, step: a.step, ...(a.cross != null ? { cross: a.cross } : {}) });
    if (long) return story(r, { ...p, sit: 'time', find: 'long' });
    const m = /starts at (\S+) and plays for (.+)\. When/.exec(p.ask),
      [A] = names(r, 1, true),
      [t, q] = pick(r, TIMES),
      o = { s: m[1], d: m[2], A };
    return story(r, { ...p, ask: fill(`${t} ${q}`, o), sit: 'time', find: 'end' });
  },
});
// The cards in the wrong places: a part on top, or the bars mixed up.
function fitSlips({ b, ans }) {
  if (b.type === 'parts') {
    const [p, q] = ans.parts || ans.sorted.map((v) => (v === '?' ? v : +v));
    return [
      {
        ...slip('used-total', { any: [p, q].map((v) => ({ total: v })) }, 'That is only a part. The top bar is for all of them together.'),
        show: { total: p, parts: [ans.total, q] },
      },
      ans.parts && slip('wrong-way', { total: ans.total, parts: [q, p] }, 'Those two swapped seats. Look at the words under the bar.'),
    ];
  }
  if (b.type === 'compare') {
    const [x, y] = ans.rows;
    return [
      slip('wrong-way', { rows: [y, x] }, 'Those two swapped rows. Look at the names.'),
      slip('wrong-place', { any: [{ rows: [ans.diff, y] }, { rows: [x, ans.diff] }] }, 'One of those is how many more or fewer. It goes in the gap.'),
    ];
  }
  return [
    slip('used-total', { any: [{ each: ans.total }, { g: ans.total }] }, 'That is all of them together. It goes on the whole bar.'),
    slip('wrong-place', { total: ans.total, each: ans.g, g: ans.each }, 'How many groups, and how many in one group? Those two swapped.'),
  ];
}
def('story_fit', {
  c: ['1.OA.A.1', '2.OA.A.1', '3.OA.A.3'],
  about: 'Put the numbers of the story into the bar model. The answer is the picture, not the number.',
  args: {
    max: 'biggest number',
    min: 'smallest (not for compare)',
    kind: 'join, leave, parts, compare, groups or any',
    find: 'same as in those stories',
    ...NUMS,
  },
  ex: [{ max: 20 }, { max: 100, kind: 'compare' }, { kind: 'groups' }],
  run(r, a) {
    const k = a.kind && a.kind !== 'any' ? a.kind : pick(r, ['join', 'leave', 'parts', 'compare']),
      p = GENS[`story_${k}`].run(r, {
        ...Object.fromEntries(
          Object.keys(NUMS)
            .filter((q) => a[q] != null)
            .map((q) => [q, a[q]]),
        ),
        max: a.max ?? 20,
        ...(a.min != null ? { min: a.min } : {}),
        find: a.find || (k === 'compare' || k === 'groups' ? 'any' : undefined),
      });
    return {
      story: true,
      ask: p.ask,
      mode: 'build',
      b: p.fit.b,
      ans: p.fit.ans,
      sit: p.sit,
      find: p.find,
      slips: fitSlips(p.fit),
      steps: p.steps.slice(0, 1).map((s) => ({ ...s, say: k === 'compare' ? 'The one with more has the longer bar.' : s.say })),
    };
  },
});
