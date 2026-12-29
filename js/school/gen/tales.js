// gen/tales.js: more word problems. Ten more, boxes of a hundred, rounding, fractions, angles, letters and money that is left.
import { GENS, section } from './def.js';
import { ri, pick, chance, shuffle, range, until, slip, names, some, commas, rnd, sum, parts, fracWord, spoken, FOOD, STUFF, BEASTS } from './kit.js';
import { moneyText } from '../boards/measure.js';
import { story, bar2, fill } from './story.js';
import { MULTI } from './words.js';
const def = section('Word problems'),
  M = '−',
  X = '×',
  eq = (t) => ({ k: 'eq', t }),
  EXTRA = 'true: one more number in the story that nobody needs (grade 3 and up)';

// ---------- one more, ten more, a hundred more ----------
const MORE = {
  1: [
    ['{A} has {n} gems and finds one more in a shoe. How many gems now?', '{A} has {n} gems and loses one in the mud. How many gems now?'],
    ['{n} frogs sit on a log. One more hops on. How many frogs now?', '{n} frogs sit on a log. One falls off. PLOP! How many frogs now?'],
    ['{A} is on step {n}. {A} climbs one step up. Which step is that?', '{A} is on step {n}. {A} climbs one step down. Which step is that?'],
  ],
  10: [
    [
      'The elevator is on floor {n}. It zooms up 10 floors. Which floor is it on now?',
      'The elevator is on floor {n}. It drops 10 floors. Whee! Which floor is it on now?',
    ],
    ['{A} has {n} gems. {B} gives {A} a bag with 10 more. How many gems now?', '{A} has {n} gems and gives {B} a bag of 10. How many gems now?'],
    [
      '{A} has {n} points in Slime Ball. A big splat is worth 10 points. SPLAT! What is the score now?',
      '{A} has {n} points in Slime Ball. Falling down costs 10 points. OOPS! What is the score now?',
    ],
    [
      'There are {n} cookies on the table. The Professor brings a tray with 10 more. How many now?',
      'There are {n} cookies on the table. A monster gulps a row of 10. How many now?',
    ],
    [
      '{n} bugs are at the party. A bus with 10 more bugs stops. How many bugs now?',
      '{n} bugs are at the party. A bus takes 10 of them home. How many bugs now?',
    ],
  ],
  100: [
    [
      '{A} has {n} stickers and buys a pack of 100 more. How many stickers now?',
      '{A} has {n} stickers and gives a pack of 100 to {B}. How many stickers now?',
    ],
    [
      '{A} has {n} points. Hitting the giant slime is worth 100 points. SPLAT! What is the score now?',
      '{A} has {n} points. Falling in the swamp costs 100 points. What is the score now?',
    ],
    [
      'A jar has {n} beans in it. {A} pours in 100 more. How many beans now?',
      'A jar has {n} beans in it. {A} eats 100 of them. BURP! How many beans now?',
    ],
  ],
};
def('story_ten_more', {
  c: ['1.NBT.C.5', '2.NBT.B.8', 'K.CC.B.4'],
  about: 'One, ten or a hundred more or less, in a story: the elevator goes up 10 floors.',
  args: { by: '1, 10 (normal) or 100', max: 'biggest number', min: 'smallest', dir: 'more, less or both' },
  ex: [{ max: 99 }, { max: 99, dir: 'less' }, { by: 100, max: 999, min: 100 }],
  run(r, a) {
    const by = a.by || 10,
      more = a.dir === 'more' || (a.dir !== 'less' && chance(r, 0.5)),
      max = a.max ?? (by === 100 ? 999 : by === 10 ? 99 : 10),
      n = ri(r, Math.max(a.min ?? 0, more ? 2 : by + 1), more ? max - by : max),
      ans = more ? n + by : n - by,
      [A, B] = names(r, 2, true),
      w = by === 1 ? 'one' : by === 10 ? 'tens' : 'hundreds',
      bl = (v, o) =>
        by === 1 && max <= 20 ? { k: 'tens', n: v, frames: max > 10 ? 2 : 1 } : { k: 'blocks', n: v, places: Math.max(n, ans) > 99 ? 3 : 2, ...o };
    return story(r, {
      ask: fill(pick(r, MORE[by])[more ? 0 : 1], { A, B, n }),
      ans,
      sit: more ? 'join' : 'leave',
      find: 'result',
      slips: [
        slip(
          'wrong-way',
          more ? n - by : n + by,
          more ? 'It gets more this time. So the number grows.' : 'It gets less this time. So the number shrinks.',
        ),
        by > 1 && slip('wrong-place', more ? n + by / 10 : n - by / 10, `Only the ${w} change. The rest of the number stays the same.`),
        slip('same-number', n, 'That is the number we started with.'),
        slip('off-by-one', ans + 1),
      ],
      steps: [
        { say: `This is ${n}.`, b: bl(n) },
        {
          say:
            by === 1
              ? `One ${more ? 'more' : 'less'} is ${ans}.`
              : `${more ? 'Put in' : 'Take out'} just one ${by === 10 ? 'ten' : 'hundred'}. The rest stays. ${ans}!`,
          b: bl(ans),
        },
      ],
    });
  },
});

// ---------- hundreds, tens and ones ----------
def('story_place', {
  c: ['2.NBT.A.1', '1.NBT.B.2', '2.NBT.A.3'],
  about: 'Boxes of a hundred, bags of ten and loose ones. How many?',
  args: {
    max: 'biggest number, 99 or 999',
    form: 'join (how many things) or bags (how many full bags of ten)',
    gap: 'true: one place is empty, like 3 boxes and 4 loose ones',
  },
  ex: [{ max: 999 }, { max: 999, gap: true }, { max: 99 }, { max: 990, form: 'bags' }],
  run(r, a) {
    const big = (a.max ?? 999) > 99,
      x = pick(r, ['gem', 'button', 'marble', 'cookie', 'crayon', 'sticker', 'jelly bean']),
      [A] = names(r, 1, true);
    if (a.form === 'bags') {
      const t = ri(r, big ? 11 : 2, Math.floor((a.max ?? 990) / 10)),
        n = t * 10,
        h = Math.floor(t / 10);
      return story(r, {
        ask: `${A} has ${some(n, x)}. Ten fit in a bag. How many bags can ${A} fill?`,
        ans: t,
        sit: 'place',
        find: 'bags',
        slips: [
          slip('used-total', n, 'That is how many there are. How many bags of ten?'),
          h > 0 && slip('digit-only', t % 10, `Every hundred is ten more bags. Count those too!`),
          h > 0 && slip('digit-only', h, 'Those are the hundreds. A hundred makes ten bags.'),
          slip('off-by-one', t + 1),
        ],
        steps: [
          { say: h ? 'One hundred is ten tens. So every flat makes ten bags.' : 'Every stick is one bag of ten.', b: { k: 'blocks', n } },
          { say: `${n} is ${t} tens. So ${t} bags.`, b: { k: 'word', big: `${t} bags`, small: `${t} tens make ${n}` } },
        ],
      });
    }
    const gap = a.gap ? pick(r, big ? ['t', 'o'] : ['o']) : '',
      h = big ? ri(r, 1, Math.min(9, Math.floor((a.max ?? 999) / 100))) : 0,
      t = gap === 't' ? 0 : ri(r, gap && !big ? 2 : 1, 9),
      o = gap === 'o' ? 0 : ri(r, 1, 9),
      n = h * 100 + t * 10 + o,
      l = [h && `${h} box${h > 1 ? 'es' : ''} of 100`, t && `${t} bag${t > 1 ? 's' : ''} of 10`, o && `${o} loose one${o > 1 ? 's' : ''}`].filter(
        Boolean,
      ),
      s = gap || chance(r, 0.5) ? l : shuffle(r, l),
      xs = some(2, x).slice(2),
      say = s.length > 1 ? `${s.slice(0, -1).join(', ')} and ${s.at(-1)}` : s[0];
    return story(r, {
      ask: `${A} has a lot of ${xs}: ${say}. How many ${xs} is that?`,
      ans: n,
      sit: 'place',
      find: 'join',
      slips: [
        gap &&
          slip(
            'extra-zero',
            +`${h || ''}${t || ''}${o || ''}`,
            `There are no ${gap === 't' ? 'tens' : 'ones'}. Write a zero there to keep the seat.`,
          ),
        slip('added', h + t + o, 'You counted the boxes and bags. Count what is inside them!'),
        t !== o && slip('flip-digits', h * 100 + o * 10 + t, 'The bags are tens, the loose ones are ones.'),
        slip('extra-zero', +`${h ? h * 100 : ''}${t ? t * 10 : ''}${o || ''}`, 'One digit for each place. Do not glue the numbers together.'),
      ],
      steps: [
        { say: `${big ? 'A box is a flat of a hundred. ' : ''}A bag is a stick of ten.`, b: { k: 'blocks', h, t, o, places: big ? 3 : 2 } },
        { say: `Put each digit in its seat. ${n}.`, b: { k: 'place', n, parts: n > 9 } },
      ],
    });
  },
});
def('story_many', {
  c: ['2.NBT.B.6', '2.OA.A.1'],
  about: 'Three or four numbers to add in one story.',
  args: { n: 'how many numbers, 3 or 4', max: 'biggest answer', extra: EXTRA },
  ex: [
    { n: 3, max: 100 },
    { n: 4, max: 200 },
  ],
  run(r, a) {
    const n = a.n || 3,
      m = a.max ?? 150,
      l = until(
        r,
        () => {
          const v = range(1, n).map(() => ri(r, 11, Math.floor(m / n) + 9));
          if (chance(r, 0.6)) v[2] = Math.floor(v[2] / 10) * 10 + ((10 - (v[0] % 10)) % 10); // often two of them are friends that make a ten
          return v;
        },
        (v) => sum(v) <= m && v.every((q) => q > 10) && new Set(v).size === n,
      ),
      t = sum(l),
      [A, B] = names(r, 2, true),
      two = `${l.slice(0, -1).join(', ')} and ${l.at(-1)}`,
      ts = l.map((v) => v - (v % 10)),
      os = l.map((v) => v % 10);
    return story(
      r,
      {
        ask: pick(r, [
          `${n} teams play Slime Ball. They score ${two} points. How many points did they score together?`,
          `${A} counts the socks under ${n} beds: ${two}. How many socks are hiding under the beds?`,
          `${A} burps after every meal. This week it was ${two} burps. How many burps is that?`,
          `${n} buses bring monsters to the party. There are ${two} on them. How many monsters come?`,
          `${A} walks ${two} steps, with a nap every time. How many steps is that?`,
        ]),
        ans: t,
        sit: 'many',
        find: 'whole',
        slips: [
          slip('missed-one', t - l[n - 1]),
          slip('missed-one', t - l[0]),
          sum(os) >= 10 &&
            slip(
              'forgot-ten',
              t - (sum(os) - (sum(os) % 10)),
              `The ones make ${sum(os)}. That is ${Math.floor(sum(os) / 10)} new ten${sum(os) > 19 ? 's' : ''}. Count ${sum(os) > 19 ? 'them' : 'it'}!`,
            ),
          sum(os) >= 20 && slip('forgot-ten', t - 10, `The ones make ${sum(os)}. That is two new tens, not one.`),
          slip('extra-ten', t + 10),
        ],
        steps: [
          { say: 'Look for two that make a friendly ten.', b: { k: 'bar', type: 'parts', total: '?', parts: l } },
          {
            say: `All the tens: ${sum(ts)}. All the ones: ${sum(os)}.`,
            b: { k: 'eq', lines: [`${ts.join(' + ')} = ${sum(ts)}`, `${os.join(' + ')} = ${sum(os)}`] },
          },
          { say: `Together that is ${t}.`, b: { k: 'bar', type: 'parts', total: t, parts: l } },
        ],
      },
      a,
      { A, B },
    );
  },
});

// ---------- rounding and ten times ----------
const CROWD = [
  '{n} monsters came to the burp show.',
  'The dog has {n} fleas.',
  '{A} counted {n} stars last night.',
  'A swamp soup has {n} beans in it.',
  '{A} has {n} points in Slime Ball.',
  '{n} ants live under the porch.',
  '{A} collected {n} belly button fluffs.',
];
def('story_round', {
  c: ['3.NBT.A.1', '4.NBT.A.3'],
  about: 'About how many? Round the number in the story.',
  args: { to: '10, 100, 1000, 10000 or 100000, or 1, 0.1 or 0.01 for decimals', max: 'biggest number', min: 'smallest', extra: EXTRA },
  ex: [
    { to: 10, max: 99 },
    { to: 100, max: 999, min: 100 },
    { to: 1000, max: 99999, min: 1000 },
    { to: 0.1, max: 9 },
  ],
  run(r, a) {
    const p = GENS.round_num.run(r, { to: a.to || 10, max: a.max, min: a.min }),
      n = /[\d,.]*\d/.exec(p.ask)[0],
      nm = /nearest (.+)\.$/.exec(p.ask)[1],
      [A, B] = names(r, 2, true),
      small = a.to <= 1;
    return story(
      r,
      {
        ...p,
        ask: `${fill(pick(r, small ? SCALE : CROWD), { A, n })} About how ${small ? 'much' : 'many'} is that, to the nearest ${nm}?`,
        sit: 'round',
        find: 'about',
      },
      a,
      { A, B },
    );
  },
});
// The same for numbers with a dot: things on a scale.
const SCALE = [
  "{A}'s pet slug weighs {n} grams.",
  'The scale says {n} kilograms. That is one very round pig!',
  "{A}'s bowl has {n} liters of slime in it.",
  'The Professor pours {n} liters of soup down the drain.',
  'A bag of monster candy weighs {n} pounds.',
];
const TENS = [
  [
    'A worm is {s} cm long. A snake is {k} times as long. How many cm long is the snake?',
    'A snake is {b} cm long. A worm is {p} as long. How many cm long is the worm?',
    'cm',
  ],
  [
    "{A}'s backpack weighs {s} pounds. A baby whale weighs {k} times as much. How many pounds is the baby whale?",
    'A baby whale weighs {b} pounds. A dog weighs {p} as much. How many pounds is the dog?',
    'pounds',
  ],
  [
    '{A} jumps {s} feet. A flea in a rocket jumps {k} times as far. How many feet does the flea fly?',
    "A rocket flea flies {b} feet. {A}'s jump is {p} as far. How many feet does {A} jump?",
    'feet',
  ],
  [
    'A mug holds {s} ounces of slime. A bathtub holds {k} times as much. How many ounces does the tub hold?',
    'A tub holds {b} ounces of slime. A mug holds {p} as much. How many ounces does the mug hold?',
    'ounces',
  ],
];
def('story_ten_times', {
  c: ['4.NBT.A.1', '5.NBT.A.1', '5.NBT.A.2', '4.OA.A.2'],
  about: 'Ten times as long, or a tenth as heavy, in a story.',
  args: {
    dir: 'up (10 times), down (1/10 of) or both',
    by: '10 (normal), 100 or 1000',
    dec: 'digits after the dot in the small number, 0 to 2',
    max: 'biggest small number',
  },
  ex: [{ dir: 'up' }, { dir: 'down' }, { dir: 'both', dec: 1 }],
  run(r, a) {
    const k = a.by || 10,
      dec = a.dec || 0,
      up = a.dir === 'up' || (a.dir !== 'down' && chance(r, 0.5)),
      s = until(
        r,
        () => rnd(ri(r, 2, (a.max ?? 90) * 10 ** dec) / 10 ** dec, 3),
        (v) => !dec || (String(v).split('.')[1] || '').length === dec,
      ),
      b = rnd(s * k, 4),
      [A] = names(r, 1, true),
      T = pick(r, TENS),
      ans = up ? b : s,
      cols = Math.max(String(Math.floor(b)).length, String(Math.floor(s)).length),
      dp = Math.max(...[s, b].map((v) => (String(v).split('.')[1] || '').length)),
      place = (v) => (dp > 3 ? eq(String(v)) : { k: 'place', n: v, cols, ...(dp ? { dec: dp } : {}) }),
      w = { 10: 'one seat', 100: 'two seats', 1000: 'three seats' }[k];
    return story(r, {
      ask: fill(T[up ? 0 : 1], { A, s: commas(s), b: commas(b), k: commas(k), p: `1/${k}` }),
      type: Number.isInteger(ans) ? 'int' : 'dec',
      ans,
      unit: T[2],
      sit: 'times',
      find: up ? 'big' : 'small',
      slips: [
        slip(
          'added-not-times',
          up ? rnd(s + k, 4) : rnd(b - k, 4),
          up ? `${k} times as much is not ${k} more.` : `A part of it is not ${k} less. Slide the digits!`,
        ),
        slip('extra-zero', rnd(ans * 10, 5)),
        slip('extra-zero', rnd(ans / 10, 5)),
        slip('wrong-way', up ? rnd(s / k, 5) : rnd(b * k, 4), up ? 'Times makes it bigger here.' : `1/${k} of it is smaller, not bigger.`),
        slip('same-number', up ? s : b),
      ],
      steps: [
        { say: `Start with ${commas(up ? s : b)}.`, b: place(up ? s : b) },
        {
          say: up ? `${commas(k)} times as much: every digit slides ${w} to the left.` : `1/${k} as much: every digit slides ${w} to the right.`,
          b: place(ans),
        },
      ],
    });
  },
});

// ---------- fraction stories: eaten and left, comparing, the same amount ----------
const CUTS = [
  ['A pizza is cut into {d} equal slices.', '{A} gobbles {n} of them.', 'What fraction of the pizza is gone?', 'What fraction of the pizza is left?'],
  [
    'A chocolate bar has {d} equal pieces.',
    '{A} sneaks {n} of them.',
    'What fraction of the bar did {A} sneak?',
    'What fraction of the bar is left?',
  ],
  [
    'A mud pie is cut into {d} equal parts.',
    '{A} throws {n} of them at {B}.',
    'What fraction of the pie did {A} throw?',
    'What fraction of the pie is still there?',
  ],
  [
    'A fence has {d} equal boards.',
    '{A} paints {n} of them purple.',
    'What fraction of the fence is purple?',
    'What fraction of the fence is not purple yet?',
  ],
  [
    'A road has {d} equal parts.',
    '{A} walks {n} of them and stops for a nap.',
    'What fraction of the road did {A} walk?',
    'What fraction of the road is still to go?',
  ],
  [
    'A long sandwich is cut into {d} equal pieces.',
    'The dog steals {n} of them.',
    'What fraction of the sandwich did the dog steal?',
    'What fraction of the sandwich did the dog not get?',
  ],
];
def('story_frac_part', {
  c: ['3.NF.A.1', '3.G.A.2', '4.NF.B.3'],
  about: 'Cut into equal parts, some are gone. What fraction is gone, or left?',
  args: { d: 'how many parts, a list', find: 'gone, left or any', extra: EXTRA },
  ex: [{ find: 'gone' }, { find: 'left', d: [6, 8] }],
  run(r, a) {
    const d = pick(r, a.d || [3, 4, 6, 8]),
      left = a.find === 'left' || (a.find !== 'gone' && chance(r, 0.5)),
      n = until(
        r,
        () => ri(r, 1, d - 1),
        (v) => v * 2 !== d,
      ),
      [A, B] = names(r, 2, true),
      T = pick(r, CUTS),
      ans = left ? d - n : n,
      b = { k: 'fbar', bars: [{ n, d }], nolab: true };
    return story(
      r,
      {
        ask: fill(`${T[0]} ${T[1]} ${T[left ? 3 : 2]}`, { A, B, n, d }),
        type: 'frac',
        ans: `${ans}/${d}`,
        sit: 'fracpart',
        find: left ? 'left' : 'gone',
        slips: [
          slip(
            'count-white',
            `${d - ans}/${d}`,
            left ? 'That is the part that is gone. How much is left?' : 'That is the part that is left. We want the other part.',
          ),
          slip('parts-only', `${ans}/${d - ans}`, `The bottom is all the parts together. There were ${d}.`),
          slip('flip-frac', `${d}/${ans}`),
        ],
        steps: [
          { say: left ? `${d} equal parts. ${n} of them ${n === 1 ? 'is' : 'are'} gone.` : `${d} equal parts, so the bottom number is ${d}.`, b },
          {
            say: left ? `${d} take away ${n} is ${ans}. So ${fracWord(ans, d)} is left.` : `So that is ${fracWord(n, d)}.`,
            b: { ...b, nolab: false, bars: [left ? { n: d, d, cross: n } : { n, d }], cap: `${ans}/${d}` },
          },
        ],
      },
      a,
      { A, B },
    );
  },
});
const PIES = ['pizza', 'pie', 'cake', 'giant pancake', 'cheese wheel'];
def('story_pieces', {
  c: ['3.NF.A.3', '4.NF.B.3', '5.NF.B.3'],
  about: 'More than one whole in a story: 11 slices, and every pizza has 4. How many whole pizzas, and what is left?',
  args: {
    d: 'slices in one pizza, a list',
    ask: 'frac (7/4), mixed (1 3/4), count (1 3/4 is how many slices), whole (how many full pizzas), left (slices left over) or any',
  },
  ex: [{ ask: 'frac', d: [2, 3, 4] }, { ask: 'mixed' }, { ask: 'count' }, { ask: 'whole' }],
  run(r, a) {
    const d = pick(r, a.d || [3, 4, 6, 8]),
      w = ri(r, 1, 3),
      n = ri(r, 1, d - 1),
      N = w * d + n,
      k = !a.ask || a.ask === 'any' ? pick(r, ['mixed', 'count', 'whole', 'left']) : a.ask,
      [A] = names(r, 1, true),
      x = pick(r, PIES),
      mixed = `${w} ${n}/${d}`,
      cut = `Every ${x} is cut into ${d} equal slices.`,
      many = `${cut} There are ${N} slices on the table.`,
      list = [...Array.from({ length: w }, () => ({ n: d, d })), { n, d }],
      Q = {
        frac: [`${cut} ${A} eats ${N} slices. BURP! What fraction of a ${x} is that?`, `${N}/${d}`, 'frac'],
        mixed: [`${cut} ${A} eats ${N} slices. BURP! How many ${x}s is that? Write a whole number and a fraction.`, mixed, 'mixed'],
        count: [`${cut} ${A} eats ${mixed} ${x}s. BURP! How many slices is that?`, N, 'int'],
        whole: [`${many} ${A} puts them back together. How many whole ${x}s does ${A} get?`, w, 'int'],
        left: [`${many} ${A} makes as many whole ${x}s as possible. How many slices are left over?`, n, 'int'],
      }[k];
    return story(r, {
      ask: Q[0],
      ans: Q[1],
      type: Q[2],
      ...(k === 'mixed' ? { needMixed: true } : {}),
      sit: 'pieces',
      find: k,
      slips: {
        frac: [
          slip('flip-frac', `${d}/${N}`, `One ${x} has ${d} slices, so ${d} goes on the bottom.`),
          slip('whole-lost', `${n}/${d}`, `That is only the last ${x}. Count the full ones too.`),
        ],
        mixed: [
          slip('whole-lost', `${n}/${d}`, `${N} slices is more than one ${x}. How many full ${x}s can you make first?`),
          slip('off-by-one', `${w + 1} ${n}/${d}`, `${w + 1} full ${x}s need ${(w + 1) * d} slices. There are only ${N}.`),
        ],
        count: [
          slip('whole-lost', n, `Cut the whole ${x}${w > 1 ? 's' : ''} into slices too.`),
          slip('added', w + n, `One whole ${x} is ${d} slices, not one.`),
          slip('one-group-less', N - d, `One whole ${x} got left out. That is ${d} more slices.`),
        ],
        whole: [
          slip('ignored-left', w + 1, 'The last one is not full. Count only the full ones.'),
          slip('same-number', n, 'Those are the slices left over.'),
        ],
        left: [
          slip('ignored-left', w, `That is how many whole ${x}s. What is left over?`),
          slip('subtracted', d - n, 'That is how many are missing for one more.'),
        ],
      }[k],
      steps: [
        { say: `${d} slices make one whole ${x}.`, b: { k: 'fbar', bars: [{ n: N, d }] } },
        {
          say: `${N} slices: that is ${w} whole${w > 1 ? 's' : ''}, and ${n} more slice${n > 1 ? 's' : ''}.`,
          b: { k: 'fcircle', list, cap: k === 'frac' ? `${N}/${d}` : `${N}/${d} = ${mixed}` },
        },
      ],
    });
  },
});
const CRUMBS = [
  ['A cake falls down and breaks into {E} equal crumbs.', '{A} eats {n} of them.', 'of the cake'],
  ['A path of {E} flat stones leads to the mud pit.', '{A} hops over {n} of them.', 'of the path'],
  ['The Professor cuts a carrot into {E} equal bits.', 'A bunny munches {n} of them.', 'of the carrot'],
];
def('story_crumbs', {
  c: ['4.NF.C.6', '4.NF.C.5', '5.NBT.A.3'],
  about: 'One thing in 10, 100 or 1,000 equal crumbs. Some are gone: write that part as a decimal, or count the crumbs.',
  args: {
    of: 'how many crumbs, a list of 10, 100, 1000',
    ask: 'dec (which decimal is gone), left (which decimal is left), count (0.047 of the cake is how many crumbs) or any',
  },
  ex: [{ of: [100] }, { of: [1000], ask: 'dec' }, { of: [1000], ask: 'count' }, { of: [10, 100], ask: 'left' }],
  run(r, a) {
    const E = pick(r, a.of || [10, 100]),
      p = String(E).length - 1,
      n = until(
        r,
        () => (chance(r, 0.4) && E > 10 ? ri(r, 1, E / 10 - 1) : ri(r, 1, E - 1)),
        (v) => v % 10,
      ),
      k = !a.ask || a.ask === 'any' ? pick(r, ['dec', 'count', 'left']) : a.ask,
      [A] = names(r, 1, true),
      [s, c, of] = pick(r, CRUMBS),
      part = k === 'left' ? E - n : n,
      v = rnd(part / E, 4),
      seat = { 1: 'tenths', 2: 'hundredths', 3: 'thousandths' }[p],
      o = { E: commas(E), A, n: k === 'count' ? `${rnd(n / E, 4)} ${of}` : `${n}` },
      did = fill(k === 'count' ? c.replace(' of them', '') : c, o),
      thing = /crumbs|stones|bits/.exec(s)[0];
    return story(r, {
      ask: `${fill(s, o)} ${did} ${k === 'count' ? `How many ${thing} is that?` : `What part ${of} is ${k === 'left' ? 'left' : 'that'}? Write a decimal.`}`,
      ans: k === 'count' ? n : v,
      type: k === 'count' ? 'int' : 'dec',
      sit: 'crumbs',
      find: k,
      slips:
        k === 'count'
          ? [
              slip('wrong-place', n * 10, `Read ${rnd(n / E, 4)} out loud. How many ${seat}? One ${seat.slice(0, -1)} is one of the ${thing}.`),
              n > 9 && slip('wrong-place', Math.floor(n / 10), `Look at every digit of ${rnd(n / E, 4)}. How many ${seat} is that?`),
            ]
          : [
              k === 'left' && slip('same-number', rnd(n / E, 4), 'That part is gone. What part is left?'),
              p > 1 &&
                part < E / 10 &&
                slip('point-slide', rnd(v * 10, 4), `${commas(E)} pieces: the last digit sits in the ${seat} seat. Fill the empty seats with zeros.`),
              slip('point-slide', rnd(v / 10, 5)),
              slip('point-slide', part, `${part} is a whole number. We want a part ${of}, so less than one.`),
            ],
      steps: [
        { say: `One of ${commas(E)} equal ${thing} is one ${seat.slice(0, -1)}.`, b: eq(`1/${E} = ${rnd(1 / E, 4)}`) },
        { say: `${part} ${seat}: the last digit sits in the ${seat} seat.`, b: { k: 'place', n: v, dec: p, cap: `${part}/${E} = ${v}` } },
      ],
    });
  },
});
const EATS = ['of a pizza', 'of a chocolate bar', 'of a mud pie', 'of a noodle', 'of a bucket of slime'];
def('story_frac_compare', {
  c: ['3.NF.A.3', '4.NF.A.2'],
  about: 'Two monsters, two fractions of things that are just as big. Who had more?',
  args: { same: 'top, bottom or any (both different)', d: 'bottoms to use', form: 'who (tap a name) or sign (put < > = between them)' },
  ex: [{ same: 'bottom' }, { same: 'top', form: 'sign' }, { same: 'any', d: [2, 3, 4, 5, 6, 8, 10, 12] }],
  run(r, a) {
    const D = a.d || [2, 3, 4, 6, 8],
      sm = a.same || 'top',
      [n1, d1, n2, d2] = until(
        r,
        () => {
          const d1 = pick(r, D),
            d2 = sm === 'bottom' ? d1 : pick(r, D),
            n1 = ri(r, 1, d1 - 1);
          return [n1, d1, sm === 'top' ? n1 : ri(r, 1, d2 - 1), d2];
        },
        ([n1, d1, n2, d2]) => n2 < d2 && n1 * d2 !== n2 * d1 && (sm === 'any' ? d1 !== d2 && n1 !== n2 : true),
      ),
      [A, B] = names(r, 2, true),
      u = pick(r, EATS),
      big = n1 * d2 > n2 * d1,
      f1 = `${n1}/${d1}`,
      f2 = `${n2}/${d2}`,
      it = {
        'of a pizza': 'pizzas',
        'of a chocolate bar': 'bars',
        'of a mud pie': 'pies',
        'of a noodle': 'noodles',
        'of a bucket of slime': 'buckets',
      }[u],
      pic = {
        k: 'fbar',
        bars: [
          { n: n1, d: d1 },
          { n: n2, d: d2, c: 'pink' },
        ],
        dash: true,
      },
      why =
        sm === 'top'
          ? `Both had ${n1} piece${n1 > 1 ? 's' : ''}. But whose pieces are bigger?`
          : sm === 'bottom'
            ? 'The pieces are the same size. Who had more of them?'
            : 'Look at the bars. Which one reaches further?',
      ask = `${A} ate ${f1} ${u}. ${B} ate ${f2} ${u}. The ${it} are the same size.`,
      steps = [
        { say: why, b: { ...pic, nolab: true } },
        { say: `${spoken(big ? f1 : f2)} is more. So ${big ? A : B} had more.`, b: pic },
      ],
      bad = sm === 'top' ? 'bigger-bottom' : sm === 'bottom' ? 'wrong-way' : 'bigger-bottom';
    if (a.form === 'sign')
      return story(r, {
        ask: `${ask} Which sign fits?`,
        mode: 'build',
        b: { k: 'eq', t: `${f1} □ ${f2}`, tiles: ['<', '>', '='], hands: 'tiles' },
        ans: { fill: [big ? '>' : '<'] },
        sit: 'fraccmp',
        find: 'sign',
        slips: [slip(bad, { fill: [big ? '<' : '>'] }, why, pic), slip('not-this', { fill: ['='] }, 'Not the same. Look at the two bars.', pic)],
        steps,
      });
    return story(r, {
      ask: `${ask} Who had more?`,
      mode: 'pick',
      ans: big ? A : B,
      opts: [
        { v: A, why: bad, say: why, b2: pic },
        { v: B, why: bad, say: why, b2: pic },
      ],
      sit: 'fraccmp',
      find: 'who',
      steps,
    });
  },
});
def('story_frac_same', {
  c: ['3.NF.A.3', '4.NF.A.1'],
  about: 'The same amount from a pizza that is cut into more pieces. How many pieces?',
  args: { d: 'first bottoms, a list', max: 'biggest second bottom' },
  ex: [
    { d: [2, 3, 4], max: 8 },
    { d: [2, 3, 4, 5], max: 12 },
  ],
  run(r, a) {
    const [n, d, k] = until(
        r,
        () => {
          const d = pick(r, a.d || [2, 3, 4]);
          return [ri(r, 1, d - 1), d, ri(r, 2, 5)];
        },
        ([, d, k]) => d * k <= (a.max ?? 12),
      ),
      D = d * k,
      ans = n * k,
      [A, B] = names(r, 2, true),
      x = pick(r, ['pizza', 'pie', 'brownie', 'waffle']);
    return story(r, {
      ask: `${A} ate ${n}/${d} of a ${x}. ${B}'s ${x} is just as big, but cut into ${D} pieces. How many of them are just as much?`,
      ans,
      unit: 'pieces',
      sit: 'fracsame',
      find: 'top',
      slips: [
        slip('top-only', n, `Those pieces are smaller now! ${n === 1 ? 'One' : n} of them ${n === 1 ? 'is' : 'are'} not as much.`),
        slip('added', n + D - d, 'Do not add the same number to the top and the bottom. Every piece was cut into more pieces.'),
        slip('one-step', k, `Every piece was cut into ${k}. How many pieces did ${A} have?`),
        slip('count-white', D - ans, 'That is what would be left over.'),
        slip('off-by-one', ans + 1),
      ],
      steps: [
        {
          say: `Every ${parts(d, 1)} is cut into ${k} smaller pieces.`,
          b: {
            k: 'fbar',
            bars: [
              { n, d },
              { n: 0, d: D, c: 'pink' },
            ],
            dash: true,
          },
        },
        {
          say: `So ${n} times ${k}. That is ${ans} pieces.`,
          b: {
            k: 'fbar',
            bars: [
              { n, d },
              { n: ans, d: D, c: 'pink' },
            ],
            dash: true,
            cap: `${n}/${d} = ${ans}/${D}`,
          },
        },
      ],
    });
  },
});

// ---------- mixed numbers ----------
const mixParts = (t) => [...t.matchAll(/(\d+) (\d+)\/(\d+)/g)].map((m) => m[0]);
def('story_mixed', {
  c: ['4.NF.B.3', '5.NF.A.2'],
  about: 'Adding and taking away mixed numbers in a story.',
  args: {
    op: '+, - or any',
    d: 'bottoms',
    unlike: 'true: different bottoms',
    regroup: 'true: the pieces always make a new whole, or one must be broken; false: never',
    extra: EXTRA,
  },
  ex: [{ op: '+' }, { op: '-', regroup: true }, { op: '-', unlike: true }],
  run(r, a) {
    const op = a.op && a.op !== 'any' ? a.op : pick(r, ['+', '-']),
      p = GENS[op === '+' ? 'mixed_add' : 'mixed_sub'].run(r, {
        d: a.d || (a.unlike ? undefined : [3, 4, 5, 6, 8]),
        unlike: a.unlike,
        regroup: a.regroup,
      }),
      [x, y] = mixParts(p.ask),
      [A, B] = names(r, 2, true),
      [t, u] = pick(
        r,
        op === '+'
          ? [
              [`${A} eats ${x} pizzas. ${B} eats ${y} pizzas. How many pizzas are gone?`, 'pizzas'],
              [`${A} walks ${x} miles, falls in a puddle, and walks ${y} miles more. How many miles is that?`, 'miles'],
              [`A recipe for mud soup needs ${x} cups of mud and ${y} cups of slime. How many cups go in the pot?`, 'cups'],
            ]
          : [
              [`${A}'s worm is ${x} inches long. ${B}'s worm is ${y} inches long. How many inches longer is ${A}'s worm?`, 'inches'],
              [`There are ${x} pies on the table. The monsters eat ${y} of them. How many pies are left?`, 'pies'],
              [`${A} has ${x} feet of ribbon and uses ${y} feet for a very fancy sock. How many feet are left?`, 'feet'],
            ],
      );
    return story(r, { ...p, ask: t, unit: u, sit: 'mixed', find: op, fit: null }, a, { A, B });
  },
});
def('story_mixed_mul', {
  c: ['5.NF.B.6', '5.NF.B.4'],
  about: 'Multiplying mixed numbers in a story: recipes, gardens and very long walks.',
  args: { d: 'bottoms', whole: 'true: one of the numbers is a whole number' },
  ex: [{ whole: true }, {}],
  run(r, a) {
    const p = GENS.mixed_mul.run(r, { d: a.d || [2, 3, 4], whole: a.whole }),
      [x, y] = p.ask.replace(' = ?', '').split(` ${X} `),
      [A] = names(r, 1, true),
      [t, u] = pick(r, [
        [`One batch of mud cookies takes ${y} cups of mud. ${A} makes ${x} batches. How many cups of mud is that?`, 'cups'],
        [`${A}'s swamp is ${x} miles long and ${y} miles wide. How many square miles is it?`, 'sq mi'],
        [`A mud rug is ${x} feet long and ${y} feet wide. How many square feet is it?`, 'sq ft'],
        [`${A}'s snail crawls ${y} feet in one hour. How many feet does it crawl in ${x} hours?`, 'feet'],
        [`A baby dragon eats ${y} pounds of beans a day. How many pounds does it eat in ${x} days?`, 'pounds'],
      ]);
    return story(r, { ...p, ask: t, unit: u, sit: 'mixedmul', find: 'x' });
  },
});

// ---------- angles ----------
def('story_angle', {
  c: ['4.MD.C.7', '4.MD.C.5'],
  about: 'Mouths, doors and pizza slices that open and close: adding and taking away angles in a story.',
  args: { op: '+, -, turn or any', step: 'degrees come in steps of 5 or 10', extra: EXTRA },
  ex: [{ op: '+' }, { op: '-' }, { op: 'turn' }],
  run(r, a) {
    const op = a.op && a.op !== 'any' ? a.op : pick(r, ['+', '-', '-']),
      st = a.step || 5,
      [A, B] = names(r, 2, true);
    if (op === 'turn') {
      const [w, k] = pick(r, [
          ['1/4', 4],
          ['1/2', 2],
          ['1/3', 3],
          ['1/6', 6],
          ['1/8', 8],
        ]),
        ans = 360 / k;
      return story(r, {
        ask: pick(r, [
          `${A} spins on one toe, ${w} of a full turn. How many degrees is that?`,
          `A pizza is cut into ${k} equal slices. How many degrees is the tip of one slice?`,
          `The big wheel turns ${w} of the way around and gets stuck. How many degrees did it turn?`,
        ]),
        ans,
        unit: 'degrees',
        sit: 'angle',
        find: 'turn',
        slips: [
          slip('unit-mix', 180 / k, 'A full turn is 360 degrees. 180 is just halfway around.'),
          slip('unit-mix', 100 / k === Math.round(100 / k) ? 100 / k : null, 'A full turn is not 100. It is 360 degrees.'),
          slip('used-total', 360, 'That is all the way around.'),
          slip('subtracted', 360 - k, `Share the 360 into ${k} equal parts.`),
        ],
        steps: [
          { say: 'All the way around is 360 degrees.', b: { k: 'fcircle', list: [{ n: k, d: k }], nolab: true } },
          {
            say: `Share it into ${k}. 360 divided by ${k} is ${ans}.`,
            b: { k: 'fcircle', list: [{ n: 1, d: k }], nolab: true, cap: `360 ÷ ${k} = ${ans}` },
          },
        ],
      });
    }
    const [x, y, n] = until(
        r,
        () => {
          const x = st * ri(r, 3, 120 / st),
            y = st * ri(r, 2, 90 / st);
          return [x, y, x + y];
        },
        (v) => v[2] <= 175 && v[0] !== v[1],
      ),
      sq = op === '-' && chance(r, 0.35),
      W = sq ? pick(r, [90, 180]) : n,
      p = sq
        ? until(
            r,
            () => st * ri(r, 2, W / st - 2),
            (v) => v * 2 !== W,
          )
        : x,
      T =
        op === '+'
          ? pick(r, [
              [`${A} opens a hungry mouth ${x} degrees. The donut does not fit! It opens ${y} degrees more. How wide is it now?`],
              [`A drawbridge goes up ${x} degrees, stops for a snack, and goes up ${y} degrees more. How far up is it?`],
              [`${A} cuts a slice of pie with a ${x} degree tip. ${B} cuts the slice next to it, ${y} degrees. How wide are both slices together?`],
            ])
          : sq
            ? pick(
                r,
                W === 90
                  ? [
                      [`A square corner of toast is 90 degrees. ${A} cuts it in two. One part is ${p} degrees. How wide is the other part?`],
                      [`A broom sticks out of a corner of 90 degrees. It is ${p} degrees up from the floor. How many degrees is it from the wall?`],
                    ]
                  : [
                      [`A book lies wide open, 180 degrees. One page stands up at ${p} degrees. How many degrees are on the other side of it?`],
                      [`A line of ants is straight, 180 degrees. A stick splits it into two angles. One is ${p} degrees. How big is the other one?`],
                    ],
              )
            : pick(r, [
                [`A door is open ${n} degrees. The wind pushes it ${x} degrees back. How wide is it open now?`],
                [`${A}'s mouth is open ${n} degrees. It closes ${x} degrees. How wide is it still open?`],
                [`${A}'s laptop is open ${n} degrees. The cat sits on it and closes it by ${x} degrees. How wide is it open now?`],
              ]),
      ans = op === '+' ? n : W - p,
      ps = op === '+' ? [x, y] : [p, ans],
      vis = [
        { k: 'angle', parts: op === '+' ? ps : [p, null], ...(op === '+' ? {} : { whole: ps }) },
        { k: 'angle', parts: ps },
      ];
    return story(
      r,
      {
        ask: T[0],
        ans,
        unit: 'degrees',
        sit: 'angle',
        find: op,
        slips: [
          op === '+'
            ? slip('subtracted', Math.abs(x - y), 'It opens more, so the angle grows.')
            : slip('added', W + p, 'That would be bigger than the whole angle.'),
          op === '-' && slip('used-total', W, 'That is the whole angle.'),
          sq &&
            slip(
              'unit-mix',
              (W === 90 ? 180 : 90) - p > 0 ? (W === 90 ? 180 : 90) - p : null,
              W === 90 ? 'A square corner is 90 degrees, not 180.' : 'A straight line is 180 degrees, not 90.',
            ),
          slip('extra-ten', ans + 10),
          slip('same-number', op === '+' ? x : p),
        ],
        steps: [
          { say: op === '+' ? 'Two angles, side by side.' : `The whole angle is ${W} degrees. One part is ${p}.`, b: vis[0] },
          {
            say: op === '+' ? `${x} plus ${y} is ${n} degrees.` : `${W} minus ${p} is ${ans} degrees.`,
            b: { ...vis[1], cap: op === '+' ? `${x} + ${y} = ${n}` : `${W} ${M} ${p} = ${ans}` },
          },
        ],
      },
      a,
      { A, B },
    );
  },
});

// ---------- a letter for the number we do not know ----------
def('story_letter', {
  c: ['3.OA.D.8', '4.OA.A.3'],
  about: 'Turn a two-step story into a number sentence. A letter stands for the number we want. He types the numbers and what n is.',
  args: { max: 'biggest number' },
  ex: [{ max: 60 }, { max: 100 }],
  run(r, a) {
    const f = pick(
        r,
        MULTI.filter((q) => !q.p),
      ),
      [g, s, b] = until(
        r,
        () => [ri(r, 2, 9), ri(r, 2, 10), ri(r, 2, 20)],
        ([g, s, b]) => g * s + b <= (a.max ?? 100) && g * s - b > 1 && s <= (f.slim ?? 99) && new Set([g, s, b]).size === 3,
      ),
      [mid, n, op] = f.f(g, s, b),
      T = f.T?.(g, s, b),
      [A, B] = names(r, 2, true),
      xs = { food: FOOD, stuff: STUFF, beast: BEASTS.filter((q) => q !== 'worm'), gems: ['gem', 'key', 'shell', 'marble'] }[f.x] || [f.x],
      ask = fill(f.t, { A, B, x: pick(r, xs), g, s, b, T }),
      [line, full, any] =
        op === '/'
          ? [`( □ ${M} □ ) ÷ □ = n`, `(${T} ${M} ${b}) ÷ ${g} = ${n}`, [[T, b, g, n]]]
          : T != null
            ? [
                `□ ${M} □ ${X} □ = n`,
                `${T} ${M} ${g} ${X} ${s} = ${n}`,
                [
                  [T, g, s, n],
                  [T, s, g, n],
                ],
              ]
            : [
                `□ ${X} □ ${op === '+' ? '+' : M} □ = n`,
                `${g} ${X} ${s} ${op === '+' ? '+' : M} ${b} = ${n}`,
                [
                  [g, s, b, n],
                  [s, g, b, n],
                ],
              ];
    return story(r, {
      ask,
      say: `${spoken(ask)} Call that number n. Write the number sentence, then find n.`,
      mode: 'fill',
      b: { k: 'eq', lines: [line, 'n = □'], hands: 'fill' },
      ans: any.length > 1 ? { any: any.map((v) => ({ fill: v })) } : { fill: any[0] },
      sit: 'letter',
      find: op,
      slips: [
        slip(
          'one-step',
          { any: any.map((v) => ({ fill: [...v.slice(0, 3), mid] })) },
          'The sentence is right! But n is the end of it, not the first step.',
        ),
        slip(
          'not-this',
          { any: any.map((v) => ({ fill: [...v.slice(0, 3), null] })) },
          'The sentence is right! Work out n again, one step at a time.',
        ),
      ],
      steps: [
        {
          say:
            op === '/'
              ? 'First some go away. Then the rest gets shared.'
              : T != null
                ? 'The price of all of them goes away from what was paid.'
                : `The groups are times. Then ${op === '+' ? 'add the others' : 'some go away'}.`,
          b: eq(full.replace(/= \d+$/, '= n')),
        },
        { say: `First ${mid}, then ${n}. So n is ${n}.`, b: { k: 'eq', lines: [full, `n = ${n}`] } },
      ],
    });
  },
});

// ---------- costs and what is left to keep ----------
def('story_profit', {
  c: ['5.NBT.B.7', '4.MD.A.2', '4.OA.A.3'],
  about: 'Run a snack stand: what comes in, what it costs, and what is left to keep.',
  args: {
    max: 'biggest amount in euros',
    cents: 'false: whole euros only',
    find: 'profit, cost (what it all costs), each (price of one) or any',
  },
  ex: [{ find: 'profit' }, { find: 'cost' }, { find: 'profit', cents: false }],
  run(r, a) {
    const c = a.cents !== false,
      m = (a.max ?? 60) * 100,
      f = a.find && a.find !== 'any' ? a.find : pick(r, ['profit', 'cost']),
      [A] = names(r, 1, true),
      T$ = (v) => (v % 100 ? moneyText(v) : `€${v / 100}`),
      [k, p, x] = until(
        r,
        () => [ri(r, 4, 20), c ? 25 * ri(r, 3, 16) : 100 * ri(r, 1, 5), c ? 25 * ri(r, 6, 80) : 100 * ri(r, 2, 30)],
        ([k, p, x]) => k * p <= m && k * p - x >= 100 && x >= 100 && (!c || p % 100 || x % 100),
      ),
      inn = k * p,
      thing = pick(r, ['cups of slime juice', 'mud cookies', 'burp balloons', 'rubber chickens', 'swamp smoothies']),
      from = pick(r, ['lemons and cups', 'sugar and slime', 'a table and a funny hat', 'paint and paper']);
    if (f === 'each') {
      return story(r, {
        ask: `${A} sells ${k} ${thing} for ${T$(inn)}. They all cost the same. How much is one?`,
        type: 'money',
        ans: moneyText(p),
        sit: 'money',
        find: 'each',
        slips: [
          slip('used-total', moneyText(inn)),
          slip('subtracted', moneyText(inn - k * 100 > 0 ? inn - k * 100 : inn + 100), 'Share the money between all of them. That is dividing.'),
          slip('point-slide', moneyText(p * 10)),
        ],
        steps: [
          { say: `Share ${T$(inn)} into ${k} equal parts.`, b: eq(`${T$(inn)} ÷ ${k} = □`) },
          { say: `One costs ${moneyText(p)}.`, b: eq(`${T$(inn)} ÷ ${k} = ${moneyText(p)}`) },
        ],
      });
    }
    if (f === 'cost') {
      const n = inn + x;
      return story(r, {
        ask: `${A} buys ${k} cups for ${T$(p)} each and a funny hat for ${T$(x)}. How much does ${A} spend?`,
        type: 'money',
        ans: moneyText(n),
        sit: 'money',
        find: 'cost',
        slips: [
          slip('one-step', moneyText(inn), 'That is just the cups. Do not forget the hat!'),
          slip('added-not-times', moneyText(p + x), `There are ${k} cups, not one.`),
          slip('forgot-ten', n > 100 ? moneyText(n - 100) : null),
        ],
        steps: [
          { say: `The cups: ${k} times ${T$(p)} is ${T$(inn)}.`, b: eq(`${k} ${X} ${T$(p)} = ${T$(inn)}`) },
          { say: `Plus the hat: ${moneyText(n)}.`, b: eq(`${T$(inn)} + ${T$(x)} = ${moneyText(n)}`) },
        ],
      });
    }
    const n = inn - x;
    return story(r, {
      ask: `${A} spends ${T$(x)} on ${from}, and then sells ${k} ${thing} for ${T$(p)} each. How much more money does ${A} have now?`,
      type: 'money',
      ans: moneyText(n),
      sit: 'money',
      find: 'profit',
      slips: [
        slip('one-step', moneyText(inn), 'That is all the money that came in. But some was spent first!'),
        slip('added', moneyText(inn + x), 'The money that was spent is gone. Take it away.'),
        slip('added-not-times', p > x ? moneyText(p - x) : null, `${A} sold ${k} of them, not one.`),
        slip('kept-ten', moneyText(n + 100)),
      ],
      steps: [
        { say: `What comes in: ${k} times ${T$(p)} is ${T$(inn)}.`, b: eq(`${k} ${X} ${T$(p)} = ${T$(inn)}`) },
        {
          say: `Take away what was spent: ${moneyText(n)} to keep.`,
          b: bar2(inn / 100, [x / 100, n / 100], ['spent', 'to keep'], { cap: `${T$(inn)} ${M} ${T$(x)} = ${moneyText(n)}` }),
        },
      ],
    });
  },
});

// ---------- two by two ----------
def('story_pairs', {
  c: ['2.OA.C.3'],
  about: 'Odd and even in a story: partners, pairs of socks, sharing between two.',
  args: {
    max: 'biggest number, up to 20',
    ask: 'left (who has no partner), pairs (how many pairs) or share (two friends get the same). Normal: any',
  },
  ex: [{ max: 20 }, { max: 20, ask: 'left' }, { max: 12, ask: 'pairs' }],
  run(r, a) {
    const k = a.ask || pick(r, ['left', 'pairs', 'share']),
      m = a.max ?? 20,
      n = k === 'left' ? ri(r, 5, m) : 2 * ri(r, 3, Math.floor(m / 2)),
      h = Math.floor(n / 2),
      odd = n % 2,
      [A, B] = names(r, 2, true),
      thing =
        k === 'left'
          ? pick(r, ['frog', 'bug', 'monster', 'bunny'])
          : k === 'pairs'
            ? pick(r, ['sock', 'frog'])
            : pick(r, ['cookie', 'gem', 'shell', 'acorn']),
      two = { k: 'array', as: 'dots', r: 2, c: h, thing };
    const pairs = { k: 'groups', g: h + odd, each: range(1, h + odd).map((i) => (i <= h ? 2 : 1)), thing, box: 'box' };
    if (k === 'left')
      return story(r, {
        ask: `${n} ${some(2, thing).slice(2)} want to dance two by two. How many have no partner?`,
        ans: odd,
        sit: 'pairs',
        find: 'left',
        slips: [
          odd
            ? slip('missed-one', 0, `${h} pairs is ${2 * h}. One more is still standing there!`)
            : slip('off-by-one', 1, `${n} makes ${h} pairs. Everybody has a partner.`),
          slip('not-this', h, `That is how many pairs there are. Is somebody left alone?`),
          odd ? null : slip('not-this', 2, 'Those two can dance together!'),
        ],
        steps: [
          { say: 'Give everybody a partner.', b: pairs },
          { say: odd ? `${h} pairs, and 1 is left alone. ${n} is odd.` : `${h} pairs, and nobody is left alone. ${n} is even.`, b: pairs },
        ],
      });
    const ask = {
      pairs:
        thing === 'sock'
          ? `${A} has ${n} socks. Two make a pair. How many pairs is that?`
          : `${n} frogs ride in tiny boats, two in every boat. How many boats is that?`,
      share: `${A} and ${B} find ${n} ${some(2, thing).slice(2)}. They both get the same number. How many does each one get?`,
    }[k];
    return story(r, {
      ask,
      ans: h,
      sit: 'pairs',
      find: k,
      slips: [
        slip('used-total', n, k === 'pairs' ? `That is all of them. Now put them two by two.` : `That is all of them. ${A} and ${B} both want some!`),
        slip('off-by-one', h + 1, `${h + 1} and ${h + 1} is ${n + 2}. That is too many.`),
        slip('off-by-one', h - 1, `${h - 1} and ${h - 1} is only ${n - 2}. There are 2 more.`),
        slip(
          'subtracted',
          n - 2,
          k === 'pairs' ? `You took 2 away. Keep going until they all sit two by two.` : `You took 2 away. We want two parts that are the same.`,
        ),
      ],
      steps: [
        { say: k === 'pairs' ? 'Put them two by two.' : 'One for you, one for me, until they are gone.', b: k === 'pairs' ? pairs : two },
        { say: `${h} and ${h} is ${n}. So it is ${h}.`, b: { ...two, cap: `${h} + ${h} = ${n}` } },
      ],
    });
  },
});

// ---------- hops of 5, 10 and 100 ----------
const HOPS = {
  5: [
    'Every hand has 5 fingers. {g} hands wave at {A}. How many fingers is that?',
    '{A} finds {g} nickels in the couch. Each one is 5 cents. How many cents is that?',
    '{A} burps 5 times on every jump. {A} jumps {g} times. How many burps is that?',
  ],
  10: [
    '{A} has {g} dimes. Each one is 10 cents. How many cents is that?',
    'Every monster has 10 toes. {g} monsters lose their socks. How many toes get cold?',
    'A pack has 10 stickers. {A} gets {g} packs. How many stickers is that?',
  ],
  100: [
    'One big box holds 100 nails. {A} carries {g} boxes. How many nails is that?',
    'The snail crawls 100 inches every night. How far does it get in {g} nights?',
    'A jar holds 100 jelly beans. {A} hides {g} jars. How many jelly beans is that?',
  ],
};
def('story_hops', {
  c: ['2.NBT.A.2', '3.OA.A.1'],
  about: 'Counting by 5s, 10s or 100s in a story: hands, dimes, big boxes. No times sign.',
  args: { step: '5, 10 or 100. Normal: any', max: 'most hops, normal 9' },
  ex: [{ step: 5 }, { step: 10 }, { step: 100 }],
  run(r, a) {
    const s = a.step || pick(r, [5, 10, 100]),
      g = ri(r, 3, a.max ?? 9),
      [A] = names(r, 1, true),
      n = g * s,
      hops = range(1, g).map((i) => [(i - 1) * s, i * s]),
      line = { k: 'line', from: 0, to: Math.max(10, g + 1) * s, step: s, label: s === 5 ? 2 : 1 };
    return story(r, {
      ask: fill(pick(r, HOPS[s]), { g, A }),
      ans: n,
      sit: 'hops',
      find: 'total',
      slips: [
        slip('next-by-one', g, `You counted ${g} of them. But every one is worth ${s}!`),
        slip('one-group-less', n - s, `You stopped one too early. There is one more ${s}!`),
        slip('step-too-far', n + s, `One ${s} too many! There are just ${g} of them.`),
        slip('added', g + s, `You put ${g} and ${s} together. Count by ${s}s, one for each.`),
      ],
      steps: [
        {
          say: `Count by ${s}s: ${range(1, 3)
            .map((i) => commas(i * s))
            .join(', ')}, and so on.`,
          b: { ...line, hops: hops.slice(0, 3) },
        },
        { say: `${g} hops of ${s} land on ${commas(n)}.`, b: { ...line, hops } },
      ],
    });
  },
});

// ---------- who has more? ----------
const WHO = [
  ['{l}. Who has the most coins?', '{n} has {v} coins', 'most'],
  ['{l}. Who has the fewest socks to wash?', '{n} has {v} dirty socks', 'fewest'],
  ['{l}. Who jumped the most?', '{n} jumped {v} times', 'most'],
  ['{l}. Who has the fewest points?', '{n} has {v} points', 'fewest'],
];
const WHO_DEC = [
  ['{l}. Who jumped the farthest?', '{n} jumped {v} meters', 'most'],
  ['{l}. Who won the race?', '{n} ran to the mud pit in {v} seconds', 'fewest'],
  ['{l}. Whose slug is the heaviest?', "{n}'s slug weighs {v} grams", 'most'],
  ['{l}. Who has the least soup?', '{n} has {v} liters of soup', 'fewest'],
];
// Three decimals that start the same. One of them has fewer digits, so counting digits does not help: 2.5 is more than 2.35.
function whoDec(r, a) {
  const E = 10 ** a.dec,
    [t, one, k] = pick(r, WHO_DEC),
    ns = names(r, 3, true),
    whole = ri(r, a.min ?? 1, a.max ?? 9),
    first = ri(r, 1, 8),
    v = until(
      r,
      () =>
        shuffle(r, [
          rnd(whole + ri(r, first * 10 + 11, first * 10 + 19) / 100, 3),
          rnd(whole + (first * (E / 10) + ri(r, 1, E / 10 - 1)) / E, 3),
          rnd(whole + (first + 1) / 10, 3),
        ]),
      (q) => new Set(q).size === 3,
    ),
    best = (k === 'most' ? Math.max : Math.min)(...v),
    w = ns[v.indexOf(best)],
    order = [...v].sort((x, y) => x - y),
    seats = ['ones', 'tenths', 'hundredths', 'thousandths'].slice(0, a.dec + 1),
    rows = v.map((q, i) => [ns[i], ...q.toFixed(a.dec).replace('.', '').padStart(seats.length, '0').slice(-seats.length).split('').map(Number)]);
  return story(r, {
    ask: fill(t, { l: v.map((q, i) => fill(one, { n: ns[i], v: String(q) })).join('. ') }),
    mode: 'pick',
    ans: w,
    sit: 'who',
    find: k,
    opts: ns.map((n, i) => ({
      v: n,
      ...(n === w
        ? {}
        : {
            why: v[i] === order[k === 'most' ? 0 : 2] ? 'wrong-way' : 'not-this',
            say: `${v[i]} for ${n}, and ${best} for ${w}. ${best} is even ${k === 'most' ? 'more' : 'less'}.`,
          }),
    })),
    steps: [
      { say: 'Give every number the same seats, with zeros at the end. Then look from the left.', b: { k: 'table', head: ['who', ...seats], rows } },
      {
        say: `Smallest to biggest: ${order.join(', ')}. So it is ${w}.`,
        b: { k: 'cards', mode: 'order', list: order.map(String), put: [0, 1, 2], ends: ['least', 'most'] },
      },
    ],
  });
}
def('story_who', {
  c: ['2.NBT.A.4', '4.NBT.A.2', '1.NBT.B.3', '4.NF.C.7', '5.NBT.A.3'],
  about: 'Three monsters, three numbers. Who has the most, or the fewest? Tap the name.',
  args: { max: 'biggest number', min: 'smallest', dec: 'most digits after the dot, 2 or 3: who jumps farthest, who is the fastest' },
  ex: [
    { max: 999, min: 100 },
    { max: 99, min: 11 },
    { max: 9, dec: 3 },
  ],
  run(r, a) {
    if (a.dec) return whoDec(r, a);
    const m = a.max ?? 999,
      lo = a.min ?? 100,
      [t, one, k] = pick(r, WHO),
      ns = names(r, 3, true),
      p = 10 ** (String(m).length - 1),
      v = until(
        r,
        () => {
          const x = ri(r, lo, m),
            top = Math.floor(x / p) * p;
          return shuffle(r, [x, ri(r, Math.max(lo, top), Math.min(m, top + p - 1)), ri(r, lo, m)]); // two of them start with the same digit
        },
        (q) => new Set(q).size === 3,
      ),
      best = (k === 'most' ? Math.max : Math.min)(...v),
      w = ns[v.indexOf(best)],
      order = [...v].sort((x, y) => x - y),
      head = [
        '',
        ...(m > 99999 ? ['hundred thousands'] : []),
        ...(m > 9999 ? ['ten thousands'] : []),
        ...(m > 999 ? ['thousands'] : []),
        ...(m > 99 ? ['hundreds'] : []),
        'tens',
        'ones',
      ],
      rows = v.map((q, i) => [
        ns[i],
        ...String(q)
          .padStart(head.length - 1, '0')
          .split('')
          .map(Number),
      ]);
    return story(r, {
      ask: fill(t, { l: v.map((q, i) => fill(one, { n: ns[i], v: q })).join('. ') }),
      mode: 'pick',
      ans: w,
      sit: 'who',
      find: k,
      opts: ns.map((n, i) => ({
        v: n,
        ...(n === w
          ? {}
          : {
              why: v[i] === order[k === 'most' ? 0 : 2] ? 'wrong-way' : 'not-this',
              say: `${n} has ${commas(v[i])}. ${w} has ${commas(best)}. That is even ${k === 'most' ? 'more' : 'fewer'}.`,
            }),
      })),
      steps: [
        {
          say: `Start with the ${head[1]}. If it is a tie, look at the ${head[2]}.`,
          b: head.length > 5 ? { k: 'eq', lines: v.map(commas) } : { k: 'table', head: head.map((h) => h || 'who'), rows }, // six seats are too wide for a table
        },
        {
          say: `Smallest to biggest: ${order.map(commas).join(', ')}. So it is ${w}.`,
          b: { k: 'cards', mode: 'order', list: order.map(commas), put: [0, 1, 2], ends: ['fewest', 'most'] },
        },
      ],
    });
  },
});

// ---------- shapes made of sticks ----------
const STICKS = { triangle: 3, square: 4, rectangle: 4, trapezoid: 4, kite: 4, pentagon: 5, hexagon: 6 };
def('story_sticks', {
  c: ['3.OA.A.3', '3.G.A.1', '2.G.A.1'],
  about: 'Shapes built from sticks: you need the number of sides to know how many sticks.',
  args: { sides: 'which shapes, a list of side numbers like [4]. Normal: 3 to 6', max: 'most shapes, normal 9' },
  ex: [{ sides: [4] }, {}],
  run(r, a) {
    const s = pick(
        r,
        Object.keys(STICKS).filter((k) => !a.sides || a.sides.includes(STICKS[k])),
      ),
      k = STICKS[s],
      g = ri(r, 3, a.max ?? 9),
      [A] = names(r, 1, true),
      n = g * k,
      l = Array(Math.min(g, 8)).fill({ s });
    return story(r, {
      ask: pick(r, [
        `${A} builds shapes out of sticks, one stick for every side. How many sticks are in ${some(g, s)}?`,
        `Every side of a ${s} is one stick. ${A} wants to build ${some(g, s)}. How many sticks does ${A} need?`,
      ]),
      ans: n,
      sit: 'sticks',
      find: 'total',
      slips: [
        slip('used-total', g, `That is how many shapes there are. Every ${s} needs ${k} sticks.`),
        slip('added-not-times', g + k, `You added ${g} and ${k}. But every one of the ${g} shapes needs ${k} sticks.`),
        slip('one-group-less', n - k, `One ${s} has no sticks yet. It needs ${k} more.`),
        slip('one-group-more', n + k, `That is enough for ${g + 1} shapes. We only build ${g}.`),
        k !== 4 && slip('not-this', g * 4, `4 sticks make a shape with 4 sides. Count the sides of a ${s}.`),
      ],
      steps: [
        { say: `How many sides does a ${s} have? Count them: ${k}.`, b: { k: 'shapes', list: [{ s }], mark: 'sides' } },
        {
          say: `${g} shapes with ${k} sticks each. ${g} times ${k} is ${n}.`,
          b: { k: 'shapes', list: l, ...(g > 8 ? {} : { cap: `${g} ${X} ${k} = ${n}` }) },
        },
      ],
    });
  },
});
