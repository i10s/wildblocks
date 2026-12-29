// gen/measure.js: length, weight, liquid, time, money, changing units, area, perimeter, volume and angles.
import { GENS, section } from './def.js';
import { ri, pick, chance, shuffle, range, until, slip, choices, commas, names, rnd, timeWord, sum, cash, plural } from './kit.js';
import { CENTS, moneyText, timeText } from '../boards/measure.js';
const def = section('Measuring, time and money'),
  X = '×',
  M = '−',
  eq = (t) => ({ k: 'eq', t });
const LONGS = ['worm', 'pencil', 'crayon', 'snake', 'ribbon', 'tongue'],
  UN = { cm: 'centimeters', mm: 'millimeters', dm: 'decimeters', m: 'meters', km: 'kilometers', in: 'centimeters', ft: 'meters', yd: 'meters' };

// ---------- comparing ----------
def('longer', {
  c: ['K.MD.A.2', 'K.MD.A.1', '1.MD.A.1'],
  about: 'Which one is longer (or shorter)?',
  args: { want: 'longer or shorter' },
  ex: [{}],
  run(r, a) {
    const w = a.want || pick(r, ['longer', 'shorter']),
      [t1, t2] = shuffle(r, LONGS).slice(0, 2),
      x = ri(r, 3, 11),
      y = until(
        r,
        () => ri(r, 3, 11),
        (v) => Math.abs(v - x) > 1,
      ),
      b = { k: 'ruler', unit: 'block', len: 12, size: x, thing: t1, size2: y, thing2: t2 },
      ans = x > y === (w === 'longer') ? t1 : t2,
      no = ans === t1 ? t2 : t1;
    return {
      ask: `Which is ${w}?`,
      say: `Which is ${w}, the ${t1} or the ${t2}?`,
      mode: 'pick',
      b,
      ans,
      opts: shuffle(r, [
        { v: ans },
        { v: no, why: 'wrong-way', say: w === 'longer' ? 'Longer means it reaches further.' : 'Shorter means it stops sooner.' },
      ]),
      steps: [
        { say: 'They start at the same spot. Look at the other end.', b },
        { say: `The ${ans} is ${w}.`, b: { ...b, laid: Math.max(x, y) } },
      ],
    };
  },
});
def('heavier', {
  c: ['K.MD.A.2', 'K.MD.A.1'],
  about: 'A balance: which side is heavier or lighter?',
  args: { want: 'heavier or lighter' },
  ex: [{}],
  run(r, a) {
    const w = a.want || pick(r, ['heavier', 'lighter']),
      x = ri(r, 1, 9),
      y = until(
        r,
        () => ri(r, 1, 9),
        (v) => Math.abs(v - x) > 1,
      ),
      ans = x > y === (w === 'heavier') ? 'left' : 'right',
      pic = { k: 'balance', left: [x], right: [y] };
    return {
      ask: `Which side is ${w}?`,
      mode: 'pick',
      b: pic,
      ans,
      opts: ['left', 'right'].map((v) => ({ v, why: 'wrong-way', say: w === 'heavier' ? 'The heavy side goes down!' : 'The light side goes up!' })),
      steps: [
        { say: 'Heavy things push their side down.', b: pic },
        { say: `The ${ans} side is ${w}.`, b: pic },
      ],
    };
  },
});
def('holds_more', {
  c: ['K.MD.A.2', 'K.MD.A.1'],
  about: 'Which jug has more (or less) in it?',
  args: { want: 'more or less' },
  ex: [{}],
  run(r, a) {
    const w = a.want || pick(r, ['more', 'less']),
      x = ri(r, 1, 9),
      y = until(
        r,
        () => ri(r, 1, 9),
        (v) => Math.abs(v - x) > 1,
      ),
      ans = x > y === (w === 'more') ? 'blue' : 'pink',
      b = {
        k: 'jugs',
        list: [
          { max: 10, at: x, c: 'blue' },
          { max: 10, at: y, c: 'pink' },
        ],
      };
    return {
      ask: `Which jug has ${w} in it?`,
      mode: 'pick',
      b,
      ans,
      opts: ['blue', 'pink'].map((v) => ({ v, why: 'wrong-way', say: 'Look at how high the juice goes.' })),
      steps: [
        { say: 'Look at the top of the juice.', b },
        { say: `The ${ans} one has ${w}.`, b },
      ],
    };
  },
});
const TOOL = [
  ['How heavy is a pig?', 'a scale'],
  ['How long is a snake?', 'a ruler'],
  ['How long until lunch?', 'a clock'],
  ['How much juice is there?', 'a jug'],
  ['How tall is a monster?', 'a ruler'],
  ['How heavy is a rock?', 'a scale'],
  ['When does school start?', 'a clock'],
  ['How much water does a fish need?', 'a jug'],
  ['How wide is a door?', 'a ruler'],
  ['How heavy is your backpack?', 'a scale'],
];
def('what_tool', {
  c: ['K.MD.A.1', '1.MD.A.2'],
  about: 'Which tool measures that?',
  args: {},
  ex: [{}],
  run(r) {
    const [q, ans] = pick(r, TOOL),
      all = ['a scale', 'a ruler', 'a clock', 'a jug'];
    return {
      ask: q,
      say: `${q} What do you use to find out?`,
      mode: 'pick',
      ans,
      opts: choices(
        r,
        ans,
        shuffle(
          r,
          all.filter((v) => v !== ans),
        )
          .slice(0, 2)
          .map((v) =>
            slip(
              'not-this',
              v,
              `${v[0].toUpperCase() + v.slice(1)} tells you ${{ 'a scale': 'how heavy', 'a ruler': 'how long', 'a clock': 'what time it is', 'a jug': 'how much liquid' }[v]}.`,
            ),
          ),
      ),
      steps: [
        { say: 'Are we asking how long, how heavy, how much, or when?', b: { k: 'word', big: q.split(' ').slice(0, 2).join(' '), small: q } },
        { say: `${ans[0].toUpperCase() + ans.slice(1)}!`, b: { k: 'word', big: ans } },
      ],
    };
  },
});
def('order_len', {
  c: ['1.MD.A.1', 'K.MD.A.2'],
  about: 'Put things in order by how long they are.',
  args: { n: 'how many, 3 or 4' },
  ex: [{}],
  run(r, a) {
    const n = a.n || 3,
      nm = names(r, n, true),
      l = shuffle(r, range(2, 12)).slice(0, n),
      so = nm.slice().sort((x, y) => l[nm.indexOf(x)] - l[nm.indexOf(y)]),
      b = { k: 'cards', mode: 'order', list: nm, len: l, ends: ['shortest', 'longest'], hands: 'move' };
    return {
      ask: `${nm.map((q, i) => `${q}'s tail is ${l[i]} blocks`).join('. ')}.`,
      say: `${nm.map((q, i) => `${q} has a tail ${l[i]} blocks long.`).join(' ')} Put them in order, shortest tail first.`,
      mode: 'order',
      b,
      ans: { order: so },
      slips: [slip('wrong-way', { order: so.slice().reverse() }, 'That is longest first. Turn it around!')],
      steps: [
        { say: 'Line the tails up.', b: { k: 'bar', type: 'compare', rows: nm.slice(0, 3).map((q, i) => ({ n: q, v: l[i] })) } },
        {
          say: `${so.join(', then ')}.`,
          b: { k: 'cards', mode: 'order', list: nm, len: l, put: so.map((q) => nm.indexOf(q)), ends: ['shortest', 'longest'] },
        },
      ],
    };
  },
});
def('len_chain', {
  c: ['1.MD.A.1'],
  about: 'Compare two things by using a third.',
  args: {},
  ex: [{}],
  run(r) {
    const [x, y, z] = names(r, 3, true),
      up = chance(r, 0.5),
      w = up ? 'taller' : 'shorter';
    return {
      ask: `${x} is ${w} than ${y}. ${y} is ${w} than ${z}. Who is ${up ? 'tallest' : 'shortest'}?`,
      mode: 'pick',
      ans: x,
      opts: choices(r, x, [slip('wrong-way', z, `${z} is at the other end!`), slip('not-this', y, `${y} is in the middle.`)]),
      steps: [
        { say: `Draw them. First ${x} and ${y}.`, b: { k: 'graph', type: 'bar', cats: [x, y], vals: up ? [9, 6] : [3, 6], max: 10 } },
        {
          say: `Then ${z}. ${x} is the ${up ? 'tallest' : 'shortest'}.`,
          b: { k: 'graph', type: 'bar', cats: [x, y, z], vals: up ? [9, 6, 3] : [3, 6, 9], max: 10 },
        },
      ],
    };
  },
});

// ---------- length ----------
def('measure_blocks', {
  c: ['1.MD.A.2', '2.MD.A.1'],
  about: 'How many blocks long?',
  args: { max: 'longest, up to 12' },
  ex: [{ max: 10 }],
  run(r, a) {
    const n = ri(r, 2, a.max ?? 10),
      t = pick(r, LONGS),
      b = { k: 'ruler', unit: 'block', len: 12, size: n, thing: t, laid: n };
    return {
      ask: `How many blocks long is the ${t}?`,
      b,
      ans: n,
      slips: [slip('off-by-one', n + 1), n > 1 && slip('off-by-one', n - 1)],
      steps: [
        { say: 'The blocks touch. No gaps!', b },
        { say: `Count them. ${n} blocks.`, b: { ...b, name: String(n) } },
      ],
    };
  },
});
def('lay_blocks', {
  c: ['1.MD.A.2'],
  about: 'Lay blocks end to end until they are as long as the thing.',
  args: { max: 'longest' },
  ex: [{ max: 10 }],
  run(r, a) {
    const n = ri(r, 3, a.max ?? 10),
      t = pick(r, LONGS),
      b = { k: 'ruler', unit: 'block', len: 12, size: n, thing: t };
    return {
      ask: `Lay blocks as long as the ${t}.`,
      mode: 'build',
      b: { ...b, laid: 0, hands: 'lay' },
      ans: { laid: n },
      slips: [slip('off-by-one', { laid: n - 1 }, 'Not there yet. One more!'), slip('off-by-one', { laid: n + 1 }, 'That sticks out. Take one off.')],
      steps: [
        { say: 'Start right at the end. Put them side by side.', b: { ...b, laid: 2 } },
        { say: `${n} blocks. Just as long!`, b: { ...b, laid: n } },
      ],
    };
  },
});
const RL = (r, a) => {
    const unit = !a.unit || a.unit === 'in' ? 'cm' : a.unit,
      len = a.len || ((a.sub || 1) > 1 ? 8 : 15),
      sub = a.sub || 1,
      max = Math.min(a.max ?? len, len);
    return { unit, len, sub, max, t: pick(r, LONGS) };
  },
  fr = (v, d) => {
    const n = Math.round(v * d),
      w = Math.floor(n / d),
      q = n % d;
    return !q ? w : w ? `${w} ${q}/${d}` : `${q}/${d}`;
  };
def('ruler_read', {
  c: ['2.MD.A.1', '3.MD.B.4', '2.MD.A.2'],
  about: 'Read the ruler. How long is it?',
  args: { unit: 'cm, mm or m', max: 'longest', sub: 'parts in every centimeter: 1, 2 or 4', offset: 'true: it does not start at zero' },
  ex: [{ unit: 'cm' }, { unit: 'cm', offset: true }, { unit: 'cm', sub: 4, max: 5 }],
  run(r, a) {
    const L = RL(r, a),
      from = a.offset ? ri(r, 1, 3) : 0,
      size =
        L.sub === 1
          ? ri(r, 2, L.max - from)
          : until(
              r,
              () => ri(r, L.sub, (L.max - from) * L.sub) / L.sub,
              (v) => v % 1,
            ),
      b = { k: 'ruler', unit: L.unit, len: L.len, size, from, thing: L.t, sub: L.sub === 1 ? 2 : L.sub },
      ans = fr(size, L.sub);
    return {
      ask: `How long is the ${L.t}?`,
      say: `How many ${UN[L.unit]} long is the ${L.t}?`,
      b,
      ans,
      type: L.sub > 1 ? 'mixed' : 'int',
      unit: UN[L.unit],
      slips: [
        from && slip('not-from-zero', from + size),
        from && slip('added', from + size + from),
        slip('off-by-one', fr(size + 1, L.sub)),
        size > 1 && slip('off-by-one', fr(size - 1, L.sub)),
        L.sub > 1 && slip('whole-lost', Math.floor(size) || null, 'There is a little bit more after that line.'),
        L.sub > 1 && slip('read-scale', fr(size + 1 / L.sub, L.sub), 'One little line too many.'),
      ],
      steps: [
        { say: from ? `It starts at ${from}, not at zero. Count the spaces.` : 'It starts at zero. Look where it ends.', b },
        {
          say: from
            ? `From ${from} to ${from + size} is ${size}.`
            : L.sub > 1
              ? `Every centimeter has ${L.sub} parts. It ends at ${ans}.`
              : `It ends at ${ans}.`,
          b: { ...b, name: String(ans) },
        },
      ],
    };
  },
});
def('ruler_flag', {
  c: ['2.MD.A.1', '3.MD.B.4'],
  about: 'Drag the flag to where the thing ends.',
  args: { unit: 'cm, mm or m', max: 'longest', sub: '1, 2 or 4' },
  ex: [{ unit: 'cm' }, { unit: 'cm', sub: 4, max: 6 }],
  run(r, a) {
    const L = RL(r, a),
      n = ri(r, 2 * L.sub, L.max * L.sub) / L.sub,
      b = { k: 'ruler', unit: L.unit, len: L.len, size: n, thing: L.t, sub: L.sub === 1 ? 1 : L.sub };
    return {
      ask: `Put the flag where the ${L.t} ends.`,
      mode: 'mark',
      b: { ...b, flag: 0, hands: 'flag' },
      ans: { at: n },
      slips: [
        slip('off-by-one', { at: n + 1 / L.sub }, 'Too far! Go straight down from the very end of it.'),
        slip('off-by-one', { at: n - 1 / L.sub }, 'Not quite at the end yet. A little more!'),
        slip('not-from-zero', { at: 0 }, `That is where it starts. Slide the flag to the other end.`),
      ],
      steps: [
        { say: 'Look at the end of it, and go straight down.', b },
        { say: `It ends at ${fr(n, L.sub)}.`, b: { ...b, flag: n } },
      ],
    };
  },
});
def('ruler_draw', {
  c: ['2.MD.A.1', '2.MD.A.3'],
  about: 'Make something exactly that long.',
  args: { unit: 'in or cm', max: 'longest' },
  ex: [{ unit: 'cm' }],
  run(r, a) {
    const L = RL(r, a),
      n = ri(r, 2, L.max);
    return {
      ask: `Make the ${L.t} ${n} ${UN[L.unit]} long.`,
      mode: 'build',
      b: { k: 'ruler', unit: L.unit, len: L.len, size: 1, thing: L.t, sub: 1, hands: 'draw' },
      ans: { size: n },
      slips: [slip('off-by-one', { size: n - 1 }, 'One more to go.'), slip('off-by-one', { size: n + 1 }, 'A bit too long.')],
      steps: [
        { say: 'Start at zero. That end stays there.', b: { k: 'ruler', unit: L.unit, len: L.len, size: 1, thing: L.t, sub: 1 } },
        { say: `Stretch it to the ${n}.`, b: { k: 'ruler', unit: L.unit, len: L.len, size: n, thing: L.t, sub: 1 } },
      ],
    };
  },
});
def('len_diff', {
  c: ['2.MD.A.4'],
  about: 'How much longer is one than the other?',
  args: { unit: 'cm or m', max: 'longest' },
  ex: [{ unit: 'cm' }],
  run(r, a) {
    const L = RL(r, a),
      [t1, t2] = shuffle(r, LONGS).slice(0, 2),
      x = ri(r, 4, L.max),
      y = ri(r, 2, x - 2),
      b = { k: 'ruler', unit: L.unit, len: L.len, size: y, thing: t2, size2: x, thing2: t1, sub: 1 };
    return {
      ask: `How much longer is the ${t1} than the ${t2}?`,
      b,
      ans: x - y,
      unit: UN[L.unit],
      slips: [
        slip('used-total', x, `That is all of the ${t1}. How much sticks out past the ${t2}?`),
        slip('same-number', y),
        slip('added', x + y),
        slip('off-by-one', x - y + 1),
      ],
      steps: [
        { say: `The ${t1} is ${x}. The ${t2} is ${y}.`, b },
        {
          say: `${x} minus ${y} is ${x - y}.`,
          b: {
            k: 'bar',
            type: 'compare',
            rows: [
              { n: t1, v: x },
              { n: t2, v: y },
            ],
            diff: x - y,
          },
        },
      ],
    };
  },
});
// One big unit over the little ones that fit in it, as many as there really are.
const unitBars = (big, sm, fit) => {
  const one = { meters: '1 meter', decimeters: '1 decimeter', centimeters: '1 centimeter', kilometers: '1 kilometer' }[big],
    few = fit <= 12 && fit % 1 === 0;
  return few
    ? {
        k: 'fbar',
        nolab: true,
        bars: [
          { n: 1, d: 1 },
          { n: fit, d: fit, c: 'blue' },
        ],
        cap: `${one} = ${fit} ${sm}`,
      }
    : { k: 'word', big: one, small: `${fit} ${sm}` };
};
def('unit_size', {
  c: ['2.MD.A.2', '3.MD.A.2', '4.MD.A.1', '1.MD.A.2'],
  about: 'Little units need more of them.',
  args: {},
  ex: [{}],
  run(r) {
    const [big, sm, fit] = pick(r, [
        ['meters', 'centimeters', 100],
        ['centimeters', 'millimeters', 10],
        ['decimeters', 'centimeters', 10],
        ['meters', 'decimeters', 10],
      ]),
      t = pick(r, ['door', 'table', 'whale', 'rug']),
      more = chance(r, 0.6);
    return {
      ask: `You measure a ${t} in ${big} and in ${sm}. Which number is ${more ? 'bigger' : 'smaller'}?`,
      mode: 'pick',
      ans: more ? sm : big,
      opts: shuffle(r, [
        { v: more ? sm : big },
        { v: more ? big : sm, why: 'wrong-way', say: `${sm[0].toUpperCase() + sm.slice(1)} are little, so you need a lot of them!` },
      ]),
      steps: [
        {
          say: `One ${{ meters: 'meter', decimeters: 'decimeter', centimeters: 'centimeter' }[big]} is as long as ${fit} ${sm}.`,
          b: unitBars(big, sm, fit),
        },
        { say: `Little units, big number. Big units, little number.`, b: { k: 'word', big: more ? sm : big } },
      ],
    };
  },
});
const GUESS = [
  ['a pencil', '18 centimeters', '18 meters', '2 centimeters'],
  ['a door', '2 meters', '2 centimeters', '20 meters'],
  ['a real whale', '15 meters', '15 centimeters', '15 millimeters'],
  ['a banana', '18 centimeters', '18 meters', '18 millimeters'],
  ['a school bus', '12 meters', '12 centimeters', '120 meters'],
  ['a bug', '8 millimeters', '8 meters', '80 centimeters'],
  ['a bed', '2 meters', '2 centimeters', '20 meters'],
  ['your shoe', '20 centimeters', '20 meters', '2 centimeters'],
  ['a fork', '18 centimeters', '18 meters', '2 centimeters'],
  ['a grown-up', '170 centimeters', '17 centimeters', '17 meters'],
];
def('len_guess', {
  c: ['2.MD.A.3'],
  about: 'About how long is it?',
  args: {},
  ex: [{}],
  run(r) {
    const [t, ans, x, y] = pick(r, GUESS);
    return {
      ask: `About how long is ${t}?`,
      mode: 'pick',
      ans,
      opts: choices(r, ans, [
        slip('unit-mix', x, `${x}? Show it with your hands. Could that be right?`),
        slip('not-this', y, `${y}? Picture it. That is way off!`),
      ]),
      steps: [
        {
          say: 'A millimeter is as thick as a coin. A centimeter is as wide as your pinky. A meter is one big step.',
          b: { k: 'word', big: 'picture it', small: 'coin edge: 1 mm. pinky: 1 cm. big step: 1 m' },
        },
        { say: `${t[0].toUpperCase() + t.slice(1)} is about ${ans}.`, b: { k: 'word', big: ans } },
      ],
    };
  },
});

// ---------- time ----------
const clk = (h, m, o) => ({ k: 'clock', h, m, ...o }),
  wrap = (t) => ((t % 720) + 720) % 720,
  HM = (t) => {
    const q = wrap(t);
    return [Math.floor(q / 60) || 12, q % 60];
  },
  TT = (t) => timeText(...HM(t));
const minsFor = (r, st) => (st >= 60 ? 0 : st === 30 ? pick(r, [0, 30, 30]) : st * ri(r, 0, 60 / st - 1));
def('clock_read', {
  c: ['1.MD.B.3', '2.MD.C.7', '3.MD.A.1'],
  about: 'What time is it? Type it.',
  args: { step: 'minutes come in steps of 60, 30, 15, 5 or 1', rim: 'true: 5, 10, 15 are written around the clock (only for the first ones)' },
  ex: [{ step: 60 }, { step: 30 }, { step: 5 }, { step: 1 }],
  run(r, a) {
    const st = a.step || 5,
      h = ri(r, 1, 12),
      m = minsFor(r, st),
      sw = m % 5 === 0 && m ? timeText(m / 5, (h % 12) * 5) : m === 0 ? timeText(12, (h % 12) * 5) : null;
    return {
      ask: 'What time is it?',
      b: clk(h, m, { five: !!a.rim }),
      type: 'time',
      ans: timeText(h, m),
      slips: [
        m >= 30 && slip('hour-early', timeText((h % 12) + 1, m)),
        sw && sw !== timeText(h, m) && slip('hands-swapped', sw),
        m % 5 === 0 && m > 0 && slip('minute-as-number', timeText(h, m / 5)),
        m === 30 && slip('minute-as-number', timeText(h, 6)),
        m === 0 && slip('minute-as-number', timeText(h, 12), "The long hand on 12 means no minutes at all. That is o'clock: two zeros."),
        slip('off-by-one', timeText((h % 12) + 1, m), 'Look at the short hand again. Which number did it pass last?'),
      ],
      steps: [
        { say: `The short hand tells the hour. It ${m === 0 ? 'points at' : 'is past'} ${h}.`, b: clk(h, m, {}) },
        {
          say:
            m === 0
              ? `The long hand is straight up. ${h} o'clock!`
              : m === 30
                ? `The long hand is halfway around. Half past ${h}. ${h} thirty.`
                : `Count by fives to the long hand: ${m} ${plural('minute', m)}. ${timeWord(h, m)}.`,
          b: clk(h, m, { five: true, dig: true, ...(m ? { arc: [0, m] } : {}) }),
        },
      ],
    };
  },
});
def('clock_set', {
  c: ['1.MD.B.3', '2.MD.C.7', '3.MD.A.1'],
  about: 'Turn the hands to the right time.',
  args: { step: 'minutes come in steps of 60, 30, 15, 5 or 1', rim: 'true: 5, 10, 15 are written around the clock, only while it is new' },
  ex: [{ step: 30 }, { step: 5 }],
  run(r, a) {
    const st = a.step || 5,
      h = ri(r, 1, 12),
      m = minsFor(r, st);
    return {
      ask: `Set the clock to ${timeText(h, m)}.`,
      mode: 'set',
      b: clk(h === 12 && m === 0 ? 3 : 12, 0, { snap: Math.min(st, 30), five: !!a.rim, hands: 'set' }),
      ans: { h, m },
      slips: [
        slip('hour-early', { h: (h % 12) + 1, m }, 'The minutes are right! The hour went one too far.'),
        m % 5 === 0 && slip('hands-swapped', { h: m / 5 || 12, m: (h % 12) * 5 }),
      ],
      steps: [
        {
          say: m ? `Turn the long hand to ${m} minutes.` : 'The long hand points straight up.',
          b: clk(h, m, { five: true, ...(m ? { arc: [0, m] } : {}) }),
        },
        { say: `The short hand is ${m ? 'a bit past' : 'right at'} ${h}.`, b: clk(h, m, { dig: true }) },
      ],
    };
  },
});
def('time_words', {
  c: ['1.MD.B.3', '2.MD.C.7'],
  about: "Half past, quarter past, quarter to, o'clock. Type the time.",
  args: { half: "true: only o'clock and half past" },
  ex: [{ half: true }, {}],
  run(r, a) {
    const h = ri(r, 1, 12),
      k = pick(r, a.half ? [0, 30, 30] : [15, 30, 45]),
      nx = (h % 12) + 1,
      w = { 0: `${h} o'clock`, 15: `quarter past ${h}`, 30: `half past ${h}`, 45: `quarter to ${nx}` }[k];
    return {
      ask: w[0].toUpperCase() + w.slice(1),
      say: `${w}. Type the time.`,
      type: 'time',
      ans: timeText(h, k),
      slips: [
        k === 45 && slip('hour-early', timeText(nx, 45), `Quarter to ${nx} means it is not ${nx} yet.`),
        k === 45 && slip('wrong-way', timeText(nx, 15), 'That is quarter past.'),
        k === 15 && slip('unit-mix', timeText(h, 25), 'A quarter of an hour is 15 minutes.'),
        k === 30 && slip('unit-mix', timeText(h, 50), 'Half of an hour is 30 minutes.'),
        k === 30 && slip('hour-early', timeText(nx, 30)),
        k === 0 && slip('unit-mix', timeText(h, 12), "O'clock means no minutes yet. Write two zeros."),
        k === 0 && slip('unit-mix', timeText(h, 30), "That is half past. O'clock is when the long hand points straight up."),
      ],
      steps: [
        {
          say:
            k === 0
              ? 'The long hand is straight up.'
              : `${{ 15: 'A quarter of the way around is 15 minutes', 30: 'Halfway around is 30 minutes', 45: 'Three quarters of the way around is 45 minutes' }[k]}.`,
          b: clk(h, k, k ? { arc: [0, k], five: true } : {}),
        },
        { say: `We write it like this.`, b: clk(h, k, { dig: true }) },
      ],
    };
  },
});
const DAYS = [
  ['You eat breakfast', 'am'],
  ['You go to bed', 'pm'],
  ['The sun comes up', 'am'],
  ['You eat dinner', 'pm'],
  ['You wake up', 'am'],
  ['School is over', 'pm'],
  ['The stars come out', 'pm'],
  ['You brush your teeth before school', 'am'],
];
def('am_pm', {
  c: ['2.MD.C.7'],
  about: 'Is it a.m. or p.m.?',
  args: {},
  ex: [{}],
  run(r) {
    const [t, half] = pick(r, DAYS),
      ans = half === 'am' ? 'a.m.' : 'p.m.';
    return {
      ask: `${t}. Is that a.m. or p.m.?`,
      say: `${t}. Is that a m, or p m?`,
      mode: 'pick',
      ans,
      opts: ['a.m.', 'p.m.'].map((v) => ({ v, why: 'not-this', say: 'Midnight to noon is a.m. Noon to midnight is p.m.' })),
      steps: [
        { say: 'Morning is a.m. After lunch, it is p.m.', b: { k: 'word', big: 'a.m. or p.m.?', small: 'before noon: a.m., after noon: p.m.' } },
        { say: `So it is ${ans}`, b: { k: 'word', big: ans, small: t } },
      ],
    };
  },
});
const span2 = (r, a) => {
  const st = a.step || 5,
    max = a.max ?? 60;
  return until(
    r,
    () => {
      const s = ri(r, 1, 11) * 60 + st * ri(r, 0, 60 / st - 1),
        d = st * ri(r, 1, Math.floor(max / st));
      return [s, d];
    },
    ([s, d]) =>
      (a.cross == null || Math.floor((s + d - 1) / 60) > Math.floor(s / 60) === !!a.cross) &&
      d >= 5 &&
      (a.cross === false ? (s % 60) + d < 60 : true),
  );
};
const hopsT = (s, e) => {
    const nx = Math.ceil((s + 1) / 60) * 60;
    if (e <= nx || s % 60 === 0) return [[s, e, `${e - s} min`]];
    const h = [[s, nx, `${nx - s} min`]],
      full = Math.floor((e - nx) / 60) * 60;
    if (full) h.push([nx, nx + full, full === 60 ? '1 hour' : `${full / 60} hours`]);
    if (e > nx + full) h.push([nx + full, e, `${e - nx - full} min`]);
    return h;
  },
  lineT = (s, e) => {
    const f = Math.floor(s / 30) * 30,
      t = Math.ceil(e / 30) * 30,
      w = t - f;
    return { k: 'line', from: f, to: Math.max(t, f + 60), step: w > 240 ? 15 : 5, label: w > 240 ? 4 : w > 120 ? 6 : 3, as: 'time' };
  };
def('time_later', {
  c: ['3.MD.A.1', '4.MD.A.2'],
  about: 'What time will it be? (or was it?)',
  args: {
    max: 'longest in minutes',
    step: '1, 5, 15 or 30',
    cross: 'true: always goes past the hour, false: never',
    back: 'true: how it was before',
  },
  ex: [
    { max: 30, cross: false },
    { max: 50, cross: true },
    { max: 180, step: 15 },
    { max: 45, back: true },
  ],
  run(r, a) {
    const [s, d] = span2(r, a),
      e = s + d,
      who = names(r, 1)[0],
      dW = d >= 60 ? `${Math.floor(d / 60)} hour${d >= 120 ? 's' : ''}${d % 60 ? ` and ${d % 60} minutes` : ''}` : `${d} minutes`,
      sm = s % 60,
      bad = d < 60 && sm + d >= 60 ? timeText(HM(s)[0], (sm + d) % 60) : null;
    if (a.back)
      return {
        ask: `It is ${TT(e)}. ${who} started ${dW} ago. When was that?`,
        type: 'time',
        ans: TT(s),
        slips: [slip('wrong-way', TT(e + d), 'That is later. Ago means before.'), slip('same-number', TT(e))],
        steps: [
          { say: `Go back from ${TT(e)}.`, b: { ...lineT(s, e), marks: [e] } },
          { say: `${dW} back is ${TT(s)}.`, b: { ...lineT(s, e), hops: [[e, s, `${d} min`]], marks: [s] } },
        ],
      };
    return {
      ask: `${who} starts at ${TT(s)} and plays for ${dW}. When is it over?`,
      type: 'time',
      ans: TT(e),
      slips: [
        bad && slip('forgot-ten', bad, 'You went past the hour. So the hour goes up by one.'),
        slip('same-number', TT(s)),
        d >= 60 && d % 60 && slip('one-step', TT(s + (d % 60)), 'Do not forget the whole hours.'),
        d >= 60 && d % 60 && slip('one-step', TT(s + Math.floor(d / 60) * 60), 'Now the minutes too.'),
      ],
      steps: [
        {
          say: s % 60 && Math.floor(s / 60) !== Math.floor((e - 1) / 60) ? `Hop to the next hour first.` : `Start at ${TT(s)}.`,
          b: { ...lineT(s, e), marks: [s], hops: hopsT(s, e).slice(0, 1) },
        },
        { say: `Then hop the rest. It is ${TT(e)}.`, b: { ...lineT(s, e), marks: [s, e], hops: hopsT(s, e) } },
      ],
    };
  },
});
def('time_between', {
  c: ['3.MD.A.1', '4.MD.A.2'],
  about: 'How many minutes from one time to another?',
  args: { max: 'longest in minutes', step: '1, 5 or 15', cross: 'true: always goes past the hour' },
  ex: [
    { max: 40, cross: false },
    { max: 55, cross: true },
  ],
  run(r, a) {
    const [s, d] = span2(r, { max: 55, ...a }),
      e = s + d,
      who = names(r, 1)[0],
      c = pick(r, ['burps', 'naps', 'dances', 'swims', 'digs for worms']);
    return {
      ask: `${who} ${c} from ${TT(s)} to ${TT(e)}. How many minutes?`,
      ans: d,
      unit: 'minutes',
      slips: [
        s % 60 &&
          e % 60 &&
          Math.abs((s % 60) - (e % 60)) !== d &&
          slip('subtracted', Math.abs((s % 60) - (e % 60)), 'It goes past the hour. Hop to the hour first, then on.'),
        d !== e % 60 && slip('used-total', e % 60, 'That is only the part after the hour.'),
        slip('off-by-one', d + 5),
        d > 5 && slip('off-by-one', d - 5),
      ],
      steps: [
        { say: `Start at ${TT(s)}. Hop to an easy time.`, b: { ...lineT(s, e), marks: [s], hops: hopsT(s, e).slice(0, 1) } },
        { say: `Add up the hops: ${d} minutes.`, b: { ...lineT(s, e), marks: [s, e], hops: hopsT(s, e) } },
      ],
    };
  },
});

// ---------- money ----------
const CN = {
  h: 'big gold euro coin',
  q: 'medium gold euro coin',
  d: 'small gold euro coin',
  n: 'big copper euro coin',
  c2: 'medium copper euro coin',
  p: 'tiny copper euro coin',
  b1: 'silver-and-gold euro coin',
  b2: 'gold-and-silver euro coin',
  b5: 'grey euro note',
};
def('coin_name', {
  c: ['2.MD.C.8', '1.NBT.B.2'],
  about: 'How much is this coin worth?',
  args: { coins: 'which coins, like ["q","d","n","p"]' },
  ex: [{}],
  run(r, a) {
    const k = pick(r, a.coins || ['q', 'd', 'n', 'p']),
      v = CENTS[k];
    return {
      ask: 'How many cents is this coin worth?',
      b: { k: 'coins', [k]: 1 },
      ans: v,
      unit: 'cents',
      slips: [1, 5, 10, 20]
        .filter((q) => q !== v)
        .map((q) =>
          slip(
            'coin-mixup',
            q,
            k === 'd' ? 'It is smaller than the copper coin, yet it is worth more!' : `Look at the size and the color: the ${CN[k]}.`,
          ),
        ),
      steps: [
        { say: `Look at the color and size: the ${CN[k]}.`, b: { k: 'coins', [k]: 1 } },
        { say: `The ${CN[k]} is worth ${v} cent${v > 1 ? 's' : ''}.`, b: { k: 'coins', [k]: 1, val: true } },
      ],
    };
  },
});
const purse = (r, a) => {
    const cs = a.coins || ['q', 'd', 'n', 'p'],
      o = {};
    const few = cs.length < 3 && !a.bills, // one or two kinds of coins: then there can be up to nine of each
      top = a.max ?? 100;
    for (const k of cs) {
      const n = ri(r, 0, few ? Math.min(cs.length < 2 ? 10 : 9, Math.floor(top / CENTS[k])) : k === 'q' ? 3 : k === 'p' ? 4 : 3);
      if (n) o[k] = n;
    }
    if (a.bills)
      for (const k of ['b5', 'b1']) {
        const n = ri(r, 0, k === 'b5' ? 1 : 3);
        if (n) o[k] = n;
      }
    return o;
  },
  worth = (o) => sum(Object.entries(o).map(([k, n]) => CENTS[k] * n)),
  cnt = (o) => sum(Object.values(o));
def('money_count', {
  c: ['2.MD.C.8'],
  about: 'How much money is there?',
  args: {
    coins: 'which coins, like ["d","p"]',
    bills: 'true: dollars too, answer like $3.45',
    max: 'most cents',
    min: 'fewest cents',
    val: 'true writes the cents on the coins',
  },
  ex: [{ coins: ['d', 'p'] }, { coins: ['q', 'd', 'n', 'p'], max: 100 }, { bills: true }],
  run(r, a) {
    const o = until(
        r,
        () => purse(r, a),
        (v) =>
          cnt(v) >= 2 &&
          cnt(v) <= 14 &&
          worth(v) >= (a.min ?? 0) &&
          worth(v) <= (a.max ?? (a.bills ? 900 : 100)) &&
          (!a.bills || (worth(v) >= 100 && worth(v) % 100)) &&
          Object.keys(v).length >= Math.min(2, (a.coins || [1, 2]).length),
      ),
      c = worth(o),
      b = { k: 'coins', ...o, ...(a.val ? { val: true } : {}) },
      l = Object.entries(o).sort((x, y) => CENTS[y[0]] - CENTS[x[0]]),
      run = [];
    l.forEach(([k, n]) => {
      for (let i = 0; i < n; i++) run.push((run.at(-1) || 0) + CENTS[k]);
    });
    const nd = o.n && o.d ? worth({ ...o, n: o.d, d: o.n }) : null;
    return {
      ask: a.bills ? 'How much money is there?' : 'How many cents are there?',
      b,
      ...(a.bills ? { type: 'money', ans: moneyText(c) } : { ans: c, unit: 'cents' }),
      slips: [
        slip('coin-count', a.bills ? moneyText(cnt(o)) : cnt(o)),
        nd && slip('coin-mixup', a.bills ? moneyText(nd) : nd, 'The little gold coin is 10. The bigger copper coin is 5.'),
        slip('missed-one', a.bills ? moneyText(c - CENTS[l.at(-1)[0]]) : c - CENTS[l.at(-1)[0]], 'One coin got left out.'),
        slip('off-by-one', a.bills ? moneyText(c + 5) : o.n || o.q ? c + 5 : c + 1),
      ],
      steps: [
        { say: 'Start with the biggest coins.', b: { ...b, val: true } },
        {
          say: `Count on: ${run
            .slice(-6)
            .map((v) => (a.bills && v >= 100 ? moneyText(v) : v))
            .join(', ')}.`,
          b: { ...b, val: true, sum: true },
        },
      ],
    };
  },
});
// The fewest coins for an amount, worked out from the bottom up (picking the biggest each time can be wrong when a coin is missing).
function fewest(c, tray) {
  const L = [{}];
  for (let v = 1; v <= c; v++)
    for (const k of tray) {
      const p = L[v - CENTS[k]];
      if (p && (!L[v] || cnt(p) + 1 < cnt(L[v]))) L[v] = { ...p, [k]: (p[k] || 0) + 1 };
    }
  return (
    L[c] &&
    Object.fromEntries(
      tray
        .filter((k) => L[c][k])
        .sort((x, y) => CENTS[y] - CENTS[x])
        .map((k) => [k, L[c][k]]),
    )
  );
}
def('money_make', {
  c: ['2.MD.C.8'],
  about: 'Put down exactly that much money.',
  args: { max: 'most cents', coins: 'coins in the tray', few: 'true: wants the fewest coins' },
  ex: [{ max: 50, coins: ['d', 'n', 'p'] }, { max: 99 }, { max: 99, few: true }],
  run(r, a) {
    const tray = a.coins || ['q', 'd', 'n', 'p'],
      st = tray.includes('p') ? 1 : 5,
      // some amounts cannot be made from this tray, like 5 cents from quarters and dimes
      c = until(
        r,
        () => st * ri(r, Math.ceil(6 / st), Math.floor((a.max ?? 99) / st)),
        (v) => fewest(v, tray),
      );
    const best = fewest(c, tray),
      n = cnt(best);
    return {
      ask: a.few ? `Make ${cash(c)} with the fewest coins.` : `Put down ${cash(c)}.`,
      mode: 'build',
      b: { k: 'coins', tray, sum: !a.few && (a.max ?? 99) <= 50, hands: 'pay' },
      ans: a.few ? { cents: c, count: n } : { cents: c },
      slips: [
        a.few && slip('not-this', { cents: c }, 'That is the right money! Can you do it with fewer coins?'),
        slip('coin-count', { count: c }, 'Each coin is worth more than one cent.'),
      ],
      steps: [
        { say: 'Start with the biggest coin that fits.', b: { k: 'coins', [Object.keys(best)[0]]: Object.values(best)[0], val: true, sum: true } },
        { say: `Then fill it up. That is ${cash(c)}!`, b: { k: 'coins', ...best, val: true, sum: true } },
      ],
    };
  },
});
const SELL = [
  'A stinky sock',
  'A rubber chicken',
  'A burp in a jar',
  'A mud pie',
  'A singing fish',
  'A monster hat',
  'A slime ball',
  'A flying donut',
  'A very old cheese',
];
def('pay_price', {
  c: ['2.MD.C.8', '4.MD.A.2'],
  about: 'Something silly costs money. Pay the exact price from the tray.',
  args: {
    max: 'most cents (a price in euros when bills is true)',
    min: 'fewest',
    coins: 'coins in the tray, like ["q","d","n","p"]',
    bills: 'true: whole euros, with €20, €10, €5 and €1',
  },
  ex: [{ max: 99 }, { max: 50, coins: ['d', 'n', 'p'] }, { bills: true, max: 60 }],
  run(r, a) {
    const tray = a.bills ? ['b20', 'b10', 'b5', 'b1'].filter((k) => CENTS[k] / 100 <= (a.max ?? 60)) : a.coins || ['q', 'd', 'n', 'p'],
      st = Math.min(...tray.map((k) => CENTS[k])),
      m = a.bills ? (a.max ?? 60) * 100 : (a.max ?? 99),
      c = until(
        r,
        () => st * ri(r, Math.max(2, Math.ceil((a.min != null ? a.min * (a.bills ? 100 : 1) : m * 0.25) / st)), Math.floor(m / st)),
        (v) => fewest(v, tray) && cnt(fewest(v, tray)) >= 2 && cnt(fewest(v, tray)) <= 12,
      ),
      best = fewest(c, tray),
      w = a.bills ? `€${c / 100}` : cash(c),
      t = pick(r, SELL),
      b = { k: 'coins', tray };
    return {
      story: true,
      ask: `${t} costs ${w}. Pay for it!`,
      say: `${t} costs ${a.bills ? `${c / 100} euros` : `${c} cents`}. Put down just the right money.`,
      mode: 'build',
      b: { ...b, sum: c > 2000 || (!a.bills && c <= 50), hands: 'pay' },
      ans: { cents: c },
      sit: 'money',
      find: 'pay',
      slips: [
        ...(a.bills ? [100, 500, 1000, 2000] : [1, 5, 10, 20]).flatMap((v) => [
          c - v > 0 && slip('missed-one', { cents: c - v }, `The shop monster shakes its head. It needs ${a.bills ? `€${v / 100}` : `${v}¢`} more.`),
          slip('step-too-far', { cents: c + v }, `That is ${a.bills ? `€${v / 100}` : `${v}¢`} too much! Take some back.`),
        ]),
        slip('coin-count', { count: a.bills ? c / 100 : c }, 'You counted pieces of money. Count what they are worth.'),
      ],
      steps: [
        { say: 'Start with the biggest one that fits.', b: { k: 'coins', [Object.keys(best)[0]]: best[Object.keys(best)[0]], val: true, sum: true } },
        { say: `Then smaller ones, until it is just right. ${w}!`, b: { k: 'coins', ...best, val: true, sum: true } },
      ],
    };
  },
});
def('money_change', {
  c: ['2.MD.C.8', '3.NBT.A.2', '4.MD.A.2'],
  about: 'How much change do you get back?',
  args: { from: 'cents you pay with: 100, 500, 1000 or 2000' },
  ex: [{ from: 100 }, { from: 500 }],
  run(r, a) {
    const f = a.from || 100,
      st = f > 100 ? 5 : 5,
      c = st * ri(r, Math.ceil((f * 0.2) / st), Math.floor((f * 0.95) / st)),
      d = f - c,
      t = pick(r, ['sock', 'cookie', 'balloon', 'crayon']),
      cents = f === 100,
      w = (v) => (cents ? `${v}¢` : moneyText(v));
    return {
      ask: `The ${t} costs ${w(c)}. You pay ${f === 100 ? '€1.00' : moneyText(f)}. How much do you get back?`,
      ...(cents ? { ans: d, unit: 'cents' } : { type: 'money', ans: moneyText(d) }),
      slips: [
        slip('used-total', cents ? c : moneyText(c), 'That is what it costs. What is left of your money?'),
        slip('extra-ten', cents ? d + 10 : moneyText(d + 10)),
        slip('extra-ten', cents ? d + 100 : moneyText(d + 100), 'Check the euros. One too many!'),
      ],
      steps: [
        {
          say: `Count up from ${w(c)}. First to an easy number.`,
          b: { k: 'line', from: 0, to: f, step: f / 20, label: 5, marks: [{ v: c, t: w(c) }] },
        },
        {
          say: `Up to ${f === 100 ? '100' : moneyText(f)} is ${w(d)}.`,
          b: { k: 'line', from: 0, to: f, step: f / 20, label: 5, hops: [[c, f, w(d)]] },
        },
      ],
    };
  },
});

// ---------- liquid and weight ----------
const scaleOf = (r, a, dm) => {
  const max = a.max ?? pick(r, dm),
    step = a.step ?? max / 10;
  return { max, step, at: step * ri(r, 1, Math.round(max / step) - 1) };
};
def('jug_read', {
  c: ['3.MD.A.2', '4.MD.A.2'],
  about: 'How much is in the jug?',
  args: { max: 'top of the jug', step: 'one line', unit: 'L, mL or cups' },
  ex: [
    { max: 10, unit: 'L' },
    { max: 500, step: 50, unit: 'mL' },
  ],
  run(r, a) {
    const S = scaleOf(r, a, [10, 20, 100]),
      u = a.unit || (S.max > 20 ? 'mL' : 'L'),
      b = { k: 'jugs', unit: u, list: [{ max: S.max, at: S.at, step: S.step }] },
      n = Math.round(S.at / S.step);
    return {
      ask: 'How much is in the jug?',
      b,
      ans: S.at,
      unit: u,
      slips: [
        S.step !== 1 && slip('read-scale', n, `One line is ${S.step}, not one.`),
        slip('off-by-one', S.at + S.step),
        slip('off-by-one', S.at - S.step),
        slip('count-white', S.max - S.at, 'That is the empty part.'),
      ],
      steps: [
        { say: `Every line is ${S.step}.`, b },
        { say: `The top of the juice is at ${S.at}.`, b: { ...b, cap: `${commas(S.at)} ${u}` } },
      ],
    };
  },
});
def('jug_pour', {
  c: ['3.MD.A.2'],
  about: 'Fill the jug to the right line.',
  args: { max: 'top', step: 'one line', unit: 'L or mL' },
  ex: [
    { max: 10, unit: 'L' },
    { max: 1000, step: 100, unit: 'mL' },
  ],
  run(r, a) {
    const S = scaleOf(r, a, [10, 20, 100]),
      u = a.unit || 'L',
      j = { max: S.max, step: S.step };
    return {
      ask: `Fill it to ${commas(S.at)} ${u}.`,
      mode: 'build',
      b: { k: 'jugs', unit: u, list: [{ ...j, at: 0 }], hands: 'pour' },
      ans: { at: [S.at] },
      slips: [slip('off-by-one', { at: [S.at + S.step] }, 'One line too high.'), slip('off-by-one', { at: [S.at - S.step] }, 'One more line.')],
      steps: [
        { say: `Every line is ${S.step}.`, b: { k: 'jugs', unit: u, list: [{ ...j, at: S.step }] } },
        { say: `Up to ${commas(S.at)}.`, b: { k: 'jugs', unit: u, list: [{ ...j, at: S.at }] } },
      ],
    };
  },
});
def('scale_read', {
  c: ['3.MD.A.2', '4.MD.A.2'],
  about: 'How heavy is it?',
  args: { max: 'biggest number', step: 'one line', unit: 'g, kg, lb or oz' },
  ex: [
    { max: 10, unit: 'kg' },
    { max: 500, step: 50, unit: 'g' },
  ],
  run(r, a) {
    const S = scaleOf(r, a, [10, 20, 100]),
      u = a.unit || (S.max > 20 ? 'g' : 'kg'),
      t = pick(r, S.max > 20 ? ['apple', 'egg', 'shell'] : ['pig', 'cat', 'rock']),
      n = Math.round(S.at / S.step),
      b = { k: 'scale', max: S.max, at: S.at, step: S.step, unit: u, thing: t };
    return {
      ask: `How heavy is the ${t}?`,
      b,
      ans: S.at,
      unit: u,
      slips: [
        S.step !== 1 && slip('read-scale', n, `One line is ${S.step}, not one.`),
        slip('off-by-one', S.at + S.step),
        slip('off-by-one', S.at - S.step),
      ],
      steps: [
        { say: `Every line is ${S.step}.`, b },
        { say: `The needle points at ${commas(S.at)}.`, b: { ...b, cap: `${commas(S.at)} ${u}` } },
      ],
    };
  },
});
def('scale_set', {
  c: ['3.MD.A.2'],
  about: 'Turn the needle to the right weight.',
  args: { max: 'biggest number', step: 'one line', unit: 'g or kg' },
  ex: [{ max: 20, unit: 'kg', step: 1 }],
  run(r, a) {
    const S = scaleOf(r, a, [10, 20]),
      u = a.unit || 'kg',
      b = { k: 'scale', max: S.max, step: S.step, unit: u };
    return {
      ask: `Show ${commas(S.at)} ${u}.`,
      mode: 'build',
      b: { ...b, at: 0, hands: 'set' },
      ans: { at: S.at },
      slips: [
        slip('off-by-one', { at: S.at + S.step }, 'One line too heavy. Turn it back a little.'),
        slip('off-by-one', { at: S.at - S.step }, 'One line too light. A little more!'),
        S.step > 1 &&
          S.at / S.step !== S.at &&
          slip('read-scale', { at: S.step * Math.round(S.at / S.step / 2) }, `Every line is ${S.step}, not one. Count by ${S.step}.`),
      ],
      steps: [
        { say: `Every line is ${S.step}.`, b: { ...b, at: S.step } },
        { say: `Turn it to ${commas(S.at)}.`, b: { ...b, at: S.at } },
      ],
    };
  },
});
const UNITQ = {
  len: [
    ['a road', 'kilometers', 'centimeters', 'grams'],
    ['a pencil', 'centimeters', 'kilometers', 'liters'],
    ['a room', 'meters', 'kilometers', 'kilograms'],
    ['a bug', 'millimeters', 'meters', 'liters'],
  ],
  weight: [
    ['a paper clip', 'grams', 'kilograms', 'liters'],
    ['a dog', 'kilograms', 'grams', 'meters'],
    ['a cookie', 'grams', 'kilograms', 'centimeters'],
    ['a whale', 'kilograms', 'grams', 'liters'],
  ],
  liquid: [
    ['a bathtub', 'liters', 'milliliters', 'grams'],
    ['a spoon of soup', 'milliliters', 'liters', 'kilograms'],
    ['a fish tank', 'liters', 'milliliters', 'meters'],
    ['a raindrop', 'milliliters', 'liters', 'kilometers'],
  ],
};
def('best_unit', {
  c: ['3.MD.A.2', '2.MD.A.1', '4.MD.A.1'],
  about: 'Which unit fits best?',
  args: { kind: 'len, weight or liquid' },
  ex: [{ kind: 'weight' }, { kind: 'liquid' }],
  run(r, a) {
    const [t, ans, x, y] = pick(r, UNITQ[a.kind || pick(r, ['len', 'weight', 'liquid'])]);
    return {
      ask: `What is best to measure ${t}?`,
      mode: 'pick',
      ans,
      opts: choices(r, ans, [
        slip('unit-mix', x, `Think about how big ${t} is.`),
        slip('not-this', y, `${y[0].toUpperCase() + y.slice(1)} measure something else.`),
      ]),
      steps: [
        { say: 'Big things need big units. Tiny things need tiny ones.', b: { k: 'word', big: t } },
        { say: `${ans[0].toUpperCase() + ans.slice(1)} fit best.`, b: { k: 'word', big: ans, small: t } },
      ],
    };
  },
});

// ---------- changing units ----------
const CV = {
  metric: [
    ['m', 'cm', 100],
    ['km', 'm', 1000],
    ['cm', 'mm', 10],
    ['dm', 'cm', 10],
    ['m', 'dm', 10],
    ['kg', 'g', 1000],
    ['L', 'mL', 1000],
  ],
  us: [
    ['m', 'cm', 100],
    ['cm', 'mm', 10],
    ['dm', 'cm', 10],
    ['kg', 'g', 1000],
    ['L', 'mL', 1000],
  ],
  time: [
    ['hours', 'minutes', 60],
    ['minutes', 'seconds', 60],
    ['days', 'hours', 24],
    ['weeks', 'days', 7],
  ],
};
def('convert', {
  c: ['4.MD.A.1', '5.MD.A.1', '3.MD.A.2'],
  about: 'Change units: 3 m is how many centimeters?',
  args: { sys: 'metric or time', dir: 'down (big to small) or up', max: 'biggest number of the big unit', dec: 'true: decimals, like 1.5 m' },
  ex: [{ sys: 'metric', dir: 'down' }, { sys: 'metric', dir: 'up', dec: true }, { sys: 'time' }],
  run(r, a) {
    const [B, S, k] = pick(r, CV[a.sys || pick(r, ['metric', 'time'])]),
      dn = (a.dir || 'down') === 'down',
      n = a.dec && k >= 10 && k !== 12 && k !== 16 && k !== 24 && k !== 60 ? rnd(ri(r, 11, 99) / 10) : ri(r, 2, a.max ?? 9),
      sm = rnd(n * k),
      x = dn ? n : sm,
      ans = dn ? sm : n,
      u1 = dn ? B : S,
      u2 = dn ? S : B;
    return {
      ask: `${commas(x)} ${u1} = ? ${u2}`,
      say: `How many ${LONGU[u2] || u2} are in ${x} ${LONGU[u1] || u1}?`,
      ans,
      type: Number.isInteger(ans) ? 'int' : 'dec',
      unit: u2,
      slips: [
        slip('wrong-way', rnd(dn ? n / k : sm * k, 5), dn ? `Little units, so you need more of them.` : 'Big units, so you need fewer of them.'),
        k !== 10 && slip('unit-mix', rnd(dn ? n * 10 : sm / 10, 4), `Not ten! There are ${commas(k)} ${S} in 1 ${B.replace(/s$/, '')}.`),
        slip('added', rnd(x + k, 3), 'That is adding. We want that many groups.'),
        slip(
          'extra-zero',
          dn ? rnd(ans * 10, 4) : rnd(ans / 10, 5),
          `There are ${commas(k)} ${LONGU[S] || S} in one ${ONE1[B] || B.replace(/s$/, '')}. Check your zeros.`,
        ),
      ],
      steps: [
        {
          say: `One ${ONE1[B] || B.replace(/s$/, '')} is ${commas(k)} ${LONGU[S] || S}.`,
          b: {
            k: 'table',
            head: [B, S],
            rows: [
              [1, k],
              [2, 2 * k],
            ],
          },
        },
        {
          say: dn ? `${n} times ${commas(k)} is ${commas(sm)}.` : `${commas(sm)} divided by ${commas(k)} is ${n}.`,
          b: {
            k: 'table',
            head: [B, S],
            rows: [
              [1, k],
              [n, sm],
            ],
            hi: [
              [1, 0],
              [1, 1],
            ],
          },
        },
      ],
    };
  },
});
const LONGU = {
    m: 'meters',
    dm: 'decimeters',
    cm: 'centimeters',
    km: 'kilometers',
    mm: 'millimeters',
    kg: 'kilograms',
    g: 'grams',
    L: 'liters',
    mL: 'milliliters',
    ft: 'feet',
    in: 'inches',
    yd: 'yards',
    lb: 'pounds',
    oz: 'ounces',
  },
  ONE1 = { m: 'meter', dm: 'decimeter', cm: 'centimeter', km: 'kilometer', kg: 'kilogram', L: 'liter', ft: 'foot', yd: 'yard', lb: 'pound' };
def('convert_table', {
  c: ['4.MD.A.1', '5.MD.A.1'],
  about: 'Fill in a table of units.',
  args: { sys: 'metric or time' },
  ex: [{ sys: 'metric' }],
  run(r, a) {
    const [B, S, k] = pick(r, CV[a.sys || 'metric']),
      s = ri(r, 1, 3),
      l = [s, s + 1, s + 2, s + 3];
    return {
      ask: `Fill in the table. ${B} and ${S}.`,
      say: `One ${ONE1[B] || B.replace(/s$/, '')} is ${k} ${LONGU[S] || S}. Fill in the table.`,
      mode: 'fill',
      b: { k: 'table', head: [B, S], rows: l.map((v, i) => [v, i === 0 ? v * k : null]), hands: 'fill' },
      ans: { fill: l.slice(1).map((v) => v * k) },
      slips: [slip('next-by-one', { fill: l.slice(1).map((v, i) => l[0] * k + i + 1) }, `Every row goes up by ${k}, not by one.`)],
      steps: [
        {
          say: `Every ${ONE1[B] || B.replace(/s$/, '')} is ${k} more.`,
          b: {
            k: 'table',
            head: [B, S],
            rows: [
              [1, k],
              [2, 2 * k],
            ],
          },
        },
        { say: 'All filled in!', b: { k: 'table', head: [B, S], rows: l.map((v) => [v, v * k]) } },
      ],
    };
  },
});

// ---------- area and perimeter ----------
const rectOf = (r, m, lo = 2) => {
  const c = ri(r, lo + 1, m),
    h = ri(r, lo, Math.min(c, 10));
  return [c, h];
};
def('area_count', {
  c: ['3.MD.C.5', '3.MD.C.6', '2.G.A.2'],
  about: 'Count the squares that cover it.',
  args: { max: 'longest side, up to 10' },
  ex: [{ max: 6 }],
  run(r, a) {
    const [w, h] = rectOf(r, a.max ?? 6),
      b = { k: 'array', as: 'tiles', r: h, c: w };
    return {
      ask: 'How many squares cover the floor?',
      b,
      ans: w * h,
      unit: 'squares',
      slips: [
        slip('area-perimeter', 2 * (w + h), 'Those are around the edge. Count all the squares inside.'),
        slip('added-sides', w + h, 'Do not add the sides. Count every square.'),
        slip('one-group-less', w * h - w),
        slip('off-by-one', w * h + 1),
      ],
      steps: [
        { say: `One row has ${w}.`, b: { ...b, shown: 1 } },
        { say: `${h} rows of ${w} is ${w * h}.`, b: { ...b, cap: `${h} ${X} ${w} = ${w * h}` } },
      ],
    };
  },
});
def('area_rect', {
  c: ['3.MD.C.7', '4.MD.A.3'],
  about: 'Area of a rectangle from its sides.',
  args: { max: 'longest side', unit: 'm or cm', bare: 'true: no squares drawn' },
  ex: [{ max: 9 }, { max: 20, bare: true }],
  run(r, a) {
    const [w, h] = rectOf(r, a.max ?? 9),
      u = !a.unit || a.unit === 'ft' || a.unit === 'in' ? pick(r, ['m', 'cm']) : a.unit,
      pic = (o) =>
        h <= 12 && w <= 20
          ? { k: 'array', as: 'tiles', r: h, c: w, sides: [`${w} ${u}`, `${h} ${u}`], ...o }
          : { k: 'array', as: 'area', rows: [h], cols: [w] };
    return {
      ask: 'What is the area?',
      say: `This is ${w} ${UN[u]} long and ${h} ${UN[u]} wide. What is the area?`,
      b: pic({ blankin: !!a.bare }),
      ans: w * h,
      unit: `square ${u}`,
      slips: [
        slip('area-perimeter', 2 * (w + h)),
        slip('half-around', w + h, 'That is two sides added. Area is rows times columns.'),
        slip('one-group-less', w * h - w),
      ],
      steps: [
        { say: `Fill it with squares. ${w} in a row.`, b: pic({ shown: 1 }) },
        { say: `${h} rows. ${w} times ${h} is ${w * h} square ${UN[u]}.`, b: pic({ cap: `${w} ${X} ${h} = ${w * h}` }) },
      ],
    };
  },
});
def('area_build', {
  c: ['3.MD.C.5', '3.MD.C.7', '3.OA.A.1'],
  about: 'Build any rectangle with that area.',
  args: { max: 'biggest area' },
  ex: [{ max: 40 }],
  run(r, a) {
    const n = pick(
        r,
        [6, 8, 10, 12, 15, 16, 18, 20, 24, 28, 30, 32, 35, 36, 40, 42, 45, 48, 50].filter((v) => v <= (a.max ?? 40)),
      ),
      w = range(2, 10).filter((v) => n % v === 0 && n / v <= 10),
      c = Math.max(...w);
    return {
      ask: `Build a rectangle with ${n} squares.`,
      mode: 'build',
      b: { k: 'array', as: 'tiles', r: 1, c: 1, hands: 'size' },
      ans: { total: n },
      slips: [
        slip(
          'added-sides',
          {
            any: range(1, 10)
              .filter((v) => n - v >= 1 && n - v <= 12 && v * (n - v) !== n)
              .map((v) => ({ r: v, c: n - v })),
          },
          'You added the two sides. Count the squares inside: rows times columns.',
        ),
        slip(
          'area-perimeter',
          {
            any: range(1, 10)
              .filter((v) => n % 2 === 0 && n / 2 - v >= 1 && n / 2 - v <= 12 && v * (n / 2 - v) !== n)
              .map((v) => ({ r: v, c: n / 2 - v })),
          },
          'That is how far it is around the edge. We want squares inside.',
        ),
        slip('off-by-one', { total: n - 1 }, 'So close! One square is missing.'),
        slip('off-by-one', { total: n + 1 }, 'So close! That is one square too many.'),
      ].filter((q) => !q.v.any || q.v.any.length),
      steps: [
        { say: `What times what makes ${n}?`, b: eq(`□ ${X} □ = ${n}`) },
        { say: `${n / c} rows of ${c} works!`, b: { k: 'array', as: 'tiles', r: n / c, c, cap: `${n / c} ${X} ${c} = ${n}` } },
      ],
    };
  },
});
def('area_ell', {
  c: ['3.MD.C.7', '4.MD.A.3'],
  about: 'Area of an L shape: cut it into two rectangles.',
  args: { max: 'longest side, up to 10' },
  ex: [{ max: 8 }],
  run(r, a) {
    const m = a.max ?? 8,
      w1 = ri(r, 4, m),
      h1 = ri(r, 2, 4),
      w2 = ri(r, 2, w1 - 2),
      h2 = ri(r, 2, 4),
      rects = [
        [0, 0, w1, h1],
        [0, h1, w2, h2],
      ],
      A = w1 * h1,
      B = w2 * h2,
      b = { k: 'array', as: 'tiles', rects };
    return {
      ask: 'What is the area of the whole shape?',
      b: { ...b, sides: [`${w1} ft`, `${h1 + h2} ft`, `${w2} ft`] },
      ans: A + B,
      unit: 'square ft',
      slips: [
        slip('one-step', A, 'That is one rectangle. Add the other one too.'),
        slip('one-step', B, 'That is one rectangle. Add the other one too.'),
        slip('count-white', w1 * (h1 + h2), 'A corner is missing. That part is not floor!'),
        slip('area-perimeter', 2 * (w1 + h1 + h2)),
      ],
      steps: [
        { say: `Cut it into two rectangles. The top one is ${w1} by ${h1}. That is ${A}.`, b: { k: 'array', as: 'tiles', rects: rects.slice(0, 1) } },
        { say: `The other one is ${w2} by ${h2}. That is ${B}.`, b },
        { say: `${A} and ${B} is ${A + B}.`, b: { ...b, cap: `${A} + ${B} = ${A + B}` } },
      ],
    };
  },
});
def('perimeter', {
  c: ['3.MD.D.8', '4.MD.A.3'],
  about: 'Walk all the way around. How far?',
  args: { max: 'longest side', shape: 'rect, square or any (3 to 5 sides)', sides: 'for any: exactly 3, 4 or 5 sides' },
  ex: [{ max: 10 }, { max: 9, shape: 'any' }],
  run(r, a) {
    const u = pick(r, ['m', 'cm']),
      k = a.shape || 'rect';
    if (k === 'any') {
      // the longest side has to be clearly shorter than the others together, or the shape cannot close
      const n = a.sides || ri(r, 3, 5),
        l = until(
          r,
          () => range(1, n).map(() => ri(r, 3, a.max ?? 9)),
          (v) => sum(v) - Math.max(...v) >= Math.max(...v) + Math.max(1, Math.max(...v) * 0.15) && new Set(v).size > 1,
        ),
        t = sum(l),
        b = { k: 'poly', sides: l, unit: u };
      return {
        ask: 'How far is it all the way around?',
        say: `The sides are ${l.slice(0, -1).join(', ')} and ${l.at(-1)} ${UN[u]} long. How far is it all the way around?`,
        b,
        ans: t,
        unit: u,
        slips: [
          slip('missed-one', t - l[n - 1], 'One side got left out. Walk all the way back to where you started.', { ...b, walk: n - 1 }),
          slip('missed-one', t - l[0], 'You forgot the side you started on.'),
          slip('half-around', l[0] + l[1], 'That is just two sides. Keep walking!', { ...b, walk: 2 }),
          slip('off-by-one', t + 1),
        ],
        steps: [
          { say: 'Start at one corner. Add every side one time.', b: { ...b, walk: 2 } },
          { say: `All the way around is ${t}.`, b: { ...b, walk: n, cap: `${l.join(' + ')} = ${t}` } },
        ],
      };
    }
    const m = a.max ?? 10,
      w = ri(r, 3, m),
      h = k === 'square' ? w : ri(r, 2, m),
      P = 2 * (w + h),
      pic =
        h <= 12 && w <= 20
          ? { k: 'array', as: 'tiles', r: h, c: w, blankin: true, sides: [`${w} ${u}`, `${h} ${u}`, `${w} ${u}`, `${h} ${u}`] }
          : { k: 'shapes', list: [{ s: 'rectangle', t: `${w} by ${h} ${u}` }] };
    return {
      ask: 'What is the perimeter?',
      say: `This is ${w} ${UN[u]} long and ${h} ${UN[u]} wide. How far is it all the way around?`,
      b: pic.sides ? { ...pic, sides: pic.sides.slice(0, 2) } : pic,
      ans: P,
      unit: u,
      slips: [slip('half-around', w + h), slip('area-perimeter', w * h), slip('missed-one', 2 * w + h, 'One side got left out.')],
      steps: [
        { say: 'There are four sides. The ones across from each other match.', b: pic },
        { say: `${w} and ${h} is ${w + h}. Two times that is ${P}.`, b: eq(`${w} + ${h} + ${w} + ${h} = ${P}`) },
      ],
    };
  },
});
def('side_missing', {
  c: ['3.MD.D.8', '4.MD.A.3', '3.OA.A.4'],
  about: 'Find the missing side from the area or the perimeter.',
  args: { of: 'area or perimeter', max: 'longest side' },
  ex: [{ of: 'area' }, { of: 'perimeter' }],
  run(r, a) {
    const [w, h] = until(
        r,
        () => [ri(r, 2, a.max ?? 10), ri(r, 2, a.max ?? 10)],
        (v) => v[0] !== v[1],
      ),
      ar = (a.of || pick(r, ['area', 'perimeter'])) === 'area',
      T = ar ? w * h : 2 * (w + h),
      pic = { k: 'array', as: 'tiles', r: Math.min(h, 12), c: Math.min(w, 20), blankin: true, sides: [`${w} m`, '?'] };
    return {
      ask: `The ${ar ? 'area' : 'perimeter'} is ${T}. One side is ${w}. What is the other side?`,
      say: `The ${ar ? 'area is ' + T + ' square meters' : 'perimeter is ' + T + ' meters'}. One side is ${w} meters. How long is the other side?`,
      b: pic,
      ans: h,
      unit: 'm',
      slips: [
        slip('subtracted', T - w, ar ? `${w} times what makes ${T}?` : `There are two sides of ${w}. Take them both away.`),
        !ar && slip('one-step', T - 2 * w, 'That is both missing sides together. Share it by 2.'),
        !ar && slip('half-around', T / 2, `That is two different sides together. Take away the ${w}.`),
        slip('same-number', w),
      ],
      steps: ar
        ? [
            { say: `${w} times what is ${T}?`, b: eq(`${w} ${X} □ = ${T}`) },
            { say: `${w} times ${h} is ${T}.`, b: { ...pic, sides: [`${w} m`, `${h} m`] } },
          ]
        : [
            { say: `Two sides are ${w}. That is ${2 * w}. ${T} minus ${2 * w} is ${T - 2 * w}.`, b: eq(`${T} ${M} ${2 * w} = ${T - 2 * w}`) },
            { say: `The other two sides share that. ${h} each.`, b: { ...pic, sides: [`${w} m`, `${h} m`] } },
          ],
    };
  },
});
const AP = [
  ['How much grass covers the yard?', 'area'],
  ['How long is a fence around the yard?', 'perimeter'],
  ['How much paint for a wall?', 'area'],
  ['How much ribbon goes around a card?', 'perimeter'],
  ['How big a rug covers the floor?', 'area'],
  ['How far is one lap around the pool?', 'perimeter'],
  ['How many tiles cover the floor?', 'area'],
  ['How much wood for a picture frame?', 'perimeter'],
];
// ---------- same squares, another fence ----------
const pens = (f, m = 12) =>
  range(1, m)
    .flatMap((r) => range(r, m).map((c) => ({ r, c })))
    .filter(f);
def('fence_twin', {
  c: ['3.MD.D.8', '4.MD.A.3'],
  about: 'Build a different pen with the same area, or a different pen with the same fence (perimeter).',
  args: { of: 'area (same squares) or fence (same way around)', max: 'most squares, or longest fence' },
  ex: [
    { of: 'area', max: 36 },
    { of: 'fence', max: 24 },
  ],
  run(r, a) {
    const ar = a.of !== 'fence',
      val = (q) => (ar ? q.r * q.c : 2 * (q.r + q.c)),
      all = pens((q) => val(q) <= (a.max ?? (ar ? 36 : 24)) && val(q) >= (ar ? 8 : 10) && q.r > (ar ? 0 : 1)),
      p = pick(
        r,
        all.filter((q) => all.some((z) => z !== q && val(z) === val(q))),
      ),
      n = val(p),
      ok = pens((q) => val(q) === n && (q.r !== p.r || q.c !== p.c)),
      both = ok.flatMap((q) => (q.r === q.c ? [q] : [q, { r: q.c, c: q.r }])),
      z = ok[0],
      other = ar ? 2 * (p.r + p.c) : p.r * p.c,
      pic = (q, o) => ({ k: 'array', as: 'tiles', r: q.r, c: q.c, ...o });
    return {
      ask: ar
        ? `A pen is ${p.r} by ${p.c}. Build another shape with just as many squares.`
        : `A pen is ${p.r} by ${p.c}. Build another shape with a fence just as long.`,
      say: ar
        ? `The pig pen is ${p.r} by ${p.c}. The pigs want a new shape with just as many squares. Build it!`
        : `The pig pen is ${p.r} by ${p.c}. Use the same amount of fence, but make another shape.`,
      mode: 'build',
      b: { k: 'array', as: 'tiles', r: 1, c: 1, max: 12, hands: 'size' },
      ans: both.length > 1 ? { any: both } : both[0],
      slips: [
        slip('same-number', { any: [p, { r: p.c, c: p.r }] }, 'That is the same pen, or the same pen turned on its side. Find a really new one!'),
        slip(
          'area-perimeter',
          {
            any: pens((q) =>
              ar ? 2 * (q.r + q.c) === 2 * (p.r + p.c) && q.r * q.c !== n : q.r * q.c === p.r * p.c && 2 * (q.r + q.c) !== n,
            ).flatMap((q) => [q, { r: q.c, c: q.r }]),
          },
          ar
            ? 'That one has the same fence. We want the same number of squares inside.'
            : 'That one has the same squares inside. We want the same way around.',
        ),
        ar && slip('off-by-one', { any: [{ total: n - 1 }, { total: n + 1 }] }, `Count the squares. We need ${n}.`),
      ].filter((q) => q && (!q.v.any || q.v.any.length)),
      steps: [
        {
          say: ar ? `${p.r} rows of ${p.c}. That is ${n} squares.` : `Walk around it: ${p.r}, ${p.c}, ${p.r}, ${p.c}. That is ${n}.`,
          b: pic(p, { cap: ar ? `${p.r} ${X} ${p.c} = ${n}` : `${p.r} + ${p.c} + ${p.r} + ${p.c} = ${n}` }),
        },
        {
          say: ar
            ? `${z.r} rows of ${z.c} is ${n} too. But the fence is ${2 * (z.r + z.c)} now, not ${other}!`
            : `${z.r} by ${z.c} is ${n} around too. But now there are ${z.r * z.c} squares inside, not ${other}!`,
          b: pic(z, { cap: ar ? `${z.r} ${X} ${z.c} = ${n}` : `${z.r} + ${z.c} + ${z.r} + ${z.c} = ${n}` }),
        },
      ],
    };
  },
});
def('fence_gap', {
  c: ['3.MD.D.8', '4.MD.A.3'],
  about: 'Two pens with the same number of squares. How much more fence does the long one need?',
  args: { max: 'most squares', of: 'area (same squares, compare fences) or fence (same fence, compare squares)' },
  ex: [{ max: 36 }, { of: 'fence', max: 40 }],
  run(r, a) {
    const same = a.of !== 'fence',
      m = a.max ?? 36,
      list = pens((q) => q.r > (same ? 0 : 1) && q.r * q.c <= m && q.r * q.c > 5),
      val = (q) => (same ? q.r * q.c : q.r + q.c),
      [p, q] = until(
        r,
        () => [pick(r, list), pick(r, list)],
        ([p, q]) => val(p) === val(q) && p.r < q.r && q.r > 1,
        4000,
      ),
      P = 2 * (p.r + p.c),
      Q = 2 * (q.r + q.c),
      A = p.r * p.c,
      B = q.r * q.c,
      ans = same ? P - Q : B - A;
    return {
      ask: same
        ? `A ${p.r} by ${p.c} pen and a ${q.r} by ${q.c} pen both have ${A} squares. How much longer is the fence of the first one?`
        : `A ${p.r} by ${p.c} pen and a ${q.r} by ${q.c} pen both need ${P} feet of fence. How many more squares are in the second one?`,
      b: { k: 'array', as: 'tiles', r: p.r, c: p.c },
      ans,
      slips: [
        slip('one-step', same ? P : B, `That is one pen. How ${same ? 'long is the other fence' : 'many squares are in the other one'}?`),
        slip(
          'area-perimeter',
          0,
          same
            ? 'They have the same squares inside, but the way around is not the same. Walk around both.'
            : 'The fence is the same, but the squares inside are not. Count both.',
        ),
        slip('half-around', same ? ans / 2 : null, 'You walked only halfway around each one.'),
        slip('added', same ? P + Q : A + B, 'We want how much more, not both together.'),
      ],
      steps: [
        {
          say: same ? `The first one: ${P} around.` : `The first one: ${p.r} times ${p.c} is ${A} squares.`,
          b: { k: 'array', as: 'tiles', r: p.r, c: p.c, cap: same ? `${p.r} + ${p.c} + ${p.r} + ${p.c} = ${P}` : `${p.r} ${X} ${p.c} = ${A}` },
        },
        {
          say: same ? `The second one: ${Q} around. ${P} take away ${Q} is ${ans}.` : `The second one: ${B} squares. ${B} take away ${A} is ${ans}.`,
          b: { k: 'array', as: 'tiles', r: q.r, c: q.c, cap: same ? `${P} ${M} ${Q} = ${ans}` : `${B} ${M} ${A} = ${ans}` },
        },
      ],
    };
  },
});
def('area_or_perimeter', {
  c: ['3.MD.D.8', '4.MD.A.3', '3.MD.C.5'],
  about: 'Is it about covering (area) or going around (perimeter)?',
  args: {},
  ex: [{}],
  run(r) {
    const [q, ans] = pick(r, AP);
    return {
      ask: q,
      say: `${q} Is that area, or perimeter?`,
      mode: 'pick',
      ans,
      opts: ['area', 'perimeter'].map((v) => ({ v, why: 'area-perimeter', say: 'Covering the inside is area. Going around the edge is perimeter.' })),
      steps: [
        { say: 'Are we covering it, or going around it?', b: { k: 'array', as: 'tiles', r: 3, c: 5 } },
        {
          say: ans === 'area' ? 'Covering! That is area.' : 'Going around! That is perimeter.',
          b: { k: 'array', as: 'tiles', r: 3, c: 5, blankin: ans !== 'area' },
        },
      ],
    };
  },
});

// ---------- volume ----------
const boxOf = (r, m) => [ri(r, 2, m), ri(r, 2, m), ri(r, 2, m)],
  volSlips = (l, w, h) => {
    const v = l * w * h;
    return [
      slip('one-layer', l * w),
      slip('added-sides', l + w + h),
      slip('one-group-less', v - l * w, 'One layer is missing.'),
      slip('one-group-more', v + l * w),
    ];
  },
  volSteps = (l, w, h, o = {}) => [
    { say: `The bottom layer is ${l} by ${w}. That is ${l * w} cubes.`, b: { k: 'cubes', l, w, h, shown: 1, open: true, ...o } },
    { say: `${h} layers of ${l * w} is ${l * w * h}.`, b: { k: 'cubes', l, w, h, lab: true, ...o, cap: `${l} ${X} ${w} ${X} ${h} = ${l * w * h}` } },
  ];
def('volume_count', {
  c: ['5.MD.C.3', '5.MD.C.4'],
  about: 'How many cubes fill the box?',
  args: { max: 'longest side' },
  ex: [{ max: 4 }],
  run(r, a) {
    const [l, w, h] = boxOf(r, a.max ?? 4);
    return {
      ask: 'How many cubes are in the box?',
      b: { k: 'cubes', l, w, h },
      ans: l * w * h,
      unit: 'cubes',
      slips: volSlips(l, w, h),
      steps: volSteps(l, w, h),
    };
  },
});
def('volume_box', {
  c: ['5.MD.C.5'],
  about: 'Volume from length, width and height.',
  args: { max: 'longest side, up to 10', unit: 'cm or m' },
  ex: [{ max: 6 }],
  run(r, a) {
    const [l, w, h] = boxOf(r, a.max ?? 6),
      u = !a.unit || a.unit === 'in' || a.unit === 'ft' ? pick(r, ['cm', 'm']) : a.unit;
    return {
      ask: 'What is the volume?',
      say: `The box is ${l} ${UN[u]} long, ${w} ${UN[u]} wide and ${h} ${UN[u]} tall. What is the volume?`,
      b: { k: 'cubes', l, w, h, lab: true, unit: u },
      ans: l * w * h,
      unit: `cubic ${u}`,
      slips: volSlips(l, w, h),
      steps: volSteps(l, w, h, { unit: u }),
    };
  },
});
def('volume_build', {
  c: ['5.MD.C.3', '5.MD.C.4', '5.MD.C.5'],
  about: 'Build a box with that many cubes.',
  args: { max: 'most cubes' },
  ex: [{ max: 40 }],
  run(r, a) {
    const [l, w, h] = until(
        r,
        () => boxOf(r, 4),
        (v) => v[0] * v[1] * v[2] <= (a.max ?? 40),
      ),
      n = l * w * h;
    return {
      ask: `Build a box with ${n} cubes.`,
      mode: 'build',
      b: { k: 'cubes', l: 1, w: 1, h: 1, hands: 'build' },
      ans: { vol: n },
      slips: [
        slip('one-layer', { l, w, h: 1 }, `That is one layer of ${l * w}. How many layers make ${n}?`),
        slip(
          'added-sides',
          {
            any: range(1, 6)
              .flatMap((x) => range(1, 6).map((y) => ({ l: x, w: y, h: n - x - y })))
              .filter((q) => q.h > 0 && q.h < 11 && q.l * q.w * q.h !== n),
          },
          'You added the sides. Think of layers of cubes.',
        ),
        slip('one-group-less', { l, w, h: h - 1 }, 'One layer is missing.'),
      ].filter((q) => !q.v.any || q.v.any.length),
      steps: volSteps(l, w, h),
    };
  },
});
def('volume_two', {
  c: ['5.MD.C.5'],
  about: 'Two boxes stuck together.',
  args: { max: 'longest side' },
  ex: [{ max: 4 }],
  run(r, a) {
    const m = a.max ?? 4,
      [l, w, h] = boxOf(r, m),
      l2 = ri(r, 1, m),
      h2 = until(
        r,
        () => ri(r, 1, m),
        (v) => v !== h,
      ),
      A = l * w * h,
      B = l2 * w * h2,
      b = { k: 'cubes', l, w, h, add: { l: l2, w, h: h2 } };
    return {
      ask: 'What is the volume of both together?',
      b,
      ans: A + B,
      unit: 'cubes',
      slips: [
        slip('one-step', A, 'That is one box. Add the other one.'),
        slip('one-step', B, 'That is one box. Add the other one.'),
        slip('not-this', (l + l2) * w * Math.max(h, h2), 'They are not the same height. Do each box by itself.'),
      ],
      steps: [
        { say: `The first box is ${l} by ${w} by ${h}. That is ${A}.`, b: { k: 'cubes', l, w, h } },
        { say: `The second is ${l2} by ${w} by ${h2}. That is ${B}. Together, ${A + B}.`, b: { ...b, cap: `${A} + ${B} = ${A + B}` } },
      ],
    };
  },
});
def('volume_missing', {
  c: ['5.MD.C.5'],
  about: 'Find the missing height.',
  args: { max: 'longest side' },
  ex: [{ max: 6 }],
  run(r, a) {
    const [l, w, h] = boxOf(r, a.max ?? 6),
      V = l * w * h;
    return {
      ask: `Volume ${V}, length ${l}, width ${w}. How tall?`,
      say: `A box holds ${V} cubes. It is ${l} long and ${w} wide. How tall is it?`,
      ans: h,
      slips: [
        slip('one-layer', l * w, `That is one layer. How many layers make ${V}?`),
        slip('one-step', V / l, `Now divide by the width too.`),
        slip('subtracted', V - l - w),
      ],
      steps: [
        { say: `One layer is ${l} times ${w}. That is ${l * w}.`, b: { k: 'cubes', l, w, h, shown: 1, open: true } },
        { say: `${V} divided by ${l * w} is ${h} layers.`, b: { k: 'cubes', l, w, h, lab: true } },
      ],
    };
  },
});

// ---------- angles ----------
def('angle_read', {
  c: ['4.MD.C.6', '4.MD.C.5'],
  about: 'Read the protractor.',
  args: { step: 'degrees come in steps of 10 or 5' },
  ex: [{ step: 10 }],
  run(r, a) {
    const st = a.step || 10,
      d = until(
        r,
        () => st * ri(r, 2, Math.floor(170 / st)),
        (v) => v !== 90,
      );
    return {
      ask: 'How many degrees is it?',
      b: { k: 'angle', deg: d, pro: true },
      ans: d,
      unit: 'degrees',
      slips: [
        slip('wrong-way', 180 - d, 'You read from the other end. Start at zero, on the blue arm.'),
        slip('off-by-one', d + 10),
        slip('off-by-one', d - 10),
      ],
      steps: [
        {
          say: `Start at zero on the blue arm. It is ${d < 90 ? 'less than a square corner' : 'more than a square corner'}.`,
          b: { k: 'angle', deg: d, pro: true },
        },
        { say: `The red arm points at ${d}.`, b: { k: 'angle', deg: d, pro: true, lab: true } },
      ],
    };
  },
});
def('angle_set', {
  c: ['4.MD.C.6'],
  about: 'Open the angle that wide.',
  args: { step: 'degrees come in steps of 10 or 5' },
  ex: [{ step: 10 }],
  run(r, a) {
    const st = a.step || 10,
      d = st * ri(r, 3, Math.floor(170 / st));
    return {
      ask: `Make a ${d}° angle.`,
      mode: 'set',
      b: { k: 'angle', deg: 10, pro: true, hands: 'set' },
      ans: { deg: d },
      slips: [
        slip('wrong-way', { deg: 180 - d }, 'You started from the wrong end. Zero is on the blue arm.'),
        slip('off-by-ten', { any: [{ deg: d + 10 }, { deg: d - 10 }] }, 'Ten degrees off. Look at the big numbers on the tool again.'),
        slip('off-by-one', { any: [{ deg: d + 5 }, { deg: d - 5 }] }, 'So close! Just one little line more or less.'),
      ],
      steps: [
        { say: 'Zero is on the blue arm.', b: { k: 'angle', deg: 0, pro: true } },
        { say: `Open it to ${d}.`, b: { k: 'angle', deg: d, pro: true, lab: true } },
      ],
    };
  },
});
def('angle_kind', {
  c: ['4.G.A.1', '4.MD.C.5', '3.G.A.1'],
  about: 'Acute, right or obtuse?',
  args: {},
  ex: [{}],
  run(r) {
    const d = pick(r, [30, 40, 50, 60, 70, 90, 90, 110, 120, 130, 140, 150]),
      ans = d < 90 ? 'acute' : d === 90 ? 'right' : 'obtuse';
    return {
      ask: 'What kind of angle is this?',
      say: 'What kind of angle is this? Acute, right, or obtuse?',
      mode: 'pick',
      b: { k: 'angle', deg: d },
      ans,
      opts: ['acute', 'right', 'obtuse'].map((v) => ({
        v,
        why: 'not-this',
        say: 'Hold a square corner next to it. Smaller is acute. Bigger is obtuse. The same is right.',
      })),
      steps: [
        { say: 'Think of the corner of a square. That is a right angle.', b: { k: 'angle', deg: 90, square: true } },
        {
          say: `This one is ${d < 90 ? 'smaller. A cute little angle!' : d === 90 ? 'just the same. A right angle.' : 'bigger. That is obtuse.'}`,
          b: { k: 'angle', deg: d, lab: true },
        },
      ],
    };
  },
});
def('angle_missing', {
  c: ['4.MD.C.7'],
  about: 'Two angles together make a bigger one. Find the missing part.',
  args: { whole: '90, 180 or any' },
  ex: [{ whole: 90 }, { whole: 180 }],
  run(r, a) {
    const W = a.whole && a.whole !== 'any' ? a.whole : pick(r, [90, 180, 120, 150]),
      x = 5 * ri(r, 3, W / 5 - 3),
      y = W - x;
    return {
      ask: `The whole angle is ${W}°. One part is ${x}°. What is the other part?`,
      b: { k: 'angle', parts: [x, null], whole: [x, y] },
      ans: y,
      unit: 'degrees',
      slips: [
        slip('added', W + x),
        slip('used-total', W),
        slip('extra-ten', y + 10),
        W === 90
          ? slip('unit-mix', 180 - x, `This whole angle is ${W}, not 180.`)
          : W === 180 && x < 90 && slip('unit-mix', 90 - x, 'A straight line is 180.'),
      ],
      steps: [
        { say: `The two parts make ${W}.`, b: { k: 'bonds', whole: W, parts: [x, null] } },
        { say: `${W} minus ${x} is ${y}.`, b: { k: 'angle', parts: [x, y] } },
      ],
    };
  },
});
def('angle_turn', {
  c: ['4.MD.C.5'],
  about: 'A turn as degrees: a quarter turn is 90.',
  args: {},
  ex: [{}],
  run(r) {
    const [n, d, t] = pick(r, [
        [1, 4, 'a quarter turn'],
        [1, 2, 'a half turn'],
        [3, 4, 'a three quarter turn'],
        [1, 1, 'a whole turn'],
        [1, 3, 'one third of a turn'],
        [1, 6, 'one sixth of a turn'],
        [1, 12, 'one twelfth of a turn'],
        [2, 3, 'two thirds of a turn'],
      ]),
      ans = (360 * n) / d;
    return {
      ask: `How many degrees is ${t}?`,
      ans,
      unit: 'degrees',
      slips: [
        slip('unit-mix', ((100 * n) / d) % 1 ? null : (100 * n) / d, 'A whole turn is 360, not 100.'),
        ans !== 180 && slip('unit-mix', (180 * n) / d, 'A whole turn is 360. Half a turn is 180.'),
        n > 1 && slip('one-step', 360 / d, `That is one part. We want ${n}.`),
      ],
      steps: [
        { say: 'All the way around is 360 degrees.', b: { k: 'fcircle', list: [{ n: d, d }], nolab: true } },
        {
          say: `${n === d ? 'That is the whole circle.' : `Cut it into ${d}. ${n === 1 ? 'One part' : `${n} parts`} is ${ans}.`}`,
          b: { k: 'fcircle', list: [{ n, d }], nolab: true, cap: `${ans}°` },
        },
      ],
    };
  },
});

// ---------- a few more ----------
def('money_fewest', {
  c: ['2.MD.C.8'],
  about: 'Make the money with the fewest coins.',
  args: { max: 'most cents', coins: 'coins in the tray' },
  ex: [{ max: 60 }],
  run: (r, a) => GENS.money_make.run(r, { ...a, few: true }),
});
def('jug_math', {
  c: ['3.MD.A.2', '4.MD.A.2'],
  about: 'Two jugs: how much in both, or how much more?',
  args: { max: 'top of the jug', step: 'one line', unit: 'L, mL or cups', ask: 'both or more' },
  ex: [
    { max: 10, unit: 'L' },
    { max: 500, step: 50, unit: 'mL', ask: 'more' },
  ],
  run(r, a) {
    const S = scaleOf(r, a, [10, 20]),
      u = a.unit || 'L',
      T = until(
        r,
        () => S.step * ri(r, 1, Math.round(S.max / S.step) - 1),
        (v) => v !== S.at,
      ),
      [hi, lo] = [Math.max(S.at, T), Math.min(S.at, T)],
      more = a.ask === 'more' || (a.ask !== 'both' && chance(r, 0.5)),
      b = {
        k: 'jugs',
        unit: u,
        list: [
          { max: S.max, at: hi, step: S.step },
          { max: S.max, at: lo, step: S.step },
        ],
      },
      n = more ? hi - lo : hi + lo;
    return {
      ask: more ? 'How much more is in the first jug?' : 'How much is in both jugs together?',
      b,
      ans: n,
      unit: u,
      slips: [
        slip(more ? 'added' : 'subtracted', more ? hi + lo : hi - lo),
        slip('one-step', hi, 'That is just the first jug.'),
        slip('off-by-one', n + S.step),
        S.step !== 1 && slip('read-scale', n / S.step, `One line is ${S.step}, not one.`),
      ],
      steps: [
        { say: `The first jug has ${commas(hi)}. The other one has ${commas(lo)}.`, b },
        {
          say: `${commas(hi)} ${more ? 'take away' : 'plus'} ${commas(lo)} is ${commas(n)}.`,
          b: { ...b, cap: `${commas(hi)} ${more ? '−' : '+'} ${commas(lo)} = ${commas(n)} ${u}` },
        },
      ],
    };
  },
});
def('area_split', {
  c: ['3.MD.C.7', '3.OA.B.5'],
  about: 'Cut a rectangle in two, find both areas, add them.',
  args: { max: 'longest side, up to 10' },
  ex: [{ max: 9 }],
  run(r, a) {
    const h = ri(r, 3, Math.min(8, a.max ?? 9)),
      w = ri(r, 6, Math.max(6, a.max ?? 9)),
      x = w > 5 ? 5 : 3,
      y = w - x,
      n = h * w;
    return {
      ask: `Cut it in two: ${h} rows of ${w}`,
      say: `This rectangle has ${h} rows of ${w}. Cut it into ${h} by ${x} and ${h} by ${y}. Fill in the boxes.`,
      mode: 'fill',
      b: { k: 'eq', lines: [`${h} × ${x} = □`, `${h} × ${y} = □`, `${h} × ${w} = □`], hands: 'fill' },
      ans: { fill: [h * x, h * y, n] },
      slips: [slip('one-step', { fill: [h * x, h * y, h * x] }, 'Now add the two parts together.')],
      steps: [
        { say: `Cut after ${x}.`, b: { k: 'array', as: 'tiles', r: h, c: w, cutc: x } },
        {
          say: `${h * x} and ${h * y} is ${n}.`,
          b: { k: 'eq', lines: [`${h} × ${x} = ${h * x}`, `${h} × ${y} = ${h * y}`, `${h * x} + ${h * y} = ${n}`] },
        },
      ],
    };
  },
});
