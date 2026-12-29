// ideas.mjs: does the Big Idea picture show the idea? ideaTrouble(week) -> a list of what is wrong, empty when it is fine.
// Every rule reads the sentence of the week. When its words are in there, the picture must have what the words talk about.
import { notSeen, value } from './seen.mjs';

const digit = (n, i) => Math.floor(n / 10 ** i + 1e-9) % 10;
const places = (s) => [-3, -2, -1, 0, 1, 2, 3, 4, 5].slice(0, 9).filter((i) => 10 ** i <= Math.max(s.a, s.b));
const carries = (s) => places(s).some((i) => digit(s.a, i) + digit(s.b, i) + (s.c ? digit(s.c, i) : 0) > 9);
const opens = (s) => places(s).some((i) => digit(s.a, i) < digit(s.b, i));
// A trade: more than nine of one place, ten of something beside one, or a written sum that needs one.
const trade = (s) =>
  ({
    blocks: () =>
      (s.o || 0) > 9 ||
      (s.t || 0) > 9 ||
      (s.rows && [0, 1, 2].some((i) => digit(s.rows[0], i) + digit(s.rows[1], i) > 9)) ||
      /10 ones|1\d ones/.test(s.cap),
    column: () =>
      (s.op === '+' && carries(s)) ||
      (s.op === '-' && opens(s)) ||
      (s.op === '/' && s.b < 10 && Math.floor(s.a / 10 ** (String(s.a).length - 1)) % s.b > 0),
    tens: () => s.n >= 10 && s.loose > 0,
    coins: () => (s.p || 0) > 9 || (s.q || 0) > 4 || (s.h || 0) >= 2,
    fcircle: () => s.list.filter((c) => c.n === c.d).length > 1 && /=/.test(s.cap),
    table: () => /12 tenths|10 ones/.test(JSON.stringify(s.rows)),
  })[s.k]?.() || false;
const many = (s) =>
  s.sets?.length ||
  s.list?.length ||
  s.bars?.length ||
  s.rows?.length ||
  s.rects?.length ||
  s.cats?.length ||
  s.marks?.length ||
  s.parts?.length ||
  (s.k === 'match' || s.size2 || s.each || s.left ? 2 : 1);
const two = (s) => many(s) > 1 || s.k === 'grid' || (s.hops || []).length > 1 || (s.mark || []).length > 1;
const amount = (s) => Math.max(...(s.sets || []).map((q) => q.n), s.n || 0, s.g || 0, s.r || 0, s.p || 0, s.q || 0, (s.tapped || []).length, 0);
const is =
  (...kinds) =>
  (s) =>
    kinds.includes(s.k);
const all =
  (...f) =>
  (s) =>
    f.every((q) => q(s));
const any =
  (...f) =>
  (s) =>
    f.some((q) => q(s));
const words = (re) => (s) => re.test(JSON.stringify(s));
const equalGroups = any(
  (s) => s.k === 'groups' && !s.each,
  (s) => s.k === 'array',
  (s) => s.type === 'equal' || s.type === 'times',
  words(/×|÷|multiply/),
);

// The words, and what must be on the picture. Every MUST rule that reads the sentence has to hold.
const MUST = [
  ['a trade', /trade|new ten\b(?!, and)|\b[Bb]reak a (ten|hundred)|[Pp]ack a ten|tied up into|[Tt]en tens stack/, trade, /may choose/],
  [
    'two things to compare',
    /longer|compare|more,? fewer|which (group )?has|who won|how many more|how much more|bigger (one|number|or)|same amount|\bthan 1\b|closest|closer|length from/i,
    any(two, is('line')),
    /add, subtract/,
  ],
  ['a missing part', /missing|what goes with/, any((s) => (s.parts || []).some((p) => p === '?' || p === null), words(/, so /))],
  ['a letter', /mystery number/, words(/\bn\b/)],
  [
    'some that go away',
    /we see what is left|[Tt]aking away \d|teen number, stop|then take away/,
    any(
      (s) => !!s.cross,
      (s) => s.op === '-',
      (s) => (s.hops || []).some(([a, b]) => b < a),
    ),
  ],
  ['zero', /zero means/, (s) => (s.each || []).includes(0)],
  ['a pair and one left over', /it is even/, (s) => s.s === 2 && s.left === 1],
  ['leftovers', /leave a few extra/, (s) => s.left > 0],
  ['the same on both sides', /equal sign|signs:|total stays/, any(is('balance'), (s) => s.rects?.length === 2)],
  [
    'fractions',
    /\d\/\d|fraction|\b[Hh]alves|\bthirds?\b|fourths|quarters of/,
    any(is('fbar', 'fcircle', 'cut', 'ruler', 'graph'), (s) => s.as === 'frac' || !!s.den, words(/\d\/\d/)),
  ],
  [
    'decimals',
    /tenths|hundredths|thousandths|decimal|\bthe dot\b/,
    any(
      (s) => s.dec > 0,
      words(/\d\.\d|tenths/),
      (s) => s.step < 1,
    ),
  ],
  ['a clock', /clock|hour hand|long hand/, any(is('clock'), words(/a\.m\./))],
  ['a time line', /time line/, (s) => s.as === 'time'],
  ['a graph', /\bgraph|tally|line plot/, is('graph', 'grid')],
  ['two numbers for one spot', /name one exact spot|two facts at once/, all(is('grid'), (s) => s.walk === true)],
  ['shapes', /\b[Ss]hapes? (keeps|made|are|with|by|can)|Sides and corners|[Ll]ines can/, is('shapes', 'puzzle'), /flat shape/],
  ['squares inside', /\b[Aa]rea is|find its area|find each area/, any((s) => s.as === 'tiles')],
  ['the way around', /[Pp]erimeter/, any(is('poly'), words(/[Pp]erimeter/))],
  ['cubes', /cubes|layer|solid into/, is('cubes')],
  ['an angle', /\bangle/, any(is('angle'), words(/acute|obtuse|right_angle/))],
  ['where it is', /above, below/, is('where')],
  ['groups that belong together', /put things together/, (s) => s.k === 'bins' && new Set(s.put).size > 1],
  ['how full', /how much they hold|pour everything/, all(is('jugs'), (s) => new Set(s.list.map((j) => j.at)).size > 1)],
  ['a plan', /Show what you know|Everything you learned/, all(is('table', 'graph', 'grid', 'pic', 'array'), two)],
];
// Of these, one that reads the sentence has to hold: an idea often talks about more than one picture can show.
const ONE_OF = [
  [/\badd(ing|s)?\b|put(ting)? (groups )?together|[Pp]lus/i, any(words(/\+/), (s) => s.op === '+' || s.op === 'x', is('blocks', 'bonds', 'balance'))],
  [
    /[Tt]ak(e|ing) away|[Ss]ubtract|goes out/,
    any(
      (s) => !!s.cross,
      words(/−|take away|money out|longer/),
      (s) => s.op === '-',
      (s) => (s.hops || []).some(([a, b]) => b < a),
    ),
  ],
  [
    /groups? (of|with)|\bgroups are\b|[Mm]ultipl|[Dd]ivid|times (as|fact|table)|equal rows|[Ff]actors|array|copies|shar(e|ing)|the groups|[Dd]ouble/i,
    any(equalGroups, is('column', 'jugs'), words(/ \+ /)),
  ],
  [
    /\b(tens?|ones|hundreds?|digits?|place|row of five|teen|thousand)\b/,
    any(is('blocks', 'place', 'column', 'tens', 'chart', 'line'), (s) => s.as === 'area', words(/\btens?\b|\bones?\b|hundred|10 more/)),
  ],
  [/hops?\b|hopping|[Jj]ump|number line|on the way|between/, any(is('line', 'clock', 'chart'), words(/by 10s/))],
  [/[Mm]easure|end lands|inch|[Uu]nits|weigh|meters/, any(is('ruler', 'graph', 'scale', 'bar'), words(/meters|inches|liters|grams|feet/))],
  [/penn(y|ies)|\bcoins?\b|dollar|[Mm]oney/, any(is('coins'), words(/\$/))],
  [/pieces?\b|\bpart of|fifths|equal parts/, any(is('fbar', 'fcircle', 'cut', 'cubes'), (s) => s.as === 'frac', words(/\d\/\d/))],
  [/[Rr]ound|friendly|[Gg]uess|check/, any(is('line', 'column'), words(/guess|\d0 [+÷]|count up|\+/))],
  [
    /\bcount\b|how many|touch|comes later|next number|own shape|march/,
    any((s) => amount(s) > 2 || (s.list || []).length > 2, is('chart', 'match', 'line', 'dots', 'graph', 'bar')),
  ],
  [/\brule\b|pattern|slides/, any(is('chart', 'table', 'grid'))],
  [/parts?\b|whole|the other/, any(is('bonds', 'tens', 'bar'), (s) => s.head?.length === 2 || s.as === 'area')],
  [/[Ff]acts?\b|clever|which way|you may choose|Stuck on/, any(is('bonds', 'tens', 'array'), (s) => s.k === 'table' && s.rows.length > 2)],
  [/sides|corners|shape|family/, is('shapes', 'puzzle')],
  [/more rows|seats?\b|long numbers|bring down|two rows/, is('column')],
  [/two things happen|step|come first|do this part first/, any(words(/First|then/), (s) => s.lines?.length > 1)],
  [/groups up|more\b/, any(two, is('match', 'tens'))],
];

// "3 + 2 = 5": every sum under a picture must be true.
const SIGN = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b };
function work(t) {
  const l = t
    .trim()
    .split(/ (?=[+−×÷] )/)
    .map((q) => /^(?:([+−×÷]) )?(\d[\d,.]*(?: \d+\/\d+)?|\d+\/\d+)\.?$/.exec(q.trim()));
  if (l.some((q) => !q)) return null;
  const terms = [];
  for (const [, op, v] of l) {
    if (op === '×' || op === '÷') terms.push(SIGN[op](terms.pop(), value(v)));
    else terms.push(op === '−' ? -value(v) : value(v));
  }
  return terms.reduce((a, b) => a + b, 0);
}
function untrue(cap) {
  for (const part of String(cap || '').split(/, (?:then|so) |\. Then |First /)) {
    const l = part.split('=').map(work);
    for (let i = 1; i < l.length; i++) if (l[i - 1] != null && l[i] != null && Math.abs(l[i - 1] - l[i]) > 1e-9) return part;
  }
  return null;
}
// Numbers that only say which numbers we talk about: "from 6 to 10", "after every 9", "2-digit", "the 5s", a full turn.
const TALK = /\b(from \d+ )?to \d+\b|\d+ to \d+|\bevery \d\b|\d-digit|\d+s\b|\b360\b/g;

export function ideaTrouble(w) {
  const s = w.pic,
    out = [];
  if (!s) return ['no picture'];
  const must = MUST.filter(([, re, , not]) => re.test(w.big) && !not?.test(w.big)),
    some = ONE_OF.filter(([re]) => re.test(w.big));
  for (const [name, , ok] of must) if (!ok(s)) out.push(`the idea talks about ${name}, the picture (${s.k}) does not show it: ${w.big}`);
  if (!must.length && !some.length) out.push(`no rule reads "${w.big}": add one to test/ideas.mjs`);
  if (!must.length && some.length && !some.some(([, ok]) => ok(s))) out.push(`the picture (${s.k}) shows nothing of: ${w.big}`);
  const miss = notSeen(w.big.replace(TALK, ''), s);
  if (miss.length) out.push(`${miss.join(', ')} is in the idea and not on the picture: ${w.big}`);
  if (untrue(s.cap)) out.push(`not true: ${untrue(s.cap)}`);
  if (s.k === 'word' || s.hands) out.push('a word or a job is not a picture of the idea');
  return out;
}
