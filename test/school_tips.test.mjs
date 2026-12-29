// school_tips.test.mjs [samples] [maker | weeks]: is every help line true for its own problem?
// This file works everything out again from the printed question and the line itself. It never looks at how a maker got there.
import { GENS, make, SLIPS } from '../js/school/gen.js';
import { rng } from '../js/math.js';

const N = +process.argv[2] || 200,
  only = process.argv[3];

// ---------- numbers out of words ----------
const NUM = '(?:\\d+/\\d+|[€$]?\\d[\\d,]*(?:\\.\\d+)?¢?)(?![\\w/])';
const val = (t) => {
  let s = String(t).replace(/,/g, '').trim();
  if (/^\d+ \d+\/\d+$/.test(s)) return +s.split(' ')[0] + val(s.split(' ')[1]);
  if (/^\d+\/\d+$/.test(s)) return s.split('/')[0] / s.split('/')[1];
  if (s.endsWith('¢')) return +s.slice(0, -1) / 100;
  return +s.replace(/[€$]/, '');
};
const near = (a, b) => Math.abs(a - b) < 1e-6;
const MIX = `(?:\\d+ \\d+/\\d+|${NUM})`;
const PLACE = {
  ten: 10,
  hundred: 100,
  thousand: 1000,
  whole: 1,
  dollar: 1,
  euro: 1,
  dime: 0.1,
  tenth: 0.1,
  hundredth: 0.01,
  'ten thousand': 10000,
  'hundred thousand': 100000,
};

// the two or more numbers the problem is about, without the trick number
function givens(p) {
  const clean = p.ask.replace(/\((nearest|to the)[^)]*\)/g, '');
  const l = (clean.match(new RegExp(MIX, 'g')) || []).map(val);
  if (p.extra != null) l.splice(l.indexOf(p.extra), 1);
  // a money story with two steps: so many times a price
  if (/profit/.test(p.gen)) for (const a of [...l]) for (const b of [...l]) l.push(a * b);
  return l;
}
const mod = (v, m) => Math.round((v - Math.floor(v / m + 1e-9) * m) * 1e6) / 1e6;
// does adding these make a new one of size P? does taking away open one of size P?
const makesNew = (l, P) => l.reduce((a, v) => a + mod(v, P), 0) >= P - 1e-9;
const opensOne = (a, b, P) => mod(a, P) < mod(b, P) - 1e-9;

// ---------- the claims. Each one is [what it looks like, is it true?] ----------
const CLAIMS = [
  [new RegExp(`(${MIX}) and (${MIX}) is (?:only )?(${MIX})(?= |\\.|!|,)`, 'g'), (m) => near(val(m[1]) + val(m[2]), val(m[3]))],
  [new RegExp(`(${MIX}) take away (${MIX}) is (${MIX})`, 'g'), (m) => near(val(m[1]) - val(m[2]), val(m[3]))],
  [new RegExp(`(${MIX}) times (${MIX}) is (${MIX})`, 'g'), (m) => near(val(m[1]) * val(m[2]), val(m[3]))],
  [new RegExp(`(${NUM}) (?:groups|rows|bags|jugs) (?:of|with) (${NUM})(?: each)? is (${NUM})`, 'g'), (m) => near(val(m[1]) * val(m[2]), val(m[3]))],
  [/(\d+) (\w+) and (\d+) \2( and the new one)? is (\d+) \2/g, (m) => +m[1] + +m[3] + (m[4] ? 1 : 0) === +m[5]],
  [/(\d+) and (\d+) is less than ten/g, (m) => +m[1] + +m[2] < 10],
  [
    /(?:That makes|That is|made) (?:a|\d+) new (ten thousand|hundred thousand|\w+)/g,
    (m, p) => !PLACE[m[1]] || sums(p).some((l) => makesNew(l, PLACE[m[1]])),
  ],
  [
    /You (?:opened|broke) (?:a|an) (ten thousand|hundred thousand|\w+)/g,
    (m, p) => p.gen === 'add_trade' || !PLACE[m[1]] || takes(p).some(([a, b]) => opensOne(a, b, PLACE[m[1]])),
  ],
  [
    /You did (\d) − (\d) in the/g,
    (m, p, g) =>
      +m[1] > +m[2] && takes(p).some(([a, b]) => digits(a).includes(m[2]) && digits(b).includes(m[1])) && digits(g).includes(String(m[1] - m[2])),
  ],
  [/You added (\d+) and (\d+) (?:at the bottom|in the denominator)/g, (m, p, g) => near(1 / (+m[1] + +m[2]), g)],
  [/You added the (\d+) to the top/g, (m, p, g) => givens(p).some((f) => f % 1 && near((+m[1] + topOf(p, f)) / botOf(p, f), g))],
  [
    new RegExp(`You (?:put|added) (${MIX}) and (${MIX})(?! at the bottom| in the denominator)`, 'g'),
    (m, p, g) => Number.isNaN(g) || near(val(m[1]) + val(m[2]), g) || near((val(m[1]) + val(m[2])) * 100, g),
  ],
  [
    new RegExp(`You took (${MIX}) away (?:from|one time\\. Split all of) (${MIX})`, 'g'),
    (m, p, g) => Number.isNaN(g) || near(val(m[2]) - val(m[1]), g),
  ],
  [new RegExp(`That is (${NUM}) (?:groups?|rows?) of (${NUM})`, 'g'), (m, p, g) => near(val(m[1]) * val(m[2]), g)],
  [/That is (\d[\d,]*) times too (big|small)/g, (m, p, g) => near(m[2] === 'big' ? g / val(p.ans) : val(p.ans) / g, val(m[1]))],
  [/You left out the (\d[\d,]*)/g, (m, p, g) => near(val(p.ans) - g, val(m[1]))],
  [/That is (\d+) (?:degrees|minutes) too (many|few)/g, (m, p, g) => near(g - val(p.ans), (m[2] === 'many' ? 1 : -1) * m[1])],
  [/Look at the sign: plus/g, (m, p) => /\+/.test(p.ask)],
  [/Look at the sign: take away/g, (m, p) => /−/.test(p.ask)],
  [/sign says times/g, (m, p) => /×/.test(p.ask)],
  [/the parentheses/g, (m, p) => /\(/.test(p.ask) || p.gen === 'write_expr' || p.opts?.some((o) => /\(/.test(o.v))],
  [/ends in 0/g, (m, p) => String(p.ans).endsWith('0')],
];
const fracText = (p, f) =>
  p.ask
    .match(/\d+\/\d+/g)
    .find((t) => near(val(t), f))
    .split('/')
    .map(Number);
const topOf = (p, f) => fracText(p, f)[0],
  botOf = (p, f) => fracText(p, f)[1];
const digits = (v) => String(v).replace('.', '');
// every pair or group of numbers that could be the sum, and every pair that could be the take away
function sums(p) {
  const l = givens(p).filter((v) => !Number.isNaN(v)),
    out = [l];
  for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) out.push([l[i], l[j]]);
  return out.concat(eqs(p));
}
function takes(p) {
  const l = givens(p),
    out = [];
  for (const a of l) for (const b of l) if (a > b) out.push([a, b]);
  return out.concat(eqs(p).map(([a, b]) => (a > b ? [a, b] : [b, a])));
}
// written sums say what they are about only on the picture
const eqs = (p) => (p.b?.k === 'column' ? [[p.b.a, p.b.b]] : []);

// General lines that are fine as they are, because the picture is there to point at.
const POINT = /Point at each one as you count/;
const bad = [],
  seen = {};
let lines = 0,
  claims = 0;
function check(name, args, p) {
  for (const s of p.slips || []) {
    if (!s.say) continue;
    lines++;
    const g = typeof s.v === 'object' ? NaN : val(s.v);
    const say = (why) =>
      bad.push(
        `${name} ${JSON.stringify(args)} ${s.why}: ${why}\n     ${p.ask} => ${JSON.stringify(p.ans)}, he said ${JSON.stringify(s.v)}\n     "${s.say}"`,
      );
    if (/NaN|undefined|null|Infinity/.test(s.say)) say('broken words');
    // "Is he right?" borrows its line from the maker inside, where the answer is a number: only the sums are read again here
    for (const [re, ok] of name === 'spot' ? CLAIMS.slice(0, 6) : CLAIMS)
      for (const m of s.say.matchAll(re)) {
        claims++;
        if (!ok(m, p, g)) say(`not true: "${m[0]}"`);
      }
    if (s.say === SLIPS[s.why] && !POINT.test(s.say)) (seen[s.why] ||= new Set()).add(name);
    if (/some go away, or you look for|everything goes together/.test(s.say)) say('a general line');
    if (s.say.length > 170) say(`too long, ${s.say.length} letters`);
  }
}

const list = [];
if (only === 'weeks')
  for (let g = 0; g < 6; g++)
    for (const w of (await import(`../js/school/weeks/g${g}.js`)).default)
      for (const x of [w.together, w.solo, w.build.items, w.story, w.test, [w.blip]].flat()) if (x) list.push([x[0], x[1] || {}]);
if (only !== 'weeks')
  for (const n of Object.keys(GENS)) if (!only || n === only) for (const a of GENS[n].ex.length ? GENS[n].ex : [{}]) list.push([n, a]);
const once = new Set();
for (const [n, a] of list) {
  const key = n + JSON.stringify(a);
  if (once.has(key)) continue;
  once.add(key);
  for (let i = 0; i < N; i++) check(n, a, make(n, a, rng(i * 131 + 7)));
}
const shown = {};
for (const t of bad) {
  const k = t.split(' ').slice(0, 3).join(' ');
  if ((shown[k] = (shown[k] || 0) + 1) < 3) console.log(t);
}
for (const w in seen) console.log(`general line still used for ${w}: ${[...seen[w]].join(' ')}`);
console.log(`${once.size} kinds of problems, ${lines} help lines read, ${claims} claims worked out again, ${bad.length} not true`);
process.exit(bad.length ? 1 : 0);
