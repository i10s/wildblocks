// measure.js: clocks, coins, jugs, scales, the balance, and graphs.
import {
  kind,
  INK,
  WHITE,
  ONE,
  TEN,
  HUN,
  THO,
  PINK,
  SUN,
  LINE,
  RED,
  CYCLE,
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
  cube,
  shade,
} from './kit.js';
import { isThing, thing, thingNames } from './things.js';

// ---------- clock ----------
const mins = (s) => ((s.h % 12) * 60 + s.m + 720) % 720;
const CX = 320,
  CY = 172,
  CR = 156,
  pt = (a, r) => [CX + Math.sin(a) * r, CY - Math.cos(a) * r];
export const timeText = (h, m) => `${h % 12 || 12}:${String(m).padStart(2, '0')}`;
kind('clock', {
  about: 'A round clock with two hands. The hour hand moves along by itself when the minutes change, like a real one.',
  fields: {
    h: 'hour, 1 to 12 (needed)',
    m: 'minutes, 0 to 59 (needed)',
    dig: 'true shows the time in numbers too, "?" shows ?:??',
    five: 'true writes 5, 10, 15 around the outside',
    snap: 'how many minutes the hand jumps when he drags it: 1, 5, 15, 30 or 60',
    arc: 'colour the way from one minute to another, like [0, 25]',
    to: 'a second time in light colours, like {"h":4,"m":15}',
    ap: 'am or pm, written next to the numbers',
  },
  hands: { set: 'drag the hands' },
  state: '{ h, m }',
  parts: 'hour, minute, digital',
  ex: { k: 'clock', h: 3, m: 30, dig: true },
  exs: [{ k: 'clock', h: 7, m: 25, five: true, arc: [0, 25] }],
  exh: { k: 'clock', h: 12, m: 0, snap: 5, five: true, hands: 'set' },
  check(s, bad) {
    if (!isInt(s.h, 1, 12)) bad('h must be 1 to 12');
    if (!isInt(s.m, 0, 59)) bad('m must be 0 to 59');
    if (s.snap != null && ![1, 5, 15, 30, 60].includes(s.snap)) bad('snap must be 1, 5, 15, 30 or 60');
    if (s.arc != null && (!Array.isArray(s.arc) || s.arc.length !== 2 || !s.arc.every((v) => isNum(v, 0, 60)))) bad('arc must be two minutes');
    if (s.to != null && (!isInt(s.to?.h, 1, 12) || !isInt(s.to?.m, 0, 59))) bad('to must be like {"h":4,"m":15}');
    if (s.ap != null && !['am', 'pm'].includes(s.ap)) bad('ap must be am or pm');
  },
  norm: (s) => ({ snap: 5, ...s }),
  draw(s, prev) {
    const nodes = [],
      five = s.five,
      R = five ? CR - 18 : CR,
      hand = (len, w, c) => path(`M${-w / 2} 14L${-w * 0.42} ${-len + w}L0 ${-len}L${w * 0.42} ${-len + w}L${w / 2} 14z`, c, { st: 4 }),
      aM = s.m * 6,
      aH = (s.h % 12) * 30 + s.m / 2;
    nodes.push({
      k: 'face',
      z: 0,
      from: { o: 0 },
      svg:
        circle(CX, CY, R, WHITE, { st: 9, sc: '#7a4fe0' }) +
        circle(CX, CY, R - 7, 'none', { st: 2, sc: LINE }) +
        span(60, (i) => {
          const a = (i * Math.PI) / 30,
            [x1, y1] = pt(a, R - 8),
            [x2, y2] = pt(a, R - (i % 5 ? 15 : 22));
          return line(x1, y1, x2, y2, { w: i % 5 ? 2 : 4.5 });
        }).join('') +
        span(12, (i) => txt(...pt(((i + 1) * Math.PI) / 6, R - 42), i + 1, { s: 34 })).join('') +
        (five ? span(12, (i) => txt(...pt((i * Math.PI) / 6, R + 17), i * 5 || '0', { s: 19, c: '#d0303f' })).join('') : ''),
    });
    if (s.arc) {
      const [a, b] = s.arc.map((m) => (m * Math.PI) / 30),
        r = R - 66,
        [x1, y1] = pt(a, r),
        [x2, y2] = pt(b, r);
      nodes.push({
        k: 'arc',
        z: 1,
        from: { o: 0 },
        svg:
          s.arc[1] - s.arc[0] >= 60
            ? circle(CX, CY, r, 'rgba(255,198,40,.45)', { st: 0 })
            : path(`M${CX} ${CY}L${x1} ${y1}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${x2} ${y2}z`, 'rgba(255,198,40,.5)', { st: 0 }),
      });
    }
    if (s.to)
      nodes.push(
        { k: 'h2', x: CX, y: CY, r: (s.to.h % 12) * 30 + s.to.m / 2, z: 1, o: 0.32, svg: hand(R * 0.5, 20, ONE) },
        { k: 'm2', x: CX, y: CY, r: s.to.m * 6, z: 1, o: 0.32, svg: hand(R * 0.8, 14, RED) },
      );
    const turn = (a, was) => {
        while (a - was > 180) a -= 360;
        while (was - a > 180) a += 360;
        return a;
      },
      rm = prev?._rm != null ? turn(aM, prev._rm) : aM,
      rh = prev?._rh != null ? turn(aH, prev._rh) : aH;
    nodes.push(
      { k: 'hh', p: 'hour', x: CX, y: CY, r: rh, z: 2, from: { o: 0 }, dur: 700, ease: 'ease-in-out', svg: hand(R * 0.52, 24, ONE) },
      { k: 'mh', p: 'minute', x: CX, y: CY, r: rm, z: 3, from: { o: 0 }, dur: 700, ease: 'ease-in-out', svg: hand(R * 0.83, 16, RED) },
      { k: 'mid', x: CX, y: CY, z: 4, svg: circle(0, 0, 11, SUN, { st: 4 }) },
    );
    if (s.hands) {
      const [gx, gy] = pt((aM * Math.PI) / 180, R * 0.76),
        [hx, hy] = pt((aH * Math.PI) / 180, R * 0.45);
      nodes.push(
        {
          k: 'gm',
          x: gx,
          y: gy,
          z: 5,
          from: { o: 1 },
          on: 'slide',
          id: 'm',
          hit: [36, 36],
          svg: circle(0, 0, 17, 'rgba(255,75,95,.25)', { st: 4, sc: RED }),
        },
        {
          k: 'gh',
          x: hx,
          y: hy,
          z: 5,
          from: { o: 1 },
          on: 'slide',
          id: 'h',
          hit: [30, 30],
          svg: circle(0, 0, 17, 'rgba(58,160,255,.25)', { st: 4, sc: ONE }),
        },
      );
    }
    if (s.dig)
      nodes.push({
        k: 'dig',
        p: 'digital',
        x: 566,
        y: CY,
        z: 1,
        svg:
          rect(-68, -38, 136, 76, 16, '#1c2340') +
          txt(0, s.ap ? -8 : 0, s.dig === '?' ? '?:??' : timeText(s.h, s.m), { s: 42, c: '#a8f56a', max: 120 }) +
          (s.ap ? txt(0, 23, s.ap, { s: 20, c: '#a8f56a' }) : ''),
      });
    return { w: 640, h: 344, nodes, mem: { _rm: rm, _rh: rh }, alt: s.dig === '?' || s.hands ? 'a clock' : `clock at ${timeText(s.h, s.m)}` };
  },
  act(s, e) {
    if ((e.type !== 'slide' && e.type !== 'end') || !/^[mh]$/.test(e.id)) return null;
    let a = Math.atan2(e.x - CX, CY - e.y);
    if (a < 0) a += Math.PI * 2;
    let t = mins(s);
    if (e.id === 'm') {
      const st = Math.min(s.snap, 30),
        m = (Math.round(((a / (Math.PI * 2)) * 60) / st) * st) % 60,
        old = t % 60;
      let h = Math.floor(t / 60);
      if (s.snap >= 60) return null;
      if (m - old > 30) h--;
      else if (old - m > 30) h++;
      t = (h * 60 + m + 720) % 720;
    } else {
      const h = Math.floor((a / (Math.PI * 2)) * 12 - (t % 60) / 60 + 0.5);
      t = (((h % 12) + 12) % 12) * 60 + (t % 60);
    }
    if (t === mins(s) && e.type === 'slide' && !e.first) return null;
    return { ...s, h: Math.floor(t / 60) || 12, m: t % 60 };
  },
  read: (s) => ({ h: s.h, m: s.m }),
});

// ---------- coins: Euro coins and banknotes ----------
const COIN = {
    h: [50, 48, '#f0c446', 'CENT'],
    q: [20, 44, '#f0c446', 'CENT'],
    d: [10, 36, '#f0c446', 'CENT'],
    n: [5, 41, '#e08a54', 'CENT'],
    c2: [2, 35, '#e08a54', 'CENT'],
    p: [1, 32, '#e08a54', 'CENT'],
  },
  BIMETAL = {
    b1: [1, 45, '#d4dce8', '#f0c446'],
    b2: [2, 50, '#f0c446', '#d4dce8'],
  },
  BILL = { b1: 1, b2: 2, b5: 5, b10: 10, b20: 20, b50: 50, b100: 100 },
  NOTE_COL = {
    b5: ['#cbd4e1', '#64748b', '#e2e8f0', '#334155'],
    b10: ['#f9b4bc', '#be3c52', '#fde0e4', '#881d30'],
    b20: ['#a8d5fb', '#2e6fb8', '#dbf0ff', '#1a4980'],
    b50: ['#fcd19c', '#b8621b', '#ffecd1', '#7c3d0c'],
    b100: ['#a9dba0', '#5a9a55', '#d5f0cf', '#2c6b2a'],
  };
export const MONEY = ['b100', 'b50', 'b20', 'b10', 'b5', 'b2', 'b1', 'h', 'q', 'd', 'n', 'c2', 'p'],
  CENTS = Object.fromEntries(MONEY.map((k) => [k, COIN[k] ? COIN[k][0] : BILL[k] * 100]));
const crest = (r, c) =>
  circle(-r * 0.34, -r * 0.24, r * 0.08, shade(c, -0.26), { st: 0 }) +
  circle(0, -r * 0.38, r * 0.08, shade(c, -0.26), { st: 0 }) +
  circle(r * 0.34, -r * 0.24, r * 0.08, shade(c, -0.26), { st: 0 }) +
  path(
    `M0 ${-r * 0.2}l${r * 0.09} ${r * 0.18} ${r * 0.2} ${r * 0.03}-${r * 0.15} ${r * 0.14} ${r * 0.04} ${r * 0.2}-${r * 0.18}-${r * 0.1}-${r * 0.18} ${r * 0.1} ${r * 0.04}-${r * 0.2}-${r * 0.15}-${r * 0.14} ${r * 0.2}-${r * 0.03}z`,
    shade(c, -0.24),
    { st: 0 },
  );
const coin = (k, val) => {
  if (COIN[k]) {
    const [v, r, c, name] = COIN[k];
    return (
      circle(0, 0, r, shade(c, -0.18), { st: 4 }) +
      circle(0, -2, r - 5, c, { st: 2, sc: shade(c, -0.35) }) +
      (val ? txt(0, -2, `${v}¢`, { s: r * 0.82, max: r * 1.6 }) : crest(r, c) + txt(0, r * 0.64, name, { s: r * 0.28, c: shade(c, -0.6) }))
    );
  }
  if (BIMETAL[k]) {
    const [v, r, rim, mid] = BIMETAL[k];
    return (
      circle(0, 0, r, shade(rim, -0.16), { st: 4 }) +
      circle(0, -1, r - 4, rim, { st: 1.5, sc: shade(rim, -0.35) }) +
      circle(0, -1, r * 0.66, mid, { st: 2.5, sc: shade(mid, -0.38) }) +
      txt(0, -1, `€${v}`, { s: r * 0.68, max: r * 1.25 })
    );
  }
  const v = BILL[k],
    [bg, bd, cbg, fg] = NOTE_COL[k] || NOTE_COL.b100;
  return (
    rect(-62, -31, 124, 62, 8, bg, { st: 4 }) +
    rect(-54, -23, 108, 46, 6, 'none', { st: 2, sc: bd }) +
    circle(0, 0, 19, cbg, { st: 2.5, sc: bd }) +
    (v >= 1 ? txt(0, 0, `€${v}`, { s: v > 99 ? 15 : 20, c: fg }) : '') +
    txt(-42, -13, v, { s: 15, c: fg, max: 18 }) +
    txt(42, 13, v, { s: 15, c: fg, max: 18 })
  );
};
export const moneyText = (c) => (c < 100 ? `${c}¢` : `€${Math.floor(c / 100)}.${String(c % 100).padStart(2, '0')}`);
// only euro coins/notes on the table: €46, not €46.00
const total = (s) => {
  const kinds = s.hands ? s.tray : MONEY.filter((k) => s[k]);
  return kinds.length && kinds.every((k) => k[0] === 'b') ? `€${cents(s) / 100}` : moneyText(cents(s));
};
const cents = (s) => MONEY.reduce((a, k) => a + (s[k] || 0) * CENTS[k], 0);
function moneyFlow(s) {
  const items = MONEY.flatMap((k) => span(s[k] || 0, (i) => [k, i])),
    out = [];
  let x = 0,
    y = 0,
    rowH = 0;
  const rows = [[]];
  for (const [k, i] of items) {
    const cr = COIN[k]?.[1] || BIMETAL[k]?.[1],
      w = cr ? cr * 2 + 8 : 134,
      h = cr ? cr * 2 + 8 : 72;
    if (x + w > 616) {
      rows.push([]);
      y += rowH;
      x = 0;
      rowH = 0;
    }
    rows.at(-1).push({ k, i, w, x, y });
    x += w;
    rowH = Math.max(rowH, h);
    rows.at(-1).h = rowH;
    rows.at(-1).w = x;
  }
  let yy = 8;
  for (const r of rows) {
    for (const q of r) out.push({ ...q, cx: 320 - (r.w || 0) / 2 + q.x + q.w / 2, cy: yy + (r.h || 0) / 2 });
    yy += r.h || 0;
  }
  return { out, h: yy + 6 };
}
kind('coins', {
  about: 'Euro coins and notes: 1c, 2c, 5c, 10c, 20c, 50c, €1, €2, and euro notes.',
  fields: {
    h: '50-cent coins',
    q: '20-cent coins',
    d: '10-cent coins',
    n: '5-cent coins',
    c2: '2-cent coins',
    p: '1-cent coins',
    b1: '1-euro coins',
    b2: '2-euro coins',
    b5: '5-euro notes',
    b10: '10-euro notes',
    b20: '20-euro notes',
    b50: '50-euro notes',
    b100: '100-euro notes',
    val: 'true writes 20¢ on the coins',
    sum: 'true writes how much it is all together',
    tray: 'for hands pay: what he can take, like ["q","d","n","p"]',
  },
  hands: { pay: 'tap money in the tray to put it down, tap it on the table to take it back' },
  state: '{ cents, count, q, d, n, p, ... }',
  parts: 'q, d, n, p, b1, b5 ... and tray',
  ex: { k: 'coins', q: 2, d: 1, n: 1, p: 3 },
  exs: [{ k: 'coins', b5: 1, b1: 2, q: 3, val: true, sum: true }],
  exh: { k: 'coins', tray: ['q', 'd', 'n', 'p'], hands: 'pay' },
  check(s, bad) {
    let n = 0;
    for (const k of MONEY)
      if (s[k] != null) {
        if (!isInt(s[k], 0, 30)) bad(`${k} must be a whole number`);
        else n += s[k];
      }
    if (n > 30) bad('30 coins and bills at most');
    if (s.tray != null && (!Array.isArray(s.tray) || !s.tray.length || s.tray.length > 7 || !s.tray.every((k) => MONEY.includes(k))))
      bad(`tray must be a list from: ${MONEY.join(', ')}`);
  },
  norm: (s) => ({ tray: ['q', 'd', 'n', 'p'], ...s }),
  draw(s) {
    const F = moneyFlow(s),
      nodes = [],
      pay = s.hands === 'pay',
      tblH = pay ? Math.max(196, F.h) : Math.max(90, F.h);
    if (pay)
      nodes.push({
        k: 'table',
        z: 0,
        from: { o: 1 },
        svg:
          rect(6, 4, 628, tblH, 24, '#ffe6bf', { st: 0 }) + (F.out.length ? '' : txt(320, tblH / 2, 'put your money here', { s: 26, c: '#d3a864' })),
      });
    F.out.forEach((q, j) =>
      nodes.push({
        k: q.k + q.i,
        p: q.k,
        x: q.cx,
        y: q.cy + (pay ? 4 : 0),
        z: 1,
        delay: pay ? 0 : j * 60,
        on: pay ? 'tap' : null,
        id: 'c' + q.k,
        hit: [q.w / 2, 34],
        from: pay ? { y: tblH + 60, o: 0 } : undefined,
        svg: coin(q.k, s.val),
      }),
    );
    let h = tblH + 10;
    if (s.sum) {
      nodes.push({ k: 'sum', x: 320, y: h + 20, z: 2, svg: txt(0, 0, total(s), { s: 40, c: '#14803f' }) });
      h += 46;
    }
    if (pay) {
      const tw = Math.min(150, 620 / s.tray.length);
      s.tray.forEach((k, i) =>
        nodes.push({
          k: 'tray' + k,
          p: 'tray',
          x: 320 + (i - (s.tray.length - 1) / 2) * tw,
          y: h + 58,
          s: COIN[k] || BIMETAL[k] ? 1 : Math.min(1, (tw - 8) / 128),
          z: 2,
          on: 'tap',
          id: 't' + k,
          hit: [tw / 2 - 4, 48],
          svg: coin(k, s.val),
        }),
      );
      h += 114;
    }
    return {
      w: 640,
      h,
      nodes,
      alt:
        MONEY.filter((k) => s[k])
          .map((k) => `${s[k]} ${k}`)
          .join(', ') || 'no money yet',
    };
  },
  act(s, e) {
    if (e.type !== 'tap') return null;
    const id = String(e.id),
      k = id.slice(1);
    if (!MONEY.includes(k)) return null;
    const n = MONEY.reduce((a, q) => a + (s[q] || 0), 0);
    if (id[0] === 't') {
      if (n >= 24) return null;
      e.sfx = 'gem';
      return { ...s, [k]: (s[k] || 0) + 1 };
    }
    return s[k] ? { ...s, [k]: s[k] - 1 } : null;
  },
  read: (s) => ({ cents: cents(s), count: MONEY.reduce((a, k) => a + (s[k] || 0), 0), ...Object.fromEntries(MONEY.map((k) => [k, s[k] || 0])) }),
});

// ---------- jugs: how much liquid ----------
// marks go up by a tenth of the jug, but a little jug counts whole ones: 1, 2, 3, not 0.4, 0.8
const jugStep = (j) => (j.den ? 1 / j.den : j.step || (j.max < 10 ? 1 : j.max / 10));
// 3 thirds is 1, 4 thirds is 1 1/3
const partOf = (n, d) => (n % d === 0 ? String(n / d) : n < d ? `${n}/${d}` : `${Math.floor(n / d)} ${n % d}/${d}`);
kind('jugs', {
  about: 'Jugs with marks on the side and coloured drink inside. Good for reading a scale, liters and milliliters.',
  fields: {
    list: '1 to 4 jugs, like [{"max":10,"at":6,"step":1,"t":"slime juice"}] (needed). step: space between marks, label: a number at every how many marks, c: colour, den: 3 writes the marks as thirds (then step is 1/3)',
    unit: 'L, mL, or any short word',
  },
  hands: { pour: 'drag the drink up or down' },
  state: '{ at: [how full every jug is] }',
  parts: 'j0 is the first jug',
  ex: {
    k: 'jugs',
    unit: 'L',
    list: [
      { max: 10, at: 6 },
      { max: 10, at: 3, c: 'pink' },
    ],
  },
  exh: { k: 'jugs', unit: 'mL', list: [{ max: 500, at: 0, step: 100 }], hands: 'pour' },
  check(s, bad) {
    if (
      !Array.isArray(s.list) ||
      !s.list.length ||
      s.list.length > 4 ||
      !s.list.every((j) => j && isNum(j.max, 1, 10000) && isNum(j.at, 0, j.max) && (j.step == null || (isNum(j.step, 0.1) && j.max / j.step <= 20)) && (j.den == null || (isInt(j.den, 2, 12) && j.max * j.den <= 20)))
    )
      bad('list must be 1 to 4 jugs with max, at (0 to max) and step (20 marks at most)');
    if (s.unit != null && (typeof s.unit !== 'string' || s.unit.length > 8)) bad('unit must be a short word');
  },
  draw(s) {
    const n = s.list.length,
      w = n === 1 ? 210 : n === 2 ? 180 : 128,
      H = 236,
      S = 212,
      y0 = 34,
      nodes = [];
    s.list.forEach((j, i) => {
      // S: how tall the marked part is
      const x = 320 + (i - (n - 1) / 2) * (616 / n),
        st = jugStep(j),
        m = Math.round(j.max / st),
        lab = j.label || (m > 10 ? 5 : m > 5 ? 2 : 1),
        c = [ONE, PINK, HUN, TEN][i],
        cc = j.c ? { pink: PINK, blue: ONE, green: HUN, orange: TEN, grape: THO, yellow: SUN }[j.c] || c : c,
        lh = (S * j.at) / j.max;
      nodes.push(
        {
          k: `b${i}`,
          p: 'j' + i,
          x,
          y: y0,
          z: 0,
          from: { o: 0 },
          svg:
            path(`M${-w / 2 + 8} 0L${-w / 2 + 16} ${H + 8}q2 10 14 10h${w - 60}q12 0 14 -10L${w / 2 - 8} 0z`, '#f3f8ff', { st: 6 }) +
            path(`M${w / 2 - 6} 46q34 0 30 44t-40 40`, 'none', { st: 8 }),
        },
        {
          k: `l${i}`,
          p: 'j' + i,
          x,
          y: y0 + H - lh,
          z: 1,
          from: { y: y0 + H, o: 1, s: 1 },
          dur: 800,
          ease: 'ease-out',
          on: s.hands ? 'slide' : null,
          id: 'j' + i,
          hit: [w / 2, 60],
          svg:
            `<g style="clip-path:inset(0 -200px 0 -200px)">${lh > 1 ? path(`M${-w / 2 + 18} 0q${(w - 36) / 4} -8 ${(w - 36) / 2} 0t${(w - 36) / 2} 0V${lh}q0 8 -10 8H${-w / 2 + 28}q-10 0 -10 -8z`, cc, { st: 0, op: 0.85 }) + circle(-w * 0.16, Math.min(lh * 0.5, 40), 6, 'rgba(255,255,255,.6)', { st: 0 }) + circle(w * 0.1, Math.min(lh * 0.7, 64), 4, 'rgba(255,255,255,.6)', { st: 0 }) : ''}</g>` +
            (s.hands
              ? circle(w / 2 - 22, 0, 19, SUN, { st: 4 }) + path(`M${w / 2 - 28} -5l6 -6 6 6M${w / 2 - 28} 5l6 6 6 -6`, 'none', { st: 4 })
              : ''),
        },
        {
          k: `m${i}`,
          x,
          y: y0,
          z: 2,
          from: { o: 0 },
          svg:
            span(m, (k) => {
              const y = H - (S * (k + 1)) / m,
                big = (k + 1) % lab === 0;
              return (
                line(-w / 2 + 18, y, -w / 2 + (big ? 50 : 36), y, { w: big ? 4 : 3 }) +
                (big ? txt(-w / 2 + 56, y, j.den ? partOf(k + 1, j.den) : commas(round((k + 1) * st, 100)), { s: j.den ? 21 : 23, a: j.den ? 'middle' : 'start', halo: '#fff' }) : '')
              );
            }).join('') + (s.unit ? txt(w / 2 - 44, -16, s.unit, { s: 22, c: '#59617d' }) : ''),
        },
      );
      if (j.t) nodes.push({ k: 't' + i, x, y: y0 + H + 40, z: 2, svg: txt(0, 0, j.t, { s: 24, max: 600 / n }) });
    });
    return { w: 640, h: y0 + H + (s.list.some((j) => j.t) ? 62 : 30), nodes, alt: s.list.map((j) => `${j.at} of ${j.max}`).join(', ') };
  },
  act(s, e) {
    if ((e.type !== 'slide' && e.type !== 'end') || !/^j\d$/.test(e.id)) return null;
    const i = +e.id.slice(1),
      j = s.list[i],
      st = jugStep(j),
      v = round(clamp(Math.round((((270 - e.y) / 212) * j.max) / st) * st, 0, j.max));
    if (v === j.at && e.type === 'slide') return null;
    return { ...s, list: s.list.map((q, k) => (k === i ? { ...q, at: v } : q)) };
  },
  read: (s) => ({ at: s.list.map((j) => j.at) }),
});

// ---------- scale: how heavy ----------
const dial = (v, max) => (v / max) * 270 - 135;
kind('scale', {
  about: 'A kitchen scale with a needle. Good for grams and kilograms.',
  fields: {
    max: 'the biggest number, 4 to 2000 (needed)',
    at: 'where the needle points (needed)',
    step: 'space between marks',
    label: 'a number at every how many marks',
    unit: 'g or kg',
    thing: `what is on it: ${thingNames.slice(0, 8).join(', ')}, ...`,
    n: 'how many of them, 1 to 5',
    hide: 'true hides the number under the needle',
  },
  hands: { set: 'drag the needle' },
  state: '{ at }',
  parts: 'needle, load',
  ex: { k: 'scale', max: 10, at: 4, unit: 'kg', thing: 'pig' },
  exh: { k: 'scale', max: 20, at: 0, unit: 'kg', hands: 'set' },
  check(s, bad) {
    if (!isNum(s.max, 4, 2000)) return bad('max must be 4 to 2000');
    if (!isNum(s.at, 0, s.max)) bad('at must be 0 to max');
    if (s.step != null && (!isNum(s.step, 0.1) || s.max / s.step > 60)) bad('60 marks at most: use a bigger step');
    if (s.thing != null && !isThing(s.thing)) bad('unknown thing');
    if (s.n != null && !isInt(s.n, 1, 5)) bad('n must be 1 to 5');
    if (s.unit != null && (typeof s.unit !== 'string' || s.unit.length > 6)) bad('unit must be short');
  },
  draw(s) {
    const st = s.step || s.max / 10,
      m = Math.round(s.max / st),
      lab = s.label || (m > 20 ? 5 : m > 10 ? 2 : 1),
      cx = 320,
      cy = 206,
      R = 112,
      nodes = [],
      P = (a, r) => [Math.sin((a * Math.PI) / 180) * r, -Math.cos((a * Math.PI) / 180) * r];
    nodes.push({
      k: 'body',
      x: cx,
      y: cy,
      z: 0,
      from: { o: 0 },
      svg:
        path('M-138 -112h276l22 230h-320z', '#ffb0cf', { st: 5 }) +
        rect(-160, -132, 320, 22, 10, '#ff7ab8', { st: 4.5 }) +
        circle(0, 0, R, WHITE, { st: 5 }) +
        span(m + 1, (i) => {
          const a = dial(i * st, s.max),
            [x1, y1] = P(a, R - 6),
            [x2, y2] = P(a, R - (i % lab ? 14 : 22)),
            [tx, ty] = P(a, R - 38);
          return line(x1, y1, x2, y2, { w: i % lab ? 2.5 : 4 }) + (i % lab ? '' : txt(tx, ty, commas(round(i * st, 100)), { s: 20, max: 40 }));
        }).join('') +
        (s.unit ? txt(0, 52, s.unit, { s: 26, c: '#59617d' }) : ''),
    });
    nodes.push({
      k: 'needle',
      p: 'needle',
      x: cx,
      y: cy,
      r: dial(s.at, s.max),
      z: 2,
      from: { r: -135, o: 1, s: 1 },
      dur: 900,
      on: s.hands ? 'slide' : null,
      id: 'needle',
      hit: [110, 110],
      svg: path('M-7 12L0 -62L7 12z', RED, { st: 4 }) + circle(0, 0, 10, SUN, { st: 4 }),
    });
    const n = s.n || 1;
    if (s.thing)
      for (let i = 0; i < n; i++)
        nodes.push({
          k: 'th' + i,
          p: 'load',
          x: cx + (i - (n - 1) / 2) * 62,
          y: n > 1 ? 44 : 38,
          z: 1,
          from: { y: -20, o: 0, s: 1 },
          svg: thing(s.thing, n > 1 ? 60 : 74),
        });
    return { w: 640, h: 338, nodes, alt: s.hands ? 'a scale' : `a scale at ${s.at} ${s.unit || ''}` };
  },
  act(s, e) {
    if (e.type !== 'slide' && e.type !== 'end') return null;
    const a = (Math.atan2(e.x - 320, 206 - e.y) * 180) / Math.PI,
      st = s.step || s.max / 10,
      v = round(clamp(Math.round((((clamp(a, -135, 135) + 135) / 270) * s.max) / st) * st, 0, s.max));
    return v === s.at && e.type === 'slide' ? null : { ...s, at: v };
  },
  read: (s) => ({ at: s.at }),
});

// ---------- balance: is it equal? ----------
const wt = (v, x) => (typeof v === 'number' ? v : v === '?' || v === 'x' ? x : 0);
kind('balance', {
  about: 'A balance with two pans. It tips to the heavier side by itself. Good for the equal sign and for finding a mystery number.',
  fields: {
    left: 'what is in the left pan: numbers, or "?" for the mystery box, 6 at most (needed)',
    right: 'what is in the right pan (needed)',
    x: 'how much the mystery box really weighs, so the balance knows how to tip',
    tray: 'for hands even: number blocks he can use',
    side: 'for hands even: left or right, the pan he fills',
    flat: 'true never tips',
  },
  hands: { even: 'tap or drag number blocks into a pan until it is level' },
  state: '{ left, right, even }',
  parts: 'left, right, tray',
  ex: { k: 'balance', left: [8, 5], right: ['?', 3], x: 10 },
  exh: { k: 'balance', left: [12], right: [7], tray: [1, 2, 3, 5], hands: 'even' },
  check(s, bad) {
    for (const f of ['left', 'right'])
      if (!Array.isArray(s[f]) || s[f].length > 6 || !s[f].every((v) => isNum(v, 0, 9999) || v === '?' || v === 'x'))
        bad(`${f} must be up to 6 numbers or "?"`);
    if (s.x != null && !isNum(s.x, 0, 9999)) bad('x must be a number');
    if (s.tray != null && (!Array.isArray(s.tray) || s.tray.length > 7 || !s.tray.every((v) => isNum(v, 0, 999))))
      bad('tray must be up to 7 numbers');
    if (s.side != null && !['left', 'right'].includes(s.side)) bad('side must be left or right');
  },
  norm: (s) => ({ side: 'right', tray: [1, 2, 5], ...s }),
  draw(s) {
    const L = s.left.reduce((a, v) => a + wt(v, s.x ?? 0), 0),
      R = s.right.reduce((a, v) => a + wt(v, s.x ?? 0), 0),
      known = s.x != null || ![...s.left, ...s.right].some((v) => typeof v === 'string'),
      d = s.flat || !known ? 0 : R - L,
      t = d === 0 ? 0 : Math.sign(d) * Math.min(30, 13 + Math.abs(d) * 2),
      nodes = [],
      yb = 92; // a light tip for a little, a big one for a lot
    nodes.push(
      {
        k: 'post',
        z: 0,
        from: { o: 0 },
        svg: path('M320 86V286M244 292h152', 'none', { st: 13, sc: INK }) + path('M320 86V286M244 292h152', 'none', { st: 6, sc: '#d9a35c' }),
      },
      {
        k: 'beam',
        x: 320,
        y: yb,
        r: (t / 200) * 57.3 * 1,
        z: 1,
        dur: 800,
        svg:
          rect(-206, -9, 412, 18, 9, TEN, { st: 4.5 }) +
          circle(0, 0, 17, SUN, { st: 4.5 }) +
          (d === 0 && known && !s.flat ? path('M-7 0l5 6 9 -12', 'none', { sc: '#14803f', st: 5 }) : ''),
      },
    );
    ['left', 'right'].forEach((f, q) => {
      const x = q ? 520 : 120,
        y = yb + (q ? t : -t),
        l = s[f],
        w = 200;
      nodes.push({
        k: 'pan' + q,
        p: f,
        x,
        y,
        z: 0,
        dur: 800,
        svg:
          path(`M0 0L${-w / 2 + 6} 132M0 0L${w / 2 - 6} 132`, 'none', { st: 3.5 }) +
          path(`M${-w / 2} 132h${w}q-14 40 -60 40h${-w + 120}q-46 0 -60 -40z`, '#bfe3ff', { st: 4.5 }),
      });
      const per = l.length > 4 ? 3 : l.length > 2 ? 2 : l.length || 1,
        u = l.length > 4 ? 50 : 62;
      l.forEach((v, i) => {
        const r = Math.floor(i / per),
          m = Math.min(per, l.length - r * per);
        nodes.push({
          k: `${f}${i}`,
          p: f,
          x: x + ((i % per) - (m - 1) / 2) * (u + 6),
          y: y + 130 - u / 2 - r * (u + 2),
          z: 2,
          dur: 800,
          on: s.hands && f === s.side && i >= (s.keep ?? 0) ? 'tap' : null,
          id: 'o' + i,
          hit: [u / 2, u / 2],
          svg:
            v === '?' || v === 'x'
              ? cube(u, THO) + txt(0, -2, '?', { s: u * 0.66, c: WHITE })
              : cube(u, CYCLE[((i + q * 2) % 3) + (q ? 1 : 0)] || ONE) + txt(0, -2, commas(v), { s: u * 0.56, max: u - 12 }),
        });
      });
    });
    let h = 306;
    if (s.hands) {
      s.tray.forEach((v, i) =>
        nodes.push({
          k: 'tr' + i,
          p: 'tray',
          x: 320 + (i - (s.tray.length - 1) / 2) * 84,
          y: h + 40,
          z: 3,
          on: 'carry',
          id: 'n' + i,
          hit: [34, 34],
          svg: cube(66, SUN) + txt(0, -2, v, { s: 34, max: 54 }),
        }),
      );
      h += 84;
    }
    return { w: 640, h, nodes, alt: `balance: ${s.left.join(' and ')} on the left, ${s.right.join(' and ')} on the right` };
  },
  act(s, e) {
    const id = String(e.id),
      side = s[s.side],
      keep = s.keep ?? side.length;
    if (id[0] === 'n') {
      if ((e.type === 'drop' && e.y > 280) || side.length >= 6) return null;
      e.sfx = 'thunk';
      return { ...s, keep, [s.side]: [...side, s.tray[+id.slice(1)]] };
    }
    if (id[0] === 'o' && e.type === 'tap' && +id.slice(1) >= keep) return { ...s, keep, [s.side]: side.filter((_, i) => i !== +id.slice(1)) };
    return null;
  },
  read(s) {
    const f = (l) => l.reduce((a, v) => a + wt(v, s.x ?? 0), 0);
    return { left: f(s.left), right: f(s.right), even: f(s.left) === f(s.right), put: s[s.side].slice(s.keep ?? s[s.side].length) };
  },
});

// ---------- graph: bar graphs, picture graphs, line plots, tallies ----------
const fr = (v, den) => {
  const n = Math.round(v * den);
  return n % den === 0 ? String(n / den) : n > den ? `${Math.floor(n / den)} ${n % den}/${den}` : `${n}/${den}`;
};
const GX = 96,
  gridW = (s) => 624 - GX;
kind('graph', {
  about: 'Bar graphs, picture graphs, tally charts and line plots.',
  fields: {
    type: 'bar, pict, tally or plot (needed)',
    cats: 'names of the groups, 2 to 6 short words',
    vals: 'how many in every group',
    scale: 'bar: what one line is worth. pict: what one picture is worth',
    max: 'top of the bar graph',
    thing: `for pict: ${thingNames.slice(0, 6).join(', ')}, ...`,
    from: 'for plot: first number on the line',
    to: 'for plot: last number on the line',
    den: 'for plot: cut every whole into 2, 4 or 8',
    pts: 'for plot: every measured thing, a list like [1, 1.5, 1.5, 2]',
    y: 'a word for the side',
    x: 'words under the line',
    hi: 'the bar to light up, from 0',
  },
  hands: { set: 'drag the bars, tap to add pictures or dots' },
  state: '{ vals } or, for plot, { pts in order }',
  parts: 'bar, dot, cat',
  ex: { k: 'graph', type: 'bar', cats: ['frogs', 'bugs', 'fish'], vals: [4, 7, 2] },
  exs: [
    { k: 'graph', type: 'pict', cats: ['Blip', 'Zuzu'], vals: [6, 10], scale: 2, thing: 'cookie' },
    { k: 'graph', type: 'plot', from: 1, to: 3, den: 4, pts: [1.25, 1.5, 1.5, 2, 2.75], x: 'worm length in cm' },
    { k: 'graph', type: 'tally', cats: ['red', 'blue'], vals: [7, 4] },
  ],
  exh: { k: 'graph', type: 'bar', cats: ['cats', 'dogs', 'pigs'], vals: [0, 0, 0], max: 10, hands: 'set' },
  check(s, bad) {
    if (!['bar', 'pict', 'tally', 'plot'].includes(s.type)) return bad('type must be bar, pict, tally or plot');
    if (s.type === 'plot') {
      if (!isNum(s.from, 0, 1000) || !isNum(s.to, 0, 1000) || s.to <= s.from || (s.to - s.from) * (s.den || 1) > 24)
        return bad('plot needs from and to, 24 steps at most');
      if (s.den != null && !isInt(s.den, 1, 10)) bad('den must be 1 to 10');
      if (!Array.isArray(s.pts) || s.pts.length > 40 || !s.pts.every((v) => isNum(v, s.from, s.to))) bad('pts must be numbers on the line');
      return;
    }
    if (!Array.isArray(s.cats) || s.cats.length < 2 || s.cats.length > 6 || !s.cats.every((c) => typeof c === 'string' && c.length <= 14))
      return bad('cats must be 2 to 6 short names');
    if (!Array.isArray(s.vals) || s.vals.length !== s.cats.length || !s.vals.every((v) => isNum(v, 0, 10000)))
      return bad('vals must be one number for every name');
    if (s.scale != null && !isNum(s.scale, 1, 1000)) bad('scale must be 1 or more');
    if (s.type !== 'bar' && Math.max(...s.vals) / (s.type === 'pict' ? s.scale || 1 : 1) > (s.type === 'pict' ? 12 : 30))
      bad('too many to draw: use a bigger scale');
    if (s.type === 'bar' && Math.max(...s.vals, s.max || 0) / (s.scale || 1) > 20) bad('20 lines at most: use a bigger scale');
    if (s.thing != null && !isThing(s.thing)) bad('unknown thing');
  },
  norm(s) {
    const q = { scale: 1, thing: 'star', ...s };
    if (s.type === 'bar') {
      const m = Math.max(...s.vals, s.max || 0, 5 * q.scale);
      q.top = Math.ceil(m / q.scale) * q.scale;
    }
    return q;
  },
  draw(s) {
    const nodes = [],
      n = s.cats?.length;
    if (s.type === 'plot') {
      const den = s.den || 1,
        m = Math.round((s.to - s.from) * den),
        X = (v) => 40 + ((v - s.from) / (s.to - s.from)) * 560,
        cnt = {},
        most = Math.max(4, ...Object.values(s.pts.reduce((a, v) => ((a[v] = (a[v] || 0) + 1), a), {}))),
        u = Math.min(40, 560 / m - 4, 240 / most),
        y = 24 + Math.max(4, most) * u + 10;
      nodes.push({
        k: 'axis',
        z: 0,
        from: { o: 0 },
        svg:
          line(16, y, 624, y, { w: 6 }) +
          span(m + 1, (i) => {
            const v = s.from + i / den,
              w = i % den === 0;
            return (
              line(X(v), y - (w ? 12 : 8), X(v), y + (w ? 12 : 8), { w: 4 }) +
              txt(X(v), y + (den > 1 ? 42 : 34), fr(v, den), { s: Math.min(w ? 28 : 24, (560 / m) * 0.6) })
            );
          }).join('') +
          (s.x ? txt(320, y + 84, s.x, { s: 24, c: '#59617d' }) : ''),
      });
      s.pts.forEach((v, i) => {
        const k = (cnt[v] = (cnt[v] || 0) + 1);
        nodes.push({
          k: 'p' + i,
          p: 'dot',
          x: X(v),
          y: y - 4 - (k - 0.5) * u,
          z: 1,
          delay: i * 50,
          on: s.hands ? 'tap' : null,
          id: 'p' + i,
          hit: [u / 2, u / 2],
          svg: `<path d="M${-u * 0.26} ${-u * 0.26}L${u * 0.26} ${u * 0.26}M${u * 0.26} ${-u * 0.26}L${-u * 0.26} ${u * 0.26}" stroke="${INK}" stroke-width="${u * 0.28}" stroke-linecap="round"/><path d="M${-u * 0.26} ${-u * 0.26}L${u * 0.26} ${u * 0.26}M${u * 0.26} ${-u * 0.26}L${-u * 0.26} ${u * 0.26}" stroke="${PINK}" stroke-width="${u * 0.13}" stroke-linecap="round"/>`,
        });
      });
      return { w: 640, h: y + (s.x ? 106 : 74), nodes, alt: 'line plot' };
    }
    if (s.type === 'bar') {
      const H = 236,
        y0 = 20 + H,
        st = s.scale,
        m = s.top / st,
        W = gridW(s),
        bw = Math.min(92, (W / n) * 0.62),
        X = (i) => GX + ((i + 0.5) * W) / n,
        lab = m > 10 ? 2 : 1;
      nodes.push({
        k: 'ax',
        z: 0,
        from: { o: 0 },
        svg:
          span(m + 1, (i) => {
            const y = y0 - (i / m) * H;
            return line(GX, y, 624, y, { w: i ? 2 : 6, c: i ? LINE : INK }) + (i % lab ? '' : txt(GX - 14, y, commas(i * st), { s: 24, a: 'end' }));
          }).join('') +
          line(GX, 14, GX, y0, { w: 6 }) +
          (s.y ? `<g transform="translate(20 ${20 + H / 2}) rotate(-90)">${txt(0, 0, s.y, { s: 22, c: '#59617d', max: 230 })}</g>` : ''),
      });
      s.cats.forEach((c, i) => {
        const h = (H * Math.min(s.vals[i], s.top)) / s.top;
        nodes.push(
          {
            k: 'bar' + i,
            p: 'bar',
            x: X(i),
            y: y0,
            z: 1,
            from: { o: 0, s: 1 },
            delay: i * 120,
            on: s.hands ? 'slide' : null,
            id: 'bar' + i,
            hit: [bw / 2 + 10, 300],
            svg: h > 1 ? rect(-bw / 2, -h, bw, h, 8, s.hi === i ? SUN : CYCLE[i % 8], { st: 4.5 }) : '',
          },
          { k: 'cat' + i, p: 'cat', x: X(i), y: y0 + (s.hands ? 40 : 26), z: 1, svg: txt(0, 0, c, { s: 25, max: W / n - 8 }) },
        );
        if (s.hands)
          nodes.push({
            k: 'gr' + i,
            x: X(i),
            y: y0 - h,
            z: 2,
            on: 'slide',
            id: 'bar' + i,
            hit: [bw / 2, 34],
            svg: circle(0, 0, 20, SUN, { st: 4 }) + path('M-6 -5l6 -6 6 6M-6 5l6 6 6 -6', 'none', { st: 4 }),
          });
      });
      return { w: 640, h: y0 + (s.hands ? 60 : 48), nodes, alt: `bar graph: ${s.cats.map((c, i) => `${c} ${s.vals[i]}`).join(', ')}` };
    }
    const rh = Math.min(74, 300 / n),
      pict = s.type === 'pict',
      lw = Math.max(90, ...s.cats.map((c) => textW(c, 27))) + 24,
      u = pict ? Math.min(rh - 14, (616 - lw) / Math.max(5, ...s.vals.map((v) => Math.ceil(v / s.scale)))) : 0;
    s.cats.forEach((c, i) => {
      const y = 10 + (i + 0.5) * rh,
        v = s.vals[i];
      nodes.push(
        {
          k: 'row' + i,
          x: 0,
          y,
          z: 0,
          from: { o: 0 },
          on: s.hands ? 'tap' : null,
          id: 'row' + i,
          hit: [0, 0],
          svg:
            rect(8, -rh / 2 + 2, 624, rh - 4, 14, i % 2 ? '#e4f1ff' : '#fff0d9', { st: 0 }) + line(lw, -rh / 2 + 8, lw, rh / 2 - 8, { c: INK, w: 4 }),
        },
        { k: 'cat' + i, p: 'cat', x: lw - 12, y, z: 1, svg: txt(0, 0, c, { s: 27, a: 'end' }) },
      );
      if (pict) {
        const full = Math.floor(v / s.scale + 1e-9),
          rest = v / s.scale - full;
        for (let j = 0; j < full; j++)
          nodes.push({
            k: `t${i}_${j}`,
            p: 'dot',
            x: lw + 10 + (j + 0.5) * u,
            y,
            z: 1,
            delay: j * 50,
            on: s.hands ? 'tap' : null,
            id: `t${i}`,
            hit: [u / 2, u / 2],
            svg: thing(s.thing, u * 0.9),
          });
        if (rest > 0.01)
          nodes.push({
            k: `h${i}`,
            x: lw + 10 + (full + 0.5) * u,
            y,
            z: 1,
            svg: `<g style="clip-path:inset(0 ${round((1 - rest) * 100, 10)}% 0 0)"><rect x="${-u * 0.45}" y="${-u * 0.45}" width="${u * 0.9}" height="${u * 0.9}" fill="transparent"/>${thing(s.thing, u * 0.9)}</g>`,
          });
      } else
        for (let j = 0; j < Math.floor(v / 5) + (v % 5 ? 1 : 0); j++) {
          const k = Math.min(5, v - j * 5);
          nodes.push({
            k: `t${i}_${j}`,
            p: 'dot',
            x: lw + 26 + j * 74,
            y,
            z: 1,
            svg:
              span(Math.min(k, 4), (q) => line(q * 13, -20, q * 13, 20, { w: 6 })).join('') +
              (k === 5 ? line(-9, 15, 48, -15, { w: 6, c: RED }) : ''),
          });
        }
    });
    let h = 10 + n * rh + 8;
    if (pict && s.scale > 1) {
      nodes.push({
        k: 'key',
        x: 320,
        y: h + 22,
        z: 1,
        svg: `<g transform="translate(-58 0)">${thing(s.thing, 36)}</g>` + txt(-30, 0, `= ${s.scale}`, { s: 27, a: 'start' }),
      });
      h += 46;
    }
    return { w: 640, h: Math.max(110, h), nodes, alt: s.cats.map((c, i) => `${c} ${s.vals[i]}`).join(', ') };
  },
  bg: (s) => (s.type === 'plot' ? 'tap' : null),
  act(s, e) {
    const id = String(e.id);
    if (s.type === 'bar') {
      if (!id.startsWith('bar') || (e.type !== 'slide' && e.type !== 'end')) return null;
      const i = +id.slice(3),
        v = clamp(Math.round((((256 - e.y) / 236) * s.top) / s.scale) * s.scale, 0, s.top);
      return v === s.vals[i] && e.type === 'slide' ? null : { ...s, vals: s.vals.map((q, k) => (k === i ? v : q)), max: s.top };
    }
    if (e.type !== 'tap') return null;
    if (s.type === 'plot') {
      if (id[0] === 'p') return { ...s, pts: s.pts.filter((_, i) => i !== +id.slice(1)) };
      const den = s.den || 1,
        v = round(s.from + Math.round(((e.x - 40) / 560) * (s.to - s.from) * den) / den);
      if (v < s.from || v > s.to || s.pts.length >= 24) return null;
      e.sfx = 'pop';
      return { ...s, pts: [...s.pts, v] };
    }
    const m = /^(row|t)(\d)/.exec(id);
    if (!m) return null;
    const i = +m[2],
      v = s.vals[i] + (m[1] === 'row' ? 1 : -1) * (s.type === 'pict' ? s.scale : 1);
    if (v < 0 || v > (s.type === 'pict' ? 10 * s.scale : 25)) return null;
    e.sfx = 'pop';
    return { ...s, vals: s.vals.map((q, k) => (k === i ? v : q)) };
  },
  read: (s) => (s.type === 'plot' ? { pts: s.pts.slice().sort((a, b) => a - b) } : { vals: s.vals }),
});
