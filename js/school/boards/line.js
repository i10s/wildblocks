// line.js: number lines (whole, fraction, decimal, time), rulers, and the coordinate grid.
import {
  kind,
  INK,
  WHITE,
  ONE,
  TEN,
  HUN,
  RED,
  SUN,
  SOFT,
  LINE,
  col,
  isInt,
  isNum,
  span,
  clamp,
  round,
  commas,
  txt,
  textW,
  rect,
  circle,
  line,
  path,
  knob,
  blank,
  shade,
} from './kit.js';
import { long, longNames, thing, isThing } from './things.js';

export const fracText = (v, d, mixed = true) => {
  const n = Math.round(v * d);
  if (n % d === 0) return String(n / d);
  if (!mixed || n < d) return `${n}/${d}`;
  return `${Math.floor(n / d)} ${n % d}/${d}`;
};
const clockText = (m) => {
  const q = ((Math.round(m) % 720) + 720) % 720;
  return `${Math.floor(q / 60) || 12}:${String(q % 60).padStart(2, '0')}`;
};
// A third is not 0.333: on a fraction line every place is pulled to the exact tick when it is this close.
const onTick = (s, v) => {
  const q = s.den ? Math.round(v * s.den) / s.den : v;
  return s.den && Math.abs(q - v) < 0.004 ? q : round(v);
};
const PIN = (t, c, k = 1) =>
  `<g transform="scale(${k})">${path('M0 -4C-14 -22 -26 -30 -26 -48a26 26 0 0 1 52 0C26 -30 14 -22 0 -4z', c, { st: 4 })}${txt(0, -48, t, { s: 26, max: 44, c: WHITE })}</g>`;

// ---------- line: the number line ----------
const lineX = (s, v) => 44 + ((v - s.from) / (s.to - s.from)) * 552;
kind('line', {
  about: 'A number line with ticks, hops and a pin. It can count in ones, tens, fractions (den), decimals or clock time.',
  fields: {
    from: 'left end (needed)',
    to: 'right end (needed)',
    step: 'space between ticks, normal is 1 (or 1/den)',
    den: 'cut every whole into this many parts and write fractions, 2 to 12',
    label: 'write a number at every how many ticks, 0 for none',
    as: 'num, frac or time (then numbers are minutes: 150 is 2:30)',
    improper: 'true writes 5/4 and not 1 1/4',
    marks: 'dots on the line, a list like [{"v":7,"t":"start","c":"blue"}] or just [7, 12]',
    hops: 'curved jumps, a list of [from, to] or [from, to, "+10"]',
    hide: 'numbers shown as ?, a list',
    pin: 'where the pin is',
    snap: 'how far the pin jumps when he drags it, normal is one tick',
    tools: 'hop buttons for hands hop, like [10, 1, -1]',
    pinText: 'a word on the pin',
  },
  hands: { pin: 'drag the pin along the line', hop: 'tap the hop buttons to jump along from the pin' },
  state: '{ at (where the pin is), hops: [sizes] }',
  parts: 'hop, mark, pin, tick, num',
  ex: {
    k: 'line',
    from: 0,
    to: 20,
    label: 5,
    marks: [8],
    hops: [
      [8, 10],
      [10, 13],
    ],
  },
  exs: [
    { k: 'line', from: 0, to: 2, den: 4, marks: [{ v: 1.25, c: 'pink' }] },
    { k: 'line', from: 0, to: 1, step: 0.1, label: 5, marks: [0.7] },
    { k: 'line', from: 150, to: 210, step: 5, label: 3, as: 'time', hops: [[155, 180, '25 min']] },
  ],
  exh: { k: 'line', from: 0, to: 100, step: 10, label: 1, pin: 0, snap: 5, hands: 'pin' },
  check(s, bad) {
    if (!isNum(s.from, -1000, 1e6) || !isNum(s.to, -1000, 1e6) || s.to <= s.from) return bad('from and to must be numbers, from smaller than to');
    if (s.den != null && !isInt(s.den, 2, 12)) bad('den must be 2 to 12');
    const st = s.step ?? (s.den ? 1 / s.den : 1);
    if (!isNum(st, 1e-4) || (s.to - s.from) / st > 101) bad('100 ticks at most: use a bigger step');
    if (s.label != null && !isInt(s.label, 0, 100)) bad('label must be a whole number of ticks');
    if (s.as != null && !['num', 'frac', 'time'].includes(s.as)) bad('as must be num, frac or time');
    const inn = (v) => isNum(v, s.from - 1e-9, s.to + 1e-9);
    if (s.marks != null && (!Array.isArray(s.marks) || s.marks.length > 14 || !s.marks.every((m) => inn(typeof m === 'object' ? m?.v : m))))
      bad('marks must be on the line');
    if (s.hops != null && (!Array.isArray(s.hops) || s.hops.length > 24 || !s.hops.every((h) => Array.isArray(h) && inn(h[0]) && inn(h[1]))))
      bad('hops must be a list of [from, to] on the line');
    if (s.pin != null && !inn(s.pin)) bad('pin must be on the line');
    if (s.hide != null && !Array.isArray(s.hide)) bad('hide must be a list');
    if (s.tools != null && (!Array.isArray(s.tools) || s.tools.length > 5 || !s.tools.every((v) => isNum(v)))) bad('tools must be up to 5 numbers');
    if (s.hands === 'hop' && !s.tools) bad('tools are missing');
  },
  norm(s) {
    const step = s.step ?? (s.den ? 1 / s.den : 1),
      n = Math.round((s.to - s.from) / step),
      as = s.as || (s.den ? 'frac' : 'num');
    return {
      hops: [],
      hide: [],
      ...s,
      step,
      as,
      // fractions: every tick when there is room, else only the whole numbers
      label: s.label ?? (s.den ? (n <= 10 ? 1 : s.den) : n <= (as === 'num' ? 20 : 12) ? 1 : n <= 50 ? 5 : 10),
      marks: (s.marks || []).map((m) => (typeof m === 'object' ? { ...m, v: onTick(s, m.v) } : { v: onTick(s, m) })),
      hops: (s.hops || []).map((h) => [onTick(s, h[0]), onTick(s, h[1]), ...h.slice(2)]),
      pin: s.pin != null ? onTick(s, s.pin) : s.hands ? s.from : null,
      snap: s.snap || step,
    };
  },
  draw(s) {
    const n = Math.round((s.to - s.from) / s.step),
      up = Math.max(...s.hops.map((h) => Math.abs(h[1] - h[0])), 0) / (s.to - s.from),
      arc = (h) => clamp(36 + (74 * Math.abs(h[1] - h[0])) / (s.to - s.from) / (up || 1), 34, 104),
      top = s.hops.length ? 134 : s.marks.some((m) => m.t) || s.pin != null ? 92 : 42,
      y = top + 6,
      nodes = [],
      T = (v) => (s.as === 'time' ? clockText(v) : s.as === 'frac' ? fracText(v, s.den, !s.improper) : commas(round(v, 1000))),
      lab = span(n + 1, (i) => i).filter((i) => s.label && i % s.label === 0),
      sp = (552 / Math.max(1, n)) * (s.label || 1),
      fs = Math.min(
        30,
        ...lab.map((i) => {
          const w = textW(T(s.from + i * s.step), 30);
          // the first and last number must not stick out of the picture
          return 30 * Math.min(1, ((sp - 6) / w) * (lab.length > 1 ? 1 : 9), i === 0 || i === n ? 86 / w : 1);
        }),
      );
    nodes.push({
      k: 'base',
      y,
      z: 0,
      from: { o: 0 },
      svg: line(14, 0, 626, 0, { w: 6 }) + path('M618 -10l12 10-12 10M22 -10l-12 10 12 10', 'none', { st: 6 }),
    });
    for (let i = 0; i <= n; i++) {
      const v = s.from + i * s.step,
        big = s.label ? i % s.label === 0 : i === 0 || i === n,
        whole = s.den ? Math.abs(v - Math.round(v)) < 1e-6 : big;
      nodes.push({
        k: 'k' + round(v, 1e5),
        p: 'tick',
        x: lineX(s, v),
        y,
        z: 0,
        from: { o: 0 },
        svg: line(0, whole ? -17 : big ? -13 : -8, 0, whole ? 17 : big ? 13 : 8, { w: whole ? 5 : 3.5 }),
      });
      if (s.label && i % s.label === 0) {
        const hid = s.hide.some((q) => Math.abs(q - v) < 1e-6);
        nodes.push({
          k: 'n' + round(v, 1e5),
          p: 'num',
          x: lineX(s, v),
          y: y + (s.as === 'frac' ? 50 : 40),
          z: 1,
          from: { o: 0 },
          svg: txt(0, 0, hid ? '?' : T(v), { s: hid ? 34 : s.as === 'frac' ? Math.max(20, fs) : fs, c: hid ? '#d0303f' : INK }),
        });
      }
    }
    s.hops.forEach(([a, b, t], i) => {
      const x1 = lineX(s, a),
        x2 = lineX(s, b),
        h = arc([a, b]),
        c = i % 2 ? ONE : TEN,
        d = Math.sign(x2 - x1) || 1,
        tx = t ?? (b >= a ? '+' : '−') + (s.as === 'frac' ? fracText(Math.abs(b - a), s.den) : commas(round(Math.abs(b - a), 1000)));
      nodes.push({
        k: 'h' + i,
        p: 'hop',
        x: 0,
        y: y - 9,
        z: 2,
        from: { o: 0, s: 1 },
        delay: i * 380,
        svg:
          `<path class="draw" pathLength="1" d="M${x1} 0Q${(x1 + x2) / 2} ${-h * 1.7} ${x2} -3" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path class="draw" pathLength="1" d="M${x1} 0Q${(x1 + x2) / 2} ${-h * 1.7} ${x2} -3" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>` +
          path(`M${x2 - 12 * d} -17L${x2} -2L${x2 + 3 * d} -20`, 'none', { sc: INK, st: 5 }) +
          txt((x1 + x2) / 2, -h * 0.85 - 15, tx, { s: 25, c: shade(c, -0.45), halo: WHITE }),
      });
    });
    s.marks.forEach((m, i) =>
      nodes.push({
        k: 'm' + i,
        p: 'mark',
        x: lineX(s, m.v),
        y,
        z: 3,
        delay: 120 * i,
        svg: circle(0, 0, 12, col(m.c, i + 3), { st: 4 }) + (m.t ? txt(0, -34, m.t, { s: 24, halo: WHITE }) : ''),
      }),
    );
    if (s.pin != null)
      nodes.push({
        k: 'pin',
        p: 'pin',
        x: lineX(s, s.pin),
        y: y - 4,
        z: 4,
        on: s.hands === 'pin' ? 'slide' : null,
        id: 'pin',
        hit: [40, 60],
        svg:
          PIN(s.pinText || (s.hands === 'hop' ? T(s.pin) : ''), RED, 1.02) +
          (s.hands === 'hop'
            ? ''
            : circle(-8, -54, 6, WHITE, { st: 0 }) +
              circle(9, -54, 6, WHITE, { st: 0 }) +
              circle(-7, -53, 3, INK, { st: 0 }) +
              circle(10, -53, 3, INK, { st: 0 }) +
              path('M-9 -38q9 8 18 0', 'none', { st: 3.5 })),
      });
    let h = y + (s.as === 'frac' ? 86 : 66);
    if (s.hands === 'hop') {
      s.tools.forEach((v, i) =>
        nodes.push({
          k: 'tool' + i,
          x: 320 + (i - (s.tools.length - 1) / 2) * 112,
          y: h + 32,
          z: 4,
          on: 'tap',
          id: 'hop' + i,
          hit: [48, 32],
          svg: knob(
            (v < 0 ? '−' : '+') + (s.as === 'frac' ? fracText(Math.abs(v), s.den) : Math.abs(v)),
            v < 0 ? '#ff9fc4' : i % 2 ? '#7cc8ff' : SUN,
            { w: 100, h: 62, s: 28 },
          ),
        }),
      );
      h += 74;
    }
    return { w: 640, h, nodes, alt: `number line from ${T(s.from)} to ${T(s.to)}` };
  },
  bg: (s) => (s.hands === 'pin' ? 'slide' : null),
  act(s, e) {
    if (s.hands === 'pin' && (e.type === 'slide' || e.type === 'end')) {
      const v = clamp(s.from + Math.round((((e.x - 44) / 552) * (s.to - s.from)) / s.snap) * s.snap, s.from, s.to);
      if (e.type === 'slide' && !e.first && Math.abs(v - s.pin) < 1e-9) return null;
      return { ...s, pin: onTick(s, v) };
    }
    if (s.hands === 'hop' && e.type === 'tap' && String(e.id).startsWith('hop')) {
      const d = s.tools[+e.id.slice(3)],
        v = onTick(s, s.pin + (s.den ? Math.round(d * s.den) / s.den : d));
      if (v < s.from - 1e-9 || v > s.to + 1e-9) return null;
      const L = s.hops.at(-1),
        back = L && Math.abs(L[0] - v) < 1e-9 && Math.sign(L[1] - L[0]) !== Math.sign(d);
      e.sfx = 'boing';
      return { ...s, pin: v, hops: back ? s.hops.slice(0, -1) : [...s.hops, [s.pin, v]].slice(-24) };
    }
    return null;
  },
  read: (s) => ({ at: s.pin == null ? null : round(s.pin), hops: s.hops.map((h) => round(h[1] - h[0])) }),
});

// ---------- ruler ----------
const rulU = (s) => (600 - 30) / s.len;
kind('ruler', {
  about: 'Something to measure on a ruler, in centimeters, millimeters, meters, or with little blocks laid end to end.',
  fields: {
    unit: 'cm, mm, m, dm or block (needed)',
    len: 'how long the ruler is, 3 to 30',
    size: 'how long the thing is (needed)',
    from: 'where the thing starts, normal is 0',
    thing: `what is measured: ${longNames.join(', ')}`,
    thing2: 'a second thing above it, to compare',
    size2: 'how long the second thing is',
    sub: 'small ticks in every unit: 1, 2, 4, 8 or 10',
    flag: 'where the flag stands',
    laid: 'for block: how many blocks are laid down',
    name: 'a word written on the thing',
    gap: 'for block: true leaves silly gaps (a mistake to spot)',
  },
  hands: { flag: 'drag the flag to where the thing ends', draw: 'drag to make the thing longer or shorter', lay: 'tap to lay down one more block' },
  state: '{ at (flag), size, laid }',
  parts: 'thing, thing2, ruler, block, flag',
  ex: { k: 'ruler', unit: 'cm', len: 8, size: 5, thing: 'worm' },
  exs: [
    { k: 'ruler', unit: 'cm', len: 15, size: 11, thing: 'pencil', size2: 7, thing2: 'crayon' },
    { k: 'ruler', unit: 'cm', len: 6, sub: 4, size: 3.25, thing: 'ribbon' },
    { k: 'ruler', unit: 'block', len: 10, size: 6, laid: 6, thing: 'snake' },
  ],
  exh: { k: 'ruler', unit: 'cm', len: 12, size: 9, thing: 'tongue', flag: 0, hands: 'flag' },
  check(s, bad) {
    if (!['cm', 'mm', 'm', 'dm', 'in', 'block'].includes(s.unit)) bad('unit must be cm, mm, m, dm or block');
    if (s.len != null && !isInt(s.len, 3, 30)) bad('len must be 3 to 30');
    const L = s.len || 12;
    if (!isNum(s.size, 0, L)) bad('size must fit on the ruler');
    for (const f of ['from', 'size2', 'flag']) if (s[f] != null && !isNum(s[f], 0, L)) bad(`${f} must be on the ruler`);
    if ((s.from || 0) + (s.size || 0) > L) bad('the thing sticks out past the ruler');
    if (s.sub != null && ![1, 2, 4, 8, 10].includes(s.sub)) bad('sub must be 1, 2, 4, 8 or 10');
    for (const f of ['thing', 'thing2']) if (s[f] != null && !longNames.includes(s[f])) bad(`${f} must be one of: ${longNames.join(', ')}`);
    if (s.laid != null && !isInt(s.laid, 0, L)) bad('laid must be 0 to len');
  },
  norm: (s) => ({
    len: 12,
    from: 0,
    thing: 'worm',
    sub: s.unit === 'cm' ? 2 : s.unit === 'in' ? 2 : 1,
    laid: 0,
    ...s,
    flag: s.flag ?? (s.hands === 'flag' ? 0 : null),
  }),
  draw(s) {
    const u = rulU(s),
      X = (v) => 32 + v * u,
      two = s.size2 != null,
      y1 = two ? 92 : 42,
      yr = y1 + (s.flag != null ? 76 : 46),
      nodes = [],
      h = 56,
      blk = s.unit === 'block',
      bare = blk && !s.laid && s.hands !== 'lay'; // only two things side by side: no empty tray, just the line where both start
    if (bare) nodes.push({ k: 'start', x: X(0) - 9, y: 0, z: 0, from: { o: 0 }, svg: line(0, two ? 4 : 10, 0, y1 + 34, { c: LINE, w: 5, dash: '1 12' }) });
    if (two) nodes.push({ k: 'thing2', p: 'thing2', x: X(0), y: 36, z: 1, from: { o: 0 }, svg: long(s.thing2 || 'crayon', s.size2 * u, h) });
    if (s.size > 0)
      nodes.push({
        k: 'thing',
        p: 'thing',
        x: X(s.from),
        y: y1,
        z: 1,
        from: { o: 0 },
        svg: long(s.thing, Math.max(8, s.size * u), h) + (s.name ? txt((s.size * u) / 2, 0, s.name, { s: 24, halo: WHITE }) : ''),
      });
    if (bare) {
      // nothing under it
    } else if (blk) {
      nodes.push({ k: 'mat', x: 0, y: yr, z: 0, svg: rect(X(0) - 8, 0, s.len * u + 16, 62, 14, SOFT, { st: 3, sc: LINE }) });
      for (let i = 0; i < s.laid; i++)
        nodes.push({
          k: 'bl' + i,
          p: 'block',
          x: X(i * (s.gap ? 1.18 : 1) + 0.5),
          y: yr + 31,
          z: 1,
          delay: i * 90,
          svg: rect(-u / 2 + 1, -22, u - 2, 44, 8, i % 2 ? TEN : ONE, { st: 3.5 }),
        });
    } else {
      nodes.push({
        k: 'ruler',
        p: 'ruler',
        x: 0,
        y: yr,
        z: 0,
        from: { o: 0 },
        svg:
          rect(X(0) - 18, 0, s.len * u + 36, 84, 10, '#ffe08a', { st: 4 }) +
          `<path d="${span(s.len * s.sub + 1, (i) => {
            const w = i % s.sub === 0,
              hf = s.sub > 2 && i % (s.sub / 2) === 0;
            return `M${round(X(i / s.sub), 100)} 2v${w ? 34 : hf ? 24 : 14}`;
          }).join('')}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` +
          span(s.len + 1, (i) => txt(X(i), 54, i, { s: Math.min(30, u * 0.72) })).join('') +
          txt(X(0) - 4, 72, { in: 'inches', m: 'meters', mm: 'mm', dm: 'dm' }[s.unit] || 'cm', { s: 15, a: 'start', c: '#8a5a2a' }),
      });
    }
    for (const [v, k] of [
      [s.from, 'ga'],
      [s.from + s.size, 'gb'],
    ])
      if (s.size > 0 && !blk && !s.hands)
        nodes.push({ k, x: X(v), y: 0, z: 2, from: { o: 0 }, svg: line(0, y1 - 28, 0, yr + 4, { c: RED, w: 3, dash: '7 7' }) });
    if (s.flag != null)
      nodes.push({
        k: 'flag',
        p: 'flag',
        x: X(s.flag),
        y: yr + 6,
        z: 4,
        on: 'slide',
        id: 'flag',
        hit: [34, 60],
        svg: line(0, 0, 0, -112, { w: 6 }) + path('M2 -112h46l-12 16 12 16H2z', RED, { st: 4 }) + circle(0, 0, 9, RED, { st: 4 }),
      });
    let H = bare ? y1 + 44 : yr + (blk ? 74 : 94);
    if (s.hands === 'draw')
      nodes.push({
        k: 'grip',
        x: X(s.from + s.size),
        y: y1,
        z: 4,
        on: 'slide',
        id: 'grip',
        hit: [34, 34],
        svg: circle(0, 0, 22, SUN, { st: 4 }) + path('M-7 -6l-6 6 6 6M7 -6l6 6-6 6', 'none', { st: 4 }),
      });
    if (s.hands === 'lay') {
      nodes.push(
        { k: 'add', x: 260, y: H + 34, z: 3, on: 'tap', id: 'add', hit: [80, 32], svg: knob('one more', SUN, { w: 160, h: 62, s: 26 }) },
        { k: 'sub', x: 430, y: H + 34, z: 3, on: 'tap', id: 'sub', hit: [60, 32], svg: knob('take off', '#ff9fc4', { w: 140, h: 62, s: 24 }) },
      );
      H += 74;
    }
    return { w: 640, h: H, nodes, alt: `a ${s.thing} next to a ruler` };
  },
  bg: (s) => (s.hands === 'flag' || s.hands === 'draw' ? 'slide' : null),
  act(s, e) {
    const u = rulU(s),
      v = clamp(Math.round(((e.x - 32) / u) * s.sub) / s.sub, 0, s.len);
    if (s.hands === 'lay') {
      if (e.type !== 'tap' || !/add|sub/.test(e.id)) return null;
      const n = s.laid + (e.id === 'add' ? 1 : -1);
      return n < 0 || n > s.len ? null : { ...s, laid: n };
    }
    if (e.type !== 'slide' && e.type !== 'end') return null;
    if (s.hands === 'flag') return { ...s, flag: v };
    if (s.hands === 'draw') return { ...s, size: clamp(v - s.from, 0, s.len - s.from) };
    return null;
  },
  read: (s) => ({ at: s.flag, size: s.size, laid: s.laid }),
});

// ---------- grid: the coordinate grid ----------
kind('grid', {
  about: 'A coordinate grid (first across, then up) with points, lines between them, and names.',
  fields: {
    max: 'how far both ways it goes, 5 to 12, normal is 10',
    maxX: 'how far across, when it is different',
    maxY: 'how far up, when it is different',
    step: 'what one square is worth on the up line, normal 1',
    stepX: 'what one square is worth going across',
    pts: 'points, a list like [{"x":3,"y":5,"t":"A","thing":"gem"}]',
    path: 'true joins the points in order, "shape" also closes it',
    x: 'name of the line going across',
    y: 'name of the line going up',
    walk: 'true draws arrows from 0 across and then up to the last point',
  },
  hands: {
    point: 'tap the grid to put a point, tap it again to take it away',
    move: 'tap to put the one point',
    fill: 'type how far across and how far up the point is',
  },
  state: '{ x, y (the last point), pts: [[x, y], ..], all: ["x,y", ..] in ABC order }',
  parts: 'pt, path, walk',
  ex: { k: 'grid', max: 8, pts: [{ x: 3, y: 5, t: 'gem', thing: 'gem' }], walk: true },
  exs: [
    {
      k: 'grid',
      max: 10,
      pts: [
        { x: 2, y: 2 },
        { x: 8, y: 2 },
        { x: 8, y: 6 },
        { x: 2, y: 6 },
      ],
      path: 'shape',
    },
  ],
  exh: { k: 'grid', max: 6, hands: 'move' },
  check(s, bad) {
    for (const f of ['max', 'maxX', 'maxY']) if (s[f] != null && !isInt(s[f], 3, 12)) bad(`${f} must be 3 to 12`);
    if (s.pts != null) {
      const mx = (s.maxX || s.max || 10) * (s.stepX || 1),
        my = (s.maxY || s.max || 10) * (s.step || 1);
      if (!Array.isArray(s.pts) || s.pts.length > 12 || !s.pts.every((p) => p && isNum(p.x, 0, mx) && isNum(p.y, 0, my)))
        bad('pts must be on the grid');
      if (Array.isArray(s.pts) && s.pts.some((p) => p?.thing != null && !isThing(p.thing))) bad('unknown thing');
    }
    for (const f of ['step', 'stepX']) if (s[f] != null && !isNum(s[f], 0.1, 1000)) bad(`${f} must be a number`);
  },
  norm: (s) => ({ step: 1, stepX: 1, pts: [], ...s, mx: s.maxX || s.max || 10, my: s.maxY || s.max || 10 }),
  draw(s) {
    const u = Math.min(560 / s.mx, 340 / s.my),
      w = u * s.mx,
      h = u * s.my,
      x0 = (640 - w) / 2 + 14,
      y0 = 22 + h,
      X = (v) => x0 + (v / s.stepX) * u,
      Y = (v) => y0 - (v / s.step) * u,
      nodes = [],
      fs = Math.min(24, u * 0.62);
    nodes.push({
      k: 'g',
      z: 0,
      from: { o: 0 },
      svg:
        rect(x0, 22, w, h, 4, WHITE, { st: 3, sc: '#9fb0cf' }) +
        `<path d="${span(s.mx + 1, (i) => `M${x0 + i * u} 22v${h}`).join('')}${span(s.my + 1, (i) => `M${x0} ${22 + i * u}h${w}`).join('')}" stroke="#c4d0e6" stroke-width="2"/>` +
        line(x0, 14, x0, y0, { w: 6 }) +
        line(x0, y0, x0 + w + 10, y0, { w: 6 }) +
        span(s.mx + 1, (i) => txt(x0 + i * u, y0 + 20, round(i * s.stepX), { s: fs })).join('') +
        span(s.my, (i) => txt(x0 - 10, y0 - (i + 1) * u, round((i + 1) * s.step), { s: fs, a: 'end' })).join('') +
        (s.x ? txt(x0 + w / 2, y0 + 46, s.x, { s: 22, c: '#1463b8' }) : '') +
        (s.y ? `<g transform="translate(${x0 - 48} ${22 + h / 2}) rotate(-90)">${txt(0, 0, s.y, { s: 22, c: '#1463b8' })}</g>` : ''),
    });
    if (s.path && s.pts.length > 1)
      nodes.push({
        k: 'path',
        p: 'path',
        z: 1,
        from: { o: 0 },
        delay: 300,
        svg: path(
          s.pts.map((p, i) => `${i ? 'L' : 'M'}${X(p.x)} ${Y(p.y)}`).join('') + (s.path === 'shape' ? 'z' : ''),
          s.path === 'shape' ? 'rgba(58,160,255,.25)' : 'none',
          { sc: ONE, st: 6 },
        ),
      });
    const L = s.pts.at(-1);
    if (s.walk && L)
      nodes.push({
        k: 'walk',
        p: 'walk',
        z: 2,
        from: { o: 0 },
        svg:
          (L.x
            ? line(X(0), y0, X(L.x) - 4, y0, { c: TEN, w: 9 }) +
              txt((X(0) + X(L.x)) / 2, y0 - 18, `${L.x} across`, { s: 22, halo: WHITE, c: '#a85b00' })
            : '') +
          (L.y
            ? line(X(L.x), y0 - 6, X(L.x), Y(L.y) + 12, { c: HUN, w: 9 }) +
              txt(X(L.x) + 10, (y0 + Y(L.y)) / 2, `${L.y} up`, { s: 22, a: 'start', halo: WHITE, c: '#14703a' })
            : ''),
      });
    s.pts.forEach((p, i) =>
      nodes.push(
        {
          k: 'p' + i,
          p: 'pt',
          x: X(p.x),
          y: Y(p.y),
          z: 3,
          delay: i * 140,
          svg: p.thing ? thing(p.thing, 40) : circle(0, 0, 10, col(p.c, i + 3), { st: 4 }),
        },
        ...(p.t
          ? [
              {
                k: 't' + i,
                x: X(p.x) + 22,
                y: Math.max(14, Y(p.y) - 22),
                z: 4,
                delay: i * 140,
                svg: txt(0, 0, p.t, { s: 24, a: 'start', halo: WHITE }),
              },
            ]
          : []),
      ),
    );
    let tall = y0 + (s.x ? 62 : 38);
    if (s.hands === 'fill') {
      const at = s.at || 0;
      ['(', ',', ')'].forEach((c, i) => nodes.push({ k: 'br' + i, x: 200 + i * 120, y: tall + 36, z: 4, svg: txt(0, 0, c, { s: 54 }) }));
      ['across', 'up'].forEach((w, i) =>
        nodes.push({
          k: 'fb' + i,
          x: 260 + i * 120,
          y: tall + 34,
          z: 5,
          on: 'tap',
          id: 'blank:' + i,
          hit: [44, 32],
          svg: blank(s.fill?.[i], 84, 58, at === i) + txt(0, 44, w, { s: 18, c: i ? '#14703a' : '#a85b00' }),
        }),
      );
      tall += 92;
    }
    return { w: 640, h: tall, nodes, alt: `grid with ${s.pts.length} points` };
  },
  blanks: () => 2,
  bg: (s) => (s.hands === 'fill' ? null : 'tap'),
  act(s, e) {
    if (e.type !== 'tap') return null;
    const u = Math.min(560 / s.mx, 340 / s.my),
      x0 = (640 - u * s.mx) / 2 + 14,
      y0 = 22 + u * s.my,
      x = Math.round((e.x - x0) / u),
      y = Math.round((y0 - e.y) / u);
    if (x < 0 || y < 0 || x > s.mx || y > s.my) return null;
    const px = round(x * s.stepX),
      py = round(y * s.step),
      i = s.pts.findIndex((p) => p.x === px && p.y === py);
    e.sfx = 'pop';
    if (s.hands === 'move') return { ...s, pts: [{ x: px, y: py, thing: s.pts[0]?.thing }] };
    return { ...s, pts: i >= 0 ? s.pts.filter((_, q) => q !== i) : [...s.pts, { x: px, y: py }].slice(-12) };
  },
  read: (s) => ({
    x: s.pts.at(-1)?.x ?? null,
    y: s.pts.at(-1)?.y ?? null,
    pts: s.pts.map((p) => [p.x, p.y]),
    all: s.pts.map((p) => `${p.x},${p.y}`).sort(),
  }),
});
