// gen/kit.js: tools every problem maker shares. Numbers said out loud, slips and their help, choices, and the finishing check.
export const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const pick = (r, l) => l[Math.floor(r() * l.length)];
export const chance = (r, p) => r() < p;
export const shuffle = (r, l) => {
  const a = l.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
export const sum = (l) => l.reduce((a, b) => a + b, 0);
export const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
export const lcm = (a, b) => (a * b) / gcd(a, b);
export const rnd = (v, p = 6) => Math.round(v * 10 ** p) / 10 ** p;
export const commas = (n) => {
  const [a, b] = String(n).split('.');
  return a.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (b != null ? '.' + b : '');
};
// Tries a random recipe until it fits. Every recipe here fits quickly; the limit only guards against a bad week file.
export const until = (r, f, ok, n = 400) => {
  let v;
  for (let i = 0; i < n; i++) {
    v = f();
    if (ok(v)) return v;
  }
  return v;
};

// ---------- numbers as words ----------
const ONES =
    'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),
  TENS = ' ten twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
export function word(n) {
  if (n < 0) return 'minus ' + word(-n);
  if (!Number.isInteger(n)) return decWord(n);
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
  if (n < 1000) return `${ONES[Math.floor(n / 100)]} hundred${n % 100 ? ' ' + word(n % 100) : ''}`;
  if (n < 1e6) return `${word(Math.floor(n / 1000))} thousand${n % 1000 ? ' ' + word(n % 1000) : ''}`;
  return `${word(Math.floor(n / 1e6))} million${n % 1e6 ? ' ' + word(n % 1e6) : ''}`;
}
export const DENOM = {
  2: 'half',
  3: 'third',
  4: 'fourth',
  5: 'fifth',
  6: 'sixth',
  7: 'seventh',
  8: 'eighth',
  9: 'ninth',
  10: 'tenth',
  11: 'eleventh',
  12: 'twelfth',
  100: 'hundredth',
  1000: 'thousandth',
};
export const parts = (d, n = 2) => {
  const w = DENOM[d] || `${word(d)}th`;
  return n === 1 ? w : w === 'half' ? 'halves' : w + 's';
};
export const fracWord = (n, d) => (d === 1 ? word(n) : DENOM[d] ? `${n === 1 ? 'one' : word(n)} ${parts(d, n)}` : `${word(n)} over ${word(d)}`);
export function decWord(v) {
  const [a, b] = String(v).split('.'),
    w = +b,
    u = { 1: 'tenth', 2: 'hundredth', 3: 'thousandth' }[b.length] || 'part';
  return `${+a ? word(+a) + ' and ' : ''}${word(w)} ${u}${w === 1 ? '' : 's'}`;
}
export const timeWord = (h, m) => (m === 0 ? `${word(h)} o'clock` : `${word(h)} ${m < 10 ? 'oh ' : ''}${word(m)}`);
export const moneyWord = (c) => {
  const d = Math.floor(c / 100),
    q = c % 100;
  return (
    [d ? `${word(d)} euro${d === 1 ? '' : 's'}` : '', q ? `${word(q)} cent${q === 1 ? '' : 's'}` : ''].filter(Boolean).join(' and ') || 'zero cents'
  );
};
const SYM = {
  '+': 'plus',
  '−': 'minus',
  '-': 'minus',
  '×': 'times',
  '÷': 'divided by',
  '=': 'equals',
  '<': 'is less than',
  '>': 'is greater than',
  '□': 'what number',
  '?': 'what',
  _: 'blank',
};
const UNITS = {
  cm: 'centimeters',
  dm: 'decimeters',
  m: 'meters',
  km: 'kilometers',
  mm: 'millimeters',
  ft: 'feet',
  yd: 'yards',
  in: 'inches',
  kg: 'kilograms',
  g: 'grams',
  lb: 'pounds',
  oz: 'ounces',
  mL: 'milliliters',
  L: 'liters',
  min: 'minutes',
  R: 'remainder',
};
const ONEOF = {
  cm: 'centimeter',
  dm: 'decimeter',
  m: 'meter',
  km: 'kilometer',
  mm: 'millimeter',
  ft: 'foot',
  yd: 'yard',
  in: 'inch',
  kg: 'kilogram',
  g: 'gram',
  lb: 'pound',
  oz: 'ounce',
  mL: 'milliliter',
  L: 'liter',
};
// Turns what is printed into what a reader would say: "3/4 + 1/4 = ?" becomes "three fourths plus one fourth equals what".
export function spoken(t) {
  const said = String(t)
    .replace(/10\^(\d)/g, (_, e) => `10 to the ${['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth'][e] || e} power`)
    .replace(/[()[\]{}]/g, '')
    .replace(/[€$](\d[\d,]*)\.(\d\d)/g, (_, d, c) => moneyWord(+d.replace(/,/g, '') * 100 + +c))
    .replace(/[€$](\d[\d,]*)/g, (_, d) => {
      const n = +d.replace(/,/g, '');
      return `${word(n)} euro${n === 1 ? '' : 's'}`;
    })
    .replace(/(\d+)¢/g, (_, c) => `${word(+c)} cent${c === '1' ? '' : 's'}`)
    .replace(/\b(\d{1,2}):(\d\d)\b/g, (_, h, m) => timeWord(+h, +m))
    .replace(
      /(^|[^\d] |^)(\d+\/\d+) (cm|dm|mm|km|kg|mL|ft|yd|lb|oz|in(?=\s*(?:[.,?!)+−×÷=<>]|$|(?:long|wide|tall|high|deep|and|or|by|is|longer|shorter|to|in)\b))|m|g|L)(?=[\s.,?!)]|$)/g,
      (_, a, f, u) => `${a}${f} of ${/^[iao]/.test(ONEOF[u]) ? 'an' : 'a'} ${ONEOF[u]}`,
    )
    .replace(/(\d+) (\d+)\/(\d+)/g, (_, w, n, d) => `${word(+w)} and ${fracWord(+n, +d)}`)
    .replace(/(\d+)\/(\d+)/g, (_, n, d) => fracWord(+n, +d))
    .replace(/[□?]\/(\d+)/g, (_, d) => `how many ${parts(+d)}`)
    .replace(/(\d+)\/[□?]/g, (_, n) => `${word(+n)} over what number`)
    .replace(/(\d+)° angle/g, '$1 degree angle')
    .replace(/(\d+)°/g, '$1 degrees')
    .replace(
      /(\d+) (cm|mm|km|kg|mL|ft|yd|lb|oz|min|in(?=\s*(?:[.,?!)+−×÷=<>]|$|(?:long|wide|tall|high|deep|and|or|by|is|longer|shorter|to|in)\b))|m|g|L)(?=[\s.,?!)]|$)/g,
      (_, n, u) => `${n} ${n === '1' ? UNITS[u].replace(/s$/, '').replace('feet', 'foot').replace('inche', 'inch') : UNITS[u]}`,
    )
    .replace(/(^|\s)([+−×÷=<>□_-])(?=\s|$|[.,?])/g, (_, a, b) => a + SYM[b])
    .replace(/(^|\s)□([.,])/g, '$1what number$2')
    .replace(/(^|\s)\?(?=\s|$)/g, '$1what')
    .replace(/(\d),(?=\d{3})/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
  return /\?\s*$/.test(t) && !/[.?!]$/.test(said) ? said + '?' : said;
}

// ---------- who and what the stories are about ----------
export const MONSTERS = ['Blip', 'Zuzu', 'Gloop', 'Mim', 'Bonk', 'Pip', 'Grumbo', 'Tilly', 'Noodle', 'Fizz', 'Wobble', 'Professor Burpington'];
export const cast = { hero: null, pet: null }; // the player's own hero and pet, set by the school screen
export const names = (r, n = 1, short = false) => {
  const l = shuffle(r, short ? MONSTERS.filter((m) => m.length < 8) : MONSTERS);
  if (cast.hero && chance(r, 0.35)) l.unshift(cast.hero);
  return l.slice(0, n);
};
export const FOOD = ['cookie', 'apple', 'donut', 'banana', 'cupcake', 'pizza', 'sandwich', 'carrot'],
  STUFF = ['sock', 'button', 'marble', 'shell', 'gem', 'key', 'rock', 'star', 'balloon', 'crayon', 'acorn', 'leaf', 'hat', 'book'],
  BEASTS = ['frog', 'bug', 'chick', 'bunny', 'fish', 'whale', 'slime', 'pig', 'cat', 'dog', 'mouse', 'worm'];
import { PLURAL } from '../boards/things.js';
// ---------- grammar: every text goes through tidy() at the end, so one frog never "go away" ----------
const MANY = {
  ...PLURAL,
  box: 'boxes',
  foot: 'feet',
  inch: 'inches',
  penny: 'pennies',
  person: 'people',
  this: 'these',
  half: 'halves',
  puppy: 'puppies',
};
export const plural = (t, n = 2) => (n === 1 ? t : MANY[t] || t + 's');
export const some = (n, t) => `${commas(n)} ${plural(t, n)}`;
// "a" or "an", by how the next word or number sounds: an apple, an 8, an 80 degree angle, a unicorn, a 100.
const vowelSound = (w) =>
  /^\d/.test(w) ? /^(8|11(?!\d)|18(?!\d)|(11|18),\d{3}(?!,))/.test(String(w)) : /^(?!uni|use|one\b|once|eu)[aeiou]|^hour|^hono/i.test(w);
export const an = (w) => `${vowelSound(String(w)) ? 'an' : 'a'} ${w}`;
const ONE_OF = Object.fromEntries(
  (
    'cookie apple donut banana cupcake pizza sandwich carrot sock button marble shell gem key rock star balloon crayon acorn leaf hat book egg flower worm bug spider frog chick bunny whale slime pig cat dog mouse ' +
    'block cup inch foot yard meter decimeter centimeter kilometer millimeter liter milliliter gram kilogram pound ounce gallon quart pint ' +
    'monster burp group row column box bag plate boat bus tent load team ten one hundred thousand ' +
    'minute hour second day week cent euro dollar penny nickel dime quarter coin note bill piece part slice bird friend square cube layer degree tile side corner spot jump hop stick flat step line whole tenth hundredth ' +
    'thousandth half third fourth fifth sixth eighth ticket seat page prize egg shape jug bucket jar tooth player point face edge pair bar box shelf wheel kid goldfish'
  )
    .split(' ')
    .map((t) => [plural(t), t]),
);
const VERBS =
  'go come jump hop climb fall get sit hide sleep want run swim fly crawl stay burp pop float roll hatch dance walk eat like need cost weigh hold fit leave wait drop sneak wake snore ride wear smell bounce slide'.split(
    ' ',
  );
const DOES = { go: 'goes', are: 'is', were: 'was', have: 'has', do: 'does', fly: 'flies' };
const does = (v) => DOES[v] || (/(ch|sh|s|x)$/.test(v) ? v + 'es' : v + 's');
const KINDA =
  '(?:more|extra|other|big|small|tiny|loose|whole|red|blue|green|yellow|orange|pink|loud|quiet|stinky|clean|rotten|sleepy|white|equal|full|empty|long|little|new|missing|colored|unit) ';
const reOne = new RegExp(
  `(?<![\\d.,/:€$×÷+−=-] ?|\\d[ ,] ?|and |by |hundred |thousand )\\b(1|[Oo]ne) (${KINDA})?(${Object.keys(ONE_OF).join('|')})\\b(?! by)`,
  'g',
);
const reOneAnd = new RegExp(`(?<=[a-z,] and )(1|one) (${KINDA})?(${Object.keys(ONE_OF).join('|')})\\b`, 'g');
// "One jump too many" is a noun, "1 jumps in" is a verb: a doing word is followed by where, how or a stop.
const AFTER = '(?=[.!?,]|$| (?:away|in|on|off|out|over|under|up|down|home|left|by|into|back|around|and|a|the|for|inside|behind|asleep) ?)';
const reDo = new RegExp(
  `((?:^|[.?!,] |and |then |Then |Now |now |just |Just |only |Only )(?:1|[Oo]ne)(?: (?:more|of them|other))?(?: (?:${Object.values(ONE_OF).join('|')}))?) (?:(are|were|have|do)(?=[ .,!?]|$)|(${VERBS.join('|')})${AFTER})`,
  'g',
);
export const tidy = (t) =>
  t
    .replace(reOne, (_, n, k = '', w) => `${n} ${k}${ONE_OF[w]}`)
    .replace(reOneAnd, (_, n, k = '', w) => `${n} ${k}${ONE_OF[w]}`)
    .replace(reDo, (_, a, v, w) => `${a} ${does(v || w)}`)
    .replace(/\bThere are (1|one)(?= [a-z])/g, 'There is $1')
    .replace(/\bthere are (1|one)(?= [a-z])/g, 'there is $1')
    .replace(/\b([Aa]) (?=(\d[\d,]*|[a-z]+))/g, (_, a, w) => (vowelSound(w) ? `${a}n ` : `${a} `))
    .replace(/\b([Aa])n (?=(\d[\d,]*|[a-z]+))/g, (_, a, w) => (vowelSound(w) ? `${a}n ` : `${a} `))
    .replace(/\b([aA])ll (2|two) (?=[a-z]+s\b)/g, (_, a) => (a === 'A' ? 'Both ' : 'both '));
// "one half is more" starts a sentence, so it gets a big letter. Units (am, cm) and letters (n is 4) stay small.
const inner = (t) => t.replace(/([\w)][.!?] )([a-z])(?=[a-z]{2})/g, (_, a, w) => a + w.toUpperCase());
export const capital = (t) => inner(t).replace(/^[a-z](?=[a-z]{2})/, (w) => w.toUpperCase());
// 45 is 45¢, 110 is $1.10: more than 99 cents is written with dollars.
export const cash = (c) => (c < 100 ? `${c}¢` : `€${Math.floor(c / 100)}.${String(c % 100).padStart(2, '0')}`);

// ---------- what went wrong, and what helps ----------
// Every slip has a name. A week can bring its own words and picture for a name (its `why`), else these are used.
export const SLIPS = {
  'off-by-one': 'So close, just one off! Point at each one as you count.',
  'forgot-ten': 'The ones made a brand new ten. That ten wants to be counted too!',
  'extra-ten': 'One ten too many. Count the tens again.',
  'counted-start': 'You counted the number you started on. The first hop lands on the next number.',
  added: 'You put them together. This time some go away, or you look for a missing part.',
  subtracted: 'You took some away. This time everything goes together.',
  'flip-digits': 'Same digits, but they swapped seats! The tens go first.',
  'small-from-big': 'You flipped the ones to make it easy. Break open a ten instead.',
  'kept-ten': 'You broke a ten to get more ones, so one ten is gone from the tens.',
  'used-total': 'That is the number of all of them. We want the missing part.',
  'same-number': 'That number is already in the problem. Look for what we do not know.',
  'missed-one': 'One number got left out. Give everybody a turn!',
  'wrong-place': 'Right digit, wrong seat! Look at the name of the column.',
  'digit-only': 'That is the digit. What is it worth in its seat?',
  'one-group-more': 'That is one group too many.',
  'one-group-less': 'One group got left out.',
  'each-off': 'Right number of groups! But look inside one group again and count.',
  'added-not-times': 'You added the two numbers. We want that many groups, all the same size.',
  'wrong-way': 'You went the other way. Check the sign or the word.',
  'next-by-one': 'You counted by ones. Look how big every jump is.',
  'step-too-far': 'One jump too many!',
  'tops-and-bottoms': 'You added the bottoms too. The bottom is the size of the piece, and that does not change.',
  'flip-frac': 'The numbers traded seats. The bottom says how many equal parts in one whole.',
  'count-white': 'You counted the parts that are not colored.',
  'parts-only': 'You counted colored parts and white parts. The bottom is all the parts together.',
  'bigger-bottom': 'A bigger bottom number means more cuts, so smaller pieces!',
  'top-only': 'Do the same thing to the top and to the bottom.',
  'not-simplest': 'That is the same size. Can you say it with smaller numbers?',
  'whole-lost': 'Do not forget the wholes!',
  'hands-swapped': 'The hands traded places. The short hand is the hour, the long hand is the minutes.',
  'hour-early': 'The short hand has not reached the next number yet, so it is still the hour before.',
  'minute-as-number': 'The long hand counts by fives. Pointing at 3 means 15 minutes.',
  'coin-count': 'You counted the coins. Now count what they are worth.',
  'coin-mixup': 'Two coins got mixed up. Look at the size and the color.',
  'point-slide': 'The digits are right, but the dot is in the wrong spot.',
  'lined-up-wrong': 'Line up the dots, so ones are under ones.',
  'longer-is-bigger': 'More digits after the dot does not mean bigger. Compare the tenths first.',
  'half-around': 'You added two sides. Walk all the way around!',
  'area-perimeter': 'One is the walk around the edge, the other is the floor inside. Read which one we want.',
  'not-from-zero': 'It does not start at zero. Count the spaces from where it starts to where it ends.',
  'one-layer': 'That is just one layer. How many layers are there?',
  'added-sides': 'You added the sides. Think of layers of cubes.',
  'across-up': 'First across, then up. They got swapped.',
  'read-scale': 'Look at how much one line, or one picture, is worth.',
  'one-line': 'One line off! Look what every line is worth, and read the end once more.',
  'wrong-row': 'That number belongs to someone else. Find the right name first.',
  'other-side': 'The two sides must weigh the same. Work out one side first.',
  'left-to-right': 'Do the part in the parentheses first.',
  'times-first': 'Times goes before plus and minus. Make the groups first.',
  'rounded-wrong': 'Look at the digit next door. 5 or more goes up, less than 5 stays.',
  'no-round': 'Which one is it closer to?',
  'extra-zero': 'Count the zeros. One too many or one too few?',
  'one-step': 'That is the first step. There is one more thing to do!',
  'ignored-left': 'What about the leftovers? Read the question again.',
  'unit-mix': 'Check how many small ones fit in a big one.',
  'off-by-ten': 'One ten too many or too few. Count the tens again.',
  'look-alike': 'Those two look almost the same! Check which way it turns.',
  'this-box': 'Right all the way up to here! Now look at this box again.',
  'not-equal': 'Look at the sizes. Every part has to be just as big as the others.',
  'half-only': 'Good start! There is more to do.',
  'wrong-sign': 'Right numbers, other sign! Think about what happens in the story.',
  'extra-number': 'One number in the story is only there to trick you. Which one do we not need?',
  'not-this': 'Look again. Check it with your finger.',
};
export const slip = (why, v, say, b) => ({ why, v, say: say || SLIPS[why] || SLIPS['not-this'], ...(b ? { b } : {}) });
// Choices for a pick question. wrong is a list of slips. t is what is printed when it is not the value itself.
export function choices(r, ans, wrong, o = {}) {
  const seen = new Set([String(ans)]),
    l = [{ v: ans }];
  for (const w of wrong)
    if (w && w.v != null && !seen.has(String(w.v)) && l.length < (o.max || 4)) {
      seen.add(String(w.v));
      l.push(w);
    }
  return o.keep ? l.sort((a, b) => o.keep.indexOf(a.v) - o.keep.indexOf(b.v)) : shuffle(r, l);
}

// ---------- finishing a problem: no slip equals the answer, nothing silly, a name for exactly this problem ----------
const numeric = (v) => typeof v === 'number' || /^[€$]?-?[\d,]+(\.\d+)?[c¢]?$/.test(String(v)) || /^(\d+ )?\d+\/\d+$/.test(String(v));
export function toNum(v) {
  if (typeof v === 'number') return v;
  const t = String(v ?? '')
    .trim()
    .replace(/,/g, '');
  let m;
  if ((m = /^[€$](\d*\.?\d+)$/.exec(t))) return +m[1];
  if ((m = /^(\d+)[c¢]$/.exec(t))) return +m[1] / 100;
  if ((m = /^(\d+) (\d+)\/(\d+)$/.exec(t))) return +m[3] ? +m[1] + m[2] / m[3] : NaN;
  if ((m = /^(\d+)\/(\d+)$/.exec(t))) return +m[2] ? m[1] / m[2] : NaN;
  if ((m = /^(\d{1,2}):(\d\d)$/.exec(t))) return +m[2] < 60 ? (+m[1] % 12) * 60 + +m[2] : NaN;
  return /^-?\d*\.?\d+$/.test(t) ? +t : NaN;
}
export const same = (a, b) => {
  if (a === b) return true;
  const x = toNum(a),
    y = toNum(b);
  return Number.isNaN(x) || Number.isNaN(y) ? JSON.stringify(a) === JSON.stringify(b) : Math.abs(x - y) < 1e-7;
};
const COUNTABLE = ['pic', 'tens', 'groups', 'bins', 'match', 'dots', 'graph', 'array', 'blocks', 'cubes', 'shapes', 'puzzle', 'cut', 'line', 'ruler'];
// Grade 5 says numerator and denominator. A week turns that on for its fraction makers with terms: true.
const TERMS = [
  [/The pieces are not the same size\. Cut them all into (\w[\w ]*)\./g, 'The denominators are not the same. Make a common denominator: $1.'],
  [/Cut the pieces the same( size)?: /g, 'Make a common denominator: '],
  [/First cut both into pieces of the same size/g, 'First give both a common denominator'],
  [/Cut them the same first/g, 'Give them a common denominator first'],
  [/(?<=\d) at the bottom/g, ' in the denominator'],
  [/\bon top\b(?! of)/g, 'in the numerator'],
  [/\btops\b/g, 'numerators'],
  [/\bbottoms\b/g, 'denominators'],
  [/\btop( number)?\b(?! (bar|one|row|line|of)\b)/g, 'numerator'],
  [/\bbottom( number)?\b(?! (bar|one|row|line|of)\b)/g, 'denominator'],
];
const grown = (t) =>
  typeof t === 'string'
    ? TERMS.reduce((s, [a, b]) => s.replace(a, b), t)
    : Array.isArray(t)
      ? t.map(grown)
      : t && typeof t === 'object'
        ? Object.fromEntries(Object.entries(t).map(([k, v]) => [k, WORDY.has(k) ? grown(v) : v]))
        : t;
// the parts of a problem that are words. Pictures (b) and names (why, gen) stay as they are.
const WORDY = new Set(['ask', 'say', 'ans', 'opts', 'slips', 'steps', 'v', 't']);
export function finish(name, args, p, tell) {
  if (args?.terms || args?.args?.terms) p = grown(p);
  const q = { gen: name, args: args || {}, b: null, mode: 'num', slips: [], steps: [], unit: '', ...p };
  const up = args?.terms || args?.args?.terms ? grown : (t) => t,
    words = (l) => l.filter(Boolean).map((s) => (typeof s.say === 'string' ? { ...s, say: capital(tidy(up(s.say))) } : s));
  q.ask = inner(tidy(q.ask));
  q.say = capital(q.say == null ? spoken(q.ask) : tidy(q.say));
  // every wrong answer gets a line with the numbers of this problem, and only when it is true (tips.js)
  if (tell) {
    q.slips = q.slips
      .filter(Boolean)
      .map((s) => tell(q, s))
      .filter(Boolean);
    if (q.opts) q.opts = q.opts.map((o) => (o.why && o.v !== q.ans ? tell(q, o) || o : o));
  }
  // "point at each one" only helps when there is something to point at
  const see = COUNTABLE.includes(q.b?.k) && !(q.ans > 30);
  q.slips = words(q.slips).map((s) =>
    s.why === 'off-by-one' && s.say === SLIPS['off-by-one'] && !see
      ? { ...s, say: q.ans > 20 ? 'So close, just one off! Check the ones again.' : 'So close, just one off! Go slowly one more time.' }
      : s,
  );
  q.steps = words(q.steps);
  if (q.opts) q.opts = words(q.opts);
  q.type ||=
    q.mode === 'num' || q.mode === 'blip'
      ? typeof q.ans === 'number'
        ? Number.isInteger(q.ans)
          ? 'int'
          : 'dec'
        : /:/.test(q.ans)
          ? 'time'
          : /\//.test(q.ans)
            ? 'frac'
            : /[$¢]/.test(q.ans)
              ? 'money'
              : 'int'
      : 'state';
  const out = [];
  for (const s of q.slips) {
    if (
      !s ||
      s.v == null ||
      (q.type === 'state' && JSON.stringify(s.v) === JSON.stringify(q.ans)) ||
      ((q.mode === 'num' || q.mode === 'blip') &&
        ((same(s.v, q.ans) && !(q.simplest && s.why === 'not-simplest')) ||
          (numeric(s.v) && toNum(s.v) < 0) ||
          Number.isNaN(toNum(s.v)) ||
          (typeof s.v === 'number' && q.type === 'int' && !Number.isInteger(s.v)))) ||
      out.some((o) => same(o.v, s.v))
    )
      continue;
    out.push(typeof s.v === 'number' ? { ...s, v: rnd(s.v) } : s);
  }
  q.slips = out;
  if (q.mode === 'pick' || q.mode === 'explain')
    q.slips = q.opts
      .filter((o) => !same(o.v, q.ans))
      .map((o) => ({ why: o.why || 'not-this', v: o.v, say: o.say || SLIPS[o.why] || SLIPS['not-this'], ...(o.b2 ? { b: o.b2 } : {}) }));
  // the same riddle with other shapes around it is still the same riddle
  q.key = q.riddle
    ? `${name}:${q.ask}`
    : `${name}:${q.ask}|${JSON.stringify(q.ans)}|${q.b ? JSON.stringify(q.b).length + ':' + hash(JSON.stringify(q.b)) : ''}`;
  return q;
}
export const hash = (t) => {
  let h = 7;
  for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h.toString(36);
};
