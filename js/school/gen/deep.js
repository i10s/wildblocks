// gen/deep.js: harder work at grade level. Patterns made of shapes, stories with three steps,
// stories where a unit has to be changed first, and sharing with two-digit numbers.
import { section } from './def.js';
import { ri, pick, shuffle, range, until, slip, choices, names, commas, plural, lcm } from './kit.js';
import { story, bar2, fill } from './story.js';
const def = section('Deeper work'),
  M = '−',
  X = '×',
  D = '÷',
  eq = (t) => ({ k: 'eq', t }),
  eqs = (...l) => ({ k: 'eq', lines: l });

// ---------- patterns ----------
const TOYS = ['circle', 'square', 'triangle', 'hexagon', 'heart', 'oval'],
  HUES = ['red', 'blue', 'yellow'],
  CORES = ['AB', 'AAB', 'ABB', 'ABC', 'AABB', 'ABBC', 'AABC'];

def('shape_repeat', {
  c: ['4.OA.C.5', '3.OA.D.9'],
  about: 'A row of shapes that repeats. What comes much later, or how many of one kind are there?',
  args: { max: 'how far along he has to think, normal 30', ask: 'which (tap the shape) or count (how many of one kind)' },
  ex: [{ ask: 'which' }, { ask: 'count' }],
  run(r, a) {
    const core = pick(r, a.ask === 'count' ? CORES : CORES.filter((c) => c.includes('C'))),
      L = core.length,
      kinds = shuffle(r, TOYS).slice(0, new Set(core).size),
      at = (i) => kinds[core.charCodeAt((i - 1) % L) - 65],
      shown = L * 2,
      // same kind, same colour: then the eye finds the part that repeats
      look = (i) => ({ s: at(i), c: HUES[kinds.indexOf(at(i))] }),
      row = { k: 'shapes', list: range(1, shown).map(look) },
      core1 = { k: 'shapes', list: range(1, L).map((i) => ({ ...look(i), t: String(i) })) };
    if (a.ask === 'count') {
      const s = kinds[ri(r, 0, kinds.length - 1)],
        each = range(1, L).filter((i) => at(i) === s).length,
        g = ri(r, 3, Math.max(3, Math.floor((a.max ?? 30) / L))),
        n = g * L;
      return {
        ask: `This pattern goes on and on. How many ${plural(s)} are in the first ${n} shapes?`,
        b: row,
        ans: g * each,
        slips: [
          slip('used-total', n, `${n} is all the shapes. We only want the ${plural(s)}.`),
          slip('half-only', 2 * each, `That is what you can see. The pattern goes on to shape ${n}.`),
          slip('one-step', g, `Right, it repeats ${g} times. How many ${plural(s)} are in each part?`),
          slip('one-group-less', (g - 1) * each, `The part repeats ${g} times. You stopped after ${g - 1}.`),
        ],
        steps: [
          { say: `Find the part that repeats. It has ${L} shapes, and ${each} of them ${each === 1 ? 'is a' : 'are'} ${plural(s, each)}.`, b: core1 },
          {
            say: `${n} divided by ${L} is ${g}, so it repeats ${g} times. ${g} times ${each} is ${g * each}.`,
            b: eqs(`${n} ${D} ${L} = ${g}`, `${g} ${X} ${each} = ${g * each}`),
          },
        ],
      };
    }
    const n = until(
        r,
        () => ri(r, shown + 3, a.max ?? 30),
        (v) => at(v) !== at(v - 1) || L === 2,
      ),
      left = n % L,
      full = n - left;
    return {
      ask: `This pattern goes on and on. What is shape number ${n}?`,
      mode: 'pick',
      b: row,
      ans: at(n),
      opts: choices(
        r,
        at(n),
        kinds
          .filter((k) => k !== at(n))
          .map((k) => slip('off-by-one', k, `The part that repeats has ${L} shapes. Count by ${L}s until you are close to ${n}.`)),
      ),
      steps: [
        { say: `Find the part that repeats. It has ${L} shapes.`, b: core1 },
        {
          say: left
            ? `Shape ${full} ends a part, because ${full} divided by ${L} leaves nothing over. ${left} more, and we are at the ${at(n)}.`
            : `${n} divided by ${L} leaves nothing over, so shape ${n} is the last one of the part: the ${at(n)}.`,
          b: eqs(`${full} ${D} ${L} = ${full / L}`, left ? `${n} = ${full} + ${left}` : `${n}: the last one`),
        },
      ],
    };
  },
});

// Every growing shape: how many squares in shape n, and the boxes that draw it with its left edge at x on a floor at y.
const GROW = [
  { n: (n, k) => (n + k) * 2, w: (n, k) => n + k, box: (n, k, x, y) => [[x, y - 2, n + k, 2]], why: (n, k) => `${n + k} across and 2 up`, add: 2 },
  { n: (n, k) => (n + k) * 3, w: (n, k) => n + k, box: (n, k, x, y) => [[x, y - 3, n + k, 3]], why: (n, k) => `${n + k} across and 3 up`, add: 3 },
  { n: (n) => n * n, w: (n) => n, box: (n, k, x, y) => [[x, y - n, n, n]], why: (n) => `${n} across and ${n} up`, square: true },
  {
    n: (n) => 2 * n + 1,
    w: (n) => n + 1,
    box: (n, k, x, y) => [
      [x, y - n - 1, 1, n + 1],
      [x + 1, y - 1, n, 1],
    ],
    why: (n) => `a corner, ${n} up and ${n} across`,
    add: 2,
  },
  {
    n: (n) => 2 * n + 3,
    w: () => 3,
    box: (n, k, x, y) => [
      [x, y - n - 1, 1, n + 1],
      [x + 1, y - 1, 1, 1],
      [x + 2, y - n - 1, 1, n + 1],
    ],
    why: (n) => `2 towers of ${n + 1} and 1 square between them`,
    add: 2,
  },
];
const growBoard = (f, k) => {
  const h = Math.max(...range(1, 3).flatMap((n) => f.box(n, k, 0, 0).map((b) => -b[1])));
  let x = 0;
  const rects = [],
    tags = [];
  for (const n of [1, 2, 3]) {
    rects.push(...f.box(n, k, x, h));
    tags.push([x + f.w(n, k) / 2, `shape ${n}`]);
    x += f.w(n, k) + 3;
  }
  return { k: 'array', as: 'tiles', rects, tags };
};
def('shape_grow', {
  c: ['4.OA.C.5', '5.OA.B.3'],
  about: 'Three shapes made of squares, each bigger than the last. How many squares are in a later one?',
  args: { far: 'true: a shape far down the line (7 to 20), so a rule is needed' },
  ex: [{}, { far: true }],
  run(r, a) {
    const f = pick(r, GROW),
      k = ri(r, 0, 2),
      n = a.far ? ri(r, 7, f.square ? 12 : 20) : ri(r, 4, 6),
      c = (q) => f.n(q, k),
      head = ['shape', 'squares'],
      b = growBoard(f, k),
      ans = c(n);
    return {
      ask: `The shapes grow the same way every time. How many squares are in shape ${n}?`,
      b,
      ans,
      slips: [
        slip('used-total', c(3), `That is shape 3. Keep it growing up to shape ${n}.`),
        slip('step-too-far', c(n + 1), `That is shape ${n + 1}. One shape too far!`),
        slip('one-group-less', c(n - 1), `That is shape ${n - 1}. One more to go!`),
        !f.square && slip('added-not-times', c(3) + n, `Every new shape gets ${f.add} more squares, not just 1.`),
        f.square && slip('added', c(3) + (n - 3) * 5, 'It grew by 3, then by 5. The next jump is bigger again: 7.'),
      ],
      steps: [
        {
          say: f.square
            ? `Count them: ${c(1)}, ${c(2)}, ${c(3)}. The jumps get bigger, so look at the shape.`
            : `Count them: ${c(1)}, ${c(2)}, ${c(3)}. That is ${f.add} more every time.`,
          b: { ...b, cap: `${c(1)}, ${c(2)}, ${c(3)}` },
        },
        { say: `Now see how shape 3 is built: ${f.why(3, k)}. Shape ${n} is ${f.why(n, k)}.`, b },
        {
          say: `So shape ${n} has ${ans} squares.`,
          b: {
            k: 'table',
            head,
            rows: [...[1, 2, 3].map((q) => [q, c(q)]), [n, ans]],
            hi: [
              [3, 0],
              [3, 1],
            ],
          },
        },
      ],
    };
  },
});

// What a number pattern does without anybody saying it. Every claim is tried on the first 12 numbers.
const HIDDEN = [
  ['They are all even.', (l) => l.every((v) => v % 2 === 0), (l) => l.find((v) => v % 2), (v) => `${v} is odd.`],
  ['They are all odd.', (l) => l.every((v) => v % 2), (l) => l.find((v) => v % 2 === 0), (v) => `${v} is even.`],
  [
    'They switch between odd and even.',
    (l) => l.every((v, i) => !i || (v + l[i - 1]) % 2),
    (l) => l[1],
    (v, l) => `${l[0]} and ${l[1]} are both ${v % 2 ? 'odd' : 'even'}.`,
  ],
  ['They all end in 0 or 5.', (l) => l.every((v) => v % 5 === 0), (l) => l.find((v) => v % 5), (v) => `${v} ends in ${v % 10}.`],
  [
    'They are all in the 3 times table.',
    (l) => l.every((v) => v % 3 === 0),
    (l) => l.find((v) => v % 3),
    (v) => `${v} divided by 3 leaves ${v % 3} over.`,
  ],
  [
    'They are all in the 4 times table.',
    (l) => l.every((v) => v % 4 === 0),
    (l) => l.find((v) => v % 4),
    (v) => `${v} divided by 4 leaves ${v % 4} over.`,
  ],
];
def('rule_hidden', {
  c: ['4.OA.C.5', '3.OA.D.9'],
  about: 'A number pattern hides something nobody told him, like odd, even, odd, even. What is always true?',
  args: { max: 'biggest jump, normal 9' },
  ex: [{}],
  run(r, a) {
    const pickOne = () => {
      const s = ri(r, 1, 12),
        d = ri(r, 2, a.max ?? 9),
        l = range(0, 11).map((i) => s + i * d);
      return { d, l, yes: HIDDEN.filter((h) => h[1](l)), no: HIDDEN.filter((h) => !h[1](l)) };
    };
    const { d, l, yes, no } = until(r, pickOne, (q) => q.yes.length === 1 && q.no.length >= 3),
      [T] = yes[0];
    return {
      ask: `Start at ${l[0]} and add ${d}: ${l.slice(0, 5).join(', ')}. It goes on and on. What is always true?`,
      mode: 'pick',
      ans: T,
      opts: choices(
        r,
        T,
        shuffle(r, no).map((h) => slip('not-this', h[0], `Look at the pattern: ${h[3](h[2](l), l)}`)),
        { max: 3 },
      ),
      steps: [
        {
          say: 'Write a few more numbers, and try every sentence on them.',
          b: { k: 'word', big: l.slice(0, 7).join(', '), small: `add ${d} every time` },
        },
        { say: `This one works for all of them. ${T}`, b: { k: 'word', big: l.slice(0, 7).join(', '), small: T } },
      ],
    };
  },
});

// ---------- three steps ----------
// f gives the lines of the plan: [what to say, first number, sign, second number, result]. The last result is the answer.
const line3 = (a, op, b) => ({ '+': a + b, [M]: a - b, [X]: a * b, [D]: a / b })[op];
const THREE = [
  {
    t: '{A} buys {g} bags with {s} gems in each. Then {A} finds {b} more gems and gives {c} to {B}. How many gems does {A} have now?',
    f: (o) => [
      ['The bags first', o.g, X, o.s],
      ['Then the ones that come', 0, '+', o.b],
      ['Then the ones that go', 0, M, o.c],
    ],
    slip: ['Did you forget the ones {B} got? They go away.', 1],
  },
  {
    t: '{g} boats carry {s} pirates each. A big ship carries {b} pirates. {c} of all the pirates are seasick. How many are not?',
    f: (o) => [
      ['The boats first', o.g, X, o.s],
      ['Then the ship', 0, '+', o.b],
      ['Then the sick ones', 0, M, o.c],
    ],
    slip: ['Those are all the pirates. We want the ones who are not sick.', 1],
  },
  {
    t: '{A} bakes {g} trays with {s} cookies each. {b} burn. The good ones go into boxes of {k}. How many boxes does {A} fill?',
    f: (o) => [
      ['All the cookies first', o.g, X, o.s],
      ['Then the burned ones go', 0, M, o.b],
      ['Then the boxes', 0, D, o.k],
    ],
    slip: ['Those are the good cookies. How many boxes do they fill?', 1],
    div: true,
  },
  {
    t: '{A} picks {b} apples and {B} picks {c}. They put them all in {k} baskets, the same in each. Then a goat eats {e} from one basket. How many are left in that basket?',
    f: (o) => [
      ['All the apples first', o.b, '+', o.c],
      ['Then share them', 0, D, o.k],
      ['Then the goat', 0, M, o.e],
    ],
    slip: ['That was the basket before the goat came.', 1],
    share: true,
  },
  {
    t: '{A} saves €{s} a week for {g} weeks. Grandpa adds €{b}. Then {A} buys a skateboard for €{c}. How many euros are left?',
    f: (o) => [
      ['The weeks first', o.g, X, o.s],
      ['Then Grandpa', 0, '+', o.b],
      ['Then the skateboard', 0, M, o.c],
    ],
    slip: ['That is the money before the skateboard.', 1],
  },
  {
    t: 'A book has {T} pages. {A} reads {s} pages a night for {g} nights and {b} pages on Sunday. How many pages are left?',
    f: (o) => [
      ['The nights first', o.g, X, o.s],
      ['Then Sunday', 0, '+', o.b],
      ['Now the rest of the book', o.T, M, 0],
    ],
    slip: ['Those are the pages {A} read. How many are still left?', 1],
    whole: true,
  },
];
const planOf = (f, o) => {
  let v = 0;
  return f.f(o).map(([say, p, op, q], i) => {
    // a 0 in the plan means: the number the step before gave
    const x = i && !p ? v : p,
      y = i && !q ? v : q;
    v = line3(x, op, y);
    return { say, x, op, y, v };
  });
};
const SAY = { '+': 'plus', [M]: 'take away', [X]: 'times', [D]: 'divided by' };
def('story_steps', {
  c: ['4.OA.A.3', '5.OA.A.1'],
  about: 'A story with three steps, all kinds of signs.',
  args: { big: 'true: bigger numbers, for the end of grade 4 and grade 5' },
  ex: [{}, { big: true }],
  run(r, a) {
    const f = pick(r, THREE),
      B = a.big,
      [A, N] = names(r, 2, true);
    const o = until(
      r,
      () => {
        const q = {
          g: ri(r, 3, B ? 12 : 9),
          s: ri(r, B ? 12 : 4, B ? 45 : 12),
          b: ri(r, B ? 25 : 6, B ? 180 : 30),
          c: ri(r, B ? 18 : 5, B ? 150 : 30),
          k: ri(r, 3, B ? 12 : 9),
          e: ri(r, 2, 9),
        };
        q.T = f.whole ? q.g * q.s + q.b + ri(r, 9, B ? 160 : 40) : 0;
        return q;
      },
      (q) => {
        const l = planOf(f, q),
          used = f.share ? [q.b, q.c, q.k, q.e] : [q.g, q.s, q.b, f.div ? q.k : q.c];
        return l.every((s) => Number.isInteger(s.v) && s.v > 2) && l[2].v < 2000 && new Set([...used, l[2].v]).size === used.length + 1;
      },
      4000,
    );
    const l = planOf(f, o),
      ans = l[2].v,
      ask = fill(f.t, { ...o, A, B: N }),
      row = (s) => `${commas(s.x)} ${s.op} ${commas(s.y)} = ${commas(s.v)}`,
      [tip] = f.slip;
    return story(
      r,
      {
        ask,
        ans,
        sit: 'steps3',
        find: 'steps3',
        slips: [
          slip('one-step', l[1].v, fill(tip, { A, B: N })),
          l[0].v !== l[1].v && slip('one-step', l[0].v, `That is only the first step: ${l[0].x} ${SAY[l[0].op]} ${l[0].y}. Two more to go!`),
          ['+', M].includes(l[2].op) &&
            l[2].op === M &&
            !f.whole &&
            slip('wrong-way', l[2].x + l[2].y, `You added the ${l[2].y} at the end. Read it again: do they come or go?`),
        ],
        steps: l.map((s, i) => ({
          say: `${s.say}: ${commas(s.x)} ${SAY[s.op]} ${commas(s.y)} is ${commas(s.v)}.`,
          b: eqs(...l.slice(0, i + 1).map(row)),
        })),
      },
      a,
      { A, B: N },
    );
  },
});

// ---------- change the unit first ----------
// q gives the numbers, big the bigger unit, k how many small ones fit in it. n is the answer.
const UNIT = {
  us: [
    {
      t: '{A} has a pencil that is {a} centimeters long and sharpens off {b} millimeters. How many millimeters are left?',
      q: (r) => ({ a: ri(r, 4, 15), b: ri(r, 8, 25) }),
      f: (o) => [
        [o.a, 10, 'centimeters', 'millimeters'],
        [o.a * 10, M, o.b],
      ],
    },
    {
      t: 'A ribbon is {a} decimeters long. {A} cuts it into pieces that are {b} centimeters long. How many pieces are there?',
      q: (r) => ({ a: ri(r, 3, 12), b: pick(r, [2, 5, 10]) }),
      f: (o) => [
        [o.a, 10, 'decimeters', 'centimeters'],
        [o.a * 10, D, o.b],
      ],
    },
    {
      t: '{A} has {a} euros and spends {b} cents on a sticker. How many cents are left?',
      q: (r) => ({ a: ri(r, 2, 8), b: 5 * ri(r, 5, 19) }),
      f: (o) => [
        [o.a, 100, 'euros', 'cents'],
        [o.a * 100, M, o.b],
      ],
    },
    {
      t: 'A jug holds {a} liters of juice. {A} drinks {b} milliliters. How many milliliters are left?',
      q: (r) => ({ a: ri(r, 2, 6), b: 100 * ri(r, 2, 9) }),
      f: (o) => [
        [o.a, 1000, 'liters', 'milliliters'],
        [o.a * 1000, M, o.b],
      ],
    },
    {
      t: 'Baby dragon weighs {a} kilograms and {b} grams. How many grams is that?',
      q: (r) => ({ a: ri(r, 2, 8), b: 50 * ri(r, 2, 15) }),
      f: (o) => [
        [o.a, 1000, 'kilograms', 'grams'],
        [o.a * 1000, '+', o.b],
      ],
    },
    {
      t: 'A board is {a} meters long. Every shelf takes {b} decimeters. How many shelves can {A} cut?',
      q: (r) => ({ a: ri(r, 2, 9), b: pick(r, [2, 5]) }),
      f: (o) => [
        [o.a, 10, 'meters', 'decimeters'],
        [o.a * 10, D, o.b],
      ],
    },
  ],
  metric: [
    {
      t: 'A bucket has {a} liters of slime. {A} fills cups with {b} milliliters each. How many cups does {A} fill?',
      q: (r) => ({ a: ri(r, 2, 8), b: pick(r, [100, 200, 250, 500]) }),
      f: (o) => [
        [o.a, 1000, 'liters', 'milliliters'],
        [o.a * 1000, D, o.b],
      ],
    },
    {
      t: '{A} buys {a} kilograms of mud and uses {b} grams for a pie. How many grams are left?',
      q: (r) => ({ a: ri(r, 2, 6), b: 50 * ri(r, 3, 19) }),
      f: (o) => [
        [o.a, 1000, 'kilograms', 'grams'],
        [o.a * 1000, M, o.b],
      ],
    },
    {
      t: 'The race is {a} kilometers long. One time around the pond is {b} meters. How many times does {A} run around it?',
      q: (r) => ({ a: ri(r, 2, 9), b: pick(r, [100, 200, 250, 400, 500]) }),
      f: (o) => [
        [o.a, 1000, 'kilometers', 'meters'],
        [o.a * 1000, D, o.b],
      ],
    },
    {
      t: 'A worm crawls {a} meters. Then it crawls {b} centimeters more. How many centimeters is that in all?',
      q: (r) => ({ a: ri(r, 2, 9), b: ri(r, 12, 95) }),
      f: (o) => [
        [o.a, 100, 'meters', 'centimeters'],
        [o.a * 100, '+', o.b],
      ],
    },
    {
      t: 'A ribbon is {a} meters long. {A} cuts it into pieces of {b} centimeters. How many pieces are there?',
      q: (r) => ({ a: ri(r, 2, 9), b: pick(r, [10, 20, 25, 50]) }),
      f: (o) => [
        [o.a, 100, 'meters', 'centimeters'],
        [o.a * 100, D, o.b],
      ],
    },
  ],
  time: [
    {
      t: 'The movie is {a} hours long. {A} fell asleep after {b} minutes. How many minutes did {A} miss?',
      q: (r) => ({ a: ri(r, 2, 4), b: ri(r, 15, 95) }),
      f: (o) => [
        [o.a, 60, 'hours', 'minutes'],
        [o.a * 60, M, o.b],
      ],
    },
    {
      t: '{A} naps for {a} hours and {b} minutes. How many minutes is that?',
      q: (r) => ({ a: ri(r, 2, 6), b: ri(r, 5, 55) }),
      f: (o) => [
        [o.a, 60, 'hours', 'minutes'],
        [o.a * 60, '+', o.b],
      ],
    },
    {
      t: 'One dragon ride takes {b} minutes. The dragon flies for {a} hours without a break. How many rides is that?',
      q: (r) => ({ a: ri(r, 2, 6), b: pick(r, [4, 5, 6, 10, 12, 15, 20]) }),
      f: (o) => [
        [o.a, 60, 'hours', 'minutes'],
        [o.a * 60, D, o.b],
      ],
    },
    {
      t: 'The holiday is {a} weeks long. {b} days are over. How many days are left?',
      q: (r) => ({ a: ri(r, 2, 9), b: ri(r, 3, 12) }),
      f: (o) => [
        [o.a, 7, 'weeks', 'days'],
        [o.a * 7, M, o.b],
      ],
    },
  ],
};
const ONE = { feet: 'foot', inches: 'inch' },
  one = (u) => ONE[u] || u.replace(/s$/, '');
def('story_units', {
  c: ['4.MD.A.2', '5.MD.A.1', '3.MD.A.2'],
  about: 'A story with two different units. Change one first, then do the sum.',
  args: { sys: 'us, metric or time. Normal: any' },
  ex: [{ sys: 'us' }, { sys: 'metric' }, { sys: 'time' }],
  run(r, a) {
    const f = pick(r, UNIT[a.sys || pick(r, Object.keys(UNIT))]),
      [A] = names(r, 1, true),
      ok = (o) => {
        const [[x, k], [s, op, b]] = f.f(o),
          n = line3(s, op, b);
        return s === x * k && Number.isInteger(n) && n > 1 && n !== o.a && n !== o.b && o.a !== o.b;
      },
      o = until(r, () => f.q(r), ok),
      [[x, k, U, u], [s, op, b]] = f.f(o),
      n = line3(s, op, b),
      bare = line3(x, op, b);
    return story(
      r,
      {
        ask: fill(f.t, { ...o, A }),
        ans: n,
        sit: 'units',
        find: 'units',
        slips: [
          Number.isInteger(bare) &&
            bare > 0 &&
            slip('unit-mix', bare, `You used ${x} and ${b}. But the ${x} are ${U} and the ${b} are ${u}. Change the ${U} first.`),
          slip('one-step', s, `Right, ${x} ${U} is ${commas(s)} ${u}! That is the first step. Now read the end again.`),
          op !== D &&
            slip(
              'wrong-way',
              op === M ? s + b : s - b,
              `Changing the units went well. Now, do the ${b} ${u} ${op === M ? 'go away' : 'come on top'}?`,
            ),
          k !== 10 &&
            k < 100 &&
            Number.isInteger(line3(x * 10, op, b)) &&
            line3(x * 10, op, b) > 0 &&
            slip('read-scale', line3(x * 10, op, b), `Not 10! One ${one(U)} is ${k} ${u}.`),
        ],
        steps: [
          {
            say: `One ${one(U)} is ${commas(k)} ${u}. So ${x} ${U} is ${x} times ${commas(k)}: ${commas(s)} ${u}.`,
            b: {
              k: 'table',
              head: [U, u],
              rows: [
                [1, k],
                [x, s],
              ],
            },
          },
          {
            say: `Now both are ${u}. ${commas(s)} ${SAY[op]} ${b} is ${commas(n)}.`,
            b: op === D ? eq(`${commas(s)} ${D} ${b} = ${commas(n)}`) : op === M ? bar2(s, [b, n]) : bar2(n, [s, b]),
          },
        ],
      },
      a,
      { A },
    );
  },
});

// ---------- two-digit groups ----------
const PACK = [
  { t: '{n} frogs ride in boats. Every boat holds {d}. How many boats do they fill?', of: 'boats' },
  { t: 'A baker packs {n} donuts in boxes of {d}. How many boxes is that?', of: 'boxes' },
  { t: '{A} plants {n} seeds in rows of {d}. How many rows does {A} plant?', of: 'rows' },
  { t: '{n} monsters come to the show. {d} fit in one row of seats. How many rows are full?', of: 'rows' },
  { t: '{d} pirates share {n} gold coins fairly. How many coins does each pirate get?', each: true, of: 'coins' },
  { t: 'A book has {n} pages. {A} reads the same number of pages every day and is done in {d} days. How many pages a day?', each: true, of: 'pages' },
];
const LEFT = [
  { t: '{n} frogs want to cross. One boat holds {d}. How many boats do they need so nobody stays behind?', up: true, of: 'boats' },
  { t: 'A baker has {n} donuts and packs boxes of {d}. How many donuts do not fit in a full box?', left: true, of: 'donuts' },
  { t: '{A} has {n} beads. One necklace takes {d}. How many whole necklaces can {A} make?', of: 'necklaces' },
  { t: '{n} kids go on a trip. One bus has {d} seats. How many buses must come?', up: true, of: 'buses' },
];
def('story_divide', {
  c: ['5.NBT.B.6', '4.OA.A.3', '4.NBT.B.6'],
  about: 'Dividing stories with a two-digit number to divide by.',
  args: { rem: 'true: something is left over, and the story says what to do with it', max: 'biggest number to share, normal 999' },
  ex: [{}, { rem: true }, { max: 3000 }],
  run(r, a) {
    const f = pick(r, a.rem ? LEFT : PACK),
      m = a.max ?? 999,
      [d, q, x] = until(
        r,
        () => [ri(r, 12, 48), ri(r, 11, m > 999 ? 95 : 45), a.rem ? ri(r, 1, 47) : 0],
        ([d, q, x]) => d % 10 && x < d && d * q + x <= m && d !== q && (!a.rem || (x > 1 && x !== q && x !== q + 1)),
      ),
      n = d * q + x,
      ans = f.up ? q + 1 : f.left ? x : q,
      [A] = names(r, 1, true),
      t = Math.floor(q / 10) * 10,
      o = q - t,
      near = (v) => `${d} times ${v} is ${commas(d * v)}`;
    return story(
      r,
      {
        ask: fill(f.t, { n, d, A }),
        ans,
        sit: 'divide',
        find: f.left ? 'left' : 'groups',
        slips: [
          slip('missed-one', f.left ? null : t, `${near(t)}. That does not use up all ${commas(n)} yet.`),
          f.up && slip('ignored-left', q, `${q} ${f.of} hold ${commas(d * q)}. What about the other ${x}?`),
          f.left && slip('not-this', q, `That is how many boxes are full. We want the ones that do not fit.`),
          !f.up && !f.left && x > 0 && slip('ignored-left', q + 1, `${q + 1} would take ${commas(d * (q + 1))}. That is more than ${commas(n)}.`),
          !f.left && slip('one-group-more', ans + 1, `${near(ans + 1)}. That is ${f.up ? 'more room than you need' : `more than ${commas(n)}`}.`),
          !f.left && slip('extra-zero', q * 10, `${near(q * 10)}. That is far too big.`),
        ],
        steps: [
          {
            say: `How many ${d}s fit in ${commas(n)}? Try tens first: ${near(t)}.`,
            b: eqs(`${d} ${X} ${t} = ${commas(d * t)}`, `${commas(n)} ${M} ${commas(d * t)} = ${commas(n - d * t)}`),
          },
          ...(o
            ? [
                {
                  say: `${commas(n - d * t)} are still there. ${near(o)}${x ? `, and ${x} ${x === 1 ? 'is' : 'are'} left over` : ''}.`,
                  b: eqs(`${d} ${X} ${t} = ${commas(d * t)}`, `${d} ${X} ${o} = ${commas(d * o)}`, `${t} + ${o} = ${q}`),
                },
              ]
            : []),
          {
            say: f.up
              ? `${q} ${f.of} are full, and the last ${x} need one more. ${ans} ${f.of}.`
              : f.left
                ? `${q} boxes are full, and ${x} ${f.of} do not fit.`
                : f.each
                  ? `So ${commas(n)} divided by ${d} is ${q}. ${q} ${f.of} each.`
                  : `So it is ${q} ${f.of}${x ? '. The rest is not enough for one more' : ''}.`,
            b: eq(x ? `${commas(n)} ${D} ${d} = ${q} R ${x}` : `${commas(n)} ${D} ${d} = ${q}`),
          },
        ],
      },
      a,
      { A },
    );
  },
});

// ---------- factors, multiples and rules in a story ----------
const facs = (n) => range(1, n).filter((d) => n % d === 0);
const LINE = [
  ['{A} has {n} cupcakes and wants equal rows. 1 row is allowed.', 'rows'],
  ['{n} kids want teams that are all the same size. 1 big team is allowed.', 'teams'],
];
def('story_factors', {
  c: ['4.OA.B.4'],
  about: 'Factors and multiples at work: which team size fits, how many ways are there, when does it happen together again?',
  args: { ask: 'works (tap the size that fits), ways (count them) or again (first time together). Normal: any', max: 'biggest number, normal 48' },
  ex: [{ ask: 'works' }, { ask: 'ways' }, { ask: 'again' }],
  run(r, a) {
    const k = a.ask || pick(r, ['works', 'ways', 'again']),
      m = a.max ?? 48,
      [A, B] = names(r, 2, true);
    if (k === 'again') {
      const [x, y] = until(
          r,
          () => [ri(r, 2, 9), ri(r, 3, 10)],
          ([x, y]) => x < y && y % x !== 0 && lcm(x, y) <= m,
        ),
        n = lcm(x, y),
        up = (v) => range(1, 4).map((i) => i * v);
      return story(r, {
        ask: pick(r, [
          `${A} burps every ${x} minutes. ${B} burps every ${y} minutes. They just burped together. After how many minutes does that happen again?`,
          `One light blinks every ${x} seconds, another one every ${y} seconds. They blink together now. After how many seconds do they blink together again?`,
        ]),
        ans: n,
        sit: 'factors',
        find: 'again',
        slips: [
          slip(
            'added',
            x + y,
            `${x + y} is ${x} and ${y} put together. ${(x + y) % x ? `Count by ${x}s: you never land on ${x + y}.` : `Count by ${y}s: you never land on ${x + y}.`}`,
          ),
          x * y !== n && slip('step-too-far', x * y, `They do meet there. But they meet once before that, too!`),
          slip('not-this', y, `At ${y} only the slow one is there. Count by ${x}s: do you land on ${y}?`),
        ],
        steps: [
          {
            say: `Write both lists. By ${x}s: ${up(x).join(', ')}. By ${y}s: ${up(y).slice(0, 3).join(', ')}.`,
            b: {
              k: 'chart',
              from: 1,
              to: Math.max(20, Math.ceil(n / 10) * 10),
              mark: range(1, n / x).map((i) => i * x),
              mark2: range(1, n / y)
                .map((i) => i * y)
                .filter((v) => v % x),
            },
          },
          {
            say: `${n} is the first number on both lists.`,
            b: { k: 'chart', from: 1, to: Math.max(20, Math.ceil(n / 10) * 10), ring: n, mark: range(1, n / x).map((i) => i * x) },
          },
        ],
      });
    }
    const n = until(
        r,
        () => ri(r, 12, m),
        (v) => facs(v).length >= 4,
      ),
      F = facs(n),
      [t, w] = pick(r, LINE),
      ask = fill(t, { A, n }),
      rows = (d) => ({ k: 'eq', t: `${n} ${D} ${d} = ${n % d ? `${Math.floor(n / d)} R ${n % d}` : n / d}` });
    if (k === 'ways') {
      const ps = F.filter((d) => d * d <= n);
      return story(r, {
        ask: `${ask} How many different numbers of ${w} work?`,
        ans: F.length,
        sit: 'factors',
        find: 'ways',
        slips: [
          slip(
            'half-only',
            ps.length,
            `You found the pairs. But ${ps.length > 1 ? `${ps.at(-1)} ${w} and ${n / ps.at(-1)} ${w} are two different ways` : 'both numbers of a pair work'}. Count them all.`,
          ),
          slip('missed-one', F.length - 1, `One is still hiding. Did you count 1 and ${n}?`),
          slip('missed-one', F.length - 2, `Two are still hiding. Did you count 1 and ${n}?`),
        ],
        steps: [
          {
            say: `Which numbers fit into ${n} with nothing left over? Go up from 1.`,
            b: { k: 'table', head: ['fits', 'partner'], rows: ps.slice(0, 7).map((d) => [d, n / d]) },
          },
          {
            say: `All the factors of ${n}: ${F.join(', ')}. That makes ${F.length} ways.`,
            b: { k: 'word', big: `${F.length} ways`, small: F.join(', ') },
          },
        ],
      });
    }
    const good = pick(
        r,
        F.filter((d) => d > 2 && d < n),
      ),
      bad = shuffle(
        r,
        range(3, 12).filter((d) => n % d),
      ).slice(0, 2);
    return story(r, {
      ask: `${ask} Which number of ${w} works, with nobody and nothing left over?`,
      mode: 'pick',
      ans: good,
      sit: 'factors',
      find: 'works',
      opts: choices(
        r,
        good,
        bad.map((d) =>
          slip('ignored-left', d, `${n} divided by ${d} is ${Math.floor(n / d)}, and ${n % d} ${n % d === 1 ? 'is' : 'are'} left over.`),
        ),
      ),
      steps: [
        { say: `Which one is a factor of ${n}? Try ${bad[0]}: something is left over.`, b: rows(bad[0]) },
        { say: `${good} fits. ${good} times ${n / good} is ${n}.`, b: rows(good) },
      ],
    });
  },
});

const RULES = {
  '+': [
    ['A beanstalk is {s} inches tall. It grows {d} inches every day. How many inches tall is it after {w} days?', 'day'],
    ['{A} has {s} stickers and gets {d} more every week. How many stickers does {A} have after {w} weeks?', 'week'],
    ['The burp meter shows {s}. Every burp adds {d}. What does it show after {w} burps?', 'burp'],
  ],
  x: [
    ['There are {s} slimes in the tub. Every hour there are {d} times as many. How many slimes are there after {w} hours?', 'hour'],
    ['{A} tells a secret to {s} friends. Every day {d} times as many know it. How many friends know it after {w} days?', 'day'],
  ],
};
def('story_rule', {
  c: ['4.OA.C.5', '3.OA.D.9', '5.OA.B.3'],
  about: 'Something grows by the same rule again and again. How big is it after a while?',
  args: { op: '+ (normal) or x' },
  ex: [{}, { op: 'x' }],
  run(r, a) {
    const op = a.op === 'x' ? 'x' : '+',
      [t, u] = pick(r, RULES[op]),
      [A] = names(r, 1, true),
      [s, d, w] = until(
        r,
        () => (op === 'x' ? [ri(r, 2, 6), ri(r, 2, 3), ri(r, 2, 4)] : [ri(r, 5, 40), ri(r, 3, 15), ri(r, 4, 9)]),
        ([s, d, w]) => new Set([s, d, w]).size === 3,
      ),
      at = (i) => (op === 'x' ? s * d ** i : s + d * i),
      n = at(w),
      row = (i) => [i, at(i)];
    return story(r, {
      ask: fill(t, { s, d, w, A }),
      ans: n,
      sit: 'rule',
      find: op,
      slips: [
        op === '+' && slip('one-step', d * w, `That is how much came on top. But it did not start at zero. It started at ${s}.`),
        slip('one-group-less', at(w - 1), `That is after ${w - 1} ${plural(u, w - 1)}. The rule works one more time.`),
        slip('step-too-far', at(w + 1), `That is after ${w + 1} ${plural(u)}. One time too many!`),
        op === 'x' && slip('added-not-times', s + d * w, `You added ${d} every time. The rule says ${d} times as many.`),
        op === 'x' &&
          slip(
            'one-step',
            s * d * w,
            `Do the rule again and again: ${s}, then ${s * d}, then ${s * d * d}. Every new number gets ${d} times as big.`,
          ),
      ],
      steps: [
        {
          say: `Start at ${s}. After 1 ${u} it is ${at(1)}, after 2 it is ${at(2)}.`,
          b: { k: 'table', head: [u, 'how many'], rows: [0, 1, 2].map(row) },
        },
        op === '+'
          ? { say: `${w} times ${d} is ${d * w} on top. ${s} plus ${d * w} is ${n}.`, b: eqs(`${w} ${X} ${d} = ${d * w}`, `${s} + ${d * w} = ${n}`) }
          : { say: `Keep going: ${range(0, w).map(at).join(', ')}.`, b: { k: 'table', head: [u, 'how many'], rows: range(0, w).map(row) } },
      ],
    });
  },
});
