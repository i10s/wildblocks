// gen/puzzle2.js: Monster Puzzles for thinking: scales, clues, liars, fences, cubes, jugs, coins and clocks. Built backwards like in gen/puzzle.js.
import { def, puzzle, broke, EMPTY, tale, tries, grid, cellsOf, around, has, dec, ri, pick, chance, shuffle, FOES, TREATS } from './puzzle_kit.js';
import { MONSTERS, range, sum, gcd, commas, plural, some, slip, cash, spoken } from './kit.js';
import { fenceLen, onePiece, worth } from '../boards/puzzle.js';
import { frontOf, sideOf, hidden, landing } from '../boards/puzzle2.js';

const T = '×';
const friends = (r, n) =>
  shuffle(
    r,
    MONSTERS.filter((m) => m.length < 8),
  ).slice(0, n);
const orders = (n) => (n === 1 ? [[0]] : orders(n - 1).flatMap((p) => range(0, n - 1).map((i) => [...p.slice(0, i), n - 1, ...p.slice(i)])));
// Drops every clue that is not needed, so that each one that stays does some work.
function fewest(clues, cases) {
  let l = clues;
  for (const c of clues) {
    const m = l.filter((q) => q !== c);
    if (cases.filter((v) => m.every((q) => q.f(v))).length === 1) l = m;
  }
  return l;
}
// Picks clues one after the other until just one case is left.
function clueSet(r, pool, cases, most) {
  const l = [];
  let left = cases;
  for (const c of shuffle(r, pool)) {
    const m = left.filter((v) => c.f(v));
    if (!m.length || m.length === left.length) continue;
    l.push(c);
    left = m;
    if (left.length === 1) break;
  }
  if (left.length !== 1) return null;
  const f = fewest(l, cases);
  return f.length <= most && f;
}

// ---------- scales and pictures that stand for numbers ----------
const PICS = ['star', 'heart', 'apple', 'frog', 'fish', 'cookie', 'donut', 'bug', 'key', 'egg', 'button', 'pig'];
const level = (l, v) =>
  l.every((q) => {
    const w = (s) => sum(s.map((x) => (typeof x === 'number' ? x : v[x])));
    return w(q[0]) === w(q[1]);
  });
const combos = (names, max) => names.reduce((l, n) => l.flatMap((v) => range(1, max).map((k) => ({ ...v, [n]: k }))), [{}]);
def('scale_mystery', {
  about: 'Level scales with secret weights. Find out how much every shape weighs.',
  args: { n: '1, 2 or 3 secret shapes', max: 'heaviest shape', hard: 'true: no scale has just one kind of shape, compare them' },
  ex: [
    { n: 1, max: 5 },
    { n: 2, max: 6 },
    { n: 2, max: 10, hard: true },
    { n: 3, max: 9 },
    { n: 3, max: 12, hard: true },
  ],
  run(r, a) {
    const n = a.n || 2,
      max = a.max || 9,
      [A, B, C] = shuffle(r, PICS),
      names = [A, B, C].slice(0, n),
      top = max * (n > 1 ? 2 : 1);
    const { scales, v } = tries(() => {
      const x = ri(r, 1, max),
        k = ri(r, 1, Math.max(1, Math.min(9, max - 1))),
        one = pick(
          r,
          max < 7
            ? [
                [[A, k], [x + k]],
                [[A, A], [2 * x]],
              ]
            : [
                [[A, A, k], [2 * x + k]],
                [[A, A, A], [3 * x]],
                x > k
                  ? [
                      [A, A],
                      [x + k, x - k],
                    ]
                  : [[A, A], [2 * x]],
              ],
        );
      if (n === 1) return { scales: [one], v: { [A]: x } };
      const y = ri(r, 1, max),
        z = ri(r, 1, max);
      if (n === 2) {
        if (a.hard)
          return (
            x !== y && {
              scales: shuffle(r, [
                [[A, A, B], [2 * x + y]],
                [[A, B], [x + y]],
              ]),
              v: { [A]: x, [B]: y },
            }
          );
        return y !== x && { scales: [one, y > x ? [[B], [A, y - x]] : [[A, B], [x + y]]], v: { [A]: x, [B]: y } };
      }
      if (new Set([x, y, z]).size < 3) return null;
      if (a.hard)
        return (
          y === 2 * x &&
          z > x && {
            scales: shuffle(r, [
              [[A, A], [B]],
              [[B, C], [y + z]],
              [[C], [A, z - x]],
            ]),
            v: { [A]: x, [B]: y, [C]: z },
          }
        );
      return {
        scales: [one, y > x ? [[B], [A, y - x]] : [[A, B], [x + y]], z > y ? [[C], [B, z - y]] : [[B, C], [y + z]]],
        v: { [A]: x, [B]: y, [C]: z },
      };
    }, 3000);
    const b = { k: 'mix', ask: names, scales },
      told = names.map((q, i) => `${i ? 'the' : 'The'} ${q} weighs ${v[q]}`).join(', ');
    if (combos(names, Math.min(top, n === 3 ? 24 : 40)).filter((w) => level(scales, w)).length !== 1) return this.run(r, a);
    return puzzle({
      tale: tale(r, [
        '{M} sat on the scale. It is fine now, but all the numbers fell off.',
        '{A} weighs everything before eating it. Even socks.',
        'The scale is level. Not a crumb more on one side!',
        '{A} and {B} opened a shop. The price tags got eaten.',
      ]),
      ask: n === 1 ? `How much does ${/^[aeiou]/.test(A) ? 'an' : 'a'} ${A} weigh?` : 'How much does each shape weigh?',
      mode: 'fill',
      b: { ...b, hands: 'fill' },
      slips: [
        EMPTY,
        broke('scale', 'One scale would tip over. Put your numbers in: do both sides weigh the same?'),
        broke('zero', 'Nothing here weighs zero. Everything has some weight.'),
      ],
      hints:
        a.hard && n === 2
          ? [
              { say: 'Look at both scales. They are almost the same! What is different?' },
              { say: 'One scale has just one more shape. So how much heavier is it? That is the weight of that shape.' },
            ]
          : a.hard
            ? [
                {
                  say: `Look at the scale with only shapes on it. Two of these weigh as much as ${/^[aeiou]/.test(B) ? 'an' : 'a'} ${B}. So you can swap them!`,
                },
                { say: 'Swap until a scale has only one kind of shape and some numbers.' },
                { say: 'Take the same away from both sides. The scale stays level.' },
              ]
            : [
                { say: `Start with the scale that has only ${n === 1 ? 'one kind of shape' : `the ${A} on it`}.` },
                { say: 'You may take the same amount away from both sides. The scale stays level. If two of them are left, each one is half.' },
                ...(n > 1 ? [{ say: `Now you know the ${A}. Put its number in on the next scale.` }] : []),
              ],
      aha: { say: `${told}. Both sides are level, so both sides are equal. That is what the equal sign means!`, b: { ...b, is: v } },
    });
  },
});
def('snack_sums', {
  about: 'Sums with pictures for numbers. Find the number of every picture.',
  args: { n: '2 or 3 pictures', max: 'biggest secret number', ops: '"+", "+−" or "+×"', hard: 'true: no line has just one kind of picture' },
  ex: [
    { n: 2, max: 5 },
    { n: 2, max: 9, hard: true },
    { n: 3, max: 10, ops: '+−' },
    { n: 3, max: 9, ops: '+×' },
  ],
  run(r, a) {
    const n = a.n || 2,
      max = a.max || 9,
      ops = a.ops || '+',
      [A, B, C] = shuffle(r, PICS),
      names = [A, B, C].slice(0, n);
    const { sums, v } = tries(() => {
      const [x, y, z] = [ri(r, ops.includes(T) ? 2 : 1, max), ri(r, 1, max), ri(r, 1, max)],
        l = [];
      if (new Set([x, y, z].slice(0, n)).size < n) return null;
      if (a.hard) l.push(...shuffle(r, [`${A} + ${A} + ${B} = ${2 * x + y}`, `${A} + ${B} = ${x + y}`]));
      else
        l.push(
          ops.includes(T) && chance(r, 0.6)
            ? `${A} × ${A} = ${x * x}`
            : max > 6 && chance(r, 0.5)
              ? `${A} + ${A} + ${A} = ${3 * x}`
              : `${A} + ${A} = ${2 * x}`,
          ops.includes(T) ? `${A} × ${B} = ${x * y}` : ops.includes('−') && y > x ? `${B} − ${A} = ${y - x}` : `${A} + ${B} = ${x + y}`,
        );
      if (n === 3)
        l.push(
          ops.includes('−') && y > z
            ? `${B} − ${C} = ${y - z}`
            : ops.includes(T) && chance(r, 0.4)
              ? `${C} × ${B} + ${A} = ${z * y + x}`
              : `${C} + ${B} + ${B} = ${z + 2 * y}`,
        );
      return { sums: l, v: { [A]: x, [B]: y, [C]: z } };
    });
    const b = { k: 'mix', ask: names, sums },
      first = sums.find((t) => !names.slice(1).some((q) => t.includes(q)));
    return puzzle({
      tale: tale(r, [
        '{M} forgot how to write numbers, so he draws snacks.',
        'This menu is in monster language. Every picture is a number.',
        '{A} paid with pictures. The shop is not amused.',
        '{B} says numbers are boring, pictures are tasty.',
      ]),
      ask: 'Every picture is a secret number. Find them all!',
      mode: 'fill',
      b: { ...b, hands: 'fill' },
      slips: [
        EMPTY,
        broke('sum', 'One line is not true yet. Put your numbers in for the pictures and read it again.'),
        broke('zero', 'There is no zero hiding here.'),
      ],
      hints: a.hard
        ? [
            { say: 'Look at both lines together. What does one have that the other does not?' },
            { say: 'One more picture makes the answer bigger. How much bigger? That is this picture.' },
          ]
        : [
            {
              say: first?.includes(T)
                ? 'Start with the line that has the same picture two times. Which number times itself makes that?'
                : 'Start with the line that has only one kind of picture. They are all the same number.',
            },
            { say: `When you know the ${A}, put its number into the next line. What is missing there?` },
            ...(n > 2 ? [{ say: 'One line after the other. Each picture you know opens the next line.' }] : []),
          ],
      aha: {
        say: `The ${A} is ${v[A]}, the ${B} is ${v[B]}${n > 2 ? `, the ${C} is ${v[C]}` : ''}. One picture opened the next. You just did algebra!`,
        b: { ...b, is: Object.fromEntries(names.map((q) => [q, v[q]])) },
      },
    });
  },
});
def('snack_table', {
  about: 'A table of pictures with totals at the ends. Find the number of every picture.',
  args: {
    n: '2 or 3 pictures',
    size: '2 or 3 rows',
    max: 'biggest secret number',
    hide: 'how many totals are not told',
    step: 'secret numbers count by this',
  },
  ex: [
    { n: 2, size: 2, max: 5 },
    { n: 3, size: 3, max: 9 },
    { n: 3, size: 3, max: 12, hide: 2 },
  ],
  run(r, a) {
    const n = a.n || 3,
      S = a.size || 3,
      max = a.max || 9,
      names = shuffle(r, PICS).slice(0, n),
      step = a.step || 1;
    const { t, v, R, C } = tries(() => {
      const g = grid(S, S, () => pick(r, names)),
        w = Object.fromEntries(names.map((q) => [q, ri(r, 1, max) * step])),
        add = (l) => sum(l.map((q) => w[q])),
        rows = g.map(add),
        cols = range(0, S - 1).map((j) => add(g.map((l) => l[j])));
      if (new Set(g.flat()).size < n || new Set(Object.values(w)).size < n) return null;
      const lines = [...g, ...range(0, S - 1).map((j) => g.map((l) => l[j]))],
        easy = lines.filter((l) => new Set(l).size === 1).length;
      if (easy < 1 || easy > (S > 2 ? 1 : 2)) return null;
      const all = [...rows, ...cols],
        off = shuffle(
          r,
          range(0, all.length - 1).filter((i) => new Set(lines[i]).size > 1),
        ).slice(0, a.hide || 0),
        seen = all.map((x, i) => (off.includes(i) ? null : x));
      const works = combos(names, Math.max(12, max)).filter((c) =>
        lines.every((l, i) => seen[i] === null || sum(l.map((q) => c[q] * step)) === seen[i]),
      ).length;
      return works === 1 && { t: g, v: w, R: seen.slice(0, S), C: seen.slice(S) };
    }, 4000);
    const b = { k: 'mix', ask: names, table: t, sumR: R, sumC: C };
    return puzzle({
      tale: tale(r, [
        '{M} set the table. Every plate has a secret number under it.',
        'The snack shelf got price tags, but only at the ends.',
        '{A} added up all the snacks and then lost the numbers.',
      ]),
      ask: 'The numbers are the totals of each row and column. What is every picture worth?',
      mode: 'fill',
      b: { ...b, hands: 'fill' },
      slips: [
        EMPTY,
        broke('sum', 'One row or column does not make its total. Put your numbers in and add it up.'),
        broke('zero', 'Every picture is worth at least 1.'),
      ],
      hints: [
        { say: 'Look for a row or a column where all the pictures are the same. Share the total fairly.' },
        { say: 'Now look for a line with only one picture you do not know yet.' },
        { say: 'Take away what you know. What is left belongs to the other picture.' },
      ],
      aha: {
        say: `${names.map((q) => `The ${q} is ${v[q]}`).join('. ')}. The line with only one kind of picture was the way in!`,
        b: { ...b, is: v },
      },
    });
  },
});

// ---------- number cards ----------
const apply = (o, x, y) => (o === '+' ? x + y : o === T ? x * y : o === '−' ? (x >= y ? x - y : null) : y && Number.isInteger(x / y) ? x / y : null);
def('make_target', {
  about: 'Use every number card once, with the signs you like, and hit the target.',
  args: {
    cards: '3 or 4 number cards',
    max: 'biggest card',
    ops: 'signs, like "+−" or "+−×÷"',
    goal: 'a fixed target, like 24',
    top: 'biggest target',
  },
  ex: [
    { cards: 3, max: 9, ops: '+−', top: 15 },
    { cards: 3, max: 9, ops: '+−×', top: 60 },
    { cards: 4, max: 9, ops: '+−×', goal: 24 },
    { cards: 4, max: 12, ops: '+−×÷', top: 100 },
  ],
  run(r, a) {
    const n = a.cards || 3,
      ops = [...(a.ops || '+−')];
    const { nums, goal, say, told } = tries(() => {
      const l = range(1, n).map(() => ri(r, 1, a.max || 9));
      let c = l.map((v) => ({ v, t: String(v) }));
      const signs = [],
        log = [];
      while (c.length > 1) {
        const [x, y, ...rest] = shuffle(r, c),
          o = pick(r, ops),
          v = apply(o, x.v, y.v);
        if (v === null || (o !== '+' && o !== '−' && (y.v === 1 || x.v === 1))) return null;
        signs.push(o);
        log.push(`${x.v} ${o} ${y.v} is ${v}`);
        c = [{ v, t: `${/ /.test(x.t) ? `(${x.t})` : x.t} ${o} ${/ /.test(y.t) ? `(${y.t})` : y.t}` }, ...rest];
      }
      const g = c[0].v;
      return (
        (a.goal ? g === a.goal : g > 0 && g <= (a.top || 50) && !l.includes(g)) &&
        signs.some((s) => s !== '+') &&
        new Set(l).size > n - 2 &&
        g !== sum(l) && { nums: l, goal: g, say: c[0].t, told: log }
      );
    }, 20000);
    const b = { k: 'target', nums, goal, ops };
    return puzzle({
      tale: tale(r, [
        '{M} is only happy with exactly one number. Not one crumb more.',
        'Throw the cards into the soup and stir. What comes out?',
        '{A} bets three socks that nobody can make this number.',
        'Every card must go into the pot. {A} hates leftovers.',
      ]),
      ask: `Make ${goal}. Use every card one time.`,
      how: `Make ${goal}. Use every card one time. Tap a card, a sign, and another card.`,
      b: { ...b, hands: 'melt' },
      slips: [
        broke('left', 'There are still cards left. Every card has to go in!'),
        broke('goal', `That is not ${goal} yet. Use the arrow to go back and try another way.`),
      ],
      hints: ops.includes(T)
        ? [
            { say: `Think of times facts close to ${goal}. Can two of your cards make one of them?` },
            { say: `Go backwards: pick one card for the very last step. What would you need just before it to land on ${goal}?` },
            { say: 'Two small cards can melt into one useful number first.' },
          ]
        : [
            { say: 'What do you get when you add them all? Too much? Then one card has to be taken away.' },
            { say: `Go backwards from ${goal}. Which card could be the last one, and is it plus or minus?` },
          ],
      aha: {
        say: `One way: ${told.map(spoken).join('. Then ')}. Maybe you found another one. Every way that works is right!`,
        b: { k: 'target', nums, goal, ops, hist: [[{ v: goal, t: say }]] },
      },
    });
  },
});
const evalSide = (l) => {
  let s = 0,
    p = null,
    sign = 1,
    o = null;
  for (const w of l)
    if (w === '+' || w === '−') {
      s += sign * p;
      p = null;
      sign = w === '+' ? 1 : -1;
    } else if (w === T) o = T;
    else {
      p = o ? p * worth(w) : worth(w);
      o = null;
    }
  return s + sign * p;
};
// Every way to lay the cards (as places in the list) that keeps the rule.
function layings(t, cards, best) {
  const n = t.split('□').length - 1,
    out = [];
  let top = null;
  const go = (l) => {
    if (l.length === n) {
      let i = 0;
      const w = t.replace(/□/g, () => cards[l[i++]]).split(' ');
      if (w.some((q) => /^0\d|\/0/.test(q))) return;
      if (best) {
        const v = evalSide(w);
        if (v < 0) return;
        if (top === null || (best === 'big' ? v > top + 1e-9 : v < top - 1e-9)) {
          top = v;
          out.length = 0;
        }
        if (Math.abs(v - top) < 1e-9) out.push(l);
        return;
      }
      const e = w.findIndex((q) => '=<>'.includes(q)),
        x = evalSide(w.slice(0, e)),
        y = evalSide(w.slice(e + 1));
      if (w[e] === '=' ? Math.abs(x - y) < 1e-9 : w[e] === '<' ? x < y - 1e-9 : x > y + 1e-9) out.push(l);
      return;
    }
    cards.forEach((_, i) => {
      if (!l.includes(i)) go([...l, i]);
    });
  };
  go([]);
  return { l: out, top: top === null ? null : dec(top) };
}
def('digit_cards', {
  about: 'Digit cards and a number sentence with empty boxes. Make it true, or make it as big or as small as can be.',
  args: {
    t: 'the sentence, boxes are □: "□ + □ = □", "□□ + □", "□/□ = □/□"',
    cards: 'how many cards',
    max: 'biggest digit',
    best: '"big" or "small" when there is no = sign',
  },
  ex: [
    { t: '□ + □ = □', cards: 4, max: 6 },
    { t: '□ + □ = □ + □', cards: 5, max: 9 },
    { t: '□□ + □□', cards: 4, max: 9, best: 'big' },
    { t: '□□ × □', cards: 3, max: 9, best: 'big' },
    { t: '□/□ = □/□', cards: 5, max: 9 },
    { t: '□□ − □□', cards: 4, max: 9, best: 'small' },
  ],
  run(r, a) {
    const t = a.t || '□ + □ = □',
      n = a.cards || 4,
      max = a.max || 9,
      many = t.split('□').length - 1;
    const { cards, all, top } = tries(() => {
      const c = shuffle(r, range(1, max))
          .slice(0, n)
          .sort((x, y) => x - y),
        w = layings(t, c, a.best);
      return (
        w.l.length &&
        (a.best || w.l.length <= (many > 3 ? 8 : 4)) &&
        (!/\//.test(t) || a.best || w.l.some((q) => c[q[0]] !== c[q[2]])) && { cards: c, all: w.l, top: w.top }
      );
    }, 3000);
    const put = pick(r, all),
      b = { k: 'slots', t, cards, ...(a.best ? { best: top } : {}) },
      two = /□□/.test(t),
      frac = /\//.test(t);
    let i = 0;
    const done = t.replace(/□/g, () => cards[put[i++]]);
    return puzzle({
      tale: tale(r, [
        'The digits fell out of the sentence. {A} swept them into a pile.',
        '{M} shakes the box and all the digits fall out. Plop!',
        '{A} found some digit cards in a {T} sandwich.',
        'These digits want to sit down. But where?',
      ]),
      ask: a.best
        ? `Lay the cards. Make the ${a.best === 'big' ? 'biggest' : 'smallest'} answer you can!`
        : `Lay the cards so that it is true.${n > many ? ' Not every card is needed.' : ''}`,
      b: { ...b, hands: 'cards' },
      slips: [
        EMPTY,
        broke('sum', 'It is not true yet. Work out each side. Which side is too big?'),
        broke(
          'best',
          `That works, but there is an even ${a.best === 'big' ? 'bigger' : 'smaller'} one. Which digit is worth the most where it sits?`,
        ),
        broke('zero', 'A number does not start with zero.'),
        broke('minus', 'The first number is too small. You cannot take that much away!'),
      ],
      hints: a.best
        ? [
            {
              say: two ? 'A digit in the tens is worth ten times as much. Which digits do you want there?' : 'Which boxes make the most difference?',
            },
            {
              say: /−/.test(t)
                ? a.best === 'big'
                  ? 'Start with a big number and take away a small one.'
                  : 'The two numbers should be as close together as they can be.'
                : /×/.test(t)
                  ? 'Try the biggest digit in both places. Work out both answers and compare.'
                  : `Put the ${a.best === 'big' ? 'biggest' : 'smallest'} digits in the tens, then the others in the ones.`,
            },
          ]
        : frac
          ? [
              { say: 'Make one easy fraction first, like one half. Then look for another name for it.' },
              {
                say: 'Two fractions are the same when top and bottom are both multiplied by the same number.',
                b: {
                  k: 'fbar',
                  bars: [
                    { n: 1, d: 3 },
                    { n: 2, d: 6 },
                  ],
                  dash: true,
                },
              },
            ]
          : [
              {
                say: /= □$/.test(t)
                  ? 'The answer is the biggest number here. Try your big cards there.'
                  : 'Both sides must be the same. Put a big card with a small one on each side.',
              },
              { say: 'Try one card and see what the others must be. No luck? Swap two cards.' },
            ],
      aha: {
        say: a.best
          ? `${spoken(done)} makes ${commas(top)}. You cannot do better with these cards. ${two ? 'Big places first, that is the trick!' : ''}`.trim()
          : `One way is ${spoken(done)}. ${all.length > 1 ? 'Any other true one is just as good!' : 'It is the only one there is!'}`,
        b: { ...b, put },
      },
    });
  },
});

// ---------- fields, pens and fair cuts ----------
function fields(r, R, C, max) {
  const used = grid(R, C, () => false),
    out = [];
  for (const [i, j] of cellsOf(R, C)) {
    if (used[i][j]) continue;
    const fit = [];
    for (let h = 1; i + h <= R; h++)
      for (let w = 1; j + w <= C; w++)
        if (h * w > 1 && h * w <= max && range(0, h - 1).every((x) => range(0, w - 1).every((y) => !used[i + x][j + y]))) fit.push([h, w]);
    if (!fit.length) return null;
    const [h, w] = pick(r, fit);
    range(0, h - 1).forEach((x) =>
      range(0, w - 1).forEach((y) => {
        used[i + x][j + y] = true;
      }),
    );
    out.push([i, j, h, w]);
  }
  return out;
}
// In how many ways can the field be cut so that every piece has one number, and that number is its size?
export function cuts(R, C, nums, max = 2) {
  const used = grid(R, C, () => false);
  let k = 0;
  const go = () => {
    if (k >= max) return;
    const c = cellsOf(R, C).find(([i, j]) => !used[i][j]);
    if (!c) {
      k++;
      return;
    }
    const [i, j] = c;
    for (let h = 1; i + h <= R; h++)
      for (let w = 1; j + w <= C; w++) {
        const l = range(0, h * w - 1).map((q) => [i + Math.floor(q / w), j + (q % w)]),
          n = nums.filter((q) => has(l, q));
        if (l.some(([x, y]) => used[x][y]) || n.length !== 1 || n[0][2] !== h * w) continue;
        l.forEach(([x, y]) => {
          used[x][y] = true;
        });
        go();
        l.forEach(([x, y]) => {
          used[x][y] = false;
        });
      }
  };
  go();
  return k;
}
def('fence_farm', {
  about: 'Cut the field into rectangles. Each has just one number, and the number says how many squares are inside.',
  args: { r: 'rows, 3 to 6', c: 'columns, 3 to 7', max: 'biggest field' },
  ex: [
    { r: 3, c: 4, max: 6 },
    { r: 4, c: 5, max: 8 },
    { r: 5, c: 6, max: 12 },
    { r: 6, c: 7, max: 12 },
  ],
  run(r, a) {
    const R = a.r || 4,
      C = a.c || 5,
      { boxes, nums } = tries(() => {
        const f = fields(r, R, C, a.max || 8);
        if (!f || f.length < 3) return null;
        const n = f.map(([i, j, h, w]) => [i + ri(r, 0, h - 1), j + ri(r, 0, w - 1), h * w]);
        return cuts(R, C, n) === 1 && { boxes: f, nums: n };
      }, 5000);
    const b = { k: 'fence', r: R, c: C, nums },
      big = boxes.slice().sort((x, y) => y[2] * y[3] - x[2] * x[3])[0];
    return puzzle({
      tale: tale(r, [
        'Farmer {A} has very grumpy sheep. Every herd wants its own fence.',
        '{M} plants {T}. Every garden must be a perfect rectangle.',
        '{A} builds fences for pet snails. They are not fast, but they are sneaky.',
      ]),
      ask: 'Draw fences. Each rectangle has one number, and that is how many squares it has.',
      b: { ...b, hands: 'draw' },
      slips: [
        broke('left', 'Some squares are not in any fence yet. Every square belongs to somebody!'),
        broke('count', 'One fence has no number, or two of them. Every fence needs exactly one.'),
        broke('size', 'One fence is the wrong size. Count rows times columns inside. Does it match its number?'),
      ],
      hints: [
        { say: 'Start with a number that sits in a corner, or a big number. It has only a few ways to fit.' },
        {
          say: 'Which rectangles can a number make? 6 can be 1 row of 6, or 2 rows of 3.',
          b: {
            k: 'fence',
            r: 3,
            c: 6,
            nums: [
              [0, 2, 6],
              [2, 1, 6],
            ],
            boxes: [
              [0, 0, 1, 6],
              [1, 0, 2, 3],
            ],
          },
        },
        { say: 'Look at a lonely square. Which number can reach it?' },
      ],
      aha: {
        say: `All squares are fenced in. The big one has ${big[2]} ${plural('row', big[2])} of ${big[3]}, and that is ${big[2] * big[3]} squares. Rows times columns!`,
        b: { ...b, boxes },
      },
    });
  },
});
function blob(r, n, R, C) {
  const l = [pick(r, cellsOf(R, C))];
  while (l.length < n)
    l.push(
      pick(
        r,
        l.flatMap((c) => around(c, R, C)).filter((c) => !has(l, c)),
      ),
    );
  return l;
}
def('paint_pen', {
  about: 'Paint a pen: so many squares inside, and so much fence around it.',
  args: { min: 'fewest squares, normal 4', max: 'most squares, up to 12', tight: 'true: the fence is as short as it can be' },
  ex: [
    { min: 3, max: 5 },
    { min: 5, max: 8 },
    { min: 6, max: 12, tight: true },
  ],
  run(r, a) {
    const R = 4,
      C = 6,
      n = ri(r, a.min || 4, a.max || 8),
      least = 2 * Math.ceil(2 * Math.sqrt(n)),
      most = 2 * n + 2,
      l = tries(() => {
        const q = blob(r, n, R, C),
          f = fenceLen(q);
        return (a.tight ? f === least : n < 6 || (f > least && f < most)) && q;
      }, 6000),
      per = fenceLen(l),
      b = { k: 'paint', w: C, h: R, want: { area: n, per } };
    return puzzle({
      tale: tale(r, [
        '{A} has a pet dragon, and it needs a pen. Fence is expensive!',
        'The chickens want room to dance, and {A} has just this much fence.',
        '{M} needs a pen to nap in. He snores like {N}.',
      ]),
      ask: `Paint one pen with ${n} squares inside and exactly ${per} steps of fence around it.`,
      b: { ...b, hands: 'paint' },
      slips: [
        broke('area', `Count the painted squares. It must be ${n}.`),
        broke('pieces', 'The pen is in two pieces. The dragon can only live in one!'),
        broke('per', `The inside is right, but the fence is not ${per}. Move a square: poking out makes more fence, tucked in makes less.`),
        EMPTY,
      ],
      hints: [
        { say: 'Paint the squares first. Then walk around the edge with your finger and count the steps.' },
        {
          say: 'Too much fence? Tuck a square into a corner. Too little? Let one stick out.',
          b: {
            k: 'paint',
            w: 6,
            h: 3,
            want: { area: 4, per: 8 },
            on: [
              [0, 0],
              [0, 1],
              [1, 0],
              [1, 1],
            ],
            cap: '4 squares, only 8 steps of fence',
          },
        },
        { say: 'A long thin pen has a long fence. A chubby pen has a short one.' },
      ],
      aha: {
        say: `${n} squares inside and ${per} steps around. The same squares can have a short fence or a long one. Inside and edge are two different things!`,
        b: { ...b, on: l },
      },
    });
  },
});
const TURNS = range(0, 7).map((k) => ([i, j]) => {
  for (let t = 0; t < k % 4; t++) [i, j] = [j, -i];
  return k > 3 ? [i, -j] : [i, j];
});
const home = (l) => {
  const a = Math.min(...l.map((c) => c[0])),
    b = Math.min(...l.map((c) => c[1]));
  return l.map(([i, j]) => [i - a, j - b]);
};
def('fair_cut', {
  about: 'Cut the land into two pieces with exactly the same size and shape. Paint one of them.',
  args: { size: 'squares in one piece, 2 to 8', box: 'true: the land is a whole rectangle' },
  ex: [{ size: 3 }, { size: 4 }, { size: 6 }, { size: 6, box: true }],
  run(r, a) {
    const n = a.size || 4,
      { land, half } = tries(() => {
        const p = home(blob(r, n, 4, 4)),
          q = home(p.map(pick(r, TURNS))),
          di = ri(r, -3, 4),
          dj = ri(r, -4, 5),
          q2 = q.map(([i, j]) => [i + di, j + dj]);
        if (q2.some((c) => has(p, c)) || !onePiece([...p, ...q2])) return null;
        const all = home([...p, ...q2]),
          H = Math.max(...all.map((c) => c[0])) + 1,
          W = Math.max(...all.map((c) => c[1])) + 1;
        if (H > 5 || W > 7 || W < 2 || H < 2 || (H * W === 2 * n) !== !!a.box) return null;
        return { land: all, half: all.slice(0, n) };
      }, 20000);
    const b = { k: 'paint', w: Math.max(2, ...land.map((c) => c[1] + 1)), h: Math.max(2, ...land.map((c) => c[0] + 1)), land, want: { twins: true } };
    return puzzle({
      tale: tale(r, [
        '{A} and {B} share a cake. If the pieces are not twins, there will be yelling.',
        'Two monsters, one carpet. Cut it fair, or {M} will burp on it.',
        '{A} wants to share this land with {B}. Same size, same shape!',
      ]),
      ask: 'Paint half of it, so that both pieces have the same size and shape.',
      how: 'Cut it into two twins. Paint one of them. Both pieces must have the same size and the same shape. Turning and flipping is fine.',
      b: { ...b, hands: 'paint' },
      slips: [
        broke('size', 'One piece is bigger than the other. Not fair! Count the squares in both.'),
        broke('shape', 'Same size, good! But the shapes are not twins yet. If you turn one, does it fit on the other?'),
        broke('pieces', 'Each piece has to hang together. Nobody wants a cake in crumbs.'),
        EMPTY,
      ],
      hints: [
        { say: 'Count all the squares. How many does each piece get?' },
        { say: 'Start at one end and paint. The other end has to look just the same, maybe turned around.' },
        { say: 'Look for a square that sticks out. Its twin sticks out on the other piece.' },
      ],
      aha: { say: `${n} squares each, and the same shape. One is just turned or flipped. That is a fair half!`, b: { ...b, on: half } },
    });
  },
});

// ---------- cubes ----------
const hills = (r, R, C, top) => {
  const g = grid(R, C, () => 0);
  for (const [i, j] of cellsOf(R, C))
    g[i][j] = ri(r, i === R - 1 && j === C - 1 ? 0 : 1, Math.min(i ? g[i - 1][j] : top, j ? g[i][j - 1] : top)) || 0;
  return g;
};
def('cube_count', {
  about: 'How many cubes are in the picture? Do not forget the ones that hide.',
  args: { r: 'rows, 2 or 3', c: 'columns, 2 to 4', top: 'highest tower, 2 to 4', max: 'most cubes in all' },
  ex: [
    { r: 2, c: 2, top: 2 },
    { r: 2, c: 3, top: 3 },
    { r: 3, c: 3, top: 4 },
  ],
  run(r, a) {
    const R = a.r || 2,
      C = a.c || 2,
      p = tries(() => {
        const g = hills(r, R, C, a.top || 2);
        return (
          Math.max(...g.flat()) === (a.top || 2) &&
          new Set(g.flat()).size > 1 &&
          g[0][0] > 1 &&
          g[1][0] > 0 &&
          g[0][1] > 0 &&
          sum(g.flat()) <= (a.max || 99) &&
          g
        );
      }),
      h = (i, j) => p[i]?.[j] || 0,
      n = sum(p.flat());
    const seen = sum(p.flatMap((l, i) => l.map((v, j) => range(0, v - 1).filter((z) => z === v - 1 || h(i + 1, j) <= z || h(i, j + 1) <= z).length))),
      tops = p.flat().filter(Boolean).length,
      layer = p.flat().filter((v) => v > 0).length;
    return puzzle({
      tale: tale(r, [
        '{A} built a castle for a very small king. Some blocks are hiding!',
        '{M} stacked his boxes of {T}. How many did he buy?',
        'The cat sat on the blocks. Now nobody knows how many there are.',
      ]),
      ask: 'How many cubes are there? Some are hiding!',
      how: 'How many cubes are there? Some hide under the others. Nothing floats in the air.',
      mode: 'num',
      ans: n,
      b: { k: 'stack', plan: p, top: a.top || 2 },
      slips: [
        seen !== n &&
          slip('puzzle-hide', seen, 'You counted the ones you can see. But something has to hold up the high ones! Who is hiding under there?'),
        slip('puzzle-tops', tops, 'You counted one for every tower. How tall is each tower?'),
      ],
      hints: [
        { say: 'Count tower by tower. How many cubes are stacked in each one?' },
        {
          say: 'Or count floor by floor: the bottom floor first, then the next one up.',
          b: { k: 'stack', plan: p.map((l) => l.map((v) => Math.min(v, 1))), top: a.top || 2, cap: 'Only the bottom floor' },
        },
      ],
      aha: {
        say: `${layer} on the bottom floor, and ${n - layer} above it. That is ${some(n, 'cube')}. ${n - seen ? `${n - seen} ${n - seen === 1 ? 'was' : 'were'} hiding!` : 'Nobody could hide from you!'}`,
        b: { k: 'stack', plan: p, top: a.top || 2, nums: true },
      },
    });
  },
});
def('cube_views', {
  about: 'Build towers of cubes that look right from the front and from the side.',
  args: { r: 'rows, 2 or 3', c: 'columns, 2 or 3', top: 'highest tower, 2 or 3', few: 'true: use as few cubes as you can' },
  ex: [
    { r: 2, c: 2, top: 2 },
    { r: 2, c: 3, top: 3 },
    { r: 3, c: 3, top: 3 },
    { r: 3, c: 3, top: 3, few: true },
  ],
  run(r, a) {
    const R = a.r || 2,
      C = a.c || 2,
      top = a.top || 2,
      g = tries(() => {
        const q = grid(R, C, () => ri(r, 0, top));
        return Math.max(...q.flat()) === top && Math.min(...frontOf(q), ...sideOf(q)) > 0 && new Set(frontOf(q)).size > 1 && q;
      }),
      front = frontOf(g),
      side = sideOf(g),
      rows = side.slice().reverse();
    // the fewest cubes: give each height once, shared by a row and a column when both want it
    const least = range(1, top).reduce((n, h) => n + h * Math.max(front.filter((v) => v === h).length, side.filter((v) => v === h).length), 0);
    const build = () => {
      const q = grid(R, C, () => 0),
        use = {};
      front.forEach((v, j) => {
        const i = rows.findIndex((w, k) => w === v && !use[k]);
        if (i >= 0) {
          use[i] = 1;
          q[i][j] = v;
        } else q[rows.findIndex((w) => w >= v)][j] = v;
      });
      rows.forEach((v, i) => {
        if (Math.max(...q[i]) < v) {
          const j = front.findIndex((w) => w >= v);
          q[i][j] = Math.max(q[i][j], v);
        }
      });
      return q;
    };
    const lean = build(),
      plan = a.few ? lean : g,
      n = a.few ? least : sum(g.flat());
    if (a.few && sum(lean.flat()) !== least) return this.run(r, a);
    return puzzle({
      tale: tale(r, [
        '{A} saw this castle from the front, {B} saw it from the side. Can you build it?',
        'The architect burped, and the plan flew away. Only two shadows are left.',
        '{M} only remembers how his house looks from two sides.',
      ]),
      ask: `Build it with ${n} cubes. It must look right from the front and from the side.`,
      how: `Build it with exactly ${n} cubes. It must look right from the front and from the side. Tap a square to put a cube there.`,
      b: { k: 'stack', plan: grid(R, C, () => 0), front, side, n, top, hands: 'stack' },
      slips: [
        broke('front', 'It does not look right from the front yet. In each column, only the tallest tower shows.'),
        broke('side', 'The front is right! Now walk to the side. In each row, only the tallest tower shows.'),
        broke('count', `Both sides are right! But you need exactly ${n} cubes. Add or take some away where nobody can see it.`),
      ],
      hints: [
        { say: 'From the front you see one height for each column. That is the tallest tower in it.' },
        { say: 'Start with the tallest tower. It must stand where the front and the side both want it.' },
        { say: 'Short towers can hide behind tall ones. Use that to get the number of cubes right.' },
      ],
      aha: {
        say: `${n} cubes, and both shadows fit. A shadow only shows the tallest tower, so there can be more than one way.`,
        b: { k: 'stack', plan, front, side, n, top, nums: true },
      },
    });
  },
});
def('shape_count', {
  about: 'How many squares, rectangles or triangles hide in the picture, big and small?',
  args: {
    as: 'squares, rects or fan (triangles)',
    r: 'rows (fan: lines across), or a list to pick from',
    c: 'columns (fan: parts of the bottom), or a list to pick from',
  },
  ex: [
    { as: 'squares', r: 2, c: 2 },
    { as: 'rects', r: 1, c: 3 },
    { as: 'squares', r: 3, c: 3 },
    { as: 'fan', r: 1, c: 3 },
    { as: 'fan', r: 2, c: 3 },
    { as: 'rects', r: 2, c: 3 },
  ],
  run(r, a) {
    const as = a.as || 'squares',
      one = (v) => (Array.isArray(v) ? pick(r, v) : v || 2),
      size = [one(a.r), one(a.c)],
      [R, C] = as !== 'fan' && chance(r, 0.5) ? size.reverse() : size,
      s = { k: 'figs', as, r: R, c: C },
      all = hidden(s),
      sizes = [...new Set(all.map((q) => q.size))].sort((x, y) => x - y),
      word = { squares: 'square', rects: 'rectangle', fan: 'triangle' }[as],
      count = (k) => all.filter((q) => q.size === k).length,
      small = count(1);
    return puzzle({
      tale: tale(r, [
        '{A} says there are only the little ones. {A} is wrong!',
        '{M} looked at this picture until he got the hiccups.',
        'Most people miss some. Not you!',
        '{A} drew a window. How many shapes can you see in it?',
      ]),
      ask: `How many ${word}s can you find? Big ones count too!`,
      mode: 'num',
      ans: all.length,
      b: s,
      slips: [
        slip('puzzle-small', small, `You found the ${small} small ones. Now look for bigger ones made of small ones!`),
        slip('puzzle-one', small + 1, 'The small ones and the biggest one, great! What about the ones in between?'),
        slip('off-by-one', all.length - 1, 'So close, just one is still hiding!'),
      ],
      hints: [
        { say: 'Start with the smallest ones. Count them and keep that number.' },
        {
          say: `Now look for ${word}s made of ${as === 'squares' ? '4 small ones, two by two' : '2 small ones'}. They can overlap!`,
          b: { ...s, size: as === 'squares' ? Math.min(2, sizes.at(-1)) : sizes[1] || 1 },
        },
        ...(sizes.length > 2 ? [{ say: 'Keep going, size by size, up to the biggest one. Then add up all your numbers.' }] : []),
      ],
      aha: {
        say: `${sizes.map(count).join(' and ')} make ${all.length}. Going size by size, nobody gets forgotten!`,
        b: { ...s, size: sizes.at(-1) },
      },
    });
  },
});
def('frame_fold', {
  about: 'A ten frame with a trick: dots under a blanket, or paper that is folded in the middle.',
  args: {
    how: 'blanket (find the hidden dots), down or over (fold it)',
    two: 'fold: true asks for boxes with two dots',
    cols: 'boxes in a row, normal 5',
    rows: 'rows, normal 2',
  },
  ex: [{ how: 'blanket' }, { how: 'down' }, { how: 'down', two: true }, { how: 'over', cols: 10 }, { how: 'blanket', rows: 4 }],
  run(r, a) {
    const rows = a.rows || 2,
      cols = a.cols || 5,
      how = a.how || 'blanket',
      N = rows * cols,
      who = tale(r, ['{A}']);
    if (how === 'blanket') {
      const { dots, cover, hid } = tries(() => {
          const d = shuffle(r, range(0, N - 1))
              .slice(0, ri(r, Math.ceil(N * 0.4), N - 1))
              .sort((x, y) => x - y),
            j = ri(r, 2, 3),
            c = range(0, N - 1).filter((q) => q % cols >= cols - j),
            h = d.filter((q) => c.includes(q)).length;
          return h > 0 && h < c.length && d.length - h > 1 && { dots: d, cover: c, hid: h };
        }),
        seen = dots.length - hid,
        b = { k: 'flap', rows, cols, dots, how, cover, note: `${dots.length} dots in all` };
      return puzzle({
        tale: tale(r, [
          '{A} pulled the blanket over some dots. They are taking a nap.',
          '{M} hides snacks under his blanket. We all know it.',
          'Shhh! Some dots are asleep under the blanket.',
        ]),
        ask: `There are ${dots.length} dots in all. How many are under the blanket?`,
        mode: 'num',
        ans: hid,
        b,
        slips: [
          slip('puzzle-seen', seen, 'Those are the ones you can see. We want the sleepy ones!'),
          slip('puzzle-boxes', cover.length, 'That is how many boxes are covered. But some of them are empty.'),
          slip('off-by-one', hid - 1, 'So close, just one off!'),
          slip('off-by-one', hid + 1, 'So close, just one off!'),
        ],
        hints: [
          { say: 'How many dots can you see? Count them first.' },
          { say: `Now count on from there until you get to ${dots.length}. Use one finger for each.` },
        ],
        aha: { say: `${seen} you can see, and ${hid} more make ${dots.length}. The blanket cannot fool you!`, b: { ...b, open: true } },
      });
    }
    const dots = tries(() => {
        const d = shuffle(r, range(0, N - 1))
            .slice(0, ri(r, Math.ceil(N * 0.35), Math.ceil(N * 0.65)))
            .sort((x, y) => x - y),
          l = landing({ rows, cols, dots: d, how }).map((q) => q.join()),
          u = new Set(l).size;
        return u < d.length && u > 1 && d.length - u < u && d;
      }),
      l = landing({ rows, cols, dots, how }).map((q) => q.join()),
      full = new Set(l).size,
      both = dots.length - full,
      ans = a.two ? both : full,
      b = { k: 'flap', rows, cols, dots, how };
    return puzzle({
      tale: tale(r, [
        'This paper is so thin that you can see right through it.',
        `${who} folds everything. Napkins, socks, and now this.`,
        'Fold it in your head. No scissors, no glue, no burps!',
      ]),
      ask: a.two ? 'Fold it on the red line. How many boxes get two dots?' : 'Fold it on the red line. How many boxes have a dot then?',
      how: a.two
        ? 'Fold the paper on the red line. You can see through it. How many boxes have two dots, one on top of the other?'
        : 'Fold the paper on the red line. You can see through it. How many boxes have a dot then?',
      mode: 'num',
      ans,
      b,
      slips: [
        slip('puzzle-all', dots.length, 'Those are all the dots. But some land right on top of each other!'),
        slip(
          'puzzle-other',
          a.two ? full : both,
          a.two
            ? 'Those are the boxes with any dot. We want the ones with two.'
            : 'Those are the boxes with two dots. Count the ones with one dot too.',
        ),
        slip('off-by-one', ans + 1, 'So close, just one off! Check box by box.'),
      ],
      hints: [
        {
          say: `Which box lands on which? ${how === 'down' ? 'The box on top comes down right on the one below it.' : 'The last box on the right lands on the first box on the left.'}`,
        },
        { say: 'Go box by box on the part that stays. Is there a dot here, or does one land here?' },
      ],
      aha: {
        say:
          `${dots.length} dots, but ${both} ${both === 1 ? 'lands' : 'land'} on another one. So ${full} ${full === 1 ? 'box has' : 'boxes have'} a dot` +
          `${a.two ? `, and ${both} ${both === 1 ? 'has' : 'have'} two` : ''}.`,
        b: { ...b, open: true },
      },
    });
  },
});

// ---------- clues ----------
const ORD = ['1st', '2nd', '3rd', '4th'];
const RACE = [
  { more: 'taller', less: 'shorter', most: 'the tallest', least: 'the shortest', head: 'Put them in order. 1st is the tallest.' },
  { more: 'faster', less: 'slower', most: 'the fastest', least: 'the slowest', head: 'Who came in 1st, who came next? 1st is the fastest.' },
  { more: 'heavier', less: 'lighter', most: 'the heaviest', least: 'the lightest', head: 'Put them in order. 1st is the heaviest.' },
  { more: 'louder', less: 'quieter', most: 'the loudest', least: 'the quietest', head: 'Whose burp was the loudest? That one is 1st.' },
];
const clueList = (l) => l.map((c) => c.t);
const listen = (l) => l.map((c, i) => `Clue ${i + 1}. ${c.t}`).join(' ');
const done = (p) => p.map((v) => p.map((_, j) => (j === v ? 1 : 2)));
def('line_up', {
  about: 'Who is the tallest, the fastest, the loudest? Put the monsters in order with the clues.',
  args: { n: '3 or 4 monsters', kind: '0 tall, 1 fast, 2 heavy, 3 loud' },
  ex: [{ n: 3 }, { n: 3, kind: 0 }, { n: 4 }],
  run(r, a) {
    const n = a.n || 3,
      who = friends(r, n),
      K = RACE[a.kind ?? ri(r, 0, 3)],
      all = orders(n),
      p = pick(r, all),
      pool = [];
    who.forEach((x, i) => {
      who.forEach((y, j) => {
        if (p[i] < p[j])
          pool.push(
            chance(r, 0.5)
              ? { t: `${x} is ${K.more} than ${y}.`, f: (q) => q[i] < q[j] }
              : { t: `${y} is ${K.less} than ${x}.`, f: (q) => q[i] < q[j] },
          );
      });
      if (p[i] !== 0) pool.push({ t: `${x} is not ${K.most}.`, f: (q) => q[i] !== 0 });
      if (p[i] !== n - 1) pool.push({ t: `${x} is not ${K.least}.`, f: (q) => q[i] !== n - 1 });
    });
    const clues = tries(() => {
        const l = clueSet(r, pool, all, n);
        return l && l.length >= 2 && l;
      }),
      b = { k: 'logic', who, what: ORD.slice(0, n), clues: clueList(clues) },
      order = who.slice().sort((x, y) => p[who.indexOf(x)] - p[who.indexOf(y)]);
    return puzzle({
      tale: tale(r, [
        'The monsters want a photo, but nobody knows where to stand.',
        '{M} wants them in a line. A tidy line!',
        'The judge fell asleep. Now it is your job to find out.',
      ]),
      ask: K.head,
      how: `${K.head} ${listen(clues)}`,
      b: { ...b, hands: 'mark' },
      ans: { pick: p },
      slips: [slip('puzzle-clue', { pick: who.map(() => null) }, 'Read one clue after the other. Tap once for no, twice for yes.')],
      hints: [
        { say: 'Read the first clue. Who can not be 1st? Cross it out.' },
        { say: `Every monster that is ${K.less} than somebody cannot be 1st. Who is left for the top?` },
        { say: 'When only one box is left in a row or a column, that is a yes.' },
      ],
      aha: { say: `${order.join(', then ')}. Each clue crossed something out, until only one line was left.`, b: { ...b, put: [done(p)] } },
    });
  },
});
const HAVE = [
  { list: ['hat', 'sock', 'key', 'book', 'balloon', 'crayon'], own: 'has', no: 'does not have' },
  { list: ['cookie', 'apple', 'donut', 'banana', 'pizza', 'carrot'], own: 'ate', no: 'did not eat' },
  { list: ['cat', 'dog', 'pig', 'frog', 'mouse', 'fish'], own: 'has', no: 'does not have' },
];
const PIE = {
  verb: 'ate',
  did: 'eat',
  unit: (v) => `${v} of the pie`,
  more: 'ate more pie than',
  twice: 'ate twice as much pie as',
  ask: 'how much pie did each one eat',
};
const MANY = [
  {
    verb: 'burped',
    did: 'burp',
    unit: (v) => `${v} ${v === 1 ? 'time' : 'times'}`,
    more: 'burped more often than',
    twice: 'burped twice as often as',
    ask: 'how often did each one burp',
  },
  {
    verb: 'jumped',
    did: 'jump',
    unit: (v) => `${v} ${v === 1 ? 'time' : 'times'}`,
    more: 'jumped more often than',
    twice: 'jumped twice as often as',
    ask: 'how often did each one jump',
  },
  {
    verb: 'found',
    did: 'find',
    unit: (v) => some(v, 'coin'),
    more: 'found more coins than',
    twice: 'found twice as many coins as',
    ask: 'how many coins did each one find',
  },
];
def('who_has', {
  about: 'Three or four monsters, three or four things, and a few clues. Who has what?',
  args: {
    n: '3 or 4 monsters',
    two: 'true: also find out who has which number',
    nums: 'the numbers, a list as long as n. Fractions as text, then it is about pie',
    easy: 'true: one clue tells a yes',
  },
  ex: [
    { n: 3, easy: true },
    { n: 3 },
    { n: 4 },
    { n: 3, two: true },
    { n: 3, two: true, nums: [4, 8, 16] },
    { n: 4, two: true, nums: [6, 12, 18, 24] },
    { n: 3, two: true, nums: ['1/6', '1/3', '1/2'] },
  ],
  run(r, a) {
    const n = a.n || 3,
      who = friends(r, n),
      H = typeof a.nums?.[0] === 'string' ? HAVE[0] : pick(r, HAVE),
      size = (v) => worth(v),
      what = shuffle(r, H.list).slice(0, n),
      nums = a.nums || range(1, n),
      Q = typeof nums[0] === 'string' ? PIE : pick(r, MANY),
      P = orders(n),
      p = pick(r, P),
      q = pick(r, P),
      cases = a.two ? P.flatMap((x) => P.map((y) => [x, y])) : P.map((x) => [x, null]),
      pool = [],
      at = (x, j) => x.indexOf(j);
    who.forEach((x, i) =>
      what.forEach((t, j) => {
        if (p[i] === j) {
          if (a.easy) pool.push({ t: `${x} ${H.own} the ${t}.`, f: ([u]) => u[i] === j, yes: true });
        } else pool.push({ t: `${x} ${H.no} the ${t}.`, f: ([u]) => u[i] !== j });
        if (i !== at(p, j)) {
          const [y, z] = shuffle(r, [i, at(p, j)]);
          pool.push({ t: `${who[y]} or ${who[z]} ${H.own} the ${t}.`, f: ([u]) => at(u, j) === y || at(u, j) === z });
        }
      }),
    );
    if (a.two) {
      what.forEach((t, j) => {
        const m = q[at(p, j)];
        pool.push({ t: `The one who ${H.own} the ${t} ${Q.verb} ${Q.unit(nums[m])}.`, f: ([u, v]) => v[at(u, j)] === m });
      });
      who.forEach((x, i) => {
        who.forEach((y, j) => {
          if (size(nums[q[i]]) > size(nums[q[j]])) {
            pool.push({ t: `${x} ${Q.more} ${y}.`, f: ([, v]) => size(nums[v[i]]) > size(nums[v[j]]) });
            if (Math.abs(size(nums[q[i]]) - 2 * size(nums[q[j]])) < 1e-9)
              pool.push({ t: `${x} ${Q.twice} ${y}.`, f: ([, v]) => Math.abs(size(nums[v[i]]) - 2 * size(nums[v[j]])) < 1e-9 });
          }
        });
        const no = pick(
          r,
          range(0, n - 1).filter((k) => k !== q[i]),
        );
        pool.push({ t: `${x} did not ${Q.did} ${Q.unit(nums[no])}.`, f: ([, v]) => v[i] !== no });
      });
    }
    const clues = tries(() => {
        const l = clueSet(r, pool, cases, a.two ? 5 : n);
        return l && l.length >= 2 && (!a.easy || l.filter((c) => c.yes).length === 1) && l;
      }, 3000),
      b = { k: 'logic', who, what, ...(a.two ? { more: nums.map(String) } : {}), clues: clueList(clues) };
    return puzzle({
      tale: tale(r, [
        'Everybody talks at the same time. Can you find out who has what?',
        'Detective, we need you! And please bring {T}.',
        '{M} mixed everything up again. Sort it out!',
        'The lost and found box is a mess today.',
      ]),
      ask: a.two ? `Who ${H.own} what, and ${Q.ask}?` : `Who ${H.own} what? Use the clues.`,
      how: `${a.two ? `Who ${H.own} what, and ${Q.ask}?` : `Who ${H.own} what?`} ${listen(clues)}`,
      b: { ...b, hands: 'mark' },
      ans: { pick: p, ...(a.two ? { pick2: q } : {}) },
      slips: [slip('puzzle-clue', { pick: who.map(() => null) }, 'Take one clue at a time. Tap once for no, twice for yes.')],
      hints: [
        {
          say: a.easy
            ? 'One clue tells you a yes. Tap that box two times. Then nobody else can have it.'
            : clues.some((c) => / not /.test(c.t))
              ? 'Look for a clue that says not. Cross that box out right away.'
              : 'A clue with two names is good for crossing out: it can be nobody else!',
        },
        { say: 'When only one box is left in a row or a column, it must be a yes.' },
        {
          say: a.two
            ? 'Some clues talk about both tables. Use what you know in one to cross out in the other.'
            : 'Every yes crosses out the rest of its row and its column. Then read the clues again.',
        },
      ],
      aha: {
        say: `${who.map((x, i) => `${x} ${H.own} the ${what[p[i]]}${a.two ? ` and ${Q.verb} ${Q.unit(nums[q[i]])}` : ''}`).join('. ')}. Case closed!`,
        b: { ...b, put: [done(p), ...(a.two ? [done(q)] : [])] },
      },
    });
  },
});
def('who_did_it', {
  about: 'Somebody did it, and somebody is lying. Read what they say and find the one.',
  args: { n: '3 or 4 monsters', lie: '"thief": only the one who did it lies. "one": only one of them tells the truth' },
  ex: [
    { n: 3, lie: 'thief' },
    { n: 4, lie: 'thief' },
    { n: 3, lie: 'one' },
    { n: 4, lie: 'one' },
  ],
  run(r, a) {
    const n = a.n || 3,
      who = friends(r, n),
      thief = (a.lie || 'thief') === 'thief',
      snack = pick(r, TREATS),
      ids = range(0, n - 1);
    const fair = (l, c) => (thief ? l.every((s, i) => s.f(c) === (i !== c)) : l.filter((s) => s.f(c)).length === 1);
    const { l, c } = tries(() => {
      const s = ids.map((i) => {
          const j = pick(
              r,
              ids.filter((x) => x !== i),
            ),
            k = pick(
              r,
              ids.filter((x) => x !== i && x !== j),
            );
          return pick(r, [
            { t: 'I did not do it!', f: (x) => x !== i },
            { t: `${who[j]} did it!`, f: (x) => x === j },
            { t: `It was not ${who[j]}.`, f: (x) => x !== j },
            { t: `It was ${who[j]} or ${who[k]}.`, f: (x) => x === j || x === k },
          ]);
        }),
        ok = ids.filter((x) => fair(s, x));
      return ok.length === 1 && new Set(s.map((x) => x.t)).size === n && s.filter((x) => /^I did/.test(x.t)).length < 2 && { l: s, c: ok[0] };
    }, 4000);
    const b = { k: 'clues', list: l.map((s, i) => ({ who: who[i], t: s.t })) },
      rule = thief ? 'Only the one who did it is lying.' : 'Only one of them tells the truth.';
    return puzzle({
      tale: pick(r, [
        `Somebody ate all the ${snack}!`,
        `Who burped on the cake? ${pick(r, FOES)} is very sad.`,
        'Somebody drew a mustache on the class photo!',
        'Who put a frog in the teapot?',
      ]),
      ask: `Who did it? ${rule}`,
      how: `${rule} ${l.map((s, i) => `${who[i]} says: ${s.t}`).join(' ')} Who did it?`,
      b: { ...b, hands: 'pick' },
      ans: { on: c },
      slips: ids
        .filter((i) => i !== c)
        .map((i) => {
          const wrong = l.filter((s, j) => (thief ? s.f(i) !== (j !== i) : s.f(i))).length;
          return slip(
            'puzzle-who' + i,
            { on: i },
            thief
              ? `If ${who[i]} did it, only ${who[i]} may be lying. Read them all again. Does it fit?`
              : `If ${who[i]} did it, then ${wrong ? wrong : 'none'} of them ${wrong === 1 ? 'tells' : 'tell'} the truth. It has to be just one.`,
          );
        }),
      hints: [
        { say: `Pretend it was ${who[0]}. Read every sign. Who is telling the truth, and who is lying?` },
        { say: `${thief ? 'Only the one who did it may lie. ' : 'Just one sign may be true. '}Does that fit? If not, pretend it was the next one.` },
      ],
      aha: {
        say: `It was ${who[c]}! ${thief ? `Then ${who[c]} is lying and all the others tell the truth.` : `Then only ${who[l.findIndex((s) => s.f(c))]} tells the truth.`} With anybody else it does not fit.`,
        b: { ...b, on: c },
      },
    });
  },
});

// ---------- secret numbers ----------
const digits = (v) => [...String(v)].map(Number);
// True things to say about the number n. g is the grade: which words he knows already.
function facts(r, n, lo, hi, g) {
  const l = [],
    add = (t, f) => l.push({ t, f }),
    d = digits(n),
    span = Math.max(2, Math.round((hi - lo) / 5));
  const up = n + ri(r, 1, span),
    down = Math.max(0, n - ri(r, 1, span));
  add(`I am less than ${up}.`, (v) => v < up);
  if (n > down) add(`I am more than ${down}.`, (v) => v > down);
  if (g < 3 && hi < 100) {
    const other = tries(() => {
        const o = ri(r, lo, hi);
        return o !== n && [o, n].sort((x, y) => x - y);
      }),
      a = Math.max(lo, n - ri(r, 1, 3)) - 1,
      b = n + ri(r, 1, 3);
    add(`I am ${other[0]} or ${other[1]}.`, (v) => other.includes(v));
    add(`I am not ${other.find((v) => v !== n)}.`, (v) => v !== other.find((o) => o !== n));
    if (a >= lo) add(`I am between ${a} and ${b}.`, (v) => v > a && v < b);
  }
  if (g >= 1 && n > 9 && hi < 1000) {
    const s = sum(d);
    add(`My digits together make ${s}.`, (v) => sum(digits(v)) === s);
  }
  if (g >= 1 && n > 9 && hi < 100) {
    add(`I have ${some(d[0], 'ten')}.`, (v) => Math.floor(v / 10) === d[0]);
    add(`I have ${some(d[1], 'one')}.`, (v) => v % 10 === d[1]);
    if (d[0] !== d[1])
      add(
        `My ${d[0] > d[1] ? 'tens' : 'ones'} digit is the bigger one.`,
        (v) => v > 9 && (d[0] > d[1] ? digits(v)[0] > digits(v)[1] : digits(v)[0] < digits(v)[1]),
      );
    else add('Both my digits are the same.', (v) => v > 9 && digits(v)[0] === digits(v)[1]);
  }
  if (g >= 2) add(n % 2 ? 'I am odd.' : 'I am even.', (v) => v % 2 === n % 2);
  if (g >= 2) for (const k of [5, 10]) if (n % k === 0) add(`You say me when you count by ${k}s.`, (v) => v % k === 0);
  if (g >= 3)
    for (const k of [3, 4, 6, 7, 8, 9])
      if (n % k === 0) add(g > 3 ? `I am a multiple of ${k}.` : `You say me when you count by ${k}s.`, (v) => v % k === 0);
  if (g >= 3 && hi <= 100) {
    const t = Math.floor((n + 5) / 10) * 10;
    add(`I round to ${t}.`, (v) => Math.floor((v + 5) / 10) * 10 === t);
  }
  if (g >= 4 && hi <= 100) {
    const pr = (v) => v > 1 && range(2, Math.floor(Math.sqrt(v))).every((k) => v % k);
    if (pr(n)) add('I am a prime number.', pr);
    for (const k of [24, 36, 48, 60]) if (k % n === 0) add(`I am a factor of ${k}.`, (v) => k % v === 0);
  }
  if (hi >= 100) {
    ['hundreds', 'tens', 'ones'].forEach((w, i) => add(`My ${w} digit is ${d[i]}.`, (v) => digits(v)[i] === d[i]));
    [
      [0, 1],
      [0, 2],
      [1, 2],
    ].forEach(([i, j]) => {
      const W = ['hundreds', 'tens', 'ones'];
      if (d[i] === 2 * d[j] && d[j]) add(`My ${W[i]} digit is two times my ${W[j]} digit.`, (v) => digits(v)[i] === 2 * digits(v)[j]);
      if (d[j] > d[i]) {
        const k = d[j] - d[i];
        add(`My ${W[j]} digit is ${k} more than my ${W[i]} digit.`, (v) => digits(v)[j] - digits(v)[i] === k);
      }
    });
  }
  return l;
}
def('who_am_i', {
  about: 'A secret number gives clues. Cross out what it cannot be.',
  args: {
    max: 'biggest number, 10 to 60. Up to 999 he types it',
    min: 'smallest number',
    g: 'grade, for the words in the clues, 0 to 5',
    most: 'most clues, normal 3',
  },
  ex: [
    { max: 10, g: 0 },
    { max: 30, g: 1 },
    { max: 50, g: 2 },
    { max: 60, g: 3 },
    { max: 60, g: 4 },
    { max: 999, min: 100, g: 4, most: 4 },
  ],
  run(r, a) {
    const hi = a.max || 50,
      lo = a.min ?? (a.g ? 1 : 0),
      all = range(lo, hi),
      type = all.length > 60;
    const { n, l } = tries(() => {
      const v = pick(r, all),
        pool = facts(r, v, lo, hi, a.g ?? 2).filter((c) => all.filter(c.f).length > 1),
        s = clueSet(r, pool, all, a.most || 3);
      return s && s.length >= 2 && { n: v, l: s };
    }, 6000);
    const b = { k: 'clues', list: clueList(l), ...(type ? {} : { from: lo, to: hi }) };
    return puzzle({
      tale: tale(r, [
        'A number hides behind the curtain. Its toes stick out.',
        '{A} thinks of a number and giggles.',
        'Knock knock! Who is there? A number, and it has a bad cold.',
        '{M} swallowed a number. It keeps talking from inside his belly.',
      ]),
      ask: type ? 'Which number am I?' : 'Which number am I? Put a ring around it.',
      how: `${listen(l)} Which number am I?${type ? '' : ' Tap once to cross out, tap twice for a ring.'}`,
      ...(type ? { mode: 'num', ans: n, b } : { b: { ...b, hands: 'ring' }, ans: { ring: n } }),
      slips: type
        ? [slip('puzzle-clue', [...String(n)].reverse().join('') * 1, 'Right digits, but they sit in the wrong seats. Check the clues again.')]
        : [slip('puzzle-none', { ring: null }, 'Tap a number two times to put a ring around it.')],
      hints: [
        {
          say: type
            ? 'Make three little boxes, one for each digit. Which clue fills one right away?'
            : `Take one clue at a time. Cross out every number that does not fit clue 1.`,
        },
        {
          say: `${type ? 'Now use that digit in the other clues.' : 'Then do the same with the next clue. Only the ones that are left can still be it.'}`,
        },
        { say: type ? 'Check your number with every single clue.' : 'Two or three left? Read all the clues again for each of them.' },
      ],
      aha: {
        say: `It is ${commas(n)}! ${l.length} clues, and only one number fits ${l.length === 2 ? 'both' : 'them all'}.`,
        b: type ? { ...b, cap: commas(n) } : { ...b, out: all.filter((v) => v !== n), ring: n },
      },
    });
  },
});
def('blip_lies', {
  about: 'A secret number, four clues, and exactly one of them is a fib. Find the number.',
  args: { max: 'biggest number, 10 to 50', g: 'grade, for the words in the clues, 0 to 5', clues: '3 or 4 clues' },
  ex: [
    { max: 10, g: 0, clues: 3 },
    { max: 20, g: 1, clues: 3 },
    { max: 30, g: 2 },
    { max: 50, g: 3 },
    { max: 50, g: 4 },
  ],
  run(r, a) {
    const hi = a.max || 30,
      all = range(1, hi),
      k = a.clues || 4,
      { n, l } = tries(() => {
        const v = pick(r, all),
          w = pick(r, all),
          pool = shuffle(r, facts(r, v, 1, hi, a.g ?? 2)),
          fib = pick(
            r,
            facts(r, w, 1, hi, a.g ?? 2).filter((c) => !c.f(v)),
          ),
          s = fib && shuffle(r, [...pool.slice(0, k - 1), fib]);
        if (!s || s.length < k || new Set(s.map((c) => c.t)).size < k) return null;
        const fits = all.filter((x) => s.filter((c) => !c.f(x)).length === 1);
        return fits.length === 1 && s.every((c) => all.filter(c.f).length > 1) && { n: v, l: s };
      }, 9000);
    const lie = l.findIndex((c) => !c.f(n)),
      b = { k: 'clues', list: clueList(l), from: 1, to: hi };
    return puzzle({
      tale: tale(r, [
        'Blip has a secret number. He giggles, because one of his clues is a fib!',
        'Blip can never tell the truth for long. One fib always slips out.',
        'Blip crossed his fingers behind his back. One clue is not true!',
      ]),
      ask: 'One clue is a fib! Put a ring around the secret number.',
      how: `Exactly one of these clues is a fib. ${listen(l)} Which number is it?`,
      b: { ...b, hands: 'ring' },
      ans: { ring: n },
      slips: [slip('puzzle-none', { ring: null }, 'Tap a number two times to put a ring around it.')],
      hints: [
        { say: 'Look for two clues that cannot both be true. Then the fib is one of those two, and all the others are true!' },
        { say: 'Use the clues you can trust to cross out numbers.' },
        { say: 'Take a number that is left. How many clues are false for it? It has to be exactly one.' },
      ],
      aha: {
        say: `It is ${n}. Clue ${lie + 1} was the fib, and all the others fit. Nice try, Blip!`,
        b: { ...b, out: all.filter((v) => v !== n), ring: n },
      },
    });
  },
});
def('share_riddle', {
  about: 'How many are there? In groups of one size some are left over, in groups of another size none are.',
  args: { max: 'most things, 12 to 60', groups: 'group sizes to use, a list', clues: '2 or 3 clues' },
  ex: [
    { max: 12, groups: [2, 5], clues: 2 },
    { max: 24, groups: [3, 4, 5], clues: 2 },
    { max: 50, groups: [4, 5, 6, 7], clues: 2 },
  ],
  run(r, a) {
    const hi = a.max || 24,
      all = range(1, hi),
      what = pick(r, ['cookie', 'marble', 'sock', 'gem', 'donut']),
      { n, l } = tries(() => {
        const v = ri(r, 5, hi),
          g = shuffle(r, a.groups || [2, 3, 4, 5]).slice(0, a.clues || 2),
          low = v - ri(r, 2, Math.ceil(hi / 3)),
          s = g.map((k) => ({
            t: v % k ? `In groups of ${k}, ${v % k} ${v % k === 1 ? 'is' : 'are'} left over.` : `In groups of ${k}, nothing is left over.`,
            f: (x) => x % k === v % k,
          }));
        if (low > 1) s.push({ t: `There are more than ${low}.`, f: (x) => x > low });
        return all.filter((x) => s.every((c) => c.f(x))).length === 1 && s.every((c) => all.filter(c.f).length > 1) && { n: v, l: s };
      }, 5000);
    const b = { k: 'clues', list: clueList(l), from: 1, to: hi },
      g = l.filter((c) => /groups/.test(c.t)).map((c) => +/\d+/.exec(c.t)[0]);
    return puzzle({
      tale: tale(r, [
        `{A} has a bag of ${plural(what)}, but will not say how many.`,
        `{M} sorts his ${plural(what)} into groups, again and again. He is a little strange.`,
        `Nobody wants to count all the ${plural(what)}. But we have clues!`,
      ]),
      ask: `How many ${plural(what)} are there? Ring the number.`,
      how: `${listen(l)} There are not more than ${hi}. How many ${plural(what)} are there?`,
      b: { ...b, hands: 'ring' },
      ans: { ring: n },
      slips: [slip('puzzle-none', { ring: null }, 'Tap a number two times to put a ring around it.')],
      hints: [
        { say: `Which numbers make groups of ${g[0]} just like clue 1 says? Say them one by one and cross out all the others.` },
        { say: `Now look only at the numbers that are left. Which ones fit the next clue?` },
        { say: `Left over means a little more than a full number of groups. Count by ${g[0]}s, then add the extra ones.` },
      ],
      aha: {
        say: `There are ${n}. ${g.map((k) => `${some(Math.floor(n / k), 'group')} of ${k}${n % k ? ` and ${n % k} left over` : ''}`).join('. Or ')}. Only ${n} does both!`,
        b: { ...b, out: all.filter((v) => v !== n), ring: n },
      },
    });
  },
});
def('suspect', {
  about: 'Which one is it? The clues tell the kind, the color and the size.',
  args: { n: 'how many to choose from, 4 to 8', clues: '2 or 3 clues' },
  ex: [
    { n: 4, clues: 2 },
    { n: 6, clues: 3 },
    { n: 8, clues: 3 },
  ],
  run(r, a) {
    const n = a.n || 6,
      kinds = shuffle(r, ['hat', 'sock', 'balloon', 'button', 'star', 'fish', 'monster']).slice(0, n > 5 ? 3 : 2),
      cols = shuffle(r, ['red', 'blue', 'green', 'yellow', 'pink']).slice(0, n > 5 ? 3 : 2);
    const { list, i, l } = tries(() => {
      const q = [];
      let k = 0;
      while (q.length < n && k++ < 200) {
        const c = { t: pick(r, kinds), c: pick(r, cols), size: pick(r, ['big', 'small']) };
        if (!q.some((x) => x.t === c.t && x.c === c.c && x.size === c.size)) q.push(c);
      }
      const at = ri(r, 0, n - 1),
        w = q[at],
        pool = [
          { t: `It is ${w.c}.`, f: (x) => x.c === w.c },
          { t: `It is ${w.size}.`, f: (x) => x.size === w.size },
          { t: `It is a ${w.t}.`, f: (x) => x.t === w.t },
        ];
      for (const t of kinds) if (t !== w.t) pool.push({ t: `It is not a ${t}.`, f: (x) => x.t !== t });
      for (const c of cols) if (c !== w.c) pool.push({ t: `It is not ${c}.`, f: (x) => x.c !== c });
      const s = clueSet(r, pool, q, a.clues || 3);
      return s && s.length === (a.clues || 3) && { list: q, i: at, l: s };
    }, 4000);
    const b = { k: 'bins', list },
      it = list[i];
    return puzzle({
      tale: tale(r, [
        '{A} lost something. What was it again?',
        'Detective, quick! {M} took something from the shelf.',
        'One of these belongs to {A}. The others belong to a goat.',
      ]),
      ask: `${clueList(l).join(' ')} Which one?`,
      how: `${clueList(l).join(' ')} Which one is it?`,
      mode: 'mark',
      b: { ...b, hands: 'pick' },
      ans: { on: [i] },
      slips: list.map((x, j) => {
        const no = l.find((c) => !c.f(x));
        return j !== i && slip('puzzle-pick' + j, { on: [j] }, `That is the ${x.size} ${x.c} ${x.t}. But the clue says: ${no.t}`);
      }),
      hints: [
        { say: 'Take the first clue. Put your finger on every one that fits.' },
        { say: 'Now the next clue. Which of those still fit? Take the other fingers away.' },
      ],
      aha: { say: `It is the ${it.size} ${it.c} ${it.t}! Only that one fits all the clues.`, b: { ...b, on: [i] } },
    });
  },
});

// ---------- machines ----------
const OPS = { '+': (v, k) => v + k, '−': (v, k) => v - k, '×': (v, k) => v * k, '÷': (v, k) => v / k };
const undo = { '+': '−', '−': '+', '×': '÷', '÷': '×' },
  says = { '+': 'adds', '−': 'takes away', '×': 'multiplies by', '÷': 'divides by' };
const oneOp = (r, a, o) =>
  a.tens && (o === T || o === '÷')
    ? [o, pick(r, [10, 100, 1000])]
    : [o, dec(ri(r, o === T || o === '÷' ? 2 : 1, o === T || o === '÷' ? a.times || 5 : a.by || 9) * (o === T || o === '÷' ? 1 : a.step || 1))];
def('burp_machine', {
  about: 'A machine changes every number with the same secret rule. Guess the rule.',
  args: {
    ops: 'signs it may use, like "+−" or "×+"',
    two: 'true: the rule has two steps',
    max: 'biggest number that goes in',
    by: 'biggest number to add or take away',
    times: 'biggest number to multiply by',
    step: 'count in tens (10), in tenths (0.1)',
    back: 'true: one number that went in is missing too',
  },
  ex: [
    { ops: '+', max: 5, by: 3 },
    { ops: '+−', max: 20 },
    { ops: '×', max: 10, back: true },
    { ops: '×+', two: true, max: 9 },
    { ops: '+−', max: 30, step: 0.1, back: true },
  ],
  run(r, a) {
    const ops = [...(a.ops || '+−')],
      step = a.step || 1,
      { rule, rows } = tries(() => {
        const l = a.two
            ? [
                oneOp(
                  r,
                  a,
                  pick(
                    r,
                    ops.filter((o) => o === T || o === '÷'),
                  ),
                ),
                oneOp(
                  r,
                  a,
                  pick(
                    r,
                    ops.filter((o) => o === '+' || o === '−'),
                  ),
                ),
              ]
            : [oneOp(r, a, pick(r, ops))],
          ins = shuffle(r, range(1, a.max || 10))
            .slice(0, 5)
            .map((v) => dec(v * step)),
          out = ins.map((v) => dec(l.reduce((x, [o, k]) => OPS[o](x, k), v)));
        return (
          out.every((v) => v >= 0 && (step < 1 || Number.isInteger(v))) &&
          (!a.two || new Set(ins.slice(0, 3)).size === 3) && { rule: l, rows: ins.map((v, i) => [v, out[i]]) }
        );
      }, 4000);
    const seen = rows.map(([x, y], i) => (i < 3 ? [x, y] : i === 4 && a.back ? [null, y] : [x, null])),
      b = { k: 'table', head: ['goes in', 'comes out'] },
      fill = seen.slice(3).map((q, i) => (q[0] === null ? rows[3 + i][0] : rows[3 + i][1])),
      words = rule.map(([o, k]) => `${says[o]} ${k}`).join(', then ');
    return puzzle({
      tale: tale(r, [
        '{A} built a machine out of a toaster and {T}. Numbers go in, burps come out.',
        '{M} eats a number and spits out another one. Always the same trick!',
        'This machine rattles, burps, and out comes a new number.',
        '{A} feeds numbers to the machine. Nobody knows what it does.',
      ]),
      ask: 'Every number gets the same secret rule. Fill in the missing ones.',
      mode: 'fill',
      b: { ...b, rows: seen, hands: 'fill' },
      ans: { fill },
      slips: [slip('puzzle-half', { fill: [fill[0]] }, 'The first one is right! Now use the same rule for the other one.')],
      hints: [
        {
          say: a.two
            ? 'Try one times rule first. How far off are you? Is it always off by the same amount?'
            : 'Look at one line. How do you get from the first number to the second?',
        },
        { say: 'Check your idea with the next line. If it does not work for all of them, it is not the rule.' },
        ...(a.back ? [{ say: 'One line is backwards: you know what came out. Do the opposite to find what went in.' }] : []),
      ],
      aha: {
        say: `The machine ${words}. It works for every line, so that is the rule!`,
        b: {
          ...b,
          rows,
          hi: [
            [3, 1],
            [4, a.back ? 0 : 1],
          ],
        },
      },
    });
  },
});
def('undo_machine', {
  about: 'We know what came out of the machines. What went in? Work backwards.',
  args: {
    ops: 'signs of the machines from left to right, like "+×"',
    max: 'biggest number that goes in',
    by: 'biggest number to add or take away',
    times: 'biggest number to multiply by',
    tens: 'true: multiply and divide only by 10, 100 and 1000',
    step: 'count in tens (10), in tenths (0.1)',
  },
  ex: [
    { ops: '×÷', tens: true, max: 90, step: 0.1 },
    { ops: '+', max: 5, by: 4 },
    { ops: '++', max: 9 },
    { ops: '+−', max: 20 },
    { ops: '×+', max: 9 },
    { ops: '+×−', max: 9 },
    { ops: '×−÷', max: 12 },
  ],
  run(r, a) {
    const ops = [...(a.ops || '+−')],
      { l, v } = tries(() => {
        const m = ops.map((o) => oneOp(r, a, o)),
          q = [dec(ri(r, 1, a.max || 9) * (a.step || 1))];
        m.forEach(([o, k]) => q.push(dec(OPS[o](q.at(-1), k))));
        return q.every((x) => x >= 0 && ((a.step || 1) < 1 || Number.isInteger(x))) && q.at(-1) !== q[0] && { l: m, v: q };
      }, 4000);
    const b = { k: 'chain', ops: l.map(([o, k]) => `${o} ${k}`) },
      end = v.at(-1),
      last = l.at(-1);
    return puzzle({
      tale: tale(r, [
        'A number went through the machines. What was it before all the burping?',
        '{M} walked in as one number and rolled out as another.',
        '{A} forgot the first number. Can we rewind?',
        'Rewind, rewind! {A} runs through the machines backwards.',
      ]),
      ask: `${commas(end)} came out. What went in?`,
      mode: 'fill',
      b: { ...b, vals: v.map((x, i) => (i === v.length - 1 ? x : null)), hands: 'fill' },
      slips: [EMPTY, broke('step', 'One machine does not fit yet. Start at your first number and run through all the machines again.')],
      hints: [
        { say: 'Start at the end, not at the beginning! What was the number just before the last machine?' },
        { say: `To go back, do the opposite. The last machine ${says[last[0]]} ${last[1]}. The opposite ${says[undo[last[0]]]} ${last[1]}.` },
        { say: 'One machine at a time, back to the start. Then run forward to check.' },
      ],
      aha: {
        say: `${v[0]} went in. Going back, plus becomes minus${/[×÷]/.test(ops.join('')) ? ' and times becomes divide' : ''}. That is how you undo things!`,
        b: { ...b, vals: v, back: true },
      },
    });
  },
});

// ---------- coins, clocks, maps, jugs ----------
const COIN = { p: 1, c2: 2, n: 5, d: 10, q: 20, h: 50 },
  CNAME = { p: '1-cent coin', c2: '2-cent coin', n: '5-cent coin', d: '10-cent coin', q: '20-cent coin', h: '50-cent coin' },
  CMANY = { p: '1-cent coins', c2: '2-cent coins', n: '5-cent coins', d: '10-cent coins', q: '20-cent coins', h: '50-cent coins' };
// Every way to take so many coins that are worth so much.
export function coinWays(kinds, cents, count) {
  if (!kinds.length) return cents || count ? [] : [{}];
  const [k, ...rest] = kinds;
  return range(0, Math.min(count, Math.floor(cents / COIN[k]))).flatMap((n) =>
    coinWays(rest, cents - n * COIN[k], count - n).map((w) => ({ ...w, [k]: n })),
  );
}
const coinWords = (w) => {
  const l = Object.entries(w)
    .filter(([, n]) => n)
    .sort((x, y) => COIN[y[0]] - COIN[x[0]])
    .map(([k, n]) => `${n} ${n === 1 ? CNAME[k] : CMANY[k]}`);
  return l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l.at(-1)}` : l[0];
};
def('coin_trick', {
  about: 'Pay an exact price with an exact number of coins, or with the fewest coins.',
  args: {
    kinds: 'coins he may use: p n d q',
    min: 'fewest coins',
    max: 'most coins',
    top: 'highest price in cents',
    few: 'true: use as few coins as you can',
  },
  ex: [
    { kinds: 'pn', min: 2, max: 5, top: 20 },
    { kinds: 'pnd', min: 3, max: 6, top: 50 },
    { kinds: 'pndq', min: 4, max: 8, top: 99 },
    { kinds: 'pndq', few: true, top: 99 },
  ],
  run(r, a) {
    const kinds = [...(a.kinds || 'pnd')].sort((x, y) => COIN[y] - COIN[x]),
      top = a.top || 50,
      { cents, n, w } = tries(() => {
        if (a.few) {
          const c = ri(r, 11, top),
            k = range(1, 12).find((m) => coinWays(kinds, c, m).length),
            l = coinWays(kinds, c, k);
          return k > 2 && k < 9 && l.length === 1 && { cents: c, n: k, w: l[0] };
        }
        const mine = Object.fromEntries(kinds.map((k) => [k, ri(r, 0, Math.max(3, Math.ceil((a.max || 6) / 2)))])),
          k = sum(Object.values(mine)),
          c = sum(kinds.map((x) => mine[x] * COIN[x]));
        return (
          k >= (a.min || 3) &&
          k <= (a.max || 6) &&
          c <= top &&
          Object.values(mine).filter(Boolean).length > 1 &&
          coinWays(kinds, c, k).length === 1 && { cents: c, n: k, w: mine }
        );
      }, 6000);
    const b = { k: 'coins', tray: kinds, val: true },
      price = cash(cents);
    return puzzle({
      tale: tale(r, [
        '{M} sells {T}. He only takes exact coins, and he counts them two times.',
        'The snack machine is picky today. It burps if you put in the wrong coins.',
        '{A} has a tiny pocket. Only so many coins fit in.',
        '{A} wants to buy a used balloon.',
      ]),
      ask: a.few ? `Pay ${price} with as few coins as you can.` : `Pay ${price} with exactly ${n} coins.`,
      b: { ...b, hands: 'pay' },
      ans: { cents, count: n },
      slips: [
        slip(
          'puzzle-count',
          { cents },
          a.few
            ? 'The money is right! But you can do it with fewer coins. What could you trade?'
            : `The money is right, but not the number of coins. Trade some to get ${n}.`,
        ),
        slip('puzzle-cents', { count: n }, `${n} coins, good! But they do not make ${price}. Which coin could you swap?`),
      ],
      hints: a.few
        ? [{ say: 'Take the biggest coin first, as often as it fits.' }, { say: 'What is left to pay? Take the next smaller coin for that.' }]
        : [
            {
              say:
                cents % 5
                  ? 'Look at the last digit of the price. How many 1-cent coins must there be?'
                  : 'The price ends in 5 or 0. Do you need any 1-cent coins at all?',
            },
            { say: 'Lay down some coins that make the price. Too many coins? Trade small ones for a bigger one. Too few? Break a big one.' },
          ],
      aha: {
        say: `${coinWords(w)}. That is ${n} coins and ${price}. ${a.few ? 'Big coins first, that is how shopkeepers do it.' : 'One trade changes how many coins you have, but not the money!'}`,
        b: { ...b, ...Object.fromEntries(Object.entries(w).filter(([, v]) => v)), sum: true },
      },
    });
  },
});
const clockFacts = (r, h, m, snap) => {
  const l = [],
    add = (t, f) => l.push({ t, f }),
    next = (h % 12) + 1,
    tot = (x) => (x[0] % 12) * 60 + x[1],
    me = tot([h, m]),
    at = (k) => {
      const q = (((me + k) % 720) + 720) % 720;
      return [Math.floor(q / 60) || 12, q % 60];
    },
    show = ([a, b]) => (b ? `${a}:${String(b).padStart(2, '0')}` : `${a} o'clock`);
  const lo = Math.max(1, h - ri(r, 1, 3)),
    hi = Math.min(12, h + ri(r, 1, 3));
  if (snap < 60) add(`The long hand points at the ${m / 5 || 12}.`, (x) => x[1] === m);
  if (m) add(`The short hand is between ${h} and ${next}.`, (x) => x[1] > 0 && x[0] === h);
  else
    add(
      // no clock says 0 or 13, so those are never named
      hi > 11 ? `The hour is ${lo} or more.` : lo < 2 ? `The hour is ${hi} or less.` : `The hour is between ${lo - 1} and ${hi + 1}.`,
      (x) => x[0] >= lo && x[0] <= hi,
    );
  const no = tries(() => {
    const o = h + pick(r, [-2, -1, 1, 2]);
    return o > 0 && o < 13 && o;
  });
  add(`The hour is not ${no}.`, (x) => x[0] !== no);
  add(h > 6 ? 'The hour is more than 6.' : 'The hour is 6 or less.', (x) => x[0] > 6 === h > 6);
  for (const k of snap === 60 ? [60, 120] : snap === 30 ? [30, 90] : [snap, 20, 45]) {
    const a = at(k),
      b = at(-k),
      w = k === 60 ? '1 hour' : k === 120 ? '2 hours' : k === 30 ? 'half an hour' : k === 90 ? '1 hour and a half' : `${k} minutes`;
    add(`In ${w} it will be ${show(a)}.`, (x) => (tot(x) + k) % 720 === tot(a));
    add(`${w[0].toUpperCase() + w.slice(1)} ago it was ${show(b)}.`, (x) => (tot(b) + k) % 720 === tot(x));
  }
  if (h === 12 && !m) add('Both hands point to the same spot.', (x) => x[0] === 12 && x[1] === 0);
  if (h === 6 && !m) add('The two hands make one straight line, up and down.', (x) => x[0] === 6 && x[1] === 0);
  if (!m && (h === 3 || h === 9)) add('The hands make a perfect square corner.', (x) => (x[0] === 3 || x[0] === 9) && x[1] === 0);
  return l;
};
def('clock_riddle', {
  about: 'Clues about the hands of a clock. Which time is it?',
  args: { snap: '60 only full hours, 30 half hours, 15 or 5 minutes' },
  ex: [{ snap: 60 }, { snap: 30 }, { snap: 15 }, { snap: 5 }],
  run(r, a) {
    const snap = a.snap || 30,
      all = range(1, 12).flatMap((h) => range(0, 60 / snap - 1).map((k) => [h, k * snap]));
    const one = chance(r, 0.35),
      { h, m, l } = tries(() => {
        const [x, y] = pick(r, all),
          s = clueSet(
            r,
            clockFacts(r, x, y, snap).filter((c) => one === (all.filter(c.f).length === 1)),
            all,
            2,
          );
        return s && { h: x, m: y, l: s };
      }, 6000),
      b = { k: 'clock', h: h === 12 && !m ? 7 : 12, m: 0, snap, five: snap < 30 };
    const time = m ? `${h}:${String(m).padStart(2, '0')}` : `${h} o'clock`;
    return puzzle({
      tale: tale(r, [
        'The clock is shy. It only gives clues.',
        '{M} ate the numbers of his watch. When is dinner?',
        '{A} asked the clock what time it is. The clock said: guess!',
      ]),
      ask: `${clueList(l).join(' ')} Set the clock!`,
      how: `${clueList(l).join(' ')} What time is it? Set the clock.`,
      mode: 'set',
      b: { ...b, hands: 'set' },
      ans: { h, m },
      slips: [
        slip(
          'hands-swapped',
          m % 5 === 0 && m && h !== m / 5 ? { h: m / 5, m: (h * 5) % 60 } : null,
          'The hands traded places. The short hand is the hour, the long hand is the minutes.',
        ),
      ],
      hints: [
        {
          say:
            snap === 60
              ? "All these times are o'clock, so the long hand points straight up. Only the hour is a secret."
              : 'Find the clue about the long hand first, or about the minutes.',
        },
        { say: 'If a clue talks about later, go back that long. If it talks about before, go forward.' },
      ],
      aha: {
        say: `It is ${time}. ${l.length > 1 ? 'Both clues fit, and no other time does.' : 'No other time fits.'}`,
        b: { k: 'clock', h, m, dig: true, five: snap < 30 },
      },
    });
  },
});
def('treasure_map', {
  about: 'Clues about how far across and how far up. Find the one point where the treasure is.',
  args: { max: 'size of the map, 5 to 10', clues: 'most clues, 2 or 3' },
  ex: [{ max: 6 }, { max: 8 }, { max: 10, clues: 3 }],
  run(r, a) {
    const M = a.max || 8,
      all = cellsOf(M + 1, M + 1),
      { x, y, l } = tries(() => {
        const [u, v] = pick(r, all),
          pool = [],
          add = (t, f) => pool.push({ t, f: ([p, q]) => f(p, q) }),
          d = Math.abs(u - v);
        add(`Across and up together make ${u + v}.`, (p, q) => p + q === u + v);
        if (d) add(`${u > v ? 'Across' : 'Up'} is ${d} more than ${u > v ? 'up' : 'across'}.`, (p, q) => (u > v ? p - q : q - p) === d);
        else add('Across and up are the same number.', (p, q) => p === q);
        if (v && u === 2 * v) add('Across is two times up.', (p, q) => p === 2 * q && q > 0);
        if (u && v === 2 * u) add('Up is two times across.', (p, q) => q === 2 * p && p > 0);
        if (u && v && u > 1 && v > 1) add(`Across times up is ${u * v}.`, (p, q) => p * q === u * v);
        add(`Up is ${v > M / 2 ? 'more' : 'less'} than ${v > M / 2 ? v - 1 : v + 1}.`, (p, q) => (v > M / 2 ? q > v - 1 : q < v + 1));
        add(u % 2 ? 'Across is odd.' : 'Across is even.', (p) => p % 2 === u % 2);
        const s = u + v > 0 && clueSet(r, pool, all, a.clues || 2);
        return s && s.length >= 2 && { x: u, y: v, l: s };
      }, 5000),
      b = { k: 'grid', max: M, x: 'across', y: 'up' };
    return puzzle({
      tale: tale(r, [
        'Captain Gulpbeard hid his gold and burped on the map.',
        'X marks the spot, but {M} ate the X.',
        'A treasure! {A} hopes it is {T}. Everybody else hopes it is gold.',
      ]),
      ask: `${clueList(l).join(' ')} Where is it?`,
      how: `${clueList(l).join(' ')} Tap the spot on the map.`,
      mode: 'mark',
      b: { ...b, hands: 'move' },
      ans: { x, y },
      slips: [slip('across-up', x === y ? null : { x: y, y: x }, 'First across, then up. They got swapped!')],
      hints: [
        { say: 'Take the first clue. Find one point that fits, then another one. Do they make a line?' },
        { say: 'Walk along that line. Which point fits the other clue too?' },
      ],
      aha: {
        say: `${x} across and ${y} up. Two clues, two lines, and the treasure is where they cross!`,
        b: { ...b, pts: [{ x, y, thing: 'gem' }], walk: true },
      },
    });
  },
});
// The shortest way to get the goal with two jugs.
export function pourWay(sizes, goal) {
  const seen = new Set(['0,0']);
  let edge = [{ now: [0, 0], way: [] }];
  while (edge.length) {
    const next = [];
    for (const { now, way } of edge) {
      if (now.includes(goal)) return way;
      for (const i of [0, 1]) {
        const j = 1 - i,
          v = Math.min(now[i], sizes[j] - now[j]),
          full = now.slice(),
          none = now.slice(),
          move = now.slice();
        full[i] = sizes[i];
        none[i] = 0;
        move[i] -= v;
        move[j] += v;
        for (const [q, t] of [
          [full, `fill the ${sizes[i]}`],
          [none, `empty the ${sizes[i]}`],
          [move, `pour the ${sizes[i]} into the ${sizes[j]}`],
        ])
          if (!seen.has(q.join())) {
            seen.add(q.join());
            next.push({ now: q, way: [...way, { t, now: q }] });
          }
      }
    }
    edge = next;
  }
  return null;
}
def('jug_trick', {
  about: 'Two jugs without marks. Fill, empty and pour until one jug holds just the right amount.',
  args: {
    max: 'biggest jug, 3 to 11',
    min: 'fewest moves it takes',
    most: 'most moves it takes',
    unit: 'cups (normal), liters, or another short word',
  },
  ex: [
    { max: 5, min: 2, most: 3 },
    { max: 7, min: 3, most: 5 },
    { max: 9, min: 5, most: 8, unit: 'liters' },
  ],
  run(r, a) {
    const { s, goal, way } = tries(() => {
        const x = ri(r, 2, a.max || 7),
          y = ri(r, 2, a.max || 7),
          g = ri(r, 1, Math.max(x, y));
        if (x >= y || g === x || g === y) return null;
        const w = pourWay([x, y], g);
        return w && w.length >= (a.min || 2) && w.length <= (a.most || 6) && { s: [x, y], goal: g, way: w };
      }, 4000),
      unit = a.unit || 'cups',
      b = { k: 'pour', sizes: s, goal, unit },
      d = s[1] - s[0];
    return puzzle({
      tale: tale(r, [
        '{M} wants his slime soup just right. Too much and he pops.',
        'The recipe is for pickle pancakes. The measuring cup is lost!',
        '{A} has two jugs and no marks on them. And wet socks.',
      ]),
      ask: `Get exactly ${goal} ${goal === 1 ? unit.replace(/s$/, '') : unit} into one jug.`,
      how: `One jug holds ${s[0]} ${unit}, the other one ${s[1]}. Get exactly ${goal} ${goal === 1 ? unit.replace(/s$/, '') : unit} into one of them.`,
      b: { ...b, hands: 'pour' },
      ans: { solved: true },
      slips: [broke('goal', `No jug has ${goal} yet. Fill one up and pour it into the other. What stays behind?`)],
      hints: [
        { say: `Fill the big jug and pour it into the small one. How much stays in the big jug?`, b: { ...b, now: [0, s[1]] } },
        { say: `That trick makes ${d}. Empty the small one, pour the rest over, and go on. Or start with the small jug.` },
        { say: 'Keep pouring from the same jug into the same other one. Fill it when it is empty, empty the other when it is full.' },
      ],
      aha: {
        say: `${way
          .slice(0, 6)
          .map((w) => w.t)
          .join(', ')}${way.length > 6 ? ', and so on' : ''}. There it is: ${goal}! What stays behind is the trick.`.replace(/^./, (c) =>
          c.toUpperCase(),
        ),
        b: { ...b, now: way.at(-1).now },
      },
    });
  },
});

// ---------- parts of what is left, and angles ----------
const PART = { 2: 'half', 3: 'a third', 4: 'a fourth', 5: 'a fifth', 6: 'a sixth', 8: 'an eighth' };
def('cake_left', {
  about: 'Somebody ate a part, somebody else a part of the rest. How many were there at the start? Work backwards.',
  args: {
    steps: '1 or 2 eaters',
    dens: 'parts that are used: a list from 2, 3, 4, 5, 6, 8',
    max: 'most at the start',
    more: 'true: parts like 2/3 and 3/4 too',
  },
  ex: [
    { steps: 1, dens: [2, 4], max: 24 },
    { steps: 2, dens: [2, 3, 4], max: 60 },
    { steps: 2, dens: [3, 4, 5], max: 120, more: true },
  ],
  run(r, a) {
    const n = a.steps || 2,
      what = pick(r, ['cookie', 'donut', 'cupcake', 'pizza', 'sandwich']),
      who = friends(r, n),
      { start, eat } = tries(() => {
        const e = range(1, n).map(() => {
          const d = pick(r, a.dens || [2, 3, 4]);
          return [
            a.more && d > 2
              ? pick(
                  r,
                  range(1, d - 1).filter((x) => x === 1 || gcd(x, d) === 1),
                )
              : 1,
            d,
          ];
        });
        let v = ri(r, 2, 9);
        const left = [v];
        for (const [p, d] of e.slice().reverse()) {
          if (v % (d - p)) return null;
          v = (v / (d - p)) * d;
          left.unshift(v);
        }
        return v <= (a.max || 60) && (n < 2 || e[0].join() !== e[1].join()) && { start: left, eat: e };
      }, 3000),
      said = ([p, d]) => (p === 1 ? PART[d] : `${p}/${d}`),
      end = start.at(-1),
      many = plural(what),
      list = [
        `${who[0]} ate ${said(eat[0])} of the ${many}.`,
        ...(n > 1 ? [`Then ${who[1]} ate ${said(eat[1])} of the rest.`] : []),
        `Now ${some(end, what)} ${end === 1 ? 'is' : 'are'} left.`,
      ],
      [p, d] = eat.at(-1),
      was = start.at(-2);
    return puzzle({
      tale: tale(r, [
        'Who was in the kitchen? There are crumbs all the way to the bathroom.',
        `The plate of ${many} was full this morning. Now look at it!`,
        '{M} left a note: I was not here. The note has jam on it.',
      ]),
      ask: `How many ${many} were there at the start?`,
      how: `${list.join(' ')} How many were there at the start?`,
      mode: 'num',
      ans: start[0],
      b: { k: 'clues', list },
      slips: [
        slip('one-step', n > 1 ? was : null, `That is how many ${who[1]} saw. Go one more step back, before ${who[0]} ate.`),
        slip(
          'puzzle-times',
          end * d * (n > 1 ? eat[0][1] : 1),
          'You multiplied by the bottoms. But first ask: which part is left, after some was eaten?',
        ),
        slip('puzzle-end', end * 2, 'Not every part is a half. Draw a bar and cut it.'),
      ],
      hints: [
        {
          say: `Go backwards. Start with the ${end} that are left. Draw a bar for what ${who.at(-1)} saw and cut it into ${d} parts.`,
          b: { k: 'bar', type: 'equal', total: '?', each: '?', g: d, gword: 'parts' },
        },
        { say: `${who.at(-1)} ate ${p} of the ${d} parts. So the ${end} fill the other ${d - p}. How much is one part?` },
        ...(n > 1 ? [{ say: `Now you know how many there were before ${who[1]} came. Do the same thing again for ${who[0]}.` }] : []),
      ],
      aha: {
        say:
          `${end} is ${d - p} of ${d} parts, so each part is ${end / (d - p)} and there were ${was}. ` +
          `${n > 1 ? `${was} is ${eat[0][1] - eat[0][0]} of ${eat[0][1]} parts, so it all started with ${start[0]}.` : 'Backwards is the trick!'}`,
        b: { k: 'bar', type: 'equal', total: start[0], each: start[0] / eat[0][1], g: eat[0][1], gword: 'parts' },
      },
    });
  },
});
def('angle_riddle', {
  about: 'A corner or a straight line is cut into angles. A clue tells how big they are. Find the small one.',
  args: { whole: '90, 180 or leave it out for both', max: 'biggest number for "times as big"' },
  ex: [{ whole: 90 }, { whole: 180 }, {}],
  run(r, a) {
    const W = a.whole || pick(r, [90, 180]),
      { x, y, say, why } = tries(() => {
        if (chance(r, 0.5)) {
          const k = ri(r, 2, a.max || 5),
            s = W / (k + 1);
          return (
            Number.isInteger(s) &&
            s >= 10 && {
              x: s,
              y: W - s,
              say: `The big angle is ${k} times as big as the small one.`,
              why: [
                `Think in parts: the small one is 1 part, the big one is ${k} parts. How many parts in all?`,
                `${k + 1} equal parts fill ${W} degrees, so one part is ${s} degrees.`,
              ],
            }
          );
        }
        const d = 2 * ri(r, 3, W / 6),
          s = (W - d) / 2;
        return (
          s >= 15 && {
            x: s,
            y: W - s,
            say: `The big angle is ${d} degrees more than the small one.`,
            why: ['Take the extra away first. Then both angles are the same size.', `${W} take away ${d} is ${W - d}. Half of it is ${s} degrees.`],
          }
        );
      }),
      flip = chance(r, 0.5),
      whole = flip ? [y, x] : [x, y],
      b = { k: 'angle', parts: [null, null], whole };
    return puzzle({
      tale: tale(r, [
        '{M} cut a slice of pizza into two slices. Of course not fair ones.',
        'Two angles share one corner, and the big one snores.',
        '{A} opened the door just a little. {B} opened it all the way.',
      ]),
      ask: `${say} How many degrees is the small one?`,
      how: `${W === 90 ? 'Together they make a right angle.' : 'Together they make a straight line.'} ${say} How many degrees is the small one?`,
      mode: 'num',
      ans: x,
      unit: '°',
      b: { ...b, cap: W === 90 ? 'a right angle' : 'a straight line' },
      slips: [
        slip('puzzle-big', y, 'That is the big one! We want the small one.'),
        slip('puzzle-half', W / 2, 'Then both would be the same. But one is bigger!'),
      ],
      hints: [
        {
          say:
            W === 90
              ? 'How many degrees does a right angle have? Both angles together fill it.'
              : 'How many degrees does a straight line have? Both angles together fill it.',
        },
        { say: why[0] },
      ],
      aha: { say: `${why[1]} And ${x} and ${y} make ${W}.`, b: { k: 'angle', parts: whole, lab: true } },
    });
  },
});
