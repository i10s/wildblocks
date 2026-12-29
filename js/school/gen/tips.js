// gen/tips.js: what the Professor says about a wrong answer. Every line uses the numbers of this problem,
// and it is only said when it is true: no new ten where there is none, no "take away" in a sharing problem.
import { SLIPS, toNum, commas, word, parts, cash, plural } from './kit.js';

// ---------- what kind of problem is this? ----------
const NUM = '((?:\\d+ )?\\d+\\/\\d+|[€$]?\\d[\\d,]*(?:\\.\\d+)?¢?)',
  OPS = { '+': '+', '−': '-', '-': '-', '×': 'x', x: 'x', '÷': '/', '/': '/' };
const val = (t) => toNum(String(t).trim());
const reFull = new RegExp(`^${NUM} ([+−×÷]) ${NUM} = \\?$`),
  reSum = new RegExp(`(?<![\\d+−×÷] ?)${NUM} ([+−×÷]) ${NUM} = ${NUM}(?! ?[\\d+−×÷])`),
  reSaid = new RegExp(`${NUM} (and|plus|take away|minus|times|divided by) ${NUM} is ${NUM}(?=[ .!]|$)`),
  SAID = { and: '+', plus: '+', 'take away': '-', minus: '-', times: 'x', 'divided by': '/' };
const reHole = new RegExp(`^(${NUM}|\\?) ([+−×÷]) (${NUM}|\\?) = (${NUM}|\\?)$`);
const textOf = (b) => (b ? [b.cap, b.t, ...(Array.isArray(b.lines) ? b.lines : [])].filter((t) => typeof t === 'string') : []);

// Questions in words: 4 rows of 2, 8 is 1 and ?
const ASKED = {
  bond_missing: (p) => part(nums(p.ask)),
  teen_build: (p) => (/\?/.test(p.ask) ? part(nums(p.ask)) : null),
  add_flip: (p) => {
    const [a, b, c] = nums(p.ask);
    return part([a + b, c]);
  },
  balance_eq: (p) => {
    const l = p.ask.split('='),
      [w, k] = /\?/.test(l[0]) ? [l[1], l[0]] : l;
    return part([/[−-]/.test(w) ? nums(w)[0] - nums(w)[1] : nums(w).reduce((a, b) => a + b, 0), nums(k)[0]]);
  },
  // the two big ones first, then the small one is easy to count on
  story_three: (p) => {
    const [a, b, c] = nums(p.ask).sort((x, y) => y - x);
    return { k: 'put', a: a + b, b: c, c: a + b + c, op: '+' };
  },
  array_total: (p) => rowsOf(nums(p.ask)),
  group_fact: (p) => ({ k: 'fit', W: nums(p.ask)[0], K: nums(p.ask)[1], a: nums(p.ask)[0], b: nums(p.ask)[1], c: val(p.ans) }),
  factor_pair: (p) => factor(nums(p.ask)),
  mul_flip: (p) => {
    const [a, b, c] = nums(p.ask);
    return factor([a * b, c]);
  },
  story_array(p) {
    if (p.find === 'total') return rowsOf(nums(p.steps.at(-1).say));
    const l = nums(p.ask).filter((v) => v !== p.extra),
      [W, K] = [Math.max(...l), Math.min(...l)];
    return { k: p.find === 'each' ? 'share' : 'fit', W, K, a: W, b: K, c: W / K, op: '/' };
  },
};
const part = ([W, K]) => ({ k: 'part', W, K, a: K, b: W - K, c: W, op: '+' });
const factor = ([W, K]) => ({ k: 'factor', W, K, a: K, b: W / K, c: W, op: 'x' });
const rowsOf = ([a, b]) => ({ k: 'times', a, b, c: a * b, op: 'x', word: 'row' });

// a op b = c, found in the question or in the worked steps
function sumOf(p) {
  if (p.sum) {
    const [a, op, b] = p.sum;
    return { a, b, op, c: { '+': a + b, '-': a - b, x: a * b, '/': a / b }[op] };
  }
  const q = ASKED[p.gen]?.(p);
  if (q) return q;
  const m = reFull.exec(p.ask || '');
  if (m) return { a: val(m[1]), op: OPS[m[2]], b: val(m[3]), c: val(p.ans), A: m[1], B: m[3], bare: true };
  for (const s of [...p.steps].reverse()) {
    const B = s.b;
    if (B?.k === 'bar' && B.type === 'parts' && B.parts?.length === 2 && [B.total, ...B.parts].every((v) => typeof v === 'number')) {
      const [x, y] = B.parts,
        ans = val(p.ans);
      return near(ans, B.total) || !p.sit
        ? { a: x, op: '+', b: y, c: B.total }
        : { a: B.total, op: '-', b: near(ans, x) ? y : x, c: near(ans, x) ? x : y };
    }
    if (B?.k === 'column' && B.c == null && B.step == null && !B.hands) {
      const c = { '+': B.a + B.b, '-': B.a - B.b, x: B.a * B.b, '/': B.a / B.b }[B.op];
      if (near(c, val(p.ans))) return { a: B.a, op: B.op, b: B.b, c };
    }
    for (const t of [...textOf(s.b), s.say || '']) {
      const e = reSum.exec(t),
        w = !e && reSaid.exec(t),
        q = e || w;
      if (q) return { a: val(q[1]), op: e ? OPS[q[2]] : SAID[q[2]], b: val(q[3]), c: val(q[4]), A: q[1], B: q[3] };
    }
  }
  return null;
}
// put: two parts, we want all. part: we know all and one part. take: some go away. gap: how far apart.
// times: a groups of b. share: W into k groups. fit: W, s in each group. factor: k times what is W.
const STORY = {
  'join/result': 'put',
  'join/change': 'part',
  'join/start': 'part',
  'leave/result': 'take',
  'leave/change': 'part',
  'leave/start': 'put',
  'parts/whole': 'put',
  'parts/part': 'part',
  'compare/diff': 'gap',
  'compare/big': 'put',
  'compare/small': 'take',
  'three/whole': 'put',
  'groups/total': 'times',
  'groups/each': 'share',
  'groups/groups': 'fit',
  'array/total': 'times',
  'array/each': 'share',
  'array/rows': 'fit',
  'length/join': 'put',
  'length/leave': 'take',
  'length/diff': 'gap',
  'money/join': 'put',
  'money/leave': 'take',
  'measure/+': 'put',
  'measure/-': 'take',
  'measure/x': 'times',
  'measure//': 'share',
  'dec/+': 'put',
  'dec/-': 'take',
  'dec/x': 'times',
  'dec//': 'share',
  'dec/area': 'times',
  'dec/fit': 'fit',
};
export function facts(p) {
  const h = reHole.exec(p.ask || '');
  if (h && /\?/.test(h[1] + h[4]) && h[6] !== '?') {
    const [x, op, y, z] = [val(h[1]), OPS[h[3]], val(h[4]), val(h[6])];
    if (h[1] === '?')
      return op === '+'
        ? { k: 'part', W: z, K: y }
        : op === '-'
          ? { k: 'start', a: z, b: y, c: z + y }
          : op === 'x'
            ? { k: 'factor', W: z, K: y }
            : { k: 'times', a: y, b: z, c: y * z };
    return op === '+' || op === '-'
      ? { k: 'part', W: op === '+' ? z : x, K: op === '+' ? x : z }
      : { k: 'factor', W: op === 'x' ? z : x, K: op === 'x' ? x : z };
  }
  const E = sumOf(p);
  if (E?.k) return E;
  if (!E || [E.a, E.b, E.c].some((v) => Number.isNaN(v) || v == null)) return null;
  const k = p.kind || STORY[`${p.sit}/${p.find}`] || { '+': 'put', '-': 'take', x: 'times', '/': 'share' }[E.op],
    F = { ...E, k };
  if (
    !STORY[`${p.sit}/${p.find}`] &&
    /^How (?:much|many) (?:more|fewer|less|longer|taller|further|farther)|One part is/.test(p.ask || '') &&
    E.op === '-'
  )
    return /One part/.test(p.ask) ? { ...F, k: 'part', W: E.a, K: E.b } : { ...F, k: 'gap' };
  if (!p.sit && !near(E.c, val(p.ans)) && (near(E.a, val(p.ans)) || near(E.b, val(p.ans)))) return hidden(E, val(p.ans));
  if (k === 'part') return E.op === '-' ? { ...F, W: E.a, K: E.b } : { ...F, W: E.c, K: E.a === val(p.ans) ? E.b : E.a };
  if (k === 'share' || k === 'fit') return E.op === '/' ? { ...F, W: E.a, K: E.b } : { ...F, W: E.c, K: E.a === val(p.ans) ? E.b : E.a };
  return F;
}

// The number we want is not at the end: 12 + n = 36, n × 6 = 48.
function hidden({ a, op, b, c }, ans) {
  const first = near(a, ans),
    other = first ? b : a;
  if (op === '+') return { k: 'part', W: c, K: other };
  if (op === '-') return first ? { k: 'start', a: c, b, c: a } : { k: 'part', W: a, K: c };
  if (op === 'x') return { k: 'factor', W: c, K: other };
  return first ? { k: 'times', a: b, b: c, c: a } : { k: 'factor', W: a, K: c };
}

// ---------- places ----------
const UNIT = {
  7: 'ten million',
  6: 'million',
  '-4': 'ten thousandth',
  5: 'hundred thousand',
  4: 'ten thousand',
  3: 'thousand',
  2: 'hundred',
  1: 'ten',
  0: 'one',
  '-1': 'tenth',
  '-2': 'hundredth',
  '-3': 'thousandth',
};
const COINS = { 0: 'euro', '-1': 'tenth' };
const one = (i, $) => ($ && COINS[i]) || UNIT[i];
export const seat = (i, $) => ($ && i === -2 ? 'cents' : one(i, $) + 's');
const unit = (i, $) => (i === 0 && !$ ? 'whole' : one(i, $));
const dots = (...l) => Math.max(...l.map((v) => (String(+(+v).toFixed(4)).split('.')[1] || '').length));
const digit = (v, i) => Math.floor(Math.round(v * 1e4) / Math.round(10 ** (i + 4))) % 10;
const near = (a, b) => Math.abs(a - b) < 1e-6;
// Where the digits make a new ten: [place, first digit, second digit, was there one from the right]
export function trades(a, b) {
  const l = [];
  for (let i = -dots(a, b), up = 0; 10 ** i <= Math.max(a, b); i++) {
    const s = digit(a, i) + digit(b, i) + up;
    if (s > 9) l.push([i, digit(a, i), digit(b, i), up]);
    up = s > 9 ? 1 : 0;
  }
  return l;
}
// Where the top digit is too small: [place, top digit, bottom digit]
export function opens(a, b) {
  const l = [];
  for (let i = -dots(a, b), due = 0; 10 ** i <= a; i++) {
    const t = digit(a, i) - due;
    if (t < digit(b, i)) l.push([i, digit(a, i), digit(b, i)]);
    due = t < digit(b, i) ? 1 : 0;
  }
  return l;
}
const newTen = ([i, x, y, up], $) =>
  `${x} ${seat(i, $)} and ${y} ${seat(i, $)}${up ? ' and the new one' : ''} is ${x + y + up} ${seat(i, $)}. That makes a new ${unit(i + 1, $)}! Count it too.`;

const F$ = (v) => commas(v);
const isInt = Number.isInteger;
const upFrom = (n, by, k) => Array.from({ length: Math.min(3, k) }, (_, i) => F$(n + by * (i + 1))).join(', ') + (k > 3 ? '...' : '');
const times = (r) => `${r >= 1 ? F$(Math.round(r)) : F$(Math.round(1 / r))} times too ${r >= 1 ? 'big' : 'small'}`;
const ratio = (g, c) => {
  const r = g / c,
    l = Math.log10(r);
  return c && g && Math.abs(l - Math.round(l)) < 1e-6 && Math.round(l) ? r : 0;
};

// ---------- a line for each name of a mistake. null: keep the general line. false: it is not what happened, drop it ----------
const LINES = {
  'off-by-one'(f, g) {
    if (!f || !isInt(g)) return null;
    const { k, a, b, W, K } = f;
    if (k === 'put' && isInt(a) && isInt(b)) {
      const hi = Math.max(a, b),
        lo = Math.min(a, b);
      return lo <= 9 && lo > 0
        ? `Just one off! Start at ${F$(hi)} and count ${lo} more: ${upFrom(hi, 1, lo)}` + (lo > 3 ? '' : '.')
        : lo
          ? `Just one off! Add the ones again: ${a % 10} and ${b % 10}.`
          : 'Adding 0 changes nothing at all.';
    }
    if (k === 'start') return `Try it: ${F$(g)} take away ${F$(b)} is ${F$(g - b)}. We need ${F$(a)}.`;
    if (k === 'take' && b === 0) return 'Take away 0 means nothing goes away.';
    if (k === 'take' && isInt(a) && b > 0) return `Just one off! Check it: ${F$(g)} and ${F$(b)} is ${F$(g + b)}, not ${F$(a)}.`;
    if (k === 'gap') return `Just one off! Check it: ${F$(Math.min(a, b))} and ${F$(g)} is ${F$(Math.min(a, b) + g)}, not ${F$(Math.max(a, b))}.`;
    if (k === 'part') return `Try it: ${F$(K)} and ${F$(g)} is ${F$(K + g)}. We need ${F$(W)}.`;
    if (k === 'times' && isInt(a) && isInt(b) && (a % 10 === 0 || b % 10 === 0)) return `One of the numbers ends in 0, so the answer ends in 0 too.`;
    if (k === 'times' && isInt(a) && isInt(b) && Math.max(a, b) > 12) return `Just one off! Do the ones again: ${a % 10} times ${b % 10}.`;
    if (k === 'times' && isInt(a) && isInt(b))
      return a > 1 && b > 1 && b <= 12 ? `Just one off! Count by ${b}s: ${upFrom(0, b, a)}` + (a > 3 ? '' : '.') : null;
    if ((k === 'share' || k === 'fit' || k === 'factor') && isInt(K) && isInt(W))
      return `Try it: ${k === 'fit' ? `${F$(g)} ${plural('group', g)} of ${F$(K)}` : `${F$(K)} ${plural('group', K)} of ${F$(g)}`} is ${F$(g * K)}. We need ${F$(W)}.`;
    return null;
  },
  'counted-start'(f, g) {
    if (f?.k === 'take' || f?.k === 'gap')
      return f.b >= 1 && f.b <= 12 && near(g, f.c + 1) && isInt(f.a)
        ? `You counted the ${F$(f.a)} too. The first hop back from ${F$(f.a)} lands on ${F$(f.a - 1)}.`
        : false;
    if (!f || f.k !== 'put') return null;
    const hi = Math.max(f.a, f.b),
      lo = Math.min(f.a, f.b);
    return lo >= 1 && lo <= 12 && near(g, f.c - 1) ? `You counted the ${F$(hi)} too. The first hop from ${F$(hi)} lands on ${F$(hi + 1)}.` : false;
  },
  'used-total'(f, g, p) {
    if (!f) return null;
    const W = show(g, p);
    if (f.k === 'take' && near(g, f.a)) return `${W} is the bigger one. This one is smaller.`;
    if (f.k === 'gap' && near(g, Math.max(f.a, f.b))) return `${W} is the bigger one. How much bigger is it than ${F$(Math.min(f.a, f.b))}?`;
    if (p.sit === 'money' && f.k === 'take') return `${W} is what it costs. How much money is left?`;
    if (!f.W || !near(g, f.W)) return null;
    if (f.k === 'share') return `${W} is all of them, before we share. How many go in one group?`;
    if (f.k === 'fit') return `${W} is all of them. How many groups of ${F$(f.K)} is that?`;
    if (f.k === 'factor') return `${W} is what they make together. ${F$(f.K)} times what is ${W}?`;
    if (p.sit === 'join') return `${W} is how many there are at the end. ${p.find === 'start' ? 'How many were there before?' : 'How many came?'}`;
    if (p.sit === 'leave') return `${W} is how many there were at first. How many went away?`;
    return `${W} is all of them. One part is ${F$(f.K)}. How big is the other part?`;
  },
  'same-number'(f, g, p) {
    if (!f) return null;
    const G = show(g, p);
    if (f.k === 'part' && near(g, f.K)) return `${G} is the part we know. How much more makes ${F$(f.W)}?`;
    if (f.k === 'take' && near(g, f.b)) return `${G} is how much goes away. How much stays?`;
    if (f.k === 'take' && near(g, f.a)) return `${G} is where we start. Now take ${F$(f.b)} away.`;
    if (f.k === 'start') return `${G} is what is left at the end. There were more at the start.`;
    if (f.k === 'gap') return near(g, f.a) || near(g, f.b) ? `${G} is one of the two. How far apart are ${F$(f.b)} and ${F$(f.a)}?` : null;
    if (f.k === 'put' && (near(g, f.a) || near(g, f.b))) return `${G} is just one part. Put both parts together.`;
    if (f.k === 'share' && near(g, f.K)) return `${G} is how many groups there are. How many go in each one?`;
    if (f.k === 'fit' && near(g, f.K)) return `${G} is how many go in one group. How many groups are there?`;
    if (f.k === 'factor' && near(g, f.K)) return `${G} is already there. ${G} times what makes ${F$(f.W)}?`;
    return null;
  },
  added(f, g, p) {
    if (!f) return null;
    if (f.k === 'part') return near(g, f.W + f.K) ? `You put ${F$(f.W)} and ${F$(f.K)} together. But ${F$(f.W)} is already all of them!` : null;
    if (!near(g, f.a + f.b)) return null;
    const A = f.A || F$(f.a),
      B = f.B || F$(f.b);
    if (f.k === 'gap') return `You put ${A} and ${B} together. We want to know how far apart they are.`;
    if (f.k === 'take')
      return p.sit === 'compare'
        ? `You went up from ${A}. This one is smaller, so go down.`
        : f.bare
          ? `You put ${A} and ${B} together. Look at the sign: take away.`
          : `You put ${A} and ${B} together. But here ${B} goes away.`;
    if (f.k === 'times') return `You added ${A} and ${B}. We want ${A} groups of ${B}.`;
    if (f.k === 'share' || f.k === 'fit') return `You added ${A} and ${B}. Here we split ${A} up.`;
    return null;
  },
  subtracted(f, g, p) {
    if (!f) return null;
    if (f.k === 'factor')
      return near(g, f.W - f.K) ? `You took ${F$(f.K)} away from ${F$(f.W)}. This is about times: ${F$(f.K)} times what is ${F$(f.W)}?` : null;
    if (f.k === 'start') return `Some went away, and ${F$(f.a)} stayed. So there were more than ${F$(f.a)} at the start.`;
    const hi = Math.max(f.a, f.b),
      lo = Math.min(f.a, f.b),
      A = near(hi, f.a) ? f.A || F$(hi) : f.B || F$(hi),
      B = near(hi, f.a) ? f.B || F$(lo) : f.A || F$(lo);
    if (!near(g, hi - lo)) return null;
    if (f.k === 'put')
      return p.sit === 'compare'
        ? `You took ${B} away from ${A}. This one is bigger, so go up.`
        : f.bare
          ? `You took ${B} away from ${A}. Look at the sign: plus.`
          : `You took ${B} away from ${A}. Here they go together.`;
    if (f.k === 'times') return `You took ${B} away from ${A}. We want ${f.A || F$(f.a)} groups of ${f.B || F$(f.b)}.`;
    if (f.k === 'share') return `You took ${B} away one time. Split all of ${A} into ${B} groups.`;
    if (f.k === 'fit') return `You took ${B} away one time. How many times does ${B} fit in ${A}?`;
    return null;
  },
  'forgot-ten'(f, g, p) {
    if (f?.k === 'part') return LINES['kept-ten'](f, g, p);
    if (!f || (f.k !== 'put' && f.k !== 'start')) return null;
    const l = trades(f.a, f.b),
      t = l.find(([i]) => near(f.c - g, 10 ** (i + 1)));
    if (t) return newTen(t, p.type === 'money');
    return l.length > 1 &&
      near(
        f.c - g,
        l.reduce((a, [i]) => a + 10 ** (i + 1), 0),
      )
      ? `There are ${l.length} trades in this one. Every time you trade, the new one has to be counted in the next seat.`
      : false;
  },
  'extra-ten'(f, g) {
    if (!f) return null;
    if (f.k !== 'put' || !near(g, f.c + 10)) return near(g, f.c + 10) ? 'That is one ten too many. Count the tens again.' : null;
    const up = trades(f.a, f.b).some(([i]) => i === 0);
    return up
      ? `One ten too many. The ones made just one new ten. Count the tens again.`
      : f.a % 10 === 0 && f.b % 10 === 0
        ? `One ten too many. Count only the tens: ${f.a / 10} and ${f.b / 10}.`
        : `One ten too many. The ones did not make a new ten: ${f.a % 10} and ${f.b % 10} is only ${(f.a % 10) + (f.b % 10)}.`;
  },
  'small-from-big'(f, g, p) {
    if (!f || (f.k !== 'take' && f.k !== 'gap' && f.k !== 'part')) return null;
    const [a, b] = f.k === 'part' ? [f.W, f.K] : [Math.max(f.a, f.b), Math.min(f.a, f.b)],
      o = opens(a, b).find(([, x, y]) => x < y);
    if (!o) return false;
    const [i, x, y] = o,
      $ = p.type === 'money';
    return digit(g, i) === y - x
      ? `You did ${y} − ${x} in the ${seat(i, $)}. But the ${x} is on top! Open a ${unit(i + 1, $)} first. Then you have ${x + 10} ${seat(i, $)}.`
      : false;
  },
  'kept-ten'(f, g, p) {
    if (!f || (f.k !== 'take' && f.k !== 'gap' && f.k !== 'part')) return null;
    const [a, b] = f.k === 'part' ? [f.W, f.K] : [Math.max(f.a, f.b), Math.min(f.a, f.b)],
      o = opens(a, b).find(([i]) => near(g - (a - b), 10 ** (i + 1)));
    if (!o) return false;
    const i = o[0] + 1,
      t = digit(a, i),
      $ = p.type === 'money';
    return (
      `You opened a ${unit(i, $)} to get more ${seat(i - 1, $)}. ` +
      (t > 0 ? `So ${t - 1} ${unit(i, $)}${t === 2 ? ' is' : 's are'} left up there, not ${t}.` : `So there is one ${unit(i, $)} less now.`)
    );
  },
  'added-not-times'(f, g) {
    if (!f || f.k !== 'times') return null;
    if (f.word) return `You added ${f.a} and ${f.b}. We have ${f.a} rows, and ${f.b} in every row.`;
    const A = f.A || F$(f.a),
      B = f.B || F$(f.b);
    if (!near(g, f.a + f.b))
      return /^\d+\/\d+$/.test(B) && near(g, (f.a + top(B)) / bot(B)) ? `You added the ${A} to the top. We want ${A} groups of ${B}.` : null;
    return /[/.]/.test(A) ? `You added ${A} and ${B}. The sign says times.` : `You added ${A} and ${B}. We want ${A} groups of ${B}.`;
  },
  'one-group-more': (f, g) => groupTip(f, g),
  'one-group-less': (f, g) => groupTip(f, g),
  'extra-number': (f, g, p) => leftOut(p),
  'extra-zero'(f, g, p) {
    const r = ratio(g, val(p.ans));
    return r ? `Count the zeros again. That is ${times(r)}.` : null;
  },
  'point-slide'(f, g, p) {
    const r = ratio(g, val(p.ans));
    return r ? `Right digits! But the dot is in the wrong spot. That is ${times(r)}.` : null;
  },
  'missed-one'(f, g, p) {
    const l = (p.ask.match(/\d[\d,]*/g) || []).map(val),
      m = val(p.ans) - g;
    return l.includes(m) ? `You left out the ${F$(m)}. Put it in too!` : null;
  },
  'tops-and-bottoms'(f, g, p) {
    const d = [...String(p.ask).matchAll(/\/(\d+)/g)].map((m) => +m[1]);
    if (d.length < 2) return null;
    const did = p.find === '-' || /−/.test(p.ask) ? 'You took the bottoms away too.' : 'You added the bottoms too.';
    return d[0] === d[1]
      ? `${did} ${upper(parts(d[0]))} stay ${parts(d[0])}: the pieces do not change size.`
      : `${did} The bottom is the size of the pieces. First cut both into pieces of the same size.`;
  },
  'flip-digits'(f, g, p) {
    if (typeof g !== 'number') return null;
    if (g < 10) return false;
    const tens = `It has ${Math.floor(g / 10)} ten${g > 19 ? 's' : ''}. How many tens do we need?`,
      hint = /hear|words/.test(p.gen) ? 'Listen for the big part first.' : g < 100 ? tens : 'Look which digit goes first.';
    return `${F$(g)} is ${word(g)}. ${hint}`;
  },
};
const upper = (t) => t[0].toUpperCase() + t.slice(1);
function groupTip(f, g) {
  if (!f || f.k !== 'times' || !isInt(g) || !isInt(f.a) || !isInt(f.b)) return null;
  const w = f.word || 'group';
  if (g % f.b === 0 && Math.abs(g / f.b - f.a) === 1)
    return `That is ${g / f.b} ${w}${g / f.b === 1 ? '' : 's'} of ${F$(f.b)}. We want ${F$(f.a)} ${w}s.`;
  if (g % f.a === 0 && Math.abs(g / f.a - f.b) === 1) return `That is ${F$(f.a)} ${w}s of ${F$(g / f.a)}. Every ${w} has ${F$(f.b)}.`;
  return null;
}
const show = (g, p) => (p.type === 'money' ? cash(Math.round(g * 100)) : F$(g));
// A general line from the list in kit.js. Everything else was written by the maker for its own problem.
export const isPlain = (s) => !s.say || s.say === SLIPS[s.why];

// The best line for this slip, or null when the mistake cannot have happened here.
export function tell(p, s, f = facts(p)) {
  if (!isPlain(s)) return s;
  const own = OWN[p.gen]?.[s.why],
    g = typeof s.v === 'object' && s.v ? s.v : val(s.v),
    say = own?.(p, g, s) ?? (typeof g === 'number' && LINES[s.why] ? LINES[s.why](f, g, p) : null);
  if (say === false) return null;
  // 6 groups of 8, not 9: no group is missing, every group is too small. That has its own name.
  const why = /^one-group/.test(s.why) && /Every \w+ has/.test(say || '') ? 'each-off' : s.why;
  return say ? { ...s, why, say } : s;
}
// ---------- lines for one maker, where the picture or the words matter ----------
const nums = (t) => (String(t).match(/\d[\d,]*(?:\.\d+)?/g) || []).map((v) => val(v));
const top = (t) => +/(\d+)\/\d+$/.exec(String(t))?.[1],
  bot = (t) => +/\/(\d+)$/.exec(String(t))?.[1];
const fracs = (t) => String(t).match(/(?:\d+ )?\d+\/\d+/g) || [];
const placeOf = (v) => seat(Math.floor(Math.log10(v) + 1e-9));
const tiny = (v) => v < 0.001 || dots(v) > 3;
const lead = (v) => +String(v).replace(/[0.,]/g, '')[0];
const tooMuch = (g, a) => (g > a ? 'many' : 'few');
const round = {
  'rounded-wrong'(p) {
    const n = nums(p.ask)[0],
      to = {
        ten: 1,
        hundred: 2,
        thousand: 3,
        'ten thousand': 4,
        'hundred thousand': 5,
        one: 0,
        'whole number': 0,
        whole: 0,
        tenth: -1,
        hundredth: -2,
      }[/nearest ((?:ten |hundred )?[a-z]+)/.exec(p.ask)?.[1]];
    if (to == null) return null;
    const d = digit(n, to - 1);
    return `Look next door, at the ${seat(to - 1)}: a ${d}. ${d > 4 ? '5 or more goes up.' : 'Less than 5 stays down.'}`;
  },
  'no-round': (p, g) =>
    `${F$(g)} is the number we have. Which ${/nearest ((?:ten |hundred )?[a-z]+)/.exec(p.ask)?.[1] || 'round number'} is it closest to?`,
};
const flipFrac = (p) => `The bottom counts all the parts: ${bot(p.ans)}. The top counts just the ones we want.`;
const around = {
  'off-by-one': () => 'Just one off! Add up the sides once more.',
  'area-perimeter': (p, g) =>
    /perimeter|around|fence|edge|walk|run|lights/.test(p.ask) && p.find !== 'area'
      ? `${F$(g)} is how many squares are inside. We want the walk around the edge.`
      : `${F$(g)} is the walk around the edge. We want the squares inside.`,
  'half-around': (p, g) => `${F$(g)} is just one long side and one short side. Walk all the way around!`,
};
const box = {
  'one-group-more': (p, g) => (near(g - val(p.ans), p.b?.l * p.b?.w) ? 'That is one layer too many. Count the layers again.' : null),
  'one-layer': (p, g) => `${F$(g)} is one layer. There are ${F$(val(p.ans) / g)} layers.`,
  'added-sides': () => 'You added the sides. First find one layer: long times wide. Then count the layers.',
};
const oneMark = (p, g) => {
  const st = p.b?.list?.[0]?.step ?? p.b?.step ?? 1;
  return st > 1
    ? `Every little line is worth ${st}. Count up by ${st}s once more.`
    : p.gen === 'jug_read'
      ? 'So close! Look for the line right at the top of the juice.'
      : 'So close! Follow the needle all the way to its tip.';
};
const clock = (p, g, s) => {
  const [h, m] = typeof p.ans === 'object' ? [p.ans.h, p.ans.m] : String(p.ans).split(':').map(Number),
    [gh, gm] = typeof s.v === 'object' ? [s.v.h, s.v.m] : String(s.v).split(':').map(Number);
  return { h, m, gh, gm, next: (h % 12) + 1 };
};
const handsSwapped = () => 'The two hands traded places. The short hand tells the hour. The long hand tells the minutes.';
const leftOut = (p) => `The ${p.extra} is only there to trick you. The question does not need it.`;
const firstPart = (p, g) => `${show(g, p)} is right for the first part. Now read on: what happens next?`;
const oneHop = (p, g) => {
  const st = Math.abs(val(p.ans) - g);
  return st > 1
    ? `That is ${st} minutes too ${tooMuch(g, val(p.ans))}. Count the hops once more.`
    : `Just one minute too ${tooMuch(g, val(p.ans))}. Count the hops once more.`;
};
// A row of numbers with one hole: 30, ?, 50, 60. The hop is read from two neighbors, never across the hole.
const rowOf = (p) => {
  const t = p.ask.split(', ').map((q) => (/\?/.test(q) ? null : val(q))),
    h = t.indexOf(null),
    i = t.findIndex((v, j) => v != null && t[j + 1] != null),
    side = h > 2 ? t.slice(0, h) : t.slice(h + 1); // the numbers that stand together
  return { l: t.filter((v) => v != null), pair: side, before: t[h - 1], hop: Math.abs(t[i + 1] - t[i]), up: t[i + 1] > t[i] };
};
const OWN = {
  count_next: {
    'step-too-far': (p) => {
      const q = rowOf(p);
      return `That is two hops. After ${F$(q.before)} comes just one hop of ${q.hop}.`;
    },
    'wrong-way': (p) => {
      const q = rowOf(p);
      return `Look: ${q.l.map(F$).join(', ')}. The numbers go ${q.up ? 'up' : 'down'}. Keep going that way!`;
    },
    'next-by-one': (p) => {
      const q = rowOf(p);
      return `You counted by ones. Look: ${q.pair.map(F$).join(', ')}. Every hop is ${q.hop}.`;
    },
  },
  one_more: {
    'step-too-far': (p, g) => {
      const [by, n] = nums(p.ask);
      return near(Math.abs(g - n), 2 * by) ? `That is ${2 * by} ${g > n ? 'more' : 'less'}. We want just ${by}.` : null;
    },
  },
  skip_count: { 'next-by-one': (p) => `You counted by ones. Here every hop is ${nums(p.ask)[0]}.` },
  chart_find: { 'off-by-one': () => 'So close! Read along the row. Which number comes right before the hidden one?' },
  line_read: { 'off-by-one': () => 'So close! Start at a number you can read and count every little line.' },
  compare_sign: {
    'longer-is-bigger': (p) => {
      const [a, b] = nums(p.b?.t || p.b?.lines?.[0] || '');
      if (b == null) return null;
      const i = [-1, -2, -3].find((q) => digit(a, q) !== digit(b, q));
      return `More digits does not mean bigger. ${i === -1 ? 'Look at the tenths first' : `The tenths are the same, so look at the ${seat(i)}`}: ${digit(a, i)} and ${digit(b, i)}.`;
    },
    'bigger-bottom': (p) => {
      const f = fracs(p.b?.t || ''),
        [x, y] = f.map(bot);
      if (x === y) return `Both are ${parts(x)}, so the pieces are the same size. Just count them: ${top(f[0])} and ${top(f[1])}.`;
      return y ? `Cut a pizza into ${Math.max(x, y)}, and every piece is smaller than when you cut it into ${Math.min(x, y)}.` : null;
    },
  },
  how_far: { 'counted-start': (p) => `You counted ${nums(p.ask)[0]} too. That is where the hops start. Count the hops, not the numbers.` },
  tens_ones: {
    'off-by-one': () => 'Just one off! Count the little ones again.',
    'flip-digits': (p, g, s) =>
      s.v.fill?.length === 3
        ? `You wrote ${s.v.fill[0]} hundreds, ${s.v.fill[1]} tens and ${s.v.fill[2]} ones. That is ${s.v.fill.join('')}. We have ${nums(p.ask)[0]}.`
        : s.v.fill?.length === 2
          ? `${s.v.fill[0]} ten${s.v.fill[0] === 1 ? '' : 's'} and ${s.v.fill[1]} one${s.v.fill[1] === 1 ? '' : 's'} is ${10 * s.v.fill[0] + s.v.fill[1]}. We have ${nums(p.ask)[0]}.`
          : null,
  },
  split_num: { 'off-by-one': (p, g, s) => (s.v.parts ? `You put ${s.v.parts[1]} in the pink circle. We want ${nums(p.ask)[0]} there.` : null) },
  balance_eq: { 'same-number': (p, g) => `${F$(g)} is on the other side. Work out that whole side first: ${facts(p)?.W}.` },
  array_build: { 'off-by-one': (p, g, s) => `You made ${s.v.r} row${s.v.r === 1 ? '' : 's'} of ${s.v.c}. We want ${nums(p.ask).join(' rows of ')}.` },
  array_add: { 'added-not-times': () => 'You added the rows and the columns. Add one number for every row.' },
  partition: { 'one-group-less': () => 'One whole row got left out. Count every row.' },
  mul_missing: {
    'same-number': (p, g) => (/^\? ÷/.test(p.ask) ? `${F$(g)} is what comes out at the end. How many were there before we split them?` : null),
  },
  mul_area: { 'added-not-times': () => 'You added the two sides. The number in a box is one side times the other.' },
  mul_big: {
    'forgot-ten': (p, g) => {
      const [x, y] = nums(p.ask),
        o = (x % 10) * (y % 10);
      return o > 9 ? `${x % 10} times ${y % 10} is ${o}. Do not lose the ${Math.floor(o / 10)} ten${o > 19 ? 's' : ''} in there!` : false;
    },
  },
  order_ops: {
    'left-to-right': (p) => {
      const m = /\(([^()]+)\)/.exec(p.ask);
      return m ? `The part in the parentheses goes first: ${m[1]}.` : null;
    },
    'added-not-times': () => 'You added all of it. One of the signs says times!',
  },
  story_left: {
    'off-by-one'(p, g) {
      const [n, s] = nums(p.ask)
        .filter((v) => v > 1)
        .sort((a, b) => b - a);
      return p.find === 'up'
        ? `Try one less: ${g - 1} ${plural('group', g - 1)} of ${s} is ${(g - 1) * s}. Is that enough for ${n}?`
        : `Just one off! The full groups use up ${n - val(p.ans)}. Count on from there to ${n}.`;
    },
  },
  story_dec: {
    'added-not-times': (p) => {
      const [x, y] = nums(p.ask);
      return p.find === 'area' ? `You added ${x} and ${y}. Every 1 of the ${y} brings ${x} more, so multiply.` : null;
    },
  },
  story_place: { 'off-by-one': (p, g) => `Try it: ${g} bags of 10 is ${F$(10 * g)}. We have ${F$(nums(p.ask)[0])}.` },
  story_frac_mul: {
    'added-not-times': (p) => `You added. But we want ${fracs(p.ask)[0]} again and again, ${nums(p.ask.replace(/\d+\/\d+/g, ''))[0]} times.`,
    subtracted: (p) => {
      const f = fracs(p.ask)[0],
        n = nums(p.ask.replace(/\d+\/\d+/g, ''))[0];
      return `You took away. ${f} of ${n} means: split ${n} into ${bot(f)} equal parts first.`;
    },
  },
  story_frac_div: {
    added: (p, g) => {
      const d = bot(fracs(p.ask)[0]),
        k = nums(p.ask.replace(/\d+\/\d+/g, ''))[0];
      return typeof p.ans === 'number'
        ? `You added ${k} and ${d}. But every whole one is enough for ${d}, and there are ${k}.`
        : `You added ${d} and ${k} at the bottom. But all ${d} pieces get cut into ${k}.`;
    },
  },
  build_num: {
    'off-by-one': () => 'Just one off! Count the little ones again.',
    'flip-digits': (p, g, s) =>
      s.v.h
        ? 'The tens and the ones traded places. Look at the seats again.'
        : s.v.t != null && !s.v.h
          ? `That is ${s.v.t} ten${s.v.t === 1 ? '' : 's'} and ${s.v.o || 0} one${s.v.o === 1 ? '' : 's'}. ${nums(p.ask)[0]} starts with the tens. How many tens is that?`
          : null,
  },
  digit_value: {
    'digit-only': (p, g) => `${g} is the digit. But it sits in the ${placeOf(val(p.ans))} seat. What is it worth there?`,
    'wrong-place': (p, g) => `${F$(g)} is a ${lead(g)} in the ${placeOf(g)} seat. Look again: which seat is it in?`,
  },
  expanded: {
    'digit-only': (p, g) => `${g} is the digit. But it sits in the ${placeOf(val(p.ans))} seat. What is it worth there?`,
    'wrong-place': (p, g) => `${F$(g)} is a ${lead(g)} in the ${placeOf(g)} seat. Count the seats again.`,
    'used-total': (p, g) => `${F$(g)} is the whole number. We want just the missing part.`,
  },
  ten_times: {
    'digit-only': (p, g) => `The ${g} is the same in both numbers. It only moved to a new seat. How much bigger is one seat?`,
    'same-number': (p, g) => `${F$(g)} is where we start. One tenth of it is a lot smaller.`,
    'extra-zero': (p, g) => {
      const [a, b] = nums(p.ask);
      return /how many times/.test(p.ask) ? `Try it: ${F$(g)} times ${F$(b)} is ${F$(+(g * b).toFixed(4))}. We need ${F$(a)}.` : null;
    },
  },
  num_words: {
    'extra-zero': (p, g) => `${F$(g)} is ${word(g)}. Every digit gets one seat, so the parts have to share.`,
    'point-slide': (p, g) => `${g} ends in the ${seat(-dots(g))} seat. We want ${seat(-dots(val(p.ans)))}.`,
  },
  story_many: {
    'extra-ten': (p) =>
      `One ten too many. The ones make ${nums(p.ask)
        .filter((v) => v !== p.extra)
        .slice(-(p.args?.n || 3))
        .reduce((a, v) => a + (v % 10), 0)}. How many new tens is that?`,
  },
  round_num: round,
  story_round: round,
  estimate: { 'rounded-wrong': () => 'One of the numbers went to the wrong neighbor. Look at the digit next door: 5 or more goes up.' },
  round_back: {
    'same-number': (p, g) =>
      `Yes, ${F$(g)} rounds to ${F$(g)}. But look for one that is even ${/smallest/.test(p.ask) ? 'smaller' : 'bigger'} and still does.`,
  },
  make_ten: { 'extra-ten': (p, g) => LINES['off-by-one'](facts(p), g) },
  eq_true: { 'other-side': () => 'Work out the side with the sum first. Then look: is it the same as the other side?' },
  hop_add: {
    'off-by-one': () => 'So close! Count the little hops once more.',
    'wrong-way': (p) =>
      /\+/.test(p.ask)
        ? 'You hopped to the left. Plus means more, so hop to the right.'
        : 'You hopped to the right. Take away means less, so hop to the left.',
  },
  mul_assoc: {
    'missed-one': (p, g) => {
      const l = nums(p.ask),
        i = l.findIndex((v, j) => near(g, l.reduce((a, b) => a * b, 1) / l[j]));
      return i < 0 ? null : `${F$(g)} is right for two of them. Now put the ${l[i]} in too: times ${l[i]}.`;
    },
    'added-not-times': () => 'You added somewhere. All the signs say times.',
  },
  mul_zero_one: { 'added-not-times': (p, g) => LINES['added-not-times'](facts(p), g) },
  div_big: { subtracted: (p, g) => LINES.subtracted(facts(p) || null, g, p) },
  div_tens: {
    'digit-only': (p, g) => {
      const [n, k] = nums(p.ask),
        i = Math.round(Math.log10(val(p.ans) / g));
      return `${F$(n / 10 ** i)} ${seat(i)} shared by ${k} is ${g} ${seat(i)}. What number is that?`;
    },
  },
  rule_next: {
    'step-too-far': (p) => `That is two steps. Do the rule just one time after ${F$(nums(p.ask).at(-1))}.`,
    'next-by-one': (p) => `You counted by ones. The rule says: ${p.ask.split(':')[0].toLowerCase()}.`,
    'same-number': (p, g) => `${F$(g)} is already there. What comes after it?`,
    'used-total': (p, g) => `${F$(g)} is one of the numbers in the row. How far is it from ${F$(nums(p.ask)[0])} to ${F$(nums(p.ask)[1])}?`,
    'off-by-one': (p, g) => {
      const [a, b] = nums(p.ask);
      return b < a ? `Try it: ${F$(a)} take away ${g} is ${F$(a - g)}, not ${F$(b)}.` : `Try it: ${F$(a)} and ${g} is ${F$(a + g)}, not ${F$(b)}.`;
    },
  },
  letter_eq: {
    'used-total': (p, g) => `${F$(g)} is what the whole line makes. The letter is only one piece of it.`,
    'off-by-one': (p) => `Just one off! Put your number in the place of ${/What is ([a-z])\?/.exec(p.ask)?.[1] || 'the letter'} and check the line.`,
    'same-number': (p, g) => `${F$(g)} is already in the line. What is hiding behind the letter?`,
  },
  expr_compare: { 'off-by-one': () => 'Look for the part that is the same on both sides. How many times is it there?' },
  parts_in_whole: {
    'off-by-one': (p) => {
      const w = nums(p.ask)[0] || 1;
      return w > 1
        ? `Just one off! Every whole has ${val(p.ans) / w} pieces. Count ${w} wholes.`
        : 'Just one off! The name tells you how many pieces make a whole.';
    },
    'added-not-times': (p) => `You added. But every one of the ${nums(p.ask)[0]} wholes has ${val(p.ans) / nums(p.ask)[0]} pieces.`,
  },
  frac_shade: {
    'off-by-one': (p, g, s) => `You colored ${s.v.n}. The top number says how many to color.`,
    'count-white': (p, g, s) => `You colored ${s.v.n} and left ${s.v.d - s.v.n} white. The top number is for the colored ones.`,
  },
  frac_name: {
    'count-white': (p, g, s) => `${top(s.v)} part${top(s.v) === 1 ? ' is' : 's are'} white. We want the colored ones.`,
    'parts-only': (p, g, s) => `You wrote colored over white. The bottom counts all the parts, colored and white.`,
    'flip-frac': flipFrac,
  },
  frac_set: { 'flip-frac': (p) => `The bottom is how many there are in all: ${bot(p.ans)}. The top is just the ones we want.` },
  story_frac_part: { 'flip-frac': flipFrac },
  frac_simplify: {
    'not-simplest': (p, g, s) => {
      const [n, d] = [top(s.v), bot(s.v)],
        k = [2, 3, 5, 7, 11].find((q) => n % q === 0 && d % q === 0);
      return k ? `It is the same amount! But ${n} and ${d} can both still be divided by ${k}.` : null;
    },
    'top-only': (p, g, s) => {
      const f = fracs(p.ask)[0];
      return top(s.v) !== top(f) && bot(s.v) === bot(f) ? `You divided the top by ${top(f) / top(s.v)}. Now do the same to the bottom.` : null;
    },
    'flip-frac': (p, g, s) => (g > 1 ? `You wrote it upside down. ${fracs(p.ask)[0]} is less than one whole.` : null),
  },
  frac_whole: {
    'same-number': (p, g) => `${g} pieces make just one whole. We have ${top(fracs(p.ask)[0])} pieces.`,
    'used-total': (p, g) => `${g} is how many pieces there are. ${bot(fracs(p.ask)[0])} pieces make one whole.`,
  },
  frac_split: {
    'off-by-one': (p) =>
      `Just one off! The two tops have to make ${nums(/(\d+)\/\d+$/.exec(p.steps.at(-1).b?.cap || '')?.[1] || '')[0] ?? 'the top of the whole'}.`,
    'used-total': (p, g, s) => `${s.v.fill?.[0]} is the top of the whole thing. One part of it is already there.`,
    added: () => 'You put them together. But the big one is already split up: we want the part that is missing.',
  },
  frac_add: { 'off-by-one': (p) => `Just one off! Add only the tops: ${fracs(p.ask).slice(0, 2).map(top).join(' and ')}.` },
  frac_sub: { 'off-by-one': (p) => `Just one off! Only the tops: ${fracs(p.ask).slice(0, 2).map(top).join(' take away ')}.` },
  frac_add_unlike: { 'same-number': () => 'You added the tops, but those pieces are not the same size. Cut them the same first.' },
  improper_to_mixed: { 'whole-lost': (p, g, s) => `${s.v} is just what is left over. How many wholes are in ${fracs(p.ask)[0]}?` },
  mixed_add: {
    'whole-lost': (p, g, s) => {
      const w = [...p.ask.matchAll(/(\d+) \d+\/\d+/g)].map((m) => +m[1]);
      return /^\d+\/\d+$/.test(String(s.v)) ? `${s.v} is only the pieces. The wholes want to come too: ${w[0]} and ${w[1]}.` : null;
    },
  },
  story_mixed: { 'whole-lost': (p, g, s) => (/^\d+\/\d+$/.test(String(s.v)) ? `${s.v} is only the pieces. The wholes want to come too!` : null) },
  mixed_to_improper: {
    'one-group-less': (p) => `One whole got left out. There are ${nums(p.ask)[0]} wholes, and each one is cut into ${bot(fracs(p.ask)[0])}.`,
  },
  frac_area: { 'tops-and-bottoms': () => 'You added. Area is one side times the other: tops times tops, bottoms times bottoms.' },
  unit_div: {
    added: (p) => {
      const [k] = nums(p.ask),
        d = bot(fracs(p.ask)[0]);
      return /^\d+ ÷/.test(p.ask)
        ? `You added ${k} and ${d}. Every whole has ${d} pieces, and there are ${k} wholes.`
        : `You added. We cut 1/${d} into even smaller pieces.`;
    },
  },
  frac_of: {
    subtracted: (p) =>
      `You took away. This says a part OF ${nums(p.ask).at(-1)}. First split ${nums(p.ask).at(-1)} into ${bot(fracs(p.ask)[0])} equal parts.`.replace(
        'OF',
        'of',
      ),
  },
  tenths_hundredths: {
    'tops-and-bottoms': (p) =>
      `Tenths and hundredths are not the same size, so you cannot just add. First turn ${fracs(p.ask).find((f) => bot(f) === 10)} into hundredths.`,
    'top-only': (p) =>
      `You added the tops. But one tenth is as big as ten hundredths! First turn ${fracs(p.ask).find((f) => bot(f) === 10)} into hundredths.`,
  },
  dec_frac: {
    'point-slide': (p, g) => `${g} ends in the ${seat(-dots(g))} seat. We have ${parts(bot(fracs(p.ask)[0]))}.`,
    'wrong-place': (p) => {
      const n = nums(p.ask)[0];
      return `${n} has ${dots(n)} digit${dots(n) === 1 ? '' : 's'} after the dot, so the last one sits in the ${seat(-dots(n))} seat.`;
    },
    'flip-frac': (p) => `You wrote it upside down. ${nums(p.ask)[0]} is less than one.`,
  },
  dec_add: { 'lined-up-wrong': (p) => lineUp(p) },
  dec_sub: { 'lined-up-wrong': (p) => lineUp(p) },
  ruler_read: {
    'not-from-zero': (p, g) => `It ends at ${F$(g)}. But it does not start at 0. It starts at ${F$(p.b.from)}!`,
    'off-by-one': (p) =>
      p.b.from ? 'So close! Count the spaces from where it starts to where it ends.' : 'So close! Follow the end of it straight down to the ruler.',
    added: (p, g) =>
      near(g, p.b.from + p.b.from + p.b.size)
        ? `You put ${F$(p.b.from)} and ${F$(p.b.from + p.b.size)} together. How far is it from one to the other?`
        : null,
  },
  clock_read: {
    'hands-swapped': handsSwapped,
    'minute-as-number': (p, g, s) => {
      const c = clock(p, g, s);
      return `The long hand points at the ${c.m / 5}. Count by fives to get there: 5, 10, 15${c.m > 15 ? '...' : '.'}`;
    },
    'hour-early': (p, g, s) => {
      const c = clock(p, g, s);
      return c.gh === c.next ? `The short hand has passed the ${c.h}, but it is not at the ${c.next} yet. So it is still ${c.h}.` : null;
    },
  },
  clock_set: { 'hands-swapped': handsSwapped },
  time_words: {
    'hour-early': (p, g, s) => {
      const c = clock(p, g, s);
      return `${p.ask.replace(/\.$/, '')} comes after ${c.h} o'clock and before ${c.next} o'clock.`;
    },
  },
  time_later: {
    'same-number': (p, g, s) => `${s.v} is the time we start with. Now hop ${/back|ago|before/.test(p.ask) ? 'back' : 'on'} from there.`,
  },
  story_time: {
    'same-number': (p, g, s) => `${s.v} is when it starts. Now hop on from there.`,
    'off-by-one': (p, g) => (typeof p.ans === 'number' ? oneHop(p, g) : null),
  },
  time_between: { 'off-by-one': (p, g) => oneHop(p, g) },
  money_count: {
    // the wrong answer is typed in cents or in euros: 6 or €0.06, both mean 6 coins
    'coin-count': (p, g) => `There are ${Math.round(p.type === 'money' ? g * 100 : g)} coins. But how much are they worth?`,
    'off-by-one': (p) => (p.b?.p ? 'Just one cent off! Count the cent coins again.' : 'Just one cent off! Start with the biggest coin and count on.'),
  },
  money_change: {
    'extra-ten': (p, g) => {
      const [cost, pay] = (p.ask.match(/[€$]\d+(?:\.\d\d)?|\d+¢/g) || []).map((t) => Math.round(val(t) * 100)),
        back = p.type === 'money' ? Math.round(g * 100) : g;
      return `Try it: ${cash(cost)} and ${cash(back)} is ${cash(cost + back)}. You paid ${cash(pay)}.`;
    },
  },
  jug_read: { 'off-by-one': oneMark },
  scale_read: { 'off-by-one': oneMark },
  area_rect: around,
  area_ell: around,
  perimeter: around,
  story_area: around,
  side_missing: { 'same-number': (p, g) => `${F$(g)} is the side we know. We want the other one.` },
  volume_count: box,
  volume_box: box,
  story_volume: box,
  volume_build: { 'added-sides': () => 'Those sides add up to that number. But cubes come in layers: long times wide times tall.' },
  volume_missing: { subtracted: (p, g) => `You took ${F$(nums(p.ask)[0] - g)} away. Volume is long times wide times tall, so divide.` },
  angle_read: {
    'off-by-one': (p, g) => `That is ${Math.abs(g - val(p.ans))} degrees too ${tooMuch(g, val(p.ans))}. Follow the red arm out to the little lines.`,
  },
  solid_faces: { 'off-by-one': () => 'So close! Think of the ones at the back too, where you cannot look.' },
  right_angles: { 'off-by-one': () => 'So close! Hold a square corner into every corner of the shape.' },
  grid_read: { 'across-up': (p, g, s) => `That says ${s.v.fill[0]} across and ${s.v.fill[1]} up. The first number is for across.` },
  grid_put: { 'across-up': (p, g, s) => `Your point is ${s.v.x} across and ${s.v.y} up. The first number is for across.` },
  grid_story: {
    'off-by-one': (p, g) => {
      const x = nums(p.ask)[0],
        q = p.b.pts.find((t) => near(t.y, g));
      return q
        ? `${F$(g)} goes with ${q.x}. Go to ${x} first, and then up.`
        : `Go to ${x} first, then up to the line. Every little line up is worth ${p.b.step || 1}.`;
    },
  },
  graph_read: {
    'one-line': (p) => (p.b.type === 'pict' ? `One picture off. Every picture is ${p.b.scale}.` : `One line off. Every line is ${p.b.scale}.`),
    'missed-one': (p, g) => {
      const i = p.b.vals.findIndex((v) => near(v, val(p.ans) - g));
      return i < 0 ? null : `You left out ${p.b.cats[i]}. Everybody gets a turn!`;
    },
    'read-scale': (p) =>
      p.b.type === 'pict' ? `Every picture stands for ${p.b.scale}, not for 1.` : `Every line goes up by ${p.b.scale}, not by 1.`,
    'same-number': (p, g) => `${F$(g)} is just one of them. How many more does the bigger one have?`,
    added: (p) => (/more|fewer/.test(p.ask) ? 'You put both of them together. We want to know how far apart they are.' : null),
  },
  plot_read: {
    'used-total': (p, g) => `${g} is all the worms together. We want just the tallest stack.`,
    'off-by-one': () => 'So close! Every X is one worm. Point at each X as you count.',
  },
  plot_total: {
    'off-by-one': () => 'So close! Count the hops from the first X to the last X.',
    added: (p) => (/longer/.test(p.ask) ? 'You put both of them together. We want to know how far apart they are.' : null),
  },
  plot_share: {
    'wrong-row': (p, g) => `${F$(g)} is how much is in one jug now. Pour all of it together first, and then share.`,
    'off-by-one': (p, g) =>
      p.b.k === 'jugs'
        ? `Try it: ${p.b.list.length} jugs with ${g} each is ${p.b.list.length * g}. There are ${p.b.list.reduce((a, j) => a + j.at, 0)} in all.`
        : 'So close! Put it all together again, and then share it.',
  },
  story_parts: { 'extra-number': leftOut },
  story_multi: { 'extra-number': leftOut, 'one-step': firstPart },
  story_two: { 'one-step': firstPart, 'off-by-one': () => 'Just one off! Do the two parts of the story once more, one by one.' },
  story_ten_times: { 'same-number': (p, g) => `${F$(g)} is the one we know. We want the other one.` },
  frac_equiv: { 'top-only': () => 'The tops are not the same, so the bottoms cannot be the same. Do the same times to both.' },
  story_ten_more: {
    'off-by-one': (p) =>
      (p.args?.by ?? 10) > 1
        ? `Just one off! Only the ${p.args?.by === 100 ? 'hundreds' : 'tens'} change. The ones stay the same.`
        : 'Just one off! It is only one step.',
  },
  story_frac_same: {
    'off-by-one': (p, g) => `Just one off! Check it: ${fracs(p.ask)[0]} and ${g}/${nums(p.ask.split('into')[1])[0]} must be just as long.`,
  },
  factor_pair: { 'same-number': (p, g) => LINES['same-number'](facts(p), g, p) },
};
function lineUp(p) {
  const f = facts(p);
  if (!f) return null;
  const s = dots(f.a) < dots(f.b) ? f.a : f.b;
  return dots(f.a) === dots(f.b)
    ? null
    : `${s} has ${dots(s) ? `${digit(s, -dots(s))} ${UNIT[-dots(s)]}${digit(s, -dots(s)) === 1 ? '' : 's'} at the end` : 'only ones'}. Line up the dots, so tenths are under tenths.`;
}
