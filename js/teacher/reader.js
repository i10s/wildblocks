// reader.js: reads numbers and number sentences the way a child hears them, and works each one out again.
// Nothing here trusts the words: "7 plus 5 is 13" is found, worked out, and reported as wrong.

/* ---------- exact numbers (fractions, never rounded) ---------- */
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
import { long } from './care.js';
import { plainly, story, answerOf, dueOf, swapOf } from './plainly.js';
import { follow, bringBack } from './follow.js';

export function Q(n, d = 1) {
  if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || !d) throw new RangeError('number too big to check');
  const g = gcd(n, d) || 1,
    s = d < 0 ? -1 : 1;
  return { n: (s * n) / g + 0, d: (s * d) / g };
}
const plus = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d),
  neg = (a) => Q(-a.n, a.d),
  minus = (a, b) => plus(a, neg(b));
const mult = (a, b) => Q(a.n * b.n, a.d * b.d),
  over = (a, b) => (b.n ? Q(a.n * b.d, a.d * b.n) : null);
const order = (a, b) => Math.sign(a.n * b.d - b.n * a.d),
  same = (a, b) => a.n === b.n && a.d === b.d;
const whole = (q) => q.d === 1,
  ZERO = Q(0),
  ONE = Q(1),
  TEN = Q(10);
export const num = (q) => q.n / q.d;
function decimal(s) {
  const [a, b = ''] = s.replace(/,/g, '').split('.');
  return Q(+((a || '0') + b), 10 ** b.length);
}

/* ---------- words ---------- */
const list = (s) => s.split(' '),
  SMALL = Object.fromEntries(
    list('zero one two three four five six seven eight nine ten eleven twelve thirteen ' + 'fourteen fifteen sixteen seventeen eighteen nineteen').map(
      (w, i) => [w, i],
    ),
  );
const TENS = Object.fromEntries(list('twenty thirty forty fifty sixty seventy eighty ninety').map((w, i) => [w, (i + 2) * 10]));
const PARTS = {
  half: 2,
  third: 3,
  fourth: 4,
  fifth: 5,
  sixth: 6,
  seventh: 7,
  eighth: 8,
  ninth: 9,
  tenth: 10,
  eleventh: 11,
  twelfth: 12,
  fifteenth: 15,
  sixteenth: 16,
  twentieth: 20,
  hundredth: 100,
  thousandth: 1000,
};
const PLACE = { one: ONE, ten: TEN, hundred: Q(100), thousand: Q(1000), tenth: Q(1, 10), hundredth: Q(1, 100), thousandth: Q(1, 1000) };
const single = (w) =>
  w === 'halves' ? 'half' : w === 'pennies' ? 'penny' : w === 'feet' ? 'foot' : w === 'inches' ? 'inch' : w.length > 2 ? w.replace(/s$/, '') : w;
// Every unit is a family and a size inside that family, so 1 foot and 12 inches can be compared.
const UNIT = {};
const family = (u, o) => {
  for (const [k, v] of Object.entries(o)) for (const w of k.split('|')) UNIT[w] = { u, by: v };
};
family('money', { 'cent|penny': 1, nickel: 5, dime: 10, quarter: 25, 'dollar|euro|buck': 100 });
family('inches', { inch: 1, foot: 12, yard: 36, mile: 63360 });
family('mm', { 'millimeter|mm': 1, 'centimeter|cm': 10, 'decimeter|dm': 100, meter: 1000, 'kilometer|km': 1e6 });
family('time', { 'second|sec': 1, 'minute|min': 60, 'hour|hr': 3600, day: 86400, week: 604800 });
family('ounces', { 'ounce|oz': 1, 'pound|lb': 16, ton: 32000 });
family('grams', { gram: 1, 'kilogram|kg|kilo': 1000 });
family('cups', { cup: 1, pint: 2, quart: 4, gallon: 16 });
family('ml', { 'milliliter|ml': 1, 'liter|litre': 1000 });
family('angle', { degree: 1 });
const HOLDERS = new Set(
  list(
    'group groups row rows bag bags box boxes set sets pile piles stack stacks pack packs plate plates jar jars nest nests team teams ' +
      'column columns hop hops jump jumps lot lots bunch bunches basket baskets tower towers tray trays bowl bowls line lines bundle bundles step steps shelf shelves crate crates',
  ),
);
const BIGGER = 'bigger|greater|more|larger|longer|taller|heavier|higher|older|wider|farther',
  SMALLER = 'smaller|less|fewer|shorter|lighter|lower|littler|younger|narrower|closer to zero';
// Words that are never part of a counted thing. Anything else after a number is a noun: "3 big cookies".
const RESERVED = new Set(
  list(
    `is are was were be been am equals equal make makes made making give gives gave giving get gets got getting has have had having leave leaves left total totals
 and or plus minus add adds added take takes taken away subtract times divide divided multiply multiplied share shared split into by of in on at to from than not no never
 what how which who where when why if so then now that this it you we he she they i me us him her them his your my our the a an each every apiece another need needs more less fewer
 hop jump count start land lands reach reaches round rounds rounded between even odd same as because but for with without all altogether both also just only exactly almost about nearly around
 can could do does did will would let lets look see try think tell show build put point draw tap drag find finds found eat eats ate lose loses lost remainder extra past after before till until
 come comes came go goes went means mean stand stands worth over under next last first there here up down back out off through than too very really still already yet right wrong correct
 bigger greater larger longer taller heavier higher smaller shorter lighter lower half quarter double twice triple between apart fits fit per nearest friends friend buddies buddy partners partner
 cover covers covered hold holds held cost costs weigh weighs lasts
 shows breaks splits halfway closer close prime multiple factor divisible becomes become turns turn adds saw said say says wants want feels feel perimeter area answer whole`
      .replace(/\n/g, ' ')
      .replace(/ +/g, ' '),
  ),
);

const GLYPH = {
  '½': '1/2',
  '⅓': '1/3',
  '⅔': '2/3',
  '¼': '1/4',
  '¾': '3/4',
  '⅕': '1/5',
  '⅖': '2/5',
  '⅗': '3/5',
  '⅘': '4/5',
  '⅙': '1/6',
  '⅚': '5/6',
  '⅛': '1/8',
  '⅜': '3/8',
  '⅝': '5/8',
  '⅞': '7/8',
};
export function tidy(s) {
  return String(s ?? '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/([a-z])-(?=[a-z])/g, '$1 ')
    .replace(/[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]/g, (c) => ` ${GLYPH[c]} `)
    .replace(/[’‘`]/g, "'")
    .replace(/[“”"*_]{2,}|[“”"]/g, ' ')
    .replace(/[×✕✖·]/g, ' × ')
    .replace(/÷/g, ' ÷ ')
    .replace(/[−‒–]/g, ' - ')
    .replace(/—/g, ' , ')
    .replace(/¢/g, ' cents ')
    .replace(/°/g, ' degrees ')
    .replace(/\u00a0/g, ' ')
    .replace(/o'\s?clock/g, 'oclock')
    .replace(/\b(a|p)\.m\./g, '$1m')
    .replace(/\b(is|are|was|were|does|do|did|has|have)n't\b/g, '$1 not')
    .replace(/\bcan't\b|\bcannot\b/g, 'can not')
    .replace(/\bwon't\b/g, 'will not')
    .replace(/\b(that|it|there|what|here|he|she|how|where|who)'s\b/g, '$1 is')
    .replace(/\b(you|we|they)'ve\b/g, '$1 have')
    .replace(/\b(you|we|they)'re\b/g, '$1 are')
    .replace(/\b(you|we|i|it|that|they)'ll\b/g, '$1 will')
    .replace(/\bi'm\b/g, 'i am')
    .replace(/\blet's\b/g, 'lets')
    .replace(/(\d)\s?r\s?(\d+)\b/g, '$1 remainder $2')
    .replace(/\bremainder of\b/g, 'remainder')
    .replace(/\bequals? to\b/g, 'equal')
    .replace(/\.{2,}|…/g, ' , ');
}
export function sentences(s) {
  // each one with a flag for questions; dots inside 2.50 and commas inside 1,200 stay put
  const out = [];
  for (const m of tidy(s).matchAll(/((?:[^.!?;:\n]|\.(?=\d)|:(?=\d\d\b))+)([.!?;:\n]*)/g)) if (m[1].trim()) out.push({ t: m[1].trim(), q: m[2].includes('?') });
  return out;
}

/* ---------- tokens ---------- */
const either = (...list) => new RegExp(list.map((r) => r.source).join('|'), 'g'); // groups are numbered from left to right across the whole list
const TOK = either(
  /(\d{1,2}):([0-5]\d)(?!\d)(?:\s*[ap]m\b)?/, // 1, 2: a time
  /\d{1,2}:\d\d/, // a time that cannot be, like 3:65
  /[€$]\s?(\d[\d,]*(?:\.\d{1,2})?|\.\d\d)/, // 3: money
  /\d+(?:st|nd|rd|th)\b/, // 1st, 2nd
  /(\d+)\s+(\d+)\/(\d+)/, // 4, 5, 6: a mixed number
  /(\d+)\/(\d+)/, // 7, 8: a fraction
  /\d+-[a-z]+/, // 3-digit
  /((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?|\.\d+)(%|'?s\b)?/, // 9, 10: a number, maybe percent, maybe "5s"
  /([+\-×*÷/=<>()≤≥≠?])/, // 11: a sign
  /([a-z]+(?:'[a-z]+)?)|(,)/, // 12, 13: a word, a comma
);
const N = (q, x = {}) => ({ k: 'n', q, ...x }),
  W = (v) => ({ k: 'w', v }),
  OP = (v) => ({ k: 'o', v });
const POINTER = new Set(
  list(
    'this that which each every next last another other no any some the only little big good hard easy new first right wrong same tricky fun easier harder red blue green yellow silly correct',
  ),
);
export function tokens(text) {
  const out = [];
  for (const m of tidy(text).matchAll(TOK)) {
    const prev = out.at(-1);
    if (m[1] != null) out.push(+m[1] >= 1 && +m[1] <= 12 ? { k: 'c', m: (+m[1] % 12) * 60 + +m[2] } : W('badtime'));
    else if (m[3] != null) out.push({ k: '$', q: mult(decimal(m[3]), Q(100)) });
    else if (m[4] != null) out.push(+m[6] ? N(Q(+m[4] * +m[6] + +m[5], +m[6]), { mixed: 1 }) : W('badfraction'));
    else if (m[7] != null) out.push(+m[8] ? N(Q(+m[7], +m[8]), { frac: 1, top: +m[7], bot: +m[8] }) : W('badfraction'));
    else if (m[9] != null) {
      const q = decimal(m[9]);
      out.push(N(m[10] === '%' ? Q(q.n, q.d * 100) : q, m[10] === '%' ? { frac: 1 } : { many: /s$/.test(m[10] || ''), dec: /\./.test(m[9]) }));
    } else if (m[11] != null) {
      if (m[11] === '-' && !(prev && ((prev.k !== 'w' && prev.k !== 'o') || prev.v === ')' || (prev.k === 'w' && !RESERVED.has(prev.v))))) out.push(OP('neg'));
      else out.push(OP(m[11] === '*' ? '×' : m[11]));
    } else if (m[12] != null) out.push(W(m[12]));
    else if (m[13] != null) out.push(W(','));
    else out.push(W(m[0].includes(':') ? 'badtime' : m[0].replace(/^\d+-?/, 'nth')));
  }
  return digits(out.flatMap((t, i, a) => (t.v === 'neg' ? [] : a[i - 1]?.v === 'neg' && t.k === 'n' ? [N(neg(t.q))] : [t])));
}
function digits(T) {
  // number words become numbers, "3 hundred" becomes 300
  const out = [];
  for (let i = 0; i < T.length;) {
    const t = T[i],
      r = t.k === 'w' ? wordNumber(T, i, out) : null;
    if (r) {
      out.push(r.t);
      i = r.j;
      continue;
    }
    const x = T[i + 1]?.v;
    if (t.k === 'n' && whole(t.q) && (x === 'hundred' || x === 'thousand')) {
      out.push(N(mult(t.q, PLACE[x]), { place: x }));
      i += 2;
      continue;
    }
    if (t.k === 'w' && t.v === 'x' && out.at(-1)?.k === 'n' && T[i + 1]?.k === 'n') out.push(OP('×'));
    else out.push(t);
    i++;
  }
  return out;
}
function wordNumber(T, i, before) {
  const w = (k) => (T[k]?.k === 'w' ? T[k].v : ''),
    v = w(i),
    nx = w(i + 1),
    prev = before.at(-1);
  const many = /^(twos|threes|fours|fives|sixes|sevens|eights|nines)$/.test(v) && v.replace(/^sixes$/, 'sixs').replace(/s$/, '');
  if (many) return { t: N(Q(SMALL[many]), { many: true }), j: i + 1 };
  if (!(v in SMALL || v in TENS)) return null;
  if (
    v === 'one' &&
    ((prev?.k === 'w' && POINTER.has(prev.v)) ||
      (/^(at|day|of|by|way|thing|another|time|who|that|is|right)$/.test(nx) && !(nx === 'is' && /ones?$/.test(w(i + 2)))))
  )
    return null;
  if (prev?.v === 'in' && before.some((t) => /^(cut|split|break|fold|chop|snap)s?$/.test(t.v)) && (!nx || nx === ',')) return null; // "cut it in two"
  if (
    v === 'one' &&
    /^(is|has|gets|was)$/.test(w(i + 2)) &&
    /^[a-z]/.test(nx) &&
    !RESERVED.has(nx) &&
    !(nx in UNIT) &&
    !(nx in PARTS) &&
    !(nx in PLACE) &&
    !HOLDERS.has(nx)
  )
    return null; // "one part is 6"
  if (v === 'ten' && (/^(frames?|rods?|sticks?)$/.test(nx) || prev?.v === 'nearest')) return null;
  if (prev?.v === 'nearest' && v === 'one') return null;
  if (v === 'ten' && ((prev?.k === 'n' && same(prev.q, ONE)) || prev?.v === 'a')) return null; // "1 ten", "a ten": the parser reads these as a place
  let sum = 0,
    j = i,
    part = 0,
    place = null,
    got = false;
  for (;;) {
    const a = w(j);
    if (a in TENS && !part) {
      part = TENS[a];
      j++;
      if (w(j) in SMALL && SMALL[w(j)] > 0 && SMALL[w(j)] < 10 && w(j + 1) !== 'ones') {
        part += SMALL[w(j)];
        j++;
      }
      got = true;
    } else if (a in SMALL && !part) {
      part = SMALL[a];
      j++;
      got = true;
    } else break;
    if (w(j) === 'hundred') {
      part *= 100;
      place = 'hundred';
      j++;
      if (more(j)) {
        const k = w(j) === 'and' ? j + 1 : j,
          r = under100(k);
        part += r.v;
        j = r.j;
        place = null;
      }
    }
    if (w(j) === 'thousand') {
      sum += part * 1000;
      part = 0;
      place = 'thousand';
      j++;
      if (more(j)) {
        if (w(j) === 'and') j++;
        place = null;
        continue;
      }
    }
    break;
  }
  function more(k) {
    const a = w(k) === 'and' ? w(k + 1) : w(k),
      b = w(k) === 'and' ? w(k + 2) : w(k + 1);
    return (a in SMALL || a in TENS) && !/^(tens?|ones?|hundreds?)$/.test(b);
  }
  function under100(k) {
    const a = w(k);
    if (a in TENS) {
      const b = SMALL[w(k + 1)];
      return b > 0 && b < 10 ? { v: TENS[a] + b, j: k + 2 } : { v: TENS[a], j: k + 1 };
    }
    return { v: SMALL[a], j: k + 1 };
  }
  return got ? { t: N(Q(sum + part), { word: v === 'one' && j === i + 1 ? 'one' : 1, ...(place ? { place } : {}) }), j } : null;
}

/* ---------- expressions: one value with its unit ---------- */
// A value: { q, u: unit family, own: count in its own unit, clock, frac, list: parts joined by a loose "and", div: [a, b], by: [sides], calc: something was worked out }
function parser(T) {
  const w = (i) => (T[i]?.k === 'w' ? T[i].v : ''),
    o = (i) => (T[i]?.k === 'o' ? T[i].v : ''),
    val = (q, x = {}) => ({ q, ...x });
  const measure = (n, name) => {
    const k = single(name),
      U = UNIT[k];
    return U ? val(mult(n, Q(U.by)), { u: U.u, own: n, name: k, ...(k === 'quarter' ? { alts: [val(mult(n, Q(1, 4)), { frac: 1 })] } : {}) }) : null;
  };
  const hour = (i) => {
    const t = T[i];
    if (t?.k === 'c') return { m: t.m, j: i + 1 };
    if (t?.k === 'n' && whole(t.q) && t.q.n >= 1 && t.q.n <= 12) return { m: (t.q.n % 12) * 60, j: w(i + 1) === 'oclock' ? i + 2 : i + 1 };
    if (/^(noon|midnight)$/.test(w(i))) return { m: 0, j: i + 1 };
    return null;
  };
  const clock = (m) => val(Q(((Math.round(m) % 720) + 720) % 720), { clock: 1 });
  const nouns = (j) => {
    let k = 0;
    while (k < 3 && T[j]?.k === 'w' && T[j].v !== ',' && !RESERVED.has(T[j].v) && !(T[j].v in UNIT)) {
      j++;
      k++;
    }
    if (k && w(j) === 'of' && T[j + 1]?.k === 'w' && !RESERVED.has(w(j + 1)) && !(w(j + 1) in SMALL)) j += 2;
    return j;
  };
  // After an amount of time: "15 minutes after 3:50", "10 past 4", "5 minutes to 3".
  const around = (v, j, bare) => {
    const x = w(j);
    if (!(v.u === 'time' || (bare && x === 'past'))) return null;
    const h = /^(past|after|before|to|till|until)$/.test(x) ? hour(j + 1) : null;
    if (!h || (x === 'to' && T[j + 1].k !== 'c' && v.name !== 'minute')) return null;
    const m = bare ? num(v.q) : num(v.q) / 60;
    return { v: clock(h.m + (/past|after/.test(x) ? m : -m)), j: h.j };
  };
  function atom(i) {
    const t = T[i];
    if (!t) return null;
    if (o(i) === '(') {
      const r = sum(i + 1);
      return r && o(r.j) === ')' ? { v: { ...r.v, list: undefined }, j: r.j + 1 } : null;
    }
    if (t.k === 'c') return { v: val(Q(t.m), { clock: 1 }), j: w(i + 1) === 'oclock' ? i + 2 : i + 1 };
    if (t.k === '$') return { v: val(t.q, { u: 'money', own: Q(t.q.n, t.q.d * 100), dollars: 1 }), j: i + 1 };
    if (t.k === 'n') return counted(t, i + 1);
    if (t.k !== 'w') return null;
    const v = t.v,
      nx = w(i + 1);
    if (v === 'half' || v === 'quarter') {
      const h = /^(past|after)$/.test(nx) || (v === 'quarter' && /^(to|till|before)$/.test(nx)) ? hour(i + 2) : null,
        k = v === 'half' ? 30 : 15;
      if (h) return { v: clock(h.m + (/past|after/.test(nx) ? k : -k)), j: h.j };
      if (v === 'half' && /^an?$/.test(nx) && (single(w(i + 2)) in UNIT || w(i + 2) === 'dozen'))
        return w(i + 2) === 'dozen' ? { v: val(Q(6)), j: i + 3 } : { v: measure(Q(1, 2), w(i + 2)), j: i + 3 };
      if (v === 'half' && nx === 'dollar') return { v: measure(Q(1, 2), 'dollar'), j: i + 2 };
      if (w(i - 1) === 'in' || nx === 'way') return null;
      return v === 'half' ? { v: val(Q(1, 2), { frac: 1 }), j: i + 1 } : { v: measure(ONE, 'quarter'), j: i + 1 };
    }
    if (v === 'double' || v === 'twice' || v === 'triple') {
      const r = atom(i + 1);
      return r
        ? { v: val(mult(r.v.q, Q(v === 'triple' ? 3 : 2)), { ...r.v, own: undefined, calc: 1, q: mult(r.v.q, Q(v === 'triple' ? 3 : 2)) }), j: r.j }
        : null;
    }
    if (v === 'noon' || v === 'midnight') return { v: clock(0), j: i + 1 };
    if (/^(an?|one|each|every)$/.test(v)) {
      const s = nx;
      if (s === 'half' || (s === 'quarter' && /^(of|past|after|to|till|before)$/.test(w(i + 2))))
        return s === 'quarter' && w(i + 2) === 'of' ? { v: val(Q(1, 4), { frac: 1 }), j: i + 2 } : atom(i + 1);
      if (/^an?$/.test(v) && s in PARTS && s !== 'second') return { v: val(Q(1, PARTS[s]), { frac: 1 }), j: i + 2 };
      if (s === 'dozen') return { v: val(Q(12)), j: i + 2 };
      if (s === 'whole') return { v: val(ONE), j: i + 2 };
      if (s === 'pair') return { v: val(Q(2), { calc: 0 }), j: i + 2 };
      if (/^(ten|hundred|thousand)$/.test(s)) return { v: val(PLACE[s], { place: [[PLACE[s], ONE]] }), j: i + 2 };
      if (s in UNIT) {
        const m = measure(ONE, s),
          a = around(m, i + 2);
        return a || { v: m, j: i + 2 };
      }
    }
    return null;
  }
  function counted(t, j) {
    // a number and what it counts
    let v = val(t.q, {
      ...(t.frac ? { frac: 1 } : {}),
      ...(t.mixed ? { mixed: 1 } : {}),
      ...(t.dec ? { dec: 1 } : {}),
      ...(t.many ? { many: 1 } : {}),
      ...(t.word ? { word: t.word } : {}),
    });
    const x = w(j),
      s = single(x),
      one = same(t.q, ONE);
    if (t.place) v.place = [[PLACE[t.place], Q(t.q.n / PLACE[t.place].n)]];
    if (x === 'and' && whole(t.q) && !t.frac && !t.place) {
      const r = part(j + 1);
      if (r) return { v: val(plus(t.q, r.v.q), { mixed: 1 }), j: nouns(r.j) };
    }
    if (whole(t.q) && !t.frac && s in PARTS && (x !== s || one) && x !== 'half') {
      const p = PLACE[s];
      return { v: val(Q(t.q.n, PARTS[s]), { frac: 1, ...(p ? { place: [[p, t.q]] } : {}) }), j: nouns(j + 1) };
    }
    if (x === 'half' && one) return { v: val(Q(1, 2), { frac: 1 }), j: nouns(j + 1) };
    if (s in PLACE && (x !== s || one || x === 'ten')) return { v: val(mult(t.q, PLACE[s]), { place: [[PLACE[s], t.q]] }), j: j + 1 };
    if (x === 'oclock') return { v: clock((t.q.n % 12) * 60), j: j + 1 };
    if (x === 'dozen') return { v: val(mult(t.q, Q(12))), j: nouns(j + 1) };
    if (/^pairs?$/.test(x)) return { v: val(mult(t.q, Q(2)), { alts: [val(t.q)] }), j: nouns(j + 1) };
    if (/^wholes?$/.test(x)) return { v, j: j + 1 };
    if (x === 'percent') return { v: val(Q(t.q.n, t.q.d * 100), { frac: 1 }), j: j + 1 };
    if (/^squares?$/.test(x)) {
      const U = UNIT[single(w(j + 1))];
      return U ? { v: val(mult(t.q, Q(U.by * U.by)), { u: 'sq ' + U.u, own: t.q }), j: j + 2 } : { v, j: w(j + 1) === 'units' ? j + 2 : j + 1 };
    }
    if (s in UNIT) {
      v = { ...measure(t.q, x), ...(t.word ? { word: t.word } : {}) };
      return around(v, j + 1) || { v, j: j + 1 };
    }
    const p = around(v, j, true);
    if (p) return p;
    if (x === 'more' && !/than/.test(w(j + 1)) && !(w(j + 2) === 'than')) {
      v.more = 1;
      j++;
      if (single(w(j)) in UNIT) return { v: measure(t.q, w(j)), j: j + 1 };
      if (single(w(j)) in PLACE && w(j) !== 'one') return { v: { ...v, q: mult(t.q, PLACE[single(w(j))]) }, j: j + 1 };
    }
    const k = nouns(j);
    if (HOLDERS.has(x) || (k > j && /^(with|have|has|hold|holds|that|each|,)$/.test(w(k)))) v.holder = 1;
    v.noun = T.slice(j, k)
      .map((q) => q.v)
      .join(' ');
    return { v, j: HOLDERS.has(x) || (/^(equal|even|big|little|small|tiny|same)$/.test(x) && HOLDERS.has(w(j + 1))) ? j : k, noun: k };
  }
  function part(i) {
    const t = T[i];
    if (t?.k === 'n' && t.frac && t.top < t.bot) return { v: val(t.q), j: i + 1 };
    if (/^(an?|one)$/.test(w(i)) && w(i + 1) in PARTS) return { v: val(Q(1, PARTS[w(i + 1)])), j: i + 2 };
    if (/^an?$/.test(w(i)) && w(i + 1) === 'quarter') return { v: val(Q(1, 4)), j: i + 2 };
    const s = single(w(i + 1));
    return t?.k === 'n' && whole(t.q) && w(i + 1) !== s && s in PARTS && t.q.n < PARTS[s] ? { v: val(Q(t.q.n, PARTS[s])), j: i + 2 } : null;
  }
  // "4 groups of 6", "4 bags with 6 in each", "4 bags, each with 6"
  function groups(a, j) {
    let k = j;
    while (/^(equal|even|big|little|small|tiny|same)$/.test(w(k))) k++;
    const held = HOLDERS.has(w(k));
    if (held) k++;
    if (held && w(k) === 'of') {
      const r = atom(k + 1);
      return r ? { v: times(a, r.v), j: nouns(r.j) } : null;
    }
    if (!held && !a.holder) return null;
    let each = false,
      n = 0;
    k = nouns(k);
    while (n < 5 && /^(with|that|have|has|hold|holds|and|each|every|of|them|,)$/.test(w(k))) {
      if (/^(each|every)$/.test(w(k))) each = true;
      k++;
      n++;
      if (each && T[k]?.k === 'w' && !RESERVED.has(w(k))) k = nouns(k);
    }
    if (!n) return null;
    const r = atom(k);
    if (!r) return null;
    k = nouns(r.j);
    if (!each) {
      if (w(k) === 'in' && /^(each|every)$/.test(w(k + 1))) k = nouns(k + 2);
      else if (/^(each|apiece)$/.test(w(k))) k = nouns(k + 1);
      else return null;
    }
    return { v: times(a, r.v), j: k };
  }
  const times = (a, b) => ({
    q: mult(a.u && !b.u ? a.q : a.q, b.q),
    u: a.u || b.u,
    own: a.own && !b.u ? mult(a.own, b.q) : b.own ? mult(a.q, b.own) : undefined,
    name: a.name || b.name,
    calc: 1,
  });
  function split(a, b) {
    if (!b.q.n) return null;
    if (a.u && b.u === a.u) return { q: over(a.q, b.q), calc: 1, div: [a.q, b.q] };
    return { q: over(a.q, b.q), u: a.u, own: a.own ? over(a.own, b.q) : undefined, name: a.name, calc: 1, div: [a.q, b.q] };
  }
  function term(i) {
    let l = atom(i);
    if (!l) return null;
    for (;;) {
      const j = l.j,
        x = w(j),
        g = groups(l.v, j);
      if (g) {
        l = g;
        continue;
      }
      if (T[j]?.k === 'n' && T[j].many && !l.v.u && whole(l.v.q) && !l.v.calc) {
        l = { v: { q: mult(l.v.q, T[j].q), calc: 1, sevens: 1 }, j: j + 1 }; // "4 sevens"
        continue;
      }
      let r = null,
        k = j;
      if (HOLDERS.has(x) || (/^(equal|even|big|little|small|tiny|same)$/.test(x) && HOLDERS.has(w(j + 1)))) {
        l = { ...l, j: nouns(j) };
        if (l.j === j) break;
        continue;
      }
      if (o(j) === '×' || x === 'times' || (x === 'multiplied' && w(j + 1) === 'by')) {
        k = j + (x === 'multiplied' ? 2 : 1);
        if (x === 'times' && w(k) === 'as') {
          while (w(k) && k < j + 7 && !(w(k) === 'as' && k > j + 1)) k++;
          k++;
        } else if (x === 'times' && new RegExp(`^(${BIGGER})$`).test(w(k)) && w(k + 1) === 'than') k += 2;
        r = atom(k);
        if (!r) break;
        l = { v: times(l.v, r.v), j: r.j };
        continue;
      }
      if ((x === 'of' && (l.v.frac || l.v.alts)) || (x === 'out' && w(j + 1) === 'of')) {
        k = j + (x === 'out' ? 2 : 1);
        if (/^(the|all|those|these)$/.test(w(k))) k++;
        r = term(k);
        if (!r) break;
        const f = l.v.alts?.[0] || l.v;
        l = { v: x === 'out' ? { q: over(f.q, r.v.q) || ZERO, frac: 1, calc: 1 } : times(f, r.v), j: r.j };
        continue;
      }
      if (o(j) === '÷' || o(j) === '/' || x === 'divided' || x === 'shared' || x === 'split' || x === 'cut' || x === 'dealt') {
        k = j + 1;
        if (x) {
          while (/^(up|equally|evenly|fairly|out)$/.test(w(k))) k++;
          if (!/^(by|into|among|between|with|to|in)$/.test(w(k))) break;
          k++;
        }
        r = sum(k);
        if (!r || (r.v.list && x !== 'divided')) {
          r = atom(k);
          if (!r || (x && w(r.j) === 'and')) break;
        }
        if (!x || r.v.list) r = atom(k);
        const v = split(l.v, r.v);
        if (!v) break;
        l = { v, j: nouns(r.j) };
        if (/^(equal|even|same)$/.test(w(l.j)) && w(l.j + 1)) l.j = nouns(l.j + 2 - (HOLDERS.has(w(l.j + 1)) ? 0 : 1));
        else if (HOLDERS.has(w(l.j))) l.j++;
        continue;
      }
      if (x === 'by' && !l.v.u && whole(l.v.q)) {
        r = atom(j + 1);
        if (!r || r.v.many) break;
        l = { v: { q: mult(l.v.q, r.v.q), by: [...(l.v.by || [l.v.q]), r.v.q], calc: 1 }, j: r.j };
        continue;
      }
      break;
    }
    return l;
  }
  function join(a, b, s, loose) {
    // add or take away, keeping units honest
    const op = s > 0 ? plus : minus;
    if (a.clock && b.u === 'time') return { ...clock(num(a.q) + (s * num(b.q)) / 60), calc: 1 };
    if (a.u === 'time' && b.clock && s > 0) return join(b, a, 1);
    if (a.clock && b.clock) return s < 0 ? { q: Q(((num(minus(a.q, b.q)) + 720) % 720) * 60), u: 'time', calc: 1 } : null;
    if (a.clock || b.clock || (a.by && b.by)) return null;
    if (a.u && b.u && a.u !== b.u) {
      const f = (p) => (p.alts && p.name === 'quarter' ? p.alts[0] : null),
        c = f(a),
        d = f(b);
      return c || d ? join(c || a, d || b, s, loose) : null;
    }
    const mixed = !!a.u !== !!b.u;
    if (mixed) {
      const n = a.u ? a : b,
        plain = a.u ? b : a;
      if (!n.own) return null;
      const q = mult(plain.q, over(n.q, n.own) || ONE),
        v = join(a.u ? a : { ...n, q, own: plain.q }, a.u ? { ...n, q, own: plain.q } : b, s, loose);
      return v;
    }
    const alts = a.alts && b.alts ? [{ q: op(a.alts[0].q, b.alts[0].q) }] : a.alts && b.frac ? [{ q: op(a.alts[0].q, b.q) }] : undefined;
    return {
      q: op(a.q, b.q),
      u: a.u,
      own: a.own && b.own && a.name === b.name ? op(a.own, b.own) : undefined,
      name: a.name === b.name ? a.name : undefined,
      calc: 1,
      place: s > 0 && a.place && b.place ? [...a.place, ...b.place] : undefined,
      dec: a.dec || b.dec,
      alts,
      ...(loose ? { list: [...(a.list || [a]), b] } : {}),
      terms: [...(a.terms || [a]), b],
    };
  }
  function pre(i) {
    // sentences that start with the doing word
    const v = w(i);
    let a, b, j;
    if (v === 'add' || v === 'sum' || v === 'total' || v === 'product') {
      j = i + 1;
      if (v !== 'add') {
        if (w(j) !== 'of') return null;
        j++;
      }
      a = term(j);
      if (!a) return null;
      let n = 1,
        r = a.v;
      for (;;) {
        let k = a.j,
          joined = false;
        while (/^(,|and|to|plus)$/.test(w(k)) || o(k) === '+') {
          k++;
          joined = true;
        }
        b = joined ? term(k) : null;
        if (!b) break;
        r = v === 'product' ? times(r, b.v) : join(r, b.v, 1);
        if (!r) return null;
        n++;
        a = b;
      }
      return n > 1 ? { v: { ...r, list: undefined }, j: a.j } : null;
    }
    if (v === 'take' || v === 'subtract') {
      j = i + 1;
      if (w(j) === 'away') j++;
      a = term(j);
      if (!a) return null;
      j = a.j;
      if (w(j) === 'away') j++;
      if (w(j) !== 'from') return null;
      b = term(j + 1);
      const r = b && join(b.v, a.v, -1);
      return r ? { v: r, j: b.j } : null;
    }
    if (v === 'difference' && /^(between|of)$/.test(w(i + 1))) {
      a = term(i + 2);
      if (!a || w(a.j) !== 'and') return null;
      b = term(a.j + 1);
      if (!b) return null;
      const r = order(a.v.q, b.v.q) >= 0 ? join(a.v, b.v, -1) : join(b.v, a.v, -1);
      return r ? { v: r, j: b.j } : null;
    }
    if (v === 'share' || v === 'split' || v === 'divide' || v === 'multiply') {
      a = atom(i + 1);
      if (!a) return null;
      j = a.j;
      while (/^(equally|evenly|fairly|up|out)$/.test(w(j))) j++;
      if (!/^(by|into|among|between|with)$/.test(w(j))) return null;
      b = atom(j + 1);
      if (!b || (w(b.j) === 'and' && atom(b.j + 1))) return null;
      const r = v === 'multiply' ? times(a.v, b.v) : split(a.v, b.v);
      if (!r) return null;
      j = nouns(b.j);
      if (/^(equal|even)$/.test(w(j))) j = nouns(j + 1);
      if (HOLDERS.has(w(j))) j++;
      return { v: r, j };
    }
    return null;
  }
  const seen = new Map();
  function sum(i) {
    if (!seen.has(i)) seen.set(i, total(i));
    return seen.get(i);
  }
  function total(i) {
    let l = pre(i) || term(i);
    if (!l) return null;
    const cuts = [];
    for (;;) {
      const j = l.j,
        x = w(j);
      let k = -1,
        s = 1,
        loose = false;
      if (o(j) === '+' || x === 'plus' || x === 'add') k = j + 1;
      else if (x === 'added' && w(j + 1) === 'to') k = j + 2;
      else if (o(j) === '-' || x === 'minus' || x === 'subtract') {
        k = j + 1;
        s = -1;
      } else if (x === 'take') {
        if (w(j + 1) !== 'away') break;
        k = j + 2;
        s = -1;
      } else if (/^(more|less|fewer)$/.test(x) && w(j + 1) === 'than') {
        const r = term(j + 2),
          v = r && join(r.v, l.v, x === 'more' ? 1 : -1);
        if (!v) break;
        l = { v, j: r.j };
        continue;
      } else if (x === 'less') {
        k = j + 1;
        s = -1;
      } else if (x === 'with') {
        const r = atom(j + 1);
        if (!r?.v.more) break;
        k = j + 1;
      } else if (l.v.place && !x && T[j]?.k === 'n') {
        const r = term(j);
        if (!r?.v.place) break;
        k = j;
      } else if (x === ',' || x === 'and') {
        k = j + 1;
        while (/^(and|then|another|also)$/.test(w(k))) k++;
        if (w(k) === 'take' && w(k + 1) === 'away') {
          k += 2;
          s = -1;
        } else if (w(k) === 'plus') k++;
        else loose = true;
      }
      if (k < 0) break;
      const r = term(k);
      if (!r) break;
      const glue = (l.v.place && r.v.place) || (l.v.u && r.v.u === l.v.u && !l.v.calc | !!l.v.unitsum && l.v.name !== r.v.name);
      if (x === ',' && loose && !glue) break;
      if (loose && glue) loose = false;
      if (loose && (r.v.clock || l.v.clock)) break;
      const v = join(l.v, r.v, s, loose);
      if (!v) break;
      if (/^(,|and)$/.test(x)) cuts.push([l.v, sum(k)?.v || r.v]);
      if (cuts.length) v.cuts = cuts;
      if (glue && !l.v.place) v.unitsum = 1;
      if (glue) v.calc = l.v.place && !l.v.place.some(([p]) => r.v.place.some(([k]) => order(k, p) >= 0)) ? 0 : 1;
      l = { v, j: r.j };
    }
    return l;
  }
  return { sum, term, atom };
}

/* ---------- comparing two values ---------- */
export function sameValue(a, b) {
  // true, false, or null when the two cannot be compared
  if (a.clock || b.clock) return a.clock && b.clock ? same(a.q, b.q) : null;
  const A = [a, ...(a.alts || [])],
    B = [b, ...(b.alts || [])];
  let known = false;
  for (const x of A)
    for (const y of B) {
      if ((x.u || null) === (y.u || null)) {
        known = true;
        if (same(x.q, y.q)) return true;
        continue;
      }
      if (x.u && y.u) continue;
      const n = x.u ? x : y,
        p = x.u ? y : x;
      known = true;
      if ((n.u === 'money' && !n.dollars && same(n.q, p.q)) || (n.own && (n.u !== 'money' || n.dollars || n.name === 'cent') && same(n.own, p.q))) return true;
    }
  return known ? false : null;
}
const compare = (a, b) =>
  (a.u || null) !== (b.u || null) && a.u && b.u ? null : a.clock !== b.clock ? null : order(a.u && !b.u ? a.own || a.q : a.q, b.u && !a.u ? b.own || b.q : b.q);

/* ---------- finding the claims ---------- */
const FACT = {}; // things a child is told about shapes and creatures, so "a triangle has 4 sides" is caught
const fact = (who, o) => {
  for (const n of who.split(' ')) FACT[n] = { ...(FACT[n] || {}), ...o };
};
const poly = (n) => ({ side: n, corner: n, angle: n, vertex: n, point: n });
fact('triangle', poly(3));
fact('square rectangle rhombus trapezoid quadrilateral parallelogram kite', poly(4));
fact('pentagon', poly(5));
fact('hexagon', poly(6));
fact('heptagon', poly(7));
fact('octagon', poly(8));
fact('circle', { side: 0, corner: 0, degree: 360 });
fact('cube', { face: 6, corner: 8, vertex: 8, edge: 12 });
fact('spider octopus', { leg: 8, arm: 8 });
fact('ant bee ladybug beetle insect bug butterfly', { leg: 6 });
fact('dog cat horse cow pig lion tiger elephant frog turtle bunny rabbit bear', { leg: 4, paw: 4 });
fact('bird chicken duck person kid penguin', { leg: 2, wing: 2, foot: 2, eye: 2 });
fact('crab', { leg: 10 });
fact('hand', { finger: 5 });
fact('starfish', { arm: 5 });
fact('tricycle', { wheel: 3 });
fact('bike bicycle', { wheel: 2 });
fact('car', { wheel: 4 });
fact('week', { day: 7 });
fact('year', { month: 12, week: 52, day: 365 });
fact('day', { hour: 24 });
fact('hour', { minute: 60 });
fact('minute', { second: 60 });
fact('touchdown', { point: 6 });
fact('dollar', { dime: 10, nickel: 20, quarter: 4, penny: 100, cent: 100 });
fact('euro', { cent: 100 });
const root = (w) =>
  ({
    vertices: 'vertex',
    feet: 'foot',
    people: 'person',
    pennies: 'penny',
    butterflies: 'butterfly',
    octopuses: 'octopus',
    bunnies: 'bunny',
    inches: 'inch',
    boxes: 'box',
  })[w] || w.replace(/s$/, '');

const FILL = new Set(
  list(
    'the a an that which it this so then and now just really exactly also you us we him her me i to up out into same as amount number thing ' +
      'all total in altogether answer always together still only hey yes wow burp of worth value size left long tall there here be ' +
      'will can does do your our my big whole , too see they he she blip each good nice great',
  ),
);
// The start of "that makes 13", "now you have 13", "each friend gets 4": 1 is who, 2 is the amount, 3 is the rest.
const OPENERS = 'so|and|now|then|wow|yes|yep|look|burp|great|good|nice|hooray|,';
const WHO =
  'that|it|this|the answer|the total|the sum|the difference|your answer|now you|now we|now there|you now|we now|so you|together they|altogether you|each \\w+|they each';
const GIVES = 'is|makes|are|have|has|gets?|gives(?: you| us)?|leaves(?: you| us)?(?: with)?|will be|was|equals?|make|adds up to|comes to';
const RESULT = new RegExp(`^(?:(?:${OPENERS}) )*(?:(${WHO}) )(?:now )?(?:${GIVES})(?: exactly| just| now)? #(\\d+)#(.*)$`);
const EQ =
  /^(is|are|was|were|equals?|=|makes?|made|making|gives?|gets?|got|leaves?|totals?|becomes?|turns|comes|adds?|means?|have|has|covers?|holds?|costs?|totals)$/;
const VAGUE = /\b(about|almost|nearly|around|roughly|close)\b/,
  HALT = /\b(what|how|who|where|when|if|or|but|because|while|until|why|like|for|than|before|after|next|from|with|without|over|needs?|on|at|by|not sure)\b/;
export function read(sentence) {
  // the sentence with each amount swapped for #0#, #1#... and the amounts themselves
  const T = tokens(sentence),
    P = parser(T),
    E = [];
  let s = '';
  for (let i = 0; i < T.length;) {
    const r = P.sum(i);
    if (r && r.j > i) {
      E.push(r.v);
      s += ` #${E.length - 1}#`;
      i = r.j;
      if (r.v.noun === undefined) continue;
      continue;
    }
    s += ' ' + (T[i].k === 'n' ? '9' : (T[i].v ?? ''));
    i++;
  }
  return { s: s.trim(), E };
}
export function evaluate(text) {
  // the whole text must be one amount: "3 tens and 14 ones", "1/2 of 8", "3:50 + 15 minutes"
  try {
    const T = tokens(String(text).replace(/=\s*\??\s*$/, '')),
      r = parser(T).sum(0);
    return r && r.j === T.length ? r.v : null;
  } catch {
    return null;
  }
}
export function amounts(text) {
  try {
    return sentences(text).flatMap(({ t }) => {
      const T = tokens(t),
        P = parser(T),
        out = [];
      for (let i = 0; i < T.length;) {
        const r = P.atom(i);
        if (r) {
          out.push(r.v);
          i = Math.max(i + 1, r.j);
        } else i++;
      }
      return out;
    });
  } catch {
    return [];
  }
}

export function show(v) {
  // the way it is written for a child
  if (v == null) return '';
  if (typeof v === 'string') return v;
  if (v.rem) return `${num(v.q)} R ${num(v.rem)}`;
  if (v.clock) {
    const m = num(v.q);
    return `${Math.floor(m / 60) || 12}:${String(m % 60).padStart(2, '0')}`;
  }
  if (v.u === 'money') {
    const c = num(v.q);
    return c >= 100 || v.dollars ? `$${(c / 100).toFixed(c % 100 || !Number.isInteger(c / 100) ? 2 : 0)}` : `${c} cents`;
  }
  if (v.u === 'time') {
    const m = num(v.q) / 60;
    return m >= 60 && m % 60 === 0 ? `${m / 60} hour${m === 60 ? '' : 's'}` : v.q.n % 60 ? `${num(v.q)} seconds` : `${m} minutes`;
  }
  const q = v.u && v.own ? v.own : v.q;
  if (whole(q)) return String(q.n);
  if (v.dec) return String(+num(q).toFixed(4));
  const a = Math.abs(q.n),
    k = Math.floor(a / q.d),
    s = q.n < 0 ? '-' : '';
  return k ? `${s}${k} ${a - k * q.d}/${q.d}` : `${s}${a}/${q.d}`;
}

const n$ = '#(\\d+)#',
  re = (s) => new RegExp(s.replace(/@/g, n$));
const near = (q, p) => {
  const k = over(q, p),
    f = Math.floor(num(k) + 0.5);
  return mult(Q(f), p);
}; // round half up
const inside = (a, x, b) => (order(a, x) < 0 && order(x, b) < 0) || (order(b, x) < 0 && order(x, a) < 0);
const LIST = (v) => v.list || [v],
  sumOf = (v) => (v.list ? v.list.map((x) => x.q).reduce(plus) : v.q);
function digitWorth(d, n, v) {
  const s = show({ q: n, dec: n.d !== 1 }).replace('-', ''),
    dot = s.includes('.') ? s.indexOf('.') : s.length,
    c = [...s];
  return c.some((ch, i) => ch !== '.' && +ch === num(d) && same(v, mult(d, Q(10 ** Math.max(0, dot - i - 1), 10 ** Math.max(0, i - dot)))));
}
const hasPlace = (n, v) =>
  same(n.q, v.q) ||
  (v.place &&
    v.place.every(([p, k]) => {
      const f = Math.floor(num(over(n.q, p)) + 1e-9);
      return (f === num(k) && v.place.length === 1) || f % 10 === num(k);
    }));
// Special ways of saying things. Each gives true, false or null (cannot tell).
const SAYS = [
  [
    '@ (?:still )?needs? (?:just )?@ (?:more )?(?:to|and it)(?: get)?(?: to)?(?: make| be| reach| fill)?(?: a| the)? @',
    (a, b, c) => same(plus(a.q, b.q), sumOf(c)),
  ],
  ['the (?:digit )?@ in @ (?:is worth|is really|really means|means|stands for|is)(?: the same as)?(?: a)? @', (d, n, v) => digitWorth(d.q, n.q, v.q)],
  ['in @ (?:, )?the (?:digit )?@ (?:is worth|is really|really means|means|stands for|is) @', (n, d, v) => digitWorth(d.q, n.q, v.q)],
  ['(?:break|split|cut|snap|pull|take)s? (?:the )?@ (?:apart )?(?:into|to|as) @', (a, b) => (b.list ? same(a.q, sumOf(b)) : null)],
  ['@ (?:is |can be |can )?(?:breaks?|broken|splits?|cut|cuts|comes?) (?:up |apart )?(?:into|as) @', (a, b) => (b.list ? same(a.q, sumOf(b)) : null)],
  ['@ (?:is|are) left', (a) => (a.list?.length === 2 && a.list[0].calc ? sameValue(...a.list) : null)],
  ['(?:trade|swap|change|exchange)s? @ for (?:a |the )?@', (a, b) => sameValue(a, b)],
  [
    '@ (?:is |are )?(?:round(?:s|ed)?)(?: up| down| off)? to(?: the nearest (ten|hundred|thousand|whole|one|tenth|dollar|euro)(?: number)?(?: is| gives you| makes| ,)?)? @',
    (a, p, b) => rounds(a, b, p),
    'raw',
  ],
  ['@ to the nearest (ten|hundred|thousand|whole|one|tenth|dollar|euro)(?: number)? is @', (a, p, b) => rounds(a, b, p), 'raw'],
  ['@ is (?:right |exactly )?halfway between @', (a, b) => (b.list?.length === 2 ? same(mult(a.q, Q(2)), sumOf(b)) : null)],
  [
    '@ (is|is not|comes|sits|lives|fits)(?: right| somewhere)?(?: in)? between @',
    (a, x, b) => {
      const r = b.list?.length === 2 ? inside(b.list[0].q, a.q, b.list[1].q) : null;
      return r == null ? null : x === 'is not' ? !r : r;
    },
    'raw',
  ],
  [
    '@ is (not )?(?:much |way |a lot )?closer to @ than(?: it is)?(?: to)? @',
    (a, x, b, c) => {
      const d = (y) => Math.abs(num(minus(a.q, y.q))),
        r = d(b) < d(c);
      return x ? !r : r;
    },
    'raw',
  ],
  ['@ and @ are @ apart', (a, b, c) => same(minus(a.q, b.q), c.q) || same(minus(b.q, a.q), c.q)],
  ['@ is @ (?:steps |hops |jumps )?(?:away )?from @', (a, b, c) => same(minus(a.q, c.q), b.q) || same(minus(c.q, a.q), b.q)],
  [
    '(?:from )?@ (?:up )?to @ is(?: just| exactly)? @',
    (a, b, c) => {
      if (a.clock && b.clock) return sameValue({ q: Q(((num(b.q) - num(a.q) + 720) % 720) * 60), u: 'time' }, c);
      const d = minus(b.q, a.q);
      return same(d, c.q) || same(neg(d), c.q);
    },
  ],
  ['@ from @ (?:is|leaves|makes|=|equals?)(?: you)?(?: with)? @', (a, b, c) => sameValue({ ...b, q: minus(b.q, a.q), own: undefined }, c)],
  ['@ (?:goes|go|fits|fit) into @ (?:exactly )?@', (a, b, c) => same(mult(a.q, c.q), b.q)],
  ['there (?:is|are) @ (?:groups? of )?@ (?:hiding )?in(?:side)? @', (k, b, a) => same(mult(k.q, b.q), a.q)],
  ['(?:there (?:is|are) )?@ in (?:every |each )?@', (a, b) => ((a.u && a.u === b.u) || a.sevens ? same(a.q, b.q) : null)], // 12 inches in a foot, 3 fours in 12
  ['@ @ (?:make|makes|is|are) @', (k, b, c) => (b.many ? same(mult(k.q, b.q), c.q) : null)],
  [
    '@ (?:is|are) (not )?(?:an? |both |all )?(even|odd)\\b',
    (a, x, p) => {
      const r = LIST(a).every((v) => whole(v.q) && (v.q.n % 2 === 0) === (p === 'even'));
      return x ? !r : r;
    },
    'raw',
  ],
  [
    '@ is (not )?(?:a )?prime',
    (a, x) => {
      let r = whole(a.q) && a.q.n > 1;
      for (let i = 2; i * i <= a.q.n; i++) if (a.q.n % i === 0) r = false;
      return x ? !r : r;
    },
    'raw',
  ],
  [
    '@ (?:is|are) (not )?(?:a )?(multiples?|factors?|divisible)(?: of| by) @',
    (a, x, w, b) => {
      const r = LIST(a).every((v) => (/fact/.test(w) ? b.q.n % v.q.n === 0 : v.q.n % b.q.n === 0));
      return x ? !r : r;
    },
    'raw',
  ],
  [
    '@ (?:is|are)(?: the)?(?: best)? (?:friends|buddies|partners|friend|buddy|partner) (?:of|for|with|that make|to make) (?:a )?@',
    (a, b) => same(sumOf(a), b.q) || (!a.list && same(plus(a.q, b.q), TEN)),
  ],
  [
    '@ are (not )?(?:both )?(?:the same|equal|equivalent|twins)',
    (a, x) => {
      if (!a.list) return null;
      const r = a.list.every((v) => sameValue(v, a.list[0]));
      return x ? !r : r;
    },
    'raw',
  ],
  [
    '\\b(?:each|every|one|per|a|an) [^#]*@ [^#]*(?:,|\\bso\\b|\\bthen\\b)[^#]*@ [^#]*\\b(?:have|has|is|are|make|makes|hold|holds|gives?|will have)\\b[^#]*@',
    (a, b, c) => (a.u || b.u || a.calc || b.calc || c.calc || !b.noun ? null : same(mult(a.q, b.q), c.q)),
  ],
  [
    '(after|before) @ comes @', // "After 99 comes 100"
    (w, a, b) => (w === 'after' ? order(b.q, a.q) > 0 : order(b.q, a.q) < 0),
    'raw',
  ],
  [
    '@ comes (right |just )?(after|before) @',
    (a, x, w, b) => {
      const d = num(minus(a.q, b.q)) * (w === 'after' ? 1 : -1);
      return x ? d === 1 : d > 0;
    },
    'raw',
  ],
  ['hand [^#]*@ [^#]*\\b(?:is|means|that is|shows|it is)\\b[^#]*@', (a, b) => (b.u === 'time' && !a.u ? num(b.q) / 60 === num(a.q) * 5 : null)],
];
function rounds(a, b, p) {
  const P = p && { ten: 10, hundred: 100, thousand: 1000, whole: 1, one: 1, dollar: a.u === 'money' ? 100 : 1, euro: a.u === 'money' ? 100 : 1 }[p];
  const t = p === 'tenth' ? [Q(1, 10)] : p ? [Q(P)] : [Q(10), Q(100), Q(1000), ONE, Q(1, 10), Q(1, 100)];
  return t.some((x) => same(near(a.q, x), b.q));
}

// Words between or after the amounts that say how they belong together, and the shapes that only tell what is there or what to do.
const STATES =
  /\b(is|are|was|were|stays?|remains?|makes?|equals?|means?|gives?|gets?|got|leaves?|left|have|has|now|so|total|same|than|goes|add up|adds up|reach|land|lands|need|needs|becomes?|turns?|covers?|holds?|costs?)\b|=/;
const CALM = new RegExp(
  [
    long('')`^(?:so |now |then |and |ok |, |first |next |burp |hey |look )*(?:put|look|draw|start|feed|use|try|take|give|count|tap|find|
      show|touch|move|build|drag|point|split|share|make|cut|break|see|think|hop|jump|go|do|say|tell|let|lets|picture|imagine|remember|
      check|fill|line|match|pretend|add)\b(?!.*(?:#\d+#.*){2}\b(?:is|are|makes?|gives?|leaves?|equals?|left|have|get|land|lands)\b)`,
    long('')`^(?:so |now |and |but |, |here |this |that |the \w+ |in this \w+ |on \w+ |look )*(?:there (?:is|are)|(?:here )?(?:is|are)|
      you have|we have|you see|i see|i put|i drew|i made|we need|it has|it shows|this shows|\w+ (?:has|have|had|puts?|packs?|counts?|
      sees?|finds?|bakes?|holds?|shows?|eats?|ate)) #\d+#(?! (?:is|are|makes?)\b)(?:(?!\b(?:so|now|left|total|altogether|in all|
      that is|that makes|leaves?|which)\b).)*$`,
    long('')`^(?:you|we|he|she|blip|ace|they) (?:need|want|have|like|get|try)s? to\b|\b(?:want|wants|need|needs|going) to (?:get|go|reach|
      land|give|find)\b|\b(?:so|then|and|,) (?:give|put|take|feed|hop|jump|move|slide|let|try|think|look|add|count)\b`,
    /\bgets? (?:you|us|it) to #\d+#$/,
    /\b(?:we|you|he|she) have to\b|\bsome (?:number|thing)\b|\bthat are all\b|\b(?:starts?|begins?|opens?) at #\d+# and (?:goes|lasts|runs|is|takes)\b/,
    /^(?:the )?(?:short|long|big|little|hour|minute) hand (?:is|points?|sits?)\b(?!.*\bminutes)/,
    /\bin the (?:ones|tens|hundreds) (?:place|seat|house|spot)\b|^if you see\b/,
    /\bcut in(?:to)? #\d+#(?: \w+)? and\b(?:(?!#).)*#\d+#(?: \w+)?$/,
    /\b(?:but|and) (?:there (?:is|are)|(?:we|you|he|she|it|blip) (?:have|has|see|sees)) only #\d+#(?: \w+)?$/,
    /^#\d+# (?:has|have|had) #\d+# (?:and|with|but) (?:#\d+#|\w+ (?:has|have) #\d+#)$/, // 52 has 5 tens and 2 ones is read elsewhere
  ]
    .map((r) => r.source)
    .join('|'),
);

// every number in a sentence, in digits or in words: "7 times seven" -> [7, 7]
const numbersOf = (t) =>
  (t.match(/\d[\d,]*(?:\.\d+)?|\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|t\w+teen|\w+teen|\w+ty)\b/g) || [])
    .map((x) => evaluate(x.replace(/,$/, ''))?.q)
    .filter(Boolean)
    .map(num);
// say: text to check. ctx.refs: values already worked out by the game ("that makes 13" may mean these). ctx.given: numbers the child was given.
export function claims(say, ctx = {}) {
  const out = [],
    refs = (ctx.refs || []).filter(Boolean),
    given = [...(ctx.given || [])];
  let last = null,
    at = null,
    goal = null, // where counting on should end
    row = 0; // how many numbers were counted out loud just now
  const heard = [];
  let before = '';
  const put = (t, ok, why = '') => out.push({ t, ok, why });
  let all;
  try {
    all = sentences(String(say ?? '').replace(/\?(?=\s*[=+\-−×÷])/g, '_')); // the ? in "7 + ? = 12" ends no sentence
  } catch {
    all = [];
  }
  let stock = null,
    asked = null,
    clockAt = null,
    cutIn = 0,
    swap = null,
    tensNow = null,
    each = 0,
    due = null, // what a little story must come to, once it is told
    was = null, // the sentence before this one: its words, what it came to, its numbers
    known = null;
  for (const { t: raw, q } of all) {
    const calc = last && last !== known && !last.u && last.q ? num(last.q) : null;
    was = was && { ...was, calc };
    known = last;
    const t = q ? raw : bringBack(raw, was),
      prior = was;
    was = { t, calc: null, nums: numbersOf(t) };
    let S, plain;
    const seen = out.length;
    try {
      plain = q ? t : plainly(t);
      S = read(plain);
    } catch {
      put(t, null, 'that number is too big to check');
      continue;
    }
    if (/badtime|badfraction/.test(S.s)) {
      put(t, false, 'that time or fraction cannot be');
      continue;
    }
    if (q && /^(so |and |now |then |ok |okay |hmm |, )*(is|are|does|do|will|would|can|could|should|what|how|which|who|where|if you)\b/.test(S.s)) {
      track(S, t, true);
      const v = answerOf(t);
      asked = v == null ? null : v;
      continue;
    } // a real question claims nothing, but the game knows its answer
    if (q && answerOf(t) != null) {
      asked = answerOf(t); // "8 plus what is 13?"
      continue;
    }
    if (asked != null) {
      // "It is 5." "There are 6." right after a question
      const m =
          /^(?:so |yes |that is |it is |it takes |there (?:is|are) |you (?:need|get|have) |the answer is |[b-hj-z] is )*(?:exactly |just )?#(\d+)#(?: \w+)?$/.exec(
            S.s,
          ),
        e = m && S.E[+m[1]];
      if (e?.q && !e.u) {
        const ok = Math.abs(num(e.q) - asked) < 1e-9;
        put(t, ok, ok ? '' : `the answer is ${+asked.toFixed(4)}`);
        last = { q: e.q, calc: 1 };
        asked = null;
        continue;
      }
      asked = null;
    }
    const friendly = swap && /\bit is (?:a |an )?(?:friendly |full |round |whole )(\d+)$/.exec(t);
    if (friendly) {
      put(t, swap.includes(+friendly[1]), swap.includes(+friendly[1]) ? '' : `it is ${swap[0]}`);
      swap = null;
      continue;
    }
    const both = swap && /\b(?:have|get|is|makes?|are)(?: now)? (\d+) and (\d+)$/.exec(t);
    if (both) {
      const ok = [both[1], both[2]].map(Number).sort().join() === [...swap].sort().join();
      put(t, ok, ok ? '' : `it is ${swap.join(' and ')}`);
      swap = null;
      continue;
    }
    swap = q ? null : swapOf(t);
    // "You had 3 tens. Break one and you have 2 tens and 10 ones."
    const broke =
      tensNow &&
      /^(?:if you |when you )?(?:break|trade|open|crack|swap) (?:one|a ten)(?: \w+)*? ?(?:,|and|so) (?:now )?(?:you |we )?(?:have|get|is|are)? ?(\d+|[a-z]+) tens? and (\d+|[a-z]+) ones?$/.exec(
        t,
      );
    if (broke) {
      const [x, y] = [broke[1], broke[2]].map((w) => num(evaluate(w === 'one' ? '1' : w)?.q || Q(-1))),
        ok = x === tensNow[0] - 1 && y === tensNow[1] + 10;
      put(t, ok, ok ? '' : `it is ${tensNow[0] - 1} tens and ${tensNow[1] + 10} ones`);
      tensNow = null;
      continue;
    }
    const tens = /(\d+|[a-z]+) tens(?: and (\d+|[a-z]+) ones?)?$/.exec(t);
    tensNow = tens && evaluate(tens[1]) ? [num(evaluate(tens[1]).q), tens[2] ? num(evaluate(tens[2])?.q || Q(0)) : 0] : null;
    // "Every nest has 3 eggs. With 6 nests that is 18 eggs."
    const many =
      each &&
      /^(?:with|so|for|in|then|and|now) ?(?:for |in |with )?(\d+|[a-z]+) \w+(?:,)? (?:that is|that makes|there are|you need|we need|have|need|make|is) (\d+|[a-z]+)(?: \w+)?$/.exec(
        t,
      );
    if (many && evaluate(many[1]) && evaluate(many[2])) {
      const v = num(evaluate(many[1]).q) * each,
        ok = num(evaluate(many[2]).q) === v;
      put(t, ok, ok ? '' : `it is ${v}`);
      each = 0;
      continue;
    }
    const per = /^(?:every|each|one) \w+ (?:has|gets|holds|needs|eats|wants|costs) (\d+|[a-z]+)(?: \w+)?$/.exec(t);
    each = per && evaluate(per[1]) ? num(evaluate(per[1]).q) : 0;
    // "It was 2:15. After 20 minutes it was 2:40."
    const tick =
      /^(?:in|after|then) (.+? (?:minutes?|hours?|min))(?: more)?(?: later)?(?: ?,)? (?:it|that|the clock|the time)? ?(?:will be|is|was|shows|says|will say|will show) (\d+:\d\d)$/.exec(
        t,
      );
    if (tick && clockAt) {
      const v = evaluate(`${clockAt} + ${tick[1]}`),
        ok = v ? sameValue(v, evaluate(tick[2])) : null;
      put(t, ok, ok ? '' : `it is ${show(v)}`);
      clockAt = tick[2];
      continue;
    }
    clockAt = !q && S.E.length === 1 && S.E[0].clock ? /\d+:\d\d/.exec(t)?.[0] || clockAt : clockAt;
    // "The pie is cut into 6 pieces. You ate 2, so 4/6 is left."
    const cut = /\bcut in(?:to)? (\d+|[a-z]+)(?: \w+)?$/.exec(t),
      ate =
        cutIn &&
        /\b(?:ate|took|used|gave away|eat|take|sold) (\d+|[a-z]+)(?: of them| pieces?| slices?)?(?:,| so| and| then| that leaves)+ (\d+)\/(\d+) (?:is|are|of)/.exec(
          t,
        );
    if (ate) {
      const ok = +ate[3] === cutIn && +ate[2] === cutIn - num(evaluate(ate[1])?.q || Q(-1));
      put(t, ok, ok ? '' : 'count the pieces that are left');
      continue;
    }
    if (cut && evaluate(cut[1])) cutIn = num(evaluate(cut[1]).q);
    const setup = q ? null : dueOf(t);
    if (setup != null) {
      due = goal = setup;
      heard.push(...S.E);
      before = t;
      last = whole(Q(1)) && Number.isInteger(setup) ? { q: Q(setup), calc: 1 } : last;
      continue;
    }
    if (due != null) {
      // "You had 20 and lost 7. Now you have 14."
      const D = read(
        t.replace(/^((?:then |so |now )*)the \w+ (?:still )?(?:has|have|is now|becomes) /, '$1it has ').replace(/ (?:over )?(?:from|of|in) the \w+$/, ''),
      );
      const m = long('')`^(?:(?:so|now|then|and|that|this|it|there|you|he|she|we|they|i|blip|ace|zuzu|will|only|just|the|other|part|rest|piece|side|
            each|every|one|pile|plate|friend|kid|bag|answer|total|together|,) )*(?:(?:have|has|had|gets?|got|is|are|was|were|leaves?|
            makes?|land on|land at|ate|hold|holds|used|took|fill|filled|stayed) )?(?:now |only |just |all |of )*#(\d+)#(?: (?!is\b|are\b|
            plus|minus)\w+){0,4}$`.exec(D.s),
        safe =
          /^(?:(?:so|now|then|and|that means) )*#(\d+)# (?:is |are |stays?|remains?)(?:now |still |all )*(?:safe|left|there|here|over|okay|behind|\b)(?: now| over)?$/.exec(
            D.s,
          ), // "6 cookies are safe"
        e = (m || safe) && D.E[+(m || safe)[1]];
      if (e?.q && !e.calc && !e.clock) {
        const ok = [e.q, e.own].some((v) => v && Math.abs(num(v) - due) < 1e-9);
        put(t, ok, ok ? '' : `it is ${due}`);
        last = { ...e, calc: 1 };
        stock = due;
        due = null;
        heard.push(...S.E);
        before = t;
        continue;
      }
      due = null;
    }
    const next = q ? null : follow(t, prior);
    if (next) {
      put(t, next.ok, next.why);
      if (next.n != null) last = { q: evaluate(String(next.n)).q, calc: 1 };
      heard.push(...S.E);
      before = t;
      continue;
    }
    const tale = q || plain !== t ? null : story(t, stock);
    if (tale?.end != null) {
      const ok = Math.abs(tale.calc - tale.end) < 1e-9;
      put(t, ok, ok ? '' : `it is ${tale.calc}`);
      last = { q: Q(tale.end), calc: 1 };
      stock = tale.end;
      heard.push(...S.E);
      before = t;
      continue;
    }
    const used = special(S, t);
    pairs(S, t, used);
    track(S, t, q, used);
    world(S, t);
    shapes(t);
    const counted = howLong(S);
    series(plain);
    if (!counted) result(S, t, used, q);
    for (const e of S.E) if (e.calc) last = e;
    if (last && !last.u && whole(last.q)) stock = num(last.q);
    if (tale?.stock != null) stock = tale.stock;
    if (tale?.calc != null && Number.isInteger(tale.calc) && out.length === seen) {
      stock = tale.calc;
      if (!tale.soft || !last) last = { q: Q(tale.calc), calc: 1 };
      if (!tale.soft) due = tale.calc;
    }
    if (!q && out.length === seen && unread(S)) put(t, null, 'I cannot check that. Say it as a plain number sentence, like "7 plus 5 is 12"');
    heard.push(...S.E);
    before = t;
  }
  return out;

  // Two or more amounts and a word that states something, but no rule could read it. Better to ask for plainer words than to trust it.
  function unread(S) {
    const n = S.E.filter((e) => e.word !== 'one' && !e.ord);
    if (n.length < 2 || CALM.test(S.s) || VAGUE.test(S.s)) return false;
    if (n.length === 2 && /^(long|tall|wide|high|deep)$/.test(n[1].noun || '')) return false; // "two sides are 6 long" is a description
    if (/^(?:(?:count|them|on|up|keep|going|then|so|now|and|say|,) )*#\d+#(?: ?,? ?(?:and )?#\d+#)+$/.test(S.s)) return false; // a list: series() looks at it
    if (n.length > 2) return true; // three amounts and nothing read: never trust it
    return STATES.test(S.s.split(/#\d+#/).slice(1, -1).join(' # '));
  }

  function special(S, t) {
    const used = new Set();
    for (const m of S.s.matchAll(/the (?:digit )?#(\d+)# (?:is worth|is really|really means|means|stands for)(?: a)? #(\d+)#/g)) {
      // "In 346 the 3 is worth 300, and the 4 is worth 40": the number may be further back
      const d = S.E[+m[1]],
        v = S.E[+m[2]];
      if (d.calc || v.u || !whole(d.q) || d.q.n > 9 || !d.q.n) continue;
      const big = [...S.E.slice(0, +m[1]), ...heard].filter((e) => e.q && !e.u && num(e.q) >= 10).concat(given.filter((q) => num(q) >= 10).map((q) => ({ q })));
      const k = over(v.q, d.q),
        ten = k && (whole(k) ? /^10*$/.test(String(k.n)) : k.n === 1 && /^10*$/.test(String(k.d))),
        ok = big.length ? big.some((e) => digitWorth(d.q, e.q, v.q)) : ten;
      put(t, !!ok, ok ? '' : 'that digit is not worth that much');
      used.add(+m[1]);
      used.add(+m[2]);
    }
    for (const [p, fn, raw] of SAYS) {
      const m = re(p).exec(S.s);
      if (!m) continue;
      const ids = [...m[0].matchAll(/#(\d+)#/g)].map((x) => +x[1]);
      if (ids.some((i) => used.has(i)) && ids.length > 1) continue;
      let k = 0;
      const slots = [...p.matchAll(/@|\((?!\?)/g)].map((x) => x[0]),
        args = slots.map((s, i) => (s === '@' ? S.E[+m[i + 1]] : m[i + 1]));
      let ok;
      try {
        ok = fn(...(raw ? args : args.filter((a, i) => slots[i] === '@')));
      } catch {
        ok = null;
      }
      if (ok == null) continue;
      put(t, ok, ok ? '' : 'that is not true, work it out again');
      for (const i of ids) used.add(i);
      k++;
    }
    return used;
  }
  // Neighbours joined by "is", "makes", "bigger than"... Each link becomes a test that is run once all of them are known.
  function pairs(S, t, used) {
    const g = S.s.split(/#\d+#/),
      link = S.E.map((_, i) => (i + 1 < S.E.length && !(used.has(i) && used.has(i + 1)) ? linkOf(S, t, g, i) : null));
    const full = (e) => [e, e];
    for (let i = 0; i < S.E.length; i++) {
      // "10 is 7 and 3 is 3": a loose "and" between two links belongs to one side only, and the same one for both
      const e = S.E[i],
        l = i && link[i - 1],
        r = link[i];
      if (!e.cuts || !l?.pair || !r?.pair) continue;
      const good = [full(e), ...e.cuts].find(([x, y]) => l.test(S.E[i - 1], x) && r.test(y, S.E[i + 1])) || e.cuts[0];
      S.E[i] = { ...e, left: good[0], right: good[1] };
    }
    link.forEach((k, i) => {
      if (!k) return;
      const a = S.E[i].right || S.E[i],
        b = S.E[i + 1].left || S.E[i + 1],
        r = k.test(a, b);
      if (r == null && k.calm) return;
      put(
        t,
        r == null ? null : k.flip ? !r : r,
        r == null
          ? 'I cannot check that. Say it as a plain number sentence, like "7 plus 5 is 12"'
          : k.why
            ? k.why(a, b)
            : a.calc || !b.calc
              ? `the first part makes ${show(a)}`
              : `the second part makes ${show(b)}`,
      );
    });
  }
  function linkOf(S, t, g, i) {
    // what the words between two amounts say about them, or null when they say nothing
    const a = S.E[i],
      b = S.E[i + 1],
      next = g[i + 2] || '',
      gap = g[i + 1].trim().replace(/\b(leaves?|left)( you| us| him| her| blip)? with$/, '$1'),
      flip = /\bnot\b|≠/.test(gap);
    if (!gap || VAGUE.test(gap)) return null;
    if (/^are$/.test(gap) && /^(long|tall|wide|high|deep)$/.test(b.noun || next.trim().split(' ')[0])) return null; // "two sides are 6 long"
    if (/\bgives? (it|them|that|those|this) (over )?to\b|\bis cut in(to)?$/.test(gap) || (/\bgives?$/.test(gap) && /^ (?:\w+ )?(?:to|away)\b/.test(next)))
      return null; // handing something over is not "makes"
    const c = gap.match(new RegExp(`\\b(?:(${BIGGER})|(${SMALLER}))\\b(?: \\w+)? than(?: the)?$|(<|>|≤|≥)$`));
    if (c) {
      if (/\b(what|which|how|if)\b/.test(gap)) return null;
      const want = c[1] || c[3] === '>' ? 1 : c[2] || c[3] === '<' ? -1 : 0;
      return {
        pair: 1,
        flip,
        why: () => 'that comparison is the wrong way round',
        test: (x, y) =>
          every(x, y, (p, q) => {
            const d = compare(p, q);
            return d == null ? null : want ? d === want : c[3] === '≥' ? d >= 0 : d <= 0;
          }),
      };
    }
    const words = gap.replace(/[()]/g, ' ').split(' ').filter(Boolean),
      eq = words.some((x) => EQ.test(x) && !(x === 'comes' && !/comes (out )?to\b/.test(gap))) && !/\bthen (give|make|get|leave|add)\b/.test(gap);
    if (!a.calc && !b.calc && /^that (are|have|has)\b/.test(gap)) return null; // "4 sides that are all 5 long"
    if (b.more && !/remainder|left/.test(next)) {
      if (!eq || !a.calc) return null;
      const from =
        S.E.slice(0, i)
          .filter((e) => e.calc)
          .at(-1) || last;
      return { why: () => 'that is not how much more it is', test: () => (from ? same(minus(a.q, from.q), b.q) : null) };
    }
    if (
      !eq &&
      a.calc &&
      !a.list &&
      words.length <= 3 &&
      words.some((x) => !FILL.has(x) && !/^(to|on|at|into|up|back|down|past|over)$/.test(x)) &&
      !/[,()]|\b(and|or|with|for|if|then|than|as|from|of|in|by|but|so|because)\b/.test(gap)
    )
      return { test: (x, y) => sameValue(x, y) || null };
    if (!eq || HALT.test(gap) || /\bg[eo]ts? (you |us )?to\b/.test(gap)) return null;
    if (
      (b.word === 'one' && b.noun && !b.calc && !b.u) ||
      /\b(number|something|what)\b.*\b(times|plus|minus|groups? of|and|take away|divided by|by)$/.test(g[i].trim())
    )
      return null; // "one group too many", "some number times 4 makes 36"
    if (a.word === 'one' && !a.calc && !a.u && (a.noun || words.length > 1)) return null; // "one layer of this box is 3 rows": one is not an amount here
    const has = (r) => words.some((x) => r.test(x)),
      odd = words.some((x) => !EQ.test(x) && !FILL.has(x) && !/^(not|≠|remainder|worth|more|friends|day|days)$/.test(x)),
      calc = a.calc || b.calc || a.place || b.place;
    if ((odd || /\bmore\b/.test(gap)) && !calc) return null;
    if (has(/^(have|has)$/) && !has(/^(is|are|makes?|=|equals?|gives?|leaves?|gets?)$/)) {
      if (b.place && !a.u) return { flip, why: (x) => `${show(x)} does not have those tens and ones`, test: hasPlace };
      if (!(a.u && a.u === b.u) && !a.by && !(a.calc && /\b(you|we|now|in all|altogether)\b/.test(gap))) return null;
    }
    if (a.by) {
      const p = /perimeter|around/.test(t) ? mult(Q(2), a.by.reduce(plus)) : a.q;
      return { why: () => `it is ${show({ q: p })}`, test: (x, y) => same(p, y.q) || (!!y.own && same(p, y.own)) };
    }
    const and = /^\s*(?:each )?(?:with |and )?(?:a )?(?:remainder|and there (?:is|are)|and|with)?\s*$/,
      rest =
        S.E[i + 2] && and.test(g[i + 2] ?? '-') && /remainder|left|extra/.test(`${next} ${g[i + 3] || ''}`)
          ? S.E[i + 2]
          : b.list?.length === 2 && /left|extra|remain/.test(next)
            ? b.list[1]
            : null;
    if (a.div && rest) {
      const w = b.list ? b.list[0] : b;
      return {
        why: () => 'that sharing with leftovers is not right',
        test: () => same(plus(mult(w.q, a.div[1]), rest.q), a.div[0]) && order(rest.q, a.div[1]) < 0,
      };
    }
    return { pair: 1, flip, calm: !calc && !(a.clock || b.clock), test: sameValue };
  }
  function every(l, r, test) {
    const v = LIST(l).flatMap((x) => LIST(r).map((y) => test(x, y)));
    return v.includes(null) ? null : v.every(Boolean);
  }
  // "Start at 8. Hop 2 to 10. Hop 3 more. You land on 13." Follow the hero along the line.
  function track(S, t, asked) {
    if (/^(?:so |now )?(?:you|we|he|she|blip) (?:need|want|have|like)s? to\b/.test(S.s)) return; // where he wants to go is not where he is
    const R = either(
      /(?:start(?:s|ing)?|begin|beginning) (?:at|on|with|from) #(\d+)#/, // 1: where he stands
      /\b(?:you|blip|we|he|she|i|there) (?:have|has|had|are) (?!now)#(\d+)#/, // 2: what he has
      /\b(?:land(?:s|ed)? on|gets?(?: you| us)? to|got to|reach(?:es)?|(?:you|we|he|she) (?:are|is) (?:at|on|now at|now on)|(?:end|ends)(?: up)? (?:at|on)|arrive at|to) #(\d+)#/, // 3: where he lands
      /(\b(?:hop|jump|count|go|step|skip|add|move|walk|climb|slide|gets?|finds?|found|eats?|ate|loses?|lost|gives?|takes?|took)\b[^#,]{0,24})#(\d+)#(?: (?:more|hops|steps))?/, // 4, 5: the hop
      /#(\d+)# (?:gets|takes|brings) (?:you|us|it)/, // 6: "2 more gets you to 10"
    );
    let k = null,
      sg = 1;
    for (const m of S.s.matchAll(R)) {
      const E = (i) => S.E[+m[i]];
      if (m[1]) {
        at = E(1);
        k = null;
      } else if (m[2] && !E(2).calc) {
        at = E(2);
        track.pend = null;
        k = null;
      } else if (m[4]) {
        if (E(5).clock || E(5).calc) continue;
        k = E(5);
        sg = /\bback|down|eat|ate|los[et]|take|took|away/.test(m[4]) || /\b(backwards?|back|down)\b/.test(S.s) ? -1 : 1;
        track.pend = [k, sg];
      } else if (m[6]) {
        if (!E(6).more) continue;
        k = E(6);
        sg = 1;
      } else if (m[3]) {
        if (E(3).noun && !/^(dot|hop|step|spot|number|mark|line|point)s?$/.test(E(3).noun)) continue; // "give 5 cookies to 2 slimes" goes nowhere on the line
        const to = E(3),
          p = k || track.pend?.[0],
          s = k ? sg : track.pend?.[1];
        if (!p || to.clock || (to.calc && !to.place) || (p.u || null) !== (to.u || null)) {
          at = to;
          continue;
        }
        if (asked) continue;
        const from = at ? [at] : [...given.map((q) => ({ q })), ...refs],
          ok = from.some((f) => same(s > 0 ? plus(f.q, p.q) : minus(f.q, p.q), to.q));
        if (at || from.length) put(t, ok, ok ? '' : `${at ? `from ${show(at)} that hop` : 'that hop'} does not land on ${show(to)}`);
        else put(t, null, 'say where the hop starts, like "8 plus 2 is 10"');
        at = to;
        k = null;
        track.pend = null;
        last = { ...to, calc: 1 };
      }
    }
  }
  function world(S, t) {
    // "a spider has 8 legs", "3 dogs have 12 legs", "an octagon with 8 sides"
    for (const m of t.matchAll(
      /(?:\b(\d+|an?|one|each|every|the|[a-z]+) )?(?:(?!\d)\w+ )?\b([a-z]+) (?:has|have|with|is made of|got) (?:exactly |only )?(\d+|[a-z]+)(?: \w+)?? ([a-z]+)\b/g,
    )) {
      const w = FACT[root(m[2])],
        after = /^ ([a-z]+)/.exec(t.slice(m.index + m[0].length))?.[1], // "3 equal sides": the thing may be one word further
        want = w?.[root(m[4])] ?? (after ? w?.[root(after)] : undefined),
        n = evaluate(m[3]);
      if (want == null || !n || /^ (?:\w+ )?(?:than|as)\b/.test(t.slice(m.index + m[0].length))) continue;
      const k = m[1] && evaluate(m[1]),
        many = k && !/^(an?|one|the)$/.test(m[1]) && !/^ each\b/.test(t.slice(m.index + m[0].length)) ? num(k.q) : 1;
      const ok = num(n.q) === want * many || (num(n.q) === want && many === 1);
      put(t, ok, ok ? '' : `${m[2]}: ${want * many} ${m[4]}`);
    }
  }
  // "An octagon has 2 more sides than a hexagon"
  function shapes(t) {
    // "A triangle has fewer sides than a square."
    const f = /\b(?:an?|the|one) ([a-z]+) has (more|fewer|less) ([a-z]+) than (?:an?|the|one) ([a-z]+)/.exec(t),
      [x, y] = f ? [FACT[root(f[1])]?.[root(f[3])], FACT[root(f[4])]?.[root(f[3])]] : [];
    if (x != null && y != null) put(t, f[2] === 'more' ? x > y : x < y, `one has ${x} and the other has ${y}`);
    const m = /\b(?:an?|the|one) ([a-z]+) has (\d+|[a-z]+|the same number of) ?(more|fewer|less)? ([a-z]+) (?:than|as) (?:an?|the|one) ([a-z]+)/.exec(t);
    if (!m) return;
    const [a, b] = [FACT[root(m[1])]?.[root(m[4])], FACT[root(m[5])]?.[root(m[4])]],
      n = /same/.test(m[2]) ? 0 : num(evaluate(m[2] === 'one' ? '1' : m[2])?.q || Q(-99));
    if (a == null || b == null || n === -99) return;
    const ok = a - b === (/fewer|less/.test(m[3] || '') ? -n : n);
    put(t, ok, ok ? '' : `one has ${a} and the other has ${b}`);
  }
  // "You counted 8, 9, 10, 11, 12. That is 5 numbers, but only 4 hops."
  function howLong(S) {
    if (!row) return false;
    const m = [...S.s.matchAll(/#(\d+)#/g)].map((x) => S.E[+x[1]]).filter((e) => /^(number|hop|jump|step|word|skip)s?$/.test(e.noun || ''));
    if (!m.length) return false;
    for (const e of m) put('how many', /number|word/.test(e.noun) ? num(e.q) === row : [row, row - 1].includes(num(e.q)), 'count them again');
    return true;
  }
  // 5, 10, 15, 25: the same jump each time, and then another one
  function broken(v) {
    const d = v.slice(1).map((x, i) => x - v[i]);
    return v.length > 3 && !coins(v) && d.every((x) => x > 0) && d.slice(0, -1).every((x) => x === d[0]) && d.at(-1) !== d[0];
  }
  // 25, 35, 40, 41: counting money, big coins first
  function coins(v) {
    const d = v.slice(1).map((x, i) => x - v[i]);
    return v.length > 2 && d.every((x, i) => [25, 10, 5, 1].includes(x) && (!i || x <= d[i - 1])) && d[0] !== d.at(-1);
  }
  function series(t) {
    // counting out loud: every jump must be the same
    for (const m of t.matchAll(/(?:\d+(?:\s*,\s*(?:and )?|\s+)){2,}\d+/g)) {
      const about = `${before} ${t}`,
        v = m[0]
          .split(/[^\d]+/)
          .filter(Boolean)
          .map(Number),
        d = v[1] - v[0];
      last = { q: Q(v.at(-1)), calc: 1 };
      if (!/count|skip|by|pattern|next|hop|goes|\bgo\b/.test(about) || coins(v)) {
        if (broken(v) && !/\b(?:factors?|bin|numbers|marks?)\b/.test(about)) put(t, null, 'the counting skips or repeats a number');
        continue;
      }
      const by = about.match(/by (?:the )?(\d+|[a-z]+?)(?:'?e?s)?\b/),
        n = by && evaluate(by[1]);
      row = v.length;
      if (goal != null && v.length > 1) {
        const ok = v.at(-1) === goal;
        put(t, ok, ok ? '' : `it ends on ${goal}`);
        goal = null;
        continue;
      }
      if (v.length < 3) continue;
      const ok = v.every((x, i) => !i || x - v[i - 1] === d) && (!n || Math.abs(d) === num(n.q));
      put(t, ok, ok ? '' : 'the counting skips or repeats a number');
    }
  }
  function result(S, t, used, asked) {
    // "That makes 13", "Now you have 13", "13 is right", with nothing worked out in the same breath
    const m =
      RESULT.exec(S.s) ||
      S.s.match(/^()(?:(?:so|and|now|then|wow|yes|yep|look|burp|great|good|nice|hooray|correct|right|,) )*#(\d+)# is (?:right|correct|the answer|it\b)/) ||
      S.s.match(/^(yes|yep|correct|right|you got|exactly)[ ,]+(?:it is |you got )?#(\d+)#$/);
    if (!m || asked || /\b(?:your answer was|(?:you|he|blip) (?:said|wrote|typed|picked|tapped|put|guessed))\b/.test(t)) return; // that only repeats what he did
    const e = S.E[+m[2]];
    if (used.has(+m[2]) || e.calc || e.word === 'one' || same(e.q, ONE) || (m[3] && EQ.test(m[3].trim().split(' ')[0]))) return;
    if (/^each|^they each/.test(m[1] || '') && !last?.div) return;
    const pool = [last, at].filter(Boolean).concat(last ? [] : refs);
    if (!pool.length) {
      if (!given.some((g) => same(g, e.q)) && m[1] !== 'it') put(t, null, 'say the whole number sentence, like "7 plus 5 is 12"');
      return;
    }
    const ok = pool.some((p) => sameValue(p, e)) || (!!last && refs.some((p) => sameValue(p, e)) && !S.E.some((x) => x.calc));
    put(t, ok, ok ? '' : `it is ${show(pool[0])}`);
  }
}
// The first thing wrong, in words the AI can act on. Null when every claim checks out.
export function firstWrong(say, ctx) {
  const c = claims(say, ctx).find((x) => x.ok !== true);
  return c ? `"${c.t}": ${c.why || 'not true'}` : null;
}

/* ---------- questions: the game works out the answer ---------- */
// "7 + 5", "8 + ? = 13", "13 ÷ 4 with leftovers", "compare 3/4 ? 1/2", "max 3/4, 1/2", "3:50 + 15 minutes"
export function solve(expr) {
  const s = tidy(expr).trim().replace(/[.!]$/, '');
  if (!s || s.length > 120) return null;
  try {
    const c = s.match(/^compare (.+?)(?:\?| and | with |,)(.+)$/);
    if (c) {
      const a = evaluate(c[1]),
        b = evaluate(c[2]),
        d = a && b ? compare(a, b) : null;
      return d == null ? null : d < 0 ? '<' : d > 0 ? '>' : '=';
    }
    const x = s.match(/^(max|min|biggest|smallest)(?: of)? (.+)$/);
    if (x) {
      const v = x[2]
        .split(/,| and /)
        .map((p) => p.trim())
        .filter(Boolean)
        .map(evaluate);
      if (v.length < 2 || v.some((a) => !a)) return null;
      return v.reduce((a, b) => (compare(b, a) > 0 === /max|big/.test(x[1]) && compare(a, b) !== 0 ? b : a));
    }
    const o = s.match(/^(odd|even)(?: of)? (.+)$/);
    if (o) {
      const v = o[2]
        .split(/,| or | and /)
        .map(evaluate)
        .filter((a) => a && whole(a.q) && (a.q.n % 2 === 0) === (o[1] === 'even'));
      return v.length === 1 ? v[0] : null;
    } // the one that is odd
    const r = s.match(/^(.+?),? (?:with leftovers|with remainder)$/);
    if (r) {
      const v = evaluate(r[1]);
      if (!v?.div) return null;
      const k = Math.floor(num(v.q)),
        rem = minus(v.div[0], mult(Q(k), v.div[1]));
      return { q: Q(k), rem: rem.n ? rem : undefined };
    }
    if (/[?_]/.test(s.replace(/=\s*[?_]+\s*$/, ''))) return blank(s.replace(/[?_]+/g, '?'));
    const e = s.replace(/=\s*[?_]*\s*$/, '');
    if (e.includes('=')) return null;
    return evaluate(e);
  } catch {
    return null;
  }
}
function blank(s) {
  // one missing number, found by trying and then checked
  if ((s.match(/\?/g) || []).length !== 1 || (s.match(/=/g) || []).length !== 1) return null;
  const gap = (x) => {
    const [l, r] = s
      .replace('?', ` ${x.d === 1 ? x.n : `${x.n}/${x.d}`} `)
      .split('=')
      .map((p) => evaluate(p));
    return l && r ? minus(l.q, r.q) : null;
  };
  const [a, b] = s.split('=').map((p) => (p.includes('?') ? null : evaluate(p))),
    f1 = gap(ONE),
    f2 = gap(Q(2)),
    f3 = gap(Q(3));
  if (!f1 || !f2 || !f3) return null;
  const k = minus(f2, f1),
    known = a || b;
  if (same(minus(f3, f2), k) && k.n) {
    const x = minus(ONE, over(f1, k));
    return x.n < 0 ? { q: x } : gap(x)?.n === 0 ? { q: x, u: undefined, dec: known?.dec } : null;
  }
  for (let i = 1; i <= 200; i++) if (gap(Q(i))?.n === 0) return { q: Q(i) };
  return null;
}
// What the child typed or said, against the right answer. Only a plain amount is marked: "12", "it is twelve!", "I think 12 cookies".
// A question, a reason, a "not 12" or two different numbers are his own words, and nobody calls those right or wrong: null.
const LEADS = long('')`^(?:(?:um+|uh+|hmm+|ok|okay|well|so|oh|yes|yeah|yep|ooh|,|i think|i guess|i say|i got|we got|you get|i get|maybe|probably|
    is it|it is|its|that is|that makes|it makes|the answer is|my answer is|answer|it equals|equals|=|there are|there is|is|a|
    just) )+`;
const TAILS = /(?: ?,)? (?:please|i think|i guess|professor|maybe|right|burp|now|in all|altogether|sir|mister)$/;
const SOUNDS = { to: 2, too: 2, tu: 2, tree: 3, free: 3, for: 4, fore: 4, fiv: 5, sex: 6, sicks: 6, ate: 8, won: 1, wun: 1, nein: 9, tin: 10 }; // what the microphone hears
// "It is 12 because 10 and 2": the amount he gives, without the reason behind it. Only when the words before the reason are nothing but an amount.
// "not 9 because", "is it 15" and "I have 24 stickers" are no answers, so they stay as they are and are not marked.
const REASON = long(
  '',
)`^(.+?)(?: ?,)? (?:because|cause|cuz|cus|bcs|bc|since|by counting|by adding|by taking|by making|if you|when you|when i|that is how|i (?:counted|did|used|took|know|made|added|split|
    think|just|went|started|looked|saw|had|put|broke|figured))\b.+$`;
const ONLY_AMOUNT = long(
  '',
)`^(?:(?:um+|uh+|hmm+|ok|okay|well|so|oh|yes|yeah|ooh|maybe|probably|then|,|i think|i guess|i say|i said|i got|i get|we got|you get|it is|its|that is|that makes|it makes|it has to be|it must be|
    has to be|must be|the answer is|my answer is|answer|there are|there is|a|just|exactly) )*(\S+(?: \S+){0,2}?)(?: (?:is the answer|is my answer|is it|left|left over|in all|altogether|now|total))?$`;
function beforeReason(t) {
  const m = REASON.exec(t.replace(/[?!.]+$/, '')),
    head = m && ONLY_AMOUNT.exec(m[1].replace(/ ?,$/, ''))?.[1];
  if (head && evaluate(head)?.q && !evaluate(head).calc && !/\?/.test(t)) return head;
  // "18, 9 and 9": an amount and then the parts it is made of
  const p = /^(\d+) ?, ?(\d+ (?:and|plus|minus|times|take away) \d+)$/.exec(t),
    v = p && evaluate(p[2].replace(' and ', ' plus '));
  return v && sameValue(evaluate(p[1]), v) ? p[1] : null;
}
export function isRight(want, said) {
  if (want == null) return null;
  const t = tidy(said).trim();
  if (typeof want === 'string')
    return (
      t === want || ({ '<': /less|small|<$/, '>': /more|big|great|>$/, '=': /same|equal|=$/ }[want]?.test(t) === true && !/[<>=]/.test(t.replace(want, '')))
    );
  const only = beforeReason(t);
  if (only) return isRight(want, only);
  const body = `${t.replace(/[?!.,]+$/, '')} `.replace(LEADS, '').trim().replace(TAILS, '').trim();
  if (want.rem) {
    const m = /^(\d+|[a-z]+) (?:r|remainder|and|with|left)? ?(\d+|[a-z]+)(?: (?:left(?: over)?|extra|more))?$/.exec(body),
      v = m && [evaluate(m[1]), evaluate(m[2])];
    return v?.[0] && v[1] ? same(v[0].q, want.q) && same(v[1].q, want.rem) : evaluate(body) ? false : null;
  }
  const oh = want.clock && /^(\d{1,2}|[a-z]+) (?:oh|o|0) ?(\d|[a-z]+)$/.exec(body), // "four oh five"
    v = Object.hasOwn(SOUNDS, body)
      ? { q: Q(SOUNDS[body]) }
      : oh && evaluate(oh[1]) && evaluate(oh[2])
        ? evaluate(`${num(evaluate(oh[1]).q)}:0${num(evaluate(oh[2]).q)}`)
        : evaluate(body);
  if (!v || (v.calc && !v.place)) {
    const hm = want.clock && /^(\d{1,2}) ([0-5]\d)$/.exec(body);
    return hm ? sameValue(want, evaluate(`${hm[1]}:${hm[2]}`)) : null;
  }
  if (sameValue(want, v)) return true;
  if (want.clock && !v.clock && whole(v.q)) {
    const n = v.q.n;
    return n >= 100 && n <= 1259 ? (Math.floor(n / 100) % 12) * 60 + (n % 100) === num(want.q) : n <= 12 && (n % 12) * 60 === num(want.q);
  }
  if (want.u === 'money' && !v.u) return same(mult(v.q, Q(100)), want.q) || same(v.q, want.q);
  return false;
}
