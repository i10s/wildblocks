// seen.mjs: which numbers can a child find on a picture? Printed ones, and everything he can count or read off.
//   seen(spec)      -> Set of numbers (fractions and decimals as numbers)
//   numbers(text)   -> the numbers in a sentence, each { v, t, unit } with the word that follows it
//   amounts(spec)   -> { ten: [5], one: [13], row: [4], ... } how many of each thing the picture shows
import { normal } from '../js/school/boards.js';

const COIN = { p: 1, c2: 2, n: 5, d: 10, q: 20, h: 50, b1: 100, b2: 200, b5: 500, b10: 1000, b20: 2000, b50: 5000, b100: 10000 };
const sum = (l) => l.reduce((a, b) => a + (+b || 0), 0);
export const value = (t) => {
  const s = String(t).replace(/,/g, ''),
    m = /^(?:(\d+) )?(\d+)\/(\d+)$/.exec(s);
  return m ? +(m[1] || 0) + m[2] / m[3] : +s;
};
const round = (v) => Math.round(v * 1e6) / 1e6;
const FIND =
  /(?<![\d.,/])(\d+ \d+\/\d+|\d+\/\d+|\d[\d,]*(?:\.\d+)?)(?:\s+(?:more |big |little |whole |loose |full |colored |equal |extra |orange |blue |green )?([a-z]+))?/gi;
export const numbers = (text) =>
  [...String(text || '').matchAll(FIND)].map((m) => ({
    t: m[1].replace(/,$/, ''),
    v: round(value(m[1].replace(/,$/, ''))),
    unit: (m[2] || '').toLowerCase().replace(/(?<=[^s])s$/, ''),
  }));

// Every number in the texts of a picture: caps, lines, cells, names.
function printed(o, out) {
  if (typeof o === 'number') out.push(o);
  else if (typeof o === 'string')
    numbers(o).forEach((n) => {
      out.push(n.v);
      n.t.split(/[ /]/).forEach((q) => out.push(+q));
      if (/ /.test(n.t)) out.push(value(n.t.split(' ')[1]));
    });
  else if (Array.isArray(o)) o.forEach((q) => printed(q, out));
  else if (o && typeof o === 'object') Object.values(o).forEach((q) => printed(q, out));
}
const EXTRA = {
  tens: (s) => [
    s.n + (s.ghost || 0),
    ...counting(s.n + (s.loose || 0)),
    s.n - (s.b || 0),
    s.b || 0,
    s.n - (s.cross || 0),
    s.cross || 0,
    s.n + (s.loose || 0),
    s.loose || 0,
    (s.frames || 1) * (s.five ? 5 : 10) - s.n,
    Math.floor(s.n / 10),
    s.n % 10,
    Math.min(5, s.n),
    10,
    s.frames || 1,
    ...counting(s.n),
  ],
  groups(s) {
    const l = s.each || Array(s.g).fill(s.s ?? 0),
      done = [];
    l.reduce((a, b) => (done.push(a + b), a + b), 0);
    return [
      s.g,
      ...l,
      ...done,
      sum(l) + (s.left || 0),
      s.left || 0,
      s.pile || 0,
      Math.max(...l) - Math.min(...l),
      ...(s.g < 5 ? counting(sum(l)) : []),
    ];
  },
  pic: (s) => [...s.sets.map((q) => q.n), ...counting(sum(s.sets.map((q) => q.n))), s.cross || 0, sum(s.sets.map((q) => q.n)) - (s.cross || 0)],
  chart: (s) => range(s.from ?? 1, s.to ?? 100),
  blocks: (s) =>
    s.rows
      ? s.rows.flatMap((n) => [n, ...digits(n), ...places(n)])
      : [
          ...Object.values(blockAmounts(s)).flat(),
          blockTotal(s),
          ...countOn(blockAmounts(s)),
          ...places(blockTotal(s)),
          ...['h', 't', 'o'].flatMap((k) => (s.cross?.[k] ? [s.cross[k], (s[k] ?? 0) - s.cross[k]] : [])),
        ],
  place: (s) => [...digits(s.n ?? ''), ...places(s.n ?? 0)],
  bonds: (s) => [sum(s.parts), ...s.parts],
  eq: () => [],
  column: (s) => {
    const r = { '+': s.a + s.b + (s.c || 0), '-': s.a - s.b, x: s.a * s.b, '/': s.a / s.b }[s.op];
    return [
      r,
      ...digits(s.a),
      ...digits(s.b),
      ...digits(round(r)),
      Math.floor(r),
      s.op === '/' ? s.a % s.b : 0,
      (s.a % 10) + (s.b % 10),
      ...rowsOf(s),
      ...(s.op === '-' ? digits(s.a).flatMap((d) => [d - 1, d + 10, 9]) : []),
    ];
  },
  line(s) {
    const st = s.step ?? (s.den ? 1 / s.den : 1),
      n = Math.round((s.to - s.from) / st),
      hops = s.hops || [];
    return [
      ...range(0, n).map((i) => round(s.from + i * st)),
      ...hops.flatMap(([a, b]) => [a, b, Math.abs(b - a), ...(s.den ? [round(Math.abs(b - a) * s.den)] : [])]),
      ...counting(hops.length),
      s.den || 0,
      sum(hops.map(([a, b]) => Math.abs(b - a))),
      round(sum(hops.map(([a, b]) => Math.abs(b - a))) * (s.den || 1)),
      n,
      ...(s.as === 'time'
        ? range(0, n).flatMap((i) => {
            const m = s.from + i * st;
            return [Math.floor(m / 60) % 12 || 12, m % 60];
          })
        : []),
    ];
  },
  ruler: (s) => [
    ...range(0, s.len),
    s.size,
    s.size2 || 0,
    (s.from || 0) + s.size,
    Math.abs((s.size2 || 0) - s.size),
    s.laid || 0,
    s.sub || 0,
    s.sub ? 1 / s.sub : 0,
    ...counting(s.laid || 0),
  ],
  grid: (s) => [...range(0, s.maxX || s.max || 10), ...range(0, s.maxY || s.max || 10).map((v) => v * (s.step || 1)), (s.pts || []).length],
  bar: (s) => [
    s.parts ? sum(s.parts.map((q) => (q === '?' ? 0 : q))) : 0,
    s.parts?.length || 0,
    ...(s.rows ? [sum(s.rows.map((q) => q.v)), Math.abs((s.rows[0].v || 0) - (s.rows[1]?.v || 0)), ...s.rows.map((q) => q.v)] : []),
    ...(s.g ? [s.g, s.each * s.g, ...range(1, s.g).map((i) => i * s.each)] : []),
  ],
  fbar: (s) =>
    s.bars
      .flatMap((q) => [q.n, q.d, q.n / q.d, q.d - q.n, 1, 1 / q.d, ...(q.segs || []), ...counting(q.n), Math.floor(q.n / q.d)])
      .concat(s.bars.length, sum(s.bars.map((q) => q.n)), sum(s.bars.map((q) => q.d))),
  fcircle: (s) => {
    const n = sum(s.list.map((q) => q.n)),
      d = s.list[0].d;
    return [
      ...s.list.flatMap((q) => [q.n, q.d, q.n / q.d, q.d - q.n, 1 / q.d]),
      s.list.length,
      n,
      n / d,
      Math.floor(n / d),
      n % d,
      (n % d) / d,
      sum(s.list.map((q) => q.d)),
      ...range(1, s.list.length),
      ...s.list.map((_, i) => sum(s.list.slice(0, i + 1).map((q) => q.n))),
    ];
  },
  array(s) {
    if (s.rects) return [...s.rects.flatMap((q) => [q[2], q[3], q[2] * q[3]]), sum(s.rects.map((q) => q[2] * q[3])), s.rects.length];
    if (s.as === 'frac') {
      const [a, b] = s.rows,
        [c, d] = s.cols;
      return [a, b, c, d, a / b, c / d, a * c, b * d, (a * c) / (b * d)];
    }
    if (s.as === 'area') {
      const [r, c] = [s.rows.map(value), s.cols.map(value)];
      return [
        ...r,
        ...c,
        ...r.flatMap((x) => c.map((y) => x * y)),
        sum(r),
        sum(c),
        sum(r) * sum(c),
        r.length * c.length,
        ...r.map((x) => x * sum(c)),
        ...c.map((y) => y * sum(r)),
      ];
    }
    return [
      s.r,
      s.c,
      s.r * s.c,
      ...range(1, s.r).map((i) => i * s.c),
      ...(s.cutc ? [s.cutc, s.c - s.cutc, s.r * s.cutc, s.r * (s.c - s.cutc)] : []),
      ...(s.cutr ? [s.cutr, s.r - s.cutr, s.c * s.cutr, s.c * (s.r - s.cutr)] : []),
    ];
  },
  clock: (s) => [
    s.h,
    s.m,
    ...range(1, 12),
    ...(s.five || s.arc || s.dig ? range(0, 12).map((i) => i * 5) : [5]),
    ...(s.arc ? [Math.abs(s.arc[1] - s.arc[0]), ...s.arc] : []),
    s.m / 5,
    60 - s.m,
    ...(s.to ? [s.to.h, s.to.m] : []),
  ],
  coins(s) {
    const k = Object.keys(COIN).filter((q) => s[q]),
      all = sum(k.map((q) => s[q] * COIN[q])),
      out = [all, all / 100, all % 100, sum(k.map((q) => s[q]))];
    let run = 0;
    for (const q of k.sort((a, b) => COIN[b] - COIN[a]))
      for (let i = 1; i <= s[q]; i++) {
        run += COIN[q];
        out.push(run, run / 100, i * COIN[q], (i * COIN[q]) / 100, i, COIN[q], COIN[q] / 100);
      }
    return out;
  },
  jugs: (s) =>
    s.list
      .flatMap((q) => [
        q.at,
        ...(q.den ? range(1, q.max * q.den).flatMap((i) => [i, i / q.den]) : []),
        ...range(0, Math.round(q.max / (q.step || (q.max < 10 ? 1 : q.max / 10)))).map((i) => round(i * (q.step || (q.max < 10 ? 1 : q.max / 10)))),
      ])
      .concat(s.list.length, sum(s.list.map((q) => q.at))),
  scale: (s) => [s.at, ...range(0, Math.round(s.max / (s.step || s.max / 10))).map((i) => round(i * (s.step || s.max / 10)))],
  balance: (s) => [sum(s.left.filter((v) => v !== '?')), sum(s.right.filter((v) => v !== '?')), s.x || 0],
  graph(s) {
    if (s.type === 'plot')
      return [
        ...s.pts,
        ...counting(s.pts.length),
        ...[...new Set(s.pts)].map((v) => s.pts.filter((q) => q === v).length),
        Math.max(...s.pts) - Math.min(...s.pts),
        s.den || 0,
      ];
    const m = s.max || Math.max(...s.vals);
    return [
      ...s.vals,
      ...range(0, s.type === 'bar' ? Math.ceil(m / (s.scale || 1)) : 0).map((i) => i * (s.scale || 1)),
      s.scale || 1,
      sum(s.vals),
      s.vals.length,
      ...(s.type === 'tally' ? [5] : []),
      ...s.vals.flatMap((a) => s.vals.map((b) => Math.abs(a - b))),
      ...s.vals.map((v) => v / (s.scale || 1)),
    ];
  },
  shapes: (s) => [...s.list.flatMap((q) => SIDES[q.s] ?? [3, 4, 5, 6]), ...counting(s.list.length)],
  puzzle: () => range(1, 6),
  angle: (s) => [s.deg || 0, 90, 180, ...(s.parts || []), sum(s.parts || []), ...(s.pro ? range(0, 18).map((i) => i * 10) : []), 180 - (s.deg || 0)],
  cubes(s) {
    const v = s.l * s.w * s.h,
      a = s.add ? s.add.l * s.add.w * s.add.h : 0;
    return [
      s.l,
      s.w,
      s.h,
      s.l * s.w,
      v,
      a,
      v + a,
      ...range(1, s.h).map((i) => i * s.l * s.w),
      s.l * s.w * (s.shown ?? s.h),
      s.shown || 0,
      ...(s.add ? [s.add.l, s.add.w, s.add.h, s.l + s.add.l] : []),
    ];
  },
  bins: (s) => counting(s.list.length),
  match: (s) => [s.a.n, s.b.n, Math.abs(s.a.n - s.b.n), s.a.n + s.b.n, ...counting(Math.max(s.a.n, s.b.n))],
  dots: (s) => [...s.parts, sum(s.parts), ...counting(sum(s.parts))],
  cut: (s) =>
    s.list
      .flatMap((q) => {
        const n = q.how === 'x' ? 4 : q.how === 'corner' ? 2 : q.how === 'uneven' ? q.c || 2 : (q.r || 1) * (q.c || 1);
        if (q.cols) return [n, q.r || 1, q.c, q.cols, q.cols * (q.r || 1), q.cols / q.c];
        return [n, q.r || 1, q.c || 1, q.n || 0, (q.n || 0) / n, n - (q.n || 0), 1 / n, ...counting(n)];
      })
      .concat(s.list.length),
  poly: (s) => [...s.sides, sum(s.sides), s.sides.length, ...s.sides.reduce((a, v) => [...a, (a.at(-1) || 0) + v], [])],
  mirror: () => [2],
  where: () => [],
  word: () => [],
  cards: () => [],
  // a table with place names over it: the row 3, 5, 6 shows 356, and also 300 and 50
  table(s) {
    const at = (s.head || []).map((h) => PLACES[h]),
      rows = s.rows.filter((r) => at.some((p) => p != null));
    return rows.flatMap((r) => {
      const l = r.map((v, i) => (at[i] != null && typeof v === 'number' ? v * at[i] : null)).filter((v) => v != null);
      return [...l, sum(l)];
    });
  },
};
const PLACES = { thousands: 1000, hundreds: 100, tens: 10, ones: 1, tenths: 0.1, hundredths: 0.01, thousandths: 0.001 };
const SIDES = {
  circle: [0],
  triangle: [3],
  right_triangle: [3],
  tall_triangle: [3],
  odd_triangle: [3],
  obtuse_triangle: [3],
  square: [4],
  rectangle: [4],
  rhombus: [4],
  trapezoid: [4],
  kite: [4],
  parallelogram: [4],
  pentagon: [5],
  hexagon: [6],
  octagon: [8],
  cube: [6, 8, 12],
};
const range = (a, b) => Array.from({ length: Math.max(0, Math.floor(b - a) + 1) }, (_, i) => a + i);
const counting = (n) => range(1, Math.min(n, 40));
const digits = (n) => String(n).replace(/[^\d]/g, '').split('').map(Number);
// 352 shows 300, 50 and 2, and also 35 tens
const places = (n) => {
  const out = [];
  for (let p = -3; p < 7; p++) {
    const d = Math.floor(round(n / 10 ** p) + 1e-9) % 10;
    out.push(round(d * 10 ** p), Math.floor(round(n / 10 ** p) + 1e-9), round(10 ** p));
  }
  return out;
};
const rowsOf = (s) =>
  s.op === 'x'
    ? digits(s.b)
        .reverse()
        .flatMap((d, i) => [
          d * s.a * 10 ** i,
          d * 10 ** i,
          ...digits(s.a)
            .reverse()
            .map((e, j) => e * d * 10 ** (i + j)),
          ...digits(s.a)
            .reverse()
            .map((e, j) => e * 10 ** j),
        ])
    : [
        ...places(s.a),
        ...places(s.b),
        ...digits(s.a)
          .reverse()
          .map((v, i) => v + (digits(s.b).reverse()[i] || 0)),
        10,
      ];
const blockAmounts = (s) => {
  const q = s.n != null ? normal(s) : s;
  return { thousand: [q.th || 0], hundred: [q.h || 0], ten: [q.t || 0], one: [q.o || 0] };
};
// 1 ten and 4 ones: he counts 10, 11, 12, 13, 14
const countOn = (q) => {
  const b = q.hundred[0] * 100,
    l = range(1, q.ten[0]).map((i) => b + i * 10);
  return [...l, ...range(1, q.one[0]).map((i) => b + q.ten[0] * 10 + i)];
};
const blockTotal = (s) => (s.n != null ? s.n : round(((s.th || 0) * 1000 + (s.h || 0) * 100 + (s.t || 0) * 10 + (s.o || 0)) / 10 ** (s.dec || 0)));

export function seen(spec) {
  const out = [],
    { k, cap, title, ...s } = spec;
  printed(cap, out);
  printed(title, out);
  printed(s, out);
  out.push(...(EXTRA[k]?.(spec) || []));
  return new Set(out.filter((v) => typeof v === 'number' && !Number.isNaN(v)).map(round));
}
// The numbers of a sentence that are not on the picture. more: texts that stand right beside it, like the question.
// "the 4" may be one digit of a number that is there, and "309 thousand" may be the front of 309,060.
export function notSeen(text, spec, more = []) {
  const S = seen(spec),
    d = new Set();
  more.forEach((t) => printed(t, []) ?? numbers(t).forEach((n) => S.add(n.v)));
  S.forEach((v) => digits(v).forEach((q) => d.add(q)));
  return [...String(text).matchAll(FIND)]
    .filter((m) => {
      const n = numbers(m[0])[0],
        before = text.slice(0, m.index),
        front = { thousand: 1000, hundred: 100 }[n.unit];
      return (
        !S.has(n.v) &&
        !(/\b(the|a|an|little)\s$/i.test(before) && n.v < 10 && d.has(n.v)) &&
        !(front && [...S].some((v) => v >= front && Math.floor(v / front) === n.v))
      );
    })
    .map((m) => m[1]);
}
// How many tens, ones, rows, groups and so on are drawn.
export function amounts(s) {
  if (s.k === 'blocks') {
    if (s.rows)
      return s.rows.reduce((o, n) => {
        const d = digits(n).reverse();
        ['one', 'ten', 'hundred'].forEach((k, i) => (o[k] ||= []).push(d[i] || 0));
        return o;
      }, {});
    return blockAmounts(s);
  }
  if (s.k === 'array' && s.r)
    return {
      row: [s.r, s.cutr, s.r - s.cutr].filter((v) => v >= 0),
      column: [s.c, s.cutc, s.c - s.cutc].filter((v) => v >= 0),
      each: [s.c, s.cutc, s.c - s.cutc, s.r].filter((v) => v >= 0),
    };
  if (s.k === 'groups') return { [s.box || 'plate']: [s.g], group: [s.g], each: s.each || [s.s ?? 0] };
  if (s.k === 'coins') return { dime: [s.d || 0], penny: [s.p || 0], nickel: [s.n || 0], quarter: [s.q || 0] };
  if (s.k === 'tens') return { ten: [Math.floor(s.n / 10)], one: [(s.n % 10) + (s.loose || 0)] };
  return null;
}
