// plainly.js: the many ways to say a sum, turned into the few that reader.js can check.
//   plainly('if you cut 10 in half you get 6') -> ['half of 10 is 6']
//   little stories are followed too: 'Blip had 12 cookies, ate 5, and now he has 8' -> 12 minus 5 is 8, which is not true
// Every rule is a general shape of a sentence, never one sentence. What no rule can read is sent back by the checker.
import { evaluate, solve, num } from './reader.js';

const DIGIT = 'zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen',
  TENS = 'twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety';
// one amount: 7, 1,200, 3/4, 1 1/2, 3:15, €2.50, "twenty five", with its unit if it has one
const NUM = String.raw`(?:[€$]?\d+(?:,\d{3})*(?:\.\d+)?(?::\d\d)?(?: \d+\/\d+|\/\d+)?|(?:${TENS})(?: (?:${DIGIT}))?|(?:${DIGIT})(?: hundred)?)`;
const UNIT = String.raw`(?: (?:cents?|euros?|dollars?|dimes?|nickels?|quarters?|penn(?:y|ies)|minutes?|hours?|degrees?|inches|feet|mm|cm|dm|meters?))?`;
const N = `(${NUM})`,
  A = `(${NUM}${UNIT})`,
  LIST = `(${NUM}(?:(?: ?, ?(?:and |or )?| and | or )${NUM})+)`,
  IS = '(?:is|are|was|makes?|equals?|=|gives?|leaves?|means?|comes to|adds up to)(?: you| us)?(?: just| only| exactly| now)?',
  GET =
    ',?(?:,? ?(?:so|and|then|now|which))* ?(?:(?:you|we|he|she|it|they|i|blip|that|there|this) )?(?:now |will )?(?:gets?|has|have|' +
    'had|(?:are|is) left with|is|are|makes?|leaves?|got|lands? on|ends? (?:up )?(?:on|at|with)|stops?(?:ped)? at|sits? on|equals?|reach(?:es)?|sees?|' +
    'finds?|holds?|be)(?: now| just| only| to)?';
const rx = (s) => new RegExp(s.replace(/\s*\n\s*/g, ''));
const val = (t) => {
  const v = evaluate(String(t).trim());
  return v?.q ? num(v.q) : NaN;
};
const SHARE = {
  half: 2,
  halves: 2,
  third: 3,
  thirds: 3,
  fourth: 4,
  fourths: 4,
  quarter: 4,
  quarters: 4,
  fifth: 5,
  fifths: 5,
  sixth: 6,
  sixths: 6,
  eighth: 8,
  eighths: 8,
  tenth: 10,
  tenths: 10,
};
const PARTS = Object.keys(SHARE).join('|');
const BIG = 'biggest|largest|greatest|highest|longest|tallest|most',
  SMALL = 'smallest|least|lowest|fewest|shortest|littlest';
const extreme = (kind, list) => {
  const l = list.split(/ ?, ?(?:and |or )?| and | or /).filter(Boolean),
    v = l.map(val);
  if (v.some(Number.isNaN)) return null;
  return l[v.indexOf(new RegExp(BIG).test(kind) ? Math.max(...v) : Math.min(...v))];
};
export { NUM as NUMBER, val as valueOf };
const MORE = 'more|fewer|less|taller|older|longer|shorter|younger|bigger|smaller|heavier|lighter|farther|further|ahead|apart|higher|faster';
const LINK = '(?:is|are|gets? you|makes?|equals?|gives? you|comes to|=)';

// how many small ones fit in one big one
const FACTOR = {
  hours: [60],
  minutes: [60],
  days: [24],
  weeks: [7],
  years: [12, 52],
  feet: [12],
  yards: [3, 36],
  meters: [100, 1000],
  kilometers: [1000],
  kilograms: [1000],
  liters: [1000],
  dollars: [100, 10, 20, 4],
  quarts: [2, 4],
  pints: [2],
  gallons: [4, 16],
  pounds: [16],
  centimeters: [10],
};
// "869 is about 900": a round number, and no further off than half its last place
const roundly = (a, b) => {
  const place = [1000, 100, 10, 5, 1, 0.5].find((p) => Number.isInteger(b / p) && b >= p) || 1;
  return Math.abs(a - b) <= place / 2;
};
const sameWorth = (a, b) => {
  const [x, y] = [evaluate(a), evaluate(b.replace(/^(?:one|a) /, '1 '))];
  return !!x && !!y && num(x.q) === num(y.q);
};

/* ---------- one shape of sentence, one plain sum ---------- */
const PLACE = { ones: 1, tens: 10, hundreds: 100, thousands: 1000 };
const digitAt = (n, place) => Math.floor(n / PLACE[place]) % 10;
const handAt = (time, hand) => {
  const [h, m] = time.split(':').map(Number);
  return hand === 'short' || hand === 'little' ? h : m / 5 || 12;
};
const arranged = (list, big) =>
  +list
    .match(/\d/g)
    .sort((a, b) => (big ? b - a : a - b))
    .join('');
// One half, two thirds, three quarters: as 1/2, 2/3, 3/4
const FRACTION = `(?:one|two|three|four|five|six|seven|a|\\d+) (?:${PARTS})`;
const asFraction = (t) => {
  const [n, d] = t.split(' ');
  return `${n === 'a' ? 1 : val(n)}/${SHARE[d]}`;
};
const RULES = [
  // the digits of a number
  [`^(?:the )?(ones|tens|hundreds|thousands) digit (?:of|in) (\\d+) is (?:an? |the )?${N}$`, (m) => `${digitAt(+m[2], m[1])} is ${m[3]}`],
  [
    `^(?:in|inside) (\\d+)(?: ?,)? there (?:is|are) (?:exactly |only )?${N} (tens|hundreds|thousands|ones)$`,
    (m) => `${m[3] === 'ones' ? +m[1] % 10 : Math.floor(+m[1] / PLACE[m[3]])} is ${m[2]}`,
  ],
  [
    `^(?:the )?(${BIG}|${SMALL})(?: number)? (?:you|we|i) (?:can )?make (?:with|from|out of) (?:the digits )?((?:\\d(?: ?,? ?(?:and )?))+) is ${N}$`,
    (m) => `${arranged(m[2], new RegExp(BIG).test(m[1]))} is ${m[3]}`,
  ],
  // clocks, with the hands or with words
  [
    `(?:clock (?:says|shows|reads)|it is|at) (\\d+:\\d\\d)(?: ?,)? (?:when |because |if )?(?:the )?(short|little|hour|long|big|minute) hand (?:is|points) (?:on|at|to) (?:the )?${N}$`,
    (m) => `${handAt(m[1], /short|little|hour/.test(m[2]) ? 'short' : 'long')} is ${m[3]}`,
  ],
  [
    `^(half an hour|a quarter of an hour|a quarter hour|an hour|one hour|${NUM} (?:minutes?|hours?)) (after|before|past|later than) (\\d+:\\d\\d) is (\\d+:\\d\\d)$`,
    (m) => {
      const by =
        { 'half an hour': '30 minutes', 'a quarter of an hour': '15 minutes', 'a quarter hour': '15 minutes', 'an hour': '1 hour', 'one hour': '1 hour' }[
          m[1]
        ] || m[1];
      return m[2] === 'before' ? `${m[4]} plus ${by} is ${m[3]}` : `${m[3]} plus ${by} is ${m[4]}`;
    },
  ],
  // fractions said in words, put together or taken apart
  [
    `^(${FRACTION}) (and|plus|minus|take away) (${FRACTION}) (?:is|makes?|are|equals?|leaves?) (${FRACTION}|one whole|a whole|(?:two|three|\\d+) wholes|nothing)(?!.*\\b(?:cents?|coins?)\\b)`,
    (m) => {
      const end = /whole/.test(m[4]) ? String(/^(?:one|a) /.test(m[4]) ? 1 : val(m[4].split(' ')[0])) : m[4] === 'nothing' ? '0' : asFraction(m[4]);
      return `${asFraction(m[1])} ${/and|plus/.test(m[2]) ? 'plus' : 'minus'} ${asFraction(m[3])} is ${end}`;
    },
  ],
  [
    `\\b(?:cut|split|divided|folded) (?:in|into) ${N}(?: \\w+){0,3}? and ${N}(?: \\w+){0,2}? (?:is|are|was|were) \\w+(?:,| so| and| that is| then)+ (\\d+)/(\\d+) (?:of \\w+ \\w+ )?(?:is|are|was|were)\\b`,
    (m) => (val(m[1]) === +m[4] && val(m[2]) === +m[3] ? 'the parts fit' : '1 is 2'),
  ],
  // a dozen of something, and what happens to it
  [
    `^(?:an?|one) dozen \\w+(?: ?,)? (take away|minus|plus|and) ${N}(?: more)?(?: ?,)? (?:leaves|is|makes|are) ${N}$`,
    (m) => `12 ${/plus|and/.test(m[1]) ? 'plus' : 'minus'} ${m[2]} is ${m[3]}`,
  ],
  [`\\bhalf (?:of )?a dozen(?: \\w+)? (is|are|means|makes)`, (m) => `6 ${m[1]}`, 'in'],
  [
    `^(?:a |an |the )?\\w+ (?:of |is )?${N} (?:feet|inches|yards|blocks|squares|tiles|cm|meters)? ?by ${N}(?: \\w+)? (?:covers?|holds?|has|takes?|needs?|is) ${N} (?:squares|tiles|blocks|boxes)`,
    (m) => `${m[1]} times ${m[2]} is ${m[3]}`,
  ],
  [
    `^(?:skip|count|hop|jump)(?:ing)? by (?:\\w+) and you (?:land on|say|get|hit|count) ((?:\\d+ ?, ?(?:and )?)+\\d+)$`,
    (m) => `count by ${val(m[0].split(' ')[2].replace(/s$/, ''))}s: ${m[1]}`,
  ],
  [
    `^if (?:one|the first|a) part is ${N} and (?:the )?(?:total|whole|sum) is ${N}(?:,| then)+ (?:the )?(?:other|second|missing)(?: part| one)? is ${N}$`,
    (m) => `${m[2]} minus ${m[1]} is ${m[3]}`,
  ],
  // the same amount named twice: "600 is 6 hundreds, or 60 tens"
  [
    `^(\\d+) is ${N} (hundreds|tens|ones)(?: ?,)? (?:or|and also) ${N} (hundreds|tens|ones)$`,
    (m) => (val(m[2]) * PLACE[m[3]] === +m[1] ? `${val(m[4]) * PLACE[m[5]]} is ${m[1]}` : `${val(m[2]) * PLACE[m[3]]} is ${m[1]}`),
  ],
  // everybody does the same
  [
    `^(?:if |when |so )?${N} \\w+ (?:each|all) (?!of)\\w+ ${N}(?: \\w+)?(?:,| then| so| and)+ (?:they|that|it|there|we|you|together they)(?: all)? (?:is|are|\\w+) ${N}`,
    (m) => `${m[1]} times ${m[2]} is ${m[3]}`,
  ],
  // the same number built two ways: "12 can be 3 rows of 4 or 2 rows of 6"
  [
    `^${N} (?:can be|is|makes|could be) (?:made of |built as |shown as )?${N} \\w+ of ${N}(?:,? (?:or|and|and also) ${N} \\w+ of ${N})?$`,
    (m) =>
      val(m[2]) * val(m[3]) !== val(m[1]) ? `${m[2]} times ${m[3]} is ${m[1]}` : m[4] ? `${m[4]} times ${m[5]} is ${m[1]}` : `${m[2]} times ${m[3]} is ${m[1]}`,
  ],
  [
    `^(?:an? |the |this )?square with sides? of ${N}(?: \\w+)? (?:has|holds|is) ${N} (?:\\w+ )?(?:squares?|tiles?|boxes)(?: inside)?$`,
    (m) => `${m[1]} times ${m[1]} is ${m[2]}`,
  ],
  [
    `^if (?:the )?(?:total|whole|sum|answer) is ${N} and (?:one|the first|a) part is ${N}(?:,| then)+ (?:the )?(?:other|second|missing)(?: part| one)? is ${N}$`,
    (m) => `${m[1]} minus ${m[2]} is ${m[3]}`,
  ],
  [
    `^(?:if |when )?(?:you |we |blip )?(?:hop|jump|go|count|walk|move|slide)s? from ${N} to ${N}(?:,| then| so| and)+ (?:that is|it is|you|that makes|there are)(?: \\w+)? ${N}`,
    (m) => `${m[1]} to ${m[2]} is ${m[3]}`,
  ],
  [
    `\\b(${DIGIT}|\\d+) (halves|thirds?|fourths?|fifths?|sixths?|eighths?|tenths?)\\b(?= ?(?:$|,| of | long| left| gone))`,
    (m) => `${val(m[1])}/${SHARE[m[2]]}`,
    'in',
  ],
  // two moves in one breath: "take 4 off 14 to land on 10, then 2 more to land on 8"
  [
    `(take|add|put) ${N}(?: \\w+)? (off|from|to|onto|on|with|and) ${N}(?: \\w+)? to (?:land on|get to|get|make|reach) ${N} ?,? (?:and )?then ${N} more to (?:land on|get to|get|make|reach) ${N}`,
    (m) => {
      const w = /off|from/.test(m[3]) ? -1 : 1,
        sign = w < 0 ? 'minus' : 'plus';
      return val(m[4]) + w * val(m[2]) === val(m[5]) ? `${m[5]} ${sign} ${m[6]} is ${m[7]}` : `${m[4]} ${sign} ${m[2]} is ${m[5]}`;
    },
  ],
  // turned round: "you get 14 when you put 8 and 5 together"
  [`^(?:you|we|it|blip|he|she) (?:gets?|has|have|makes?|is) ${A}(?: \\w+)? (?:when|if) (.+)$`, (m) => plainly(`if ${m[2]}, you get ${m[1]}`)],
  [
    `^(?:if|when|now|so|then)? ?(?:you |we )?(?:put|adds?|join|push|mix|combine)(?: together)? ${A}(?: \\w+)? (?:and|to|with|on top of|on|plus) ${A}(?: \\w+)?(?: together)?${GET} ${A}`,
    (m) => `${m[1]} plus ${m[2]} is ${m[3]}`,
  ],
  [
    `^(?:if|when|now|so|then)? ?(?:you |we )?(?:take|takes|subtract|pull|cut|cross)(?: away| off| out)? ${A}(?: \\w+)?(?: away| off| out)? (?:from|off|out of|off of) ${A}(?: \\w+)?${GET} ${A}`,
    (m) => `${m[2]} minus ${m[1]} is ${m[3]}`,
  ],
  [`^from ${A}(?: \\w+)? (?:you |we )?(?:take|subtract|cross off|remove)(?: away)? ${A}(?: \\w+)?${GET} ${A}`, (m) => `${m[1]} minus ${m[2]} is ${m[3]}`],
  [
    `^(?:so |now )?count(?:ing)? (back(?:wards?)?|down|on|up|forward) ${N} from ${N}(?:,| and| you| we)* (?:lands?|ends?|gets?|stops?|is|puts? you)(?: up)?(?: you)? ?(?:on|at|to)? ${N}`,
    (m) => `${m[3]} ${/back|down/.test(m[1]) ? 'minus' : 'plus'} ${m[2]} is ${m[4]}`,
  ],
  [`^${A} and ${A} are ${A} apart`, (m) => `${m[1]} to ${m[2]} is ${m[3]}`],
  [
    `^(?:your |my |his |her |blips |blip's |the )${N}(?: \\w+)? (?:and|plus|with) (?:your |my |his |her |blips |blip's |the )${N}(?: \\w+)? (?:make|makes|is|are|gives?|gives us)(?: together)? ${N}`,
    (m) => `${m[1]} plus ${m[2]} is ${m[3]}`,
  ],
  [
    `^(?:you|we|i|he|she|blip|ace) \\w+ ${N}(?: \\w+)? and (?:you|we|i|he|she|blip|ace) \\w+ ${N}(?: \\w+)?(?:,| so| and| together)* (?:we|you|they|that|it)(?: \\w+)? (?:\\w+ )?${N}`,
    (m) => `${m[1]} plus ${m[2]} is ${m[3]}`,
  ],
  [
    `^(?:you|we|i|he|she|blip|ace|they) (ate|used|took|lost|gave|sold|popped|broke|spent|read) ${N} of (?:the |your |his |her |` +
      `my |our |those |these )?${N}(?: \\w+)?(?:,| so| and| then)+ (?:that leaves )?${N} (?:is|are|stay|remain|slices?|were)`,
    (m) => `${m[3]} minus ${m[2]} is ${m[4]}`,
  ],
  [
    `^${N} of (?:the |your |his |her |my |our |those |these )?${N} (?:\\w+ )?(?:popped|left|broke|melted|are gone|were gone|flew away|` +
      `ran off|hopped away|fell|got eaten)(?:,| so| and| then)+ (?:that leaves )?${N} (?:still |are |is |were |stay|remain|left)`,
    (m) => `${m[2]} minus ${m[1]} is ${m[3]}`,
  ],
  [`${N} is (?:in|cut in|cut into)? ?${N} with ${N} (?:gone|missing|eaten)`, () => null],
  [`cut (?:in|into) ${N}(?: \\w+)? with ${N} (?:gone|missing|eaten|taken)(?: \\w+)? (?:has|leaves|is|means) ${N}`, (m) => `${m[1]} minus ${m[2]} is ${m[3]}`],
  [
    `^${N} \\w+ (?:share|split) ${N}(?: \\w+)?(?: fairly| evenly)?(?:,| so| and| then)+ (?:each|every|they each|everybody|everyone)(?: \\w+)? (?:gets?|has|have) ${N}`,
    (m) => `${m[2]} divided by ${m[1]} is ${m[3]}`,
  ],
  [
    `(?:share|split|deal) ${N}(?: \\w+)? (?:with|between|among|for|on|onto|into) ${N}(?: \\w+)?(?:,| so| and| then)+ (?:each|every|they each|everybody|everyone)(?: \\w+)? (?:gets?|has|have) ${N}`,
    (m) => `${m[1]} divided by ${m[2]} is ${m[3]}`,
  ],
  [`^${N} \\w+ each \\w+ ${N}(?: \\w+)?$`, (m) => `${m[1]} times ${m[2]}`],
  [
    `^(?:every|each) \\w+ (?:gets?|has|holds?|needs?|wants?) ${N}(?: \\w+)?(?:,| and)+ there are ${N}(?: \\w+)?(?:,| so| and)+ (?:we|` +
      `you|they|that|there|it)(?: \\w+)? (?:need|needs|is|are|makes?|have) ${N}`,
    (m) => `${m[1]} times ${m[2]} is ${m[3]}`,
  ],
  [`${N} rows? (?:with|of) ${N}(?: \\w+)?(?: in (?:each|every)(?: row| one)?)?,? (?:or|so|and) (?:that is )?${N}`, (m) => `${m[1]} times ${m[2]} is ${m[3]}`],
  [`${N} \\w+ with ${N}(?: \\w+)? each (?:has|have|is|are|make) ${N}`, (m) => `${m[1]} times ${m[2]} is ${m[3]}`],
  [`^(?:an?|one) dozen(?: \\w+)? (is|are|means|equals)`, (m) => `12 ${m[1]}`, 'in'],
  [`^two dozen(?: \\w+)? (is|are|means|equals)`, (m) => `24 ${m[1]}`, 'in'],
  [`^(?:an?|one) decade (?:is|has|lasts)`, () => '10 years is', 'in'],
  [`^(?:an?|one) (?:score) (?:is|are)`, () => '20 is', 'in'],
  [
    `${N} ones (?:trade|swap|change|turn|bundle|pack)s?(?: up)?(?: for| into| to)+ (?:an?|one) (ten|hundred|thousand)`,
    (m) => `${m[1]} is ${{ ten: 10, hundred: 100, thousand: 1000 }[m[2]]}`,
  ],
  [
    `${N} tens (?:trade|swap|change|turn|bundle|pack)s?(?: up)?(?: for| into| to)+ (?:an?|one) (hundred|thousand)`,
    (m) => `${val(m[1]) * 10} is ${{ hundred: 100, thousand: 1000 }[m[2]]}`,
  ],
  [`${N} half (?:slices|pieces|cookies|pizzas|apples|sandwiches) in ${N}`, (m) => `2 times ${m[2]} is ${m[1]}`],
  // the ten frame knows it holds ten
  [
    `\\bframe\\b.*?\\b(?:has|with|holds|shows) ${N} (?:full|filled|blue|red)?.*?(?:,|so|and)+ ${N}(?: \\w+)? (?:are |is |spots? |boxes? )?(?:still )?empty`,
    (m) => `10 minus ${m[1]} is ${m[2]}`,
  ],
  [`(?:takes|need|needs) ${N} more to fill the (?:ten )?frame (?:when|if|because) ${N} (?:are|is)`, (m) => `${m[2]} plus ${m[1]} is 10`],
  // the rest that stays behind
  [
    `^(?:trade|take|swap|move|pull|scoop)(?: out| away)? (?:the )?${N} (?:of|from|out of|off) (?:the |those |these |your )?${N}(?: \\w+)?(?:,|` +
      ` and| so| you| we| then)+ (?:still )?(?:have |hold |keep |see )?${N}(?: \\w+)?(?: (?:stay|stays|are left|is left|left|remain|` +
      `behind).*)?$`,
    (m) => `${m[2]} minus ${m[1]} is ${m[3]}`,
  ],
  [`^(?:if )?${N} \\w+ (?:swim|hop|fly|run|walk|go|jump|burp) (?:off|away|out) from ${N}(?:,| and| so| then)+ ${N}`, (m) => `${m[2]} minus ${m[1]} is ${m[3]}`],
  [
    `(?:took|takes|take|ate|eats|grabbed|grabs) ${N} (?:\\w+ )?(?:from|out of|off) the (?:pile|bag|box|bowl|plate|jar|stack|row) of ${N}(?: \\w+)? and (?:left|leaves|leave) ${N}`,
    (m) => `${m[2]} minus ${m[1]} is ${m[3]}`,
  ],
  [
    `^(?:if you |when you )?(?:move|give|slide|send|push) ${N} (?:over |across )?to the ${N}(?:,| and| so| then)+ the ${N} (?:turns into|becomes|is|shrinks to|goes down to) (?:an? )?${N}`,
    (m) => `${m[3]} minus ${m[1]} is ${m[4]}`,
  ],
  [`^${N}(?: \\w+)? (?:is|are) ${N} (?:years|inches|cents|points|blocks)? ?(?:older|taller|longer|more|bigger|higher)`, () => null],
  [
    `^\\w+ (\\w+) ${N}(?: \\w+)?(?: (?:on|at|in) \\w+)? and (?:\\1 )?${N}(?: \\w+)?(?: (?:on|at|in) \\w+)?(?:,| so| and| that|` +
      ` is)+ (?:he|she|they|you|we|it|blip|ace)(?: \\w+)? (?:\\1|has|have|is|made|got|did) ${N}`,
    (m) => `${m[2]} plus ${m[3]} is ${m[4]}`,
  ],
  [
    `(?:long|big) hand (?:moved|moves|went|goes|jumped|slid) from (?:the )?${N} to (?:the )?${N}(?:,| so| and| that)* (?:is )?${N} minutes`,
    (m) => `${((val(m[2]) - val(m[1]) + 12) % 12) * 5} is ${m[3]}`,
  ],
  [`count(?:ing)?(?: up| on)? by ${N}s? from ${N}(?:,| and)* (?:the )?next (?:number |one )?(?:is|comes) ${N}`, (m) => `${m[2]} plus ${m[1]} is ${m[3]}`],
  [
    `sides (?:of |that are |are )?${LIST}(?: \\w+)?(?: long)?(?:,)? (?:is|has|measures|adds? up to|makes?) (?:a perimeter of )?${N}`,
    (m) =>
      `${m[1]
        .split(/ ?, ?(?:and )?| and /)
        .map(val)
        .reduce((a, b) => a + b, 0)} is ${m[2]}`,
  ],
  [`^from ${N} to ${N} (?:there are|there is|it is|that is|is|you have|you need) ${N}`, (m) => (/:/.test(m[0]) ? null : `${m[1]} to ${m[2]} is ${m[3]}`)],
  [
    `${N}(?: \\w+)? long and ${N}(?: \\w+)? wide(?:,| so| and| that| it| is| we| you| needs?| has)+ ${N} (?:blocks|squares|tiles|cookies|boxes|pieces)`,
    (m) => `${m[1]} times ${m[2]} is ${m[3]}`,
  ],
  [
    `^(\\d+\\/\\d+|half) of (?:the |your |my |those )?${N}(?: \\w+)? (?:are|is|were) (?:gone|eaten|missing|sold|used|taken)(?:,|` +
      ` so| and| that| leaves)+ ${N}(?: \\w+)?(?: (?:is|are|stay|remain|left).*)?$`,
    (m) => `${(1 - (m[1] === 'half' ? 0.5 : val(m[1]))) * val(m[2])} is ${m[3]}`,
  ],
  [`\\bthe ${N} and the ${N} (?:that |which )?(?:make|makes|add up to|is|are) (?:an? )?${N}`, (m) => `${m[1]} plus ${m[2]} is ${m[3]}`],
  [
    `^\\w+ (?:jumped|hopped|moved|went|walked|counted|slid|climbed) ${N}(?: \\w+)? (past|on from|up from|back from|down from|below) ${N}(?:,|` +
      ` and| so| now| then)* (?:\\w+ )?(?:sits? on|is on|lands? on|landed on|stopped at|stops at|is at|got to|gets to) ${N}`,
    (m) => `${m[3]} ${/back|down|below/.test(m[2]) ? 'minus' : 'plus'} ${m[1]} is ${m[4]}`,
  ],
  [
    `^\\w+ (?:number )?(?:is|has|scored|shows) ${N} and \\w+(?: \\w+)? (?:is|has|scored|shows) ${N}(?:,| so| and)+ they are ${N} apart`,
    (m) => `${m[1]} to ${m[2]} is ${m[3]}`,
  ],
  [`${N} and (?:\\w+ ){1,4}${N}(?:,| so| and)+ (?:they are|that is|it is) ${N} apart`, (m) => `${m[1]} to ${m[2]} is ${m[3]}`],
  [
    `^if (?:one|an?|1|each|every) \\w+ (?:has|gets|needs|holds|eats|costs) ${N}(?: \\w+)?(?:,| then| so)+ ${N} \\w+ (?:have|get|need|hold|eat|cost) ${N}`,
    (m) => `${m[1]} times ${m[2]} is ${m[3]}`,
  ],
  [
    `(?:when|if) ${N}(?: \\w+)? (?:is|are) (?:cut|split|shared|put) (?:in|into|between|on) ${N} (?:equal |fair )?(?:\\w+)(?:,| then| so)* (?:each|every|one)(?: \\w+)? (?:is|has|gets) ${N}`,
    (m) => `${m[1]} divided by ${m[2]} is ${m[3]}`,
  ],
  [
    `the tens (?:make|are|is) ${N} and the ones (?:make|are|is) ${N}(?:,| so| and| that| it| you| is| get| have| makes?)+ ${N}`,
    (m) => `${m[1]} plus ${m[2]} is ${m[3]}`,
  ],
  [
    `^(?:your |the |these |those |our )?(?:\\w+ )?numbers ${LIST} (?:make|makes|are|is|add up to) ${N}`,
    (m) =>
      `${m[1]
        .split(/ ?, ?(?:and )?| and /)
        .map(val)
        .reduce((a, b) => a + b, 0)} is ${m[2]}`,
  ],
  [
    `^(?:an?|one|each|every) side of (?:the|this|a) square is ${N}(?: \\w+)?(?:,| so| and| then)+ (?:all )?(?:the )?(?:4 |four )?sides(?: together)? (?:are|is|make) ${N}`,
    (m) => `4 times ${m[1]} is ${m[2]}`,
  ],
  [`^(?:an?|one|each|every) half of ${N} is ${N}`, (m) => `half of ${m[1]} is ${m[2]}`],
  [
    `(?:paid|pay|gave|give) (${NUM} \\w+|an? \\w+) for (?:an? )?${A}(?: \\w+)?(?:,| so| and| then)+ (?:you |he |she )?(?:gets?|got) (${NUM} \\w+|an? \\w+)(?: back)?`,
    (m) => (/cent|dime|nickel|dollar|quarter|penn/.test(m[1]) ? `${m[1]} minus ${m[2]} is ${m[3]}` : null),
  ],
  [`${N} and ${N} (?:fills?|covers?|shades?|colors?|reach(?:es)?)(?: up)? ${N}`, (m) => `${m[1]} plus ${m[2]} is ${m[3]}`],
  [`${N} (?:\\w+ ){1,2}with ${N}(?: \\w+)? (?:in|on) each(?: \\w+)?(?:,| so| and| or| that| is| makes?)+ ${N}`, (m) => `${m[1]} times ${m[2]} is ${m[3]}`],
  [`,? (?:and |so )?(?:that is|it is|which is) (?:one|two|a few|1|2) too (?:many|few|much|big|small)$`, () => '', 'in'],
  // doubling, halving, times itself
  [`\\b(?:doubling|doubled|double|twice) ${N}`, (m) => `2 times ${m[1]}`, 'in'],
  [`\\b(?:tripling|triple) ${N}`, (m) => `3 times ${m[1]}`, 'in'],
  [`${N} (?:plus|and|added to) itself`, (m) => `${m[1]} plus ${m[1]}`, 'in'],
  [`${N} squared`, (m) => `${m[1]} times ${m[1]}`, 'in'],
  [`${N} cubed`, (m) => `${m[1]} times ${m[1]} times ${m[1]}`, 'in'],
  [
    `(?:cut|split|share|break) ${N}(?: \\w+)? in (?:half|two)${GET} ${N}`,
    (m) => (val(m[1]) === val(m[2]) ? `${m[1]} is ${m[2]}` : `half of ${m[1]} is ${m[2]}`),
  ], // cut 1/2 in two: two fourths, or one fourth each
  // neighbours, biggest, smallest, missing
  [
    `^(?:the )?(?:next )?(?:number|one) (?:right |just |that comes )*(before|after) ${N} (?:is|comes)`,
    (m) => `${m[2]} ${m[1] === 'after' ? 'plus' : 'minus'} 1 is`,
    'in',
  ],
  [`^(?:right |just )?(before|after) ${N} (?:comes|is) ${N}`, (m) => `${m[2]} ${m[1] === 'after' ? 'plus' : 'minus'} 1 is ${m[3]}`],
  [
    `^(?:the )?(${BIG}|${SMALL})(?: number| one)? (?:of|in|from|among) ${LIST} is ${N}`,
    (m) => (extreme(m[1], m[2]) ? `${extreme(m[1], m[2])} is ${m[3]}` : null),
  ],
  [
    `^(?:the )?(bigger|larger|greater|higher|smaller|lower|lesser) (?:number |one )?(?:of|in|from|between) ${N} (?:and|or) ${N} is ${N}`,
    (m) => `${/^(?:small|low|less)/.test(m[1]) ? Math.min(val(m[2]), val(m[3])) : Math.max(val(m[2]), val(m[3]))} is ${m[4]}`,
  ],
  [
    `^(?:if |when )?(?:you|we|i|he|she) (?:take|takes|took|pull|pulls) ${N}(?: \\w+)? (?:from|out of|off) ${N}(?: \\w+)?(?:,| so| and| then)* ${N}(?: \\w+)? (?:stay|stays|remain|remains)$`,
    (m) => `${m[2]} minus ${m[1]} is ${m[3]}`,
  ],
  [
    `^(?:of|in|from|out of) ${LIST} ?,? (?:the )?(${BIG}|${SMALL})(?: number| one)? is ${N}`,
    (m) => (extreme(m[2], m[1]) ? `${extreme(m[2], m[1])} is ${m[3]}` : null),
  ],
  [
    `^(?:the )?missing (?:number|part|piece) (?:in|from) (.+?) (?:is|must be) ${N}$`,
    (m) => {
      const v = solve(m[1]);
      return v?.q ? `${num(v.q)} is ${m[2]}` : null;
    },
  ],
  [`(?:gap|difference|distance|space|jump|hop) (?:between|from) ${A} (?:and|to) ${A} is`, (m) => `${m[1]} to ${m[2]} is`, 'in'],
  [`${A} up to ${A} is (?:a |one )?(?:\\w+ )?(?:jump|hop|gap|step) of ${A}`, (m) => `${m[1]} to ${m[2]} is ${m[3]}`],
  [`${N} is the (bigger|larger|greater|smaller|lesser)(?: number| one)?,? (?:and )?not ${N}`, (m) => `${m[1]} is ${m[2]} than ${m[3]}`],
  [`${N}, not ${N},? is (?:the )?(bigger|larger|greater|smaller|lesser)`, (m) => `${m[1]} is ${m[3]} than ${m[2]}`],
  [`${N} goes into ${N} evenly`, (m) => `${m[2]} is divisible by ${m[1]}`],
  [`${N} (?:can be )?(?:simplif(?:ies|ied|y)|reduces?|reduced|shrinks?|boils down|cuts down) (?:down )?to ${N}`, (m) => `${m[1]} is ${m[2]}`],
  [`^to the nearest (\\w+) ?,? ${N} (?:is|rounds to|becomes|goes to) ${N}`, (m) => `${m[2]} to the nearest ${m[1]} is ${m[3]}`],
  // fractions in words
  [
    `${A} (?:buy|buys|make|makes|are|is|equal|equals) ${A}(?:,| and)+ so (?:do|does|are|is) ${A}`,
    (m) => (sameWorth(m[1], m[2]) ? `${m[3]} is ${m[2]}` : `${m[1]} is ${m[2]}`),
  ],
  [
    `\\b(?:a|one) half (plus|and|minus|take away) (?:a|one) (?:quarter|fourth)\\b(?!.*\\b(?:cents?|coins?|dimes?)\\b)`,
    (m) => `1/2 ${m[1] === 'and' ? 'plus' : m[1]} 1/4`,
    'in',
  ],
  [`\\bthree quarters\\b(?!.*\\b(?:cents?|coins?|dimes?)\\b)`, () => '3/4', 'in'],
  [`(?:there (?:is|are) )?${N} (${PARTS}) in (?:a|one|the|every) whole`, (m) => `${val(m[1])}/${SHARE[m[2]]} is 1`],
  [`${N} (${PARTS}) (?:make|makes|is|are|fill)(?: just| exactly)? (?:a|one|1) whole`, (m) => `${val(m[1])}/${SHARE[m[2]]} is 1`],
  ['\\b(?:one|a) whole (is|equals|are|makes)', (m) => `1 ${m[1]}`, 'in'],
  [`(plus|minus|take away|times|add|and) one (${LINK})`, (m) => `${m[1]} 1 ${m[2]}`, 'in'],
  // tens and ones
  [
    `^(?:if you |when you )?(?:break|trade|open|crack|split)(?: up| open)? (?:a|one|the) (?:ten|hundred) (?:in|of|from|out of) ${N}(?: open)?${GET}`,
    (m) => `${m[1]} is`,
    'in',
  ],
  [
    `^(?:if you |when you )?(?:break|trade|open|crack|split)(?: up| open)? (?:a|one|the) (?:ten|hundred)(?: \\w+)?(?:,| and| so| then)+ ${N}`,
    (m) => m[1],
    'in',
  ],
  [`^there (?:is|are) (?:exactly |only )?${N} (tens|hundreds) in ${N}`, (m) => `${Math.floor(val(m[3]) / (m[2] === 'tens' ? 10 : 100))} is ${m[1]}`],
  [`\\b(?:1|one) one\\b`, () => '1 ones', 'in'],
  // needing and reaching
  [`${N} needs? (?:just |only )?${N} (?:more )?to fill (?:the |a |its |one )?(?:ten|frame|ten frame)$`, (m) => `${m[1]} plus ${m[2]} is 10`],
  [`from ${A} (?:you|we|it) (?:still )?needs? (?:just )?${A}(?: more)? to (?:reach|get to|make|hit|land on|be) ${A}`, (m) => `${m[1]} plus ${m[2]} is ${m[3]}`],
  [
    `(?:need|takes?|add|hop|jump|count|go)s? (?:just |up |on )?${A}(?: more)?(?: \\w+)? to (?:get|go|move|jump|hop|climb) from ${A} to ${A}`,
    (m) => `${m[2]} plus ${m[1]} is ${m[3]}`,
  ],
  // hops of the same size
  [
    `${N} (?:jumps|hops|steps|skips|leaps) of ${N}(?: \\w+)? (?:takes?|gets?|moves?|brings?|carr(?:y|ies)) (?:you|us|him|blip) from ${N} to ${N}`,
    (m) => `${m[3]} plus ${val(m[1]) * val(m[2])} is ${m[4]}`,
  ],
  [
    `${N} (?:jumps|hops|steps|skips|leaps) of ${N}(?: \\w+)? from ${N}(?:,| and| you| we)* (?:lands?|ends?|gets?|stops?|is|puts? you)(?: up)?(?: you)? ?(?:on|at|to)? ${N}`,
    (m) => `${m[3]} plus ${val(m[1]) * val(m[2])} is ${m[4]}`,
  ],
  [`^(?:count )?((?:\\d+ ?, ?)+\\d+) ?,? (?:and )?(?:then )?(?:the )?next(?: one| number)? (?:is|comes) ${N}`, (m) => `count ${m[1]}, ${m[2]}`],
  [
    `^(?:the )?(?:next )?(?:number |one )?(?:that comes |right )?(?:after|next in) ((?:${N.slice(1, -1)} ?, ?(?:and )?)+${N.slice(1, -1)}) (?:is|comes) ${N}`,
    (m) => `count ${m[1].replace(/ and /g, ' ')}, ${m[2]}`,
  ],
  // "At quarter past 5 the clock says 5:15"
  [
    `^(?:at |when it is )?((?:half|quarter) (?:past|to) (?:${DIGIT}|\\d+))(?:,)? (?:the |your |a |my )?(?:\\w+ )?(?:clock|watch|time) (?:says|shows|reads|is|will say) (\\d+:\\d\\d)`,
    (m) => `${m[1]} is ${m[2]}`,
  ],
  // a move, not a sum: "slide 3 of the 8 counters over to the 7", "the 5 can give 2 of its dots to the 8"
  [
    `^(?:now |so |then )?(?:slide|move|give|push|send|hand|feed|lend) ${N} of (?:the |your |its )?${N}(?: \\w+)?(?: over)? to the ${N}$`,
    (m) => (val(m[1]) <= val(m[2]) ? 'some dots move over' : null),
  ],
  [
    `^(?:if you |now |so )?(?:slide|move|push|send|give) ${N}(?: \\w+)?(?: over| across)?(?:,| and| so| then)+ the ${N} (?:fills up to|grows to|becomes|turns into|is|has) (?:an? )?${N}$`,
    (m) => `${m[2]} plus ${m[1]} is ${m[3]}`,
  ],
  [
    `^(?:each|every|one) (?:hop|jump|step|skip) is ${N}(?: \\w+)?(?: long)?(?:,| so| and| then)+ ${N} (?:hops|jumps|steps|skips) (?:reach|land on|get to|make|are|is|go) ${N}`,
    (m) => `${m[1]} times ${m[2]} is ${m[3]}`,
  ],
  // "you ate 2 of the 8 slices, so 6/8 is left"
  [
    `^\\w+ (?:ate|used|took|lost|gave away|sold|cut off) ${N} of (?:the |your |his |her |my )?${N} (?:\\w+)(?:,| so| and| then)+ (\\d+)/(\\d+) (?:is|are) (?:still )?left`,
    (m) => `${val(m[2]) - val(m[1])}/${m[2]} is ${m[3]}/${m[4]}`,
  ],
  [`\\btake (?:off|away) one and\\b`, () => 'take away 1 and', 'in'],
  [
    `^(?:now |so )?(?:the )?${N} (?:can |will |could )?(?:gives?|lends?|sends?|hands?) ${N}(?: \\w+){0,3} to the ${N}$`,
    (m) => (val(m[2]) <= val(m[1]) ? 'some dots move over' : null),
  ],
  // a digit and its place: "56 has a 5 in the tens place"
  [
    `^(?:the number )?(\\d+) has an? (\\d) in the (ones|tens|hundreds) (?:place|spot|seat|house)`,
    (m) => `${Math.floor(val(m[1]) / { ones: 1, tens: 10, hundreds: 100 }[m[3]]) % 10} is ${m[2]}`,
  ],
  // "6 plus 7 is one more than 12, so 13": both halves have to be right
  [
    `^(?:the answer to |so |now )*(.+?) is ${N} (more|less) than ${N},? so (?:it is |that is |you get |the answer is )?${N}$`,
    (m) =>
      /\d/.test(m[1]) && val(m[4]) + (m[3] === 'more' ? 1 : -1) * val(m[2]) === val(m[5])
        ? `${m[1]} is ${m[5]}`
        : `${m[4]} ${m[3] === 'more' ? 'plus' : 'minus'} ${m[2]} is ${m[5]}`,
  ],
  [`^between ${N} and ${N} is ${N}$`, (m) => (val(m[3]) < val(m[2]) ? `${m[1]} is less than ${m[3]}` : `${m[3]} is less than ${m[2]}`)],
  [
    `^(?:when |if |so )?(?:the )?${N} (loses|gains|gets|drops) (?:a|one|another) (ten|hundred|one)(?: more)?(?:,| and| so| then| it| you)*(?: get| gets| have| turns? into| becomes?| is| are at) ${N}`,
    (m) => `${m[1]} ${/loses|drops/.test(m[2]) ? 'minus' : 'plus'} ${{ one: 1, ten: 10, hundred: 100 }[m[3]]} is ${m[4]}`,
  ],
  [
    `^(?:sharing|splitting|dealing) ${N}(?: \\w+)? (?:with|between|among|to|for) ${N}(?: \\w+)? (?:gives|leaves|means|gets) (?:each|every)(?: \\w+)? ${N}`,
    (m) => `${m[1]} divided by ${m[2]} is ${m[3]}`,
  ],
  [
    `\\bstarts? at ${N} and (?:ends?|stops?) at ${N}(?:,| so| and)+ (?:\\w+ ){1,3}(?:is|has) ${N}`,
    (m) => (/:/.test(m[0]) ? null : `${m[1]} to ${m[2]} is ${m[3]}`),
  ],
  [
    `^(?:if )?it is (\\d+:\\d\\d)(?: now)?(?:,| and| so| then)* in (half an hour|an hour|${NUM} (?:minutes?|hours?)) it (?:will be|is) (\\d+:\\d\\d)`,
    (m) => `${m[1]} plus ${m[2].replace('half an hour', '30 minutes').replace('an hour', '1 hour')} is ${m[3]}`,
  ],
  // making a ten: "the 9 wants 1 friend, so the 6 becomes 5"
  [
    `^(?:the )?${N} (?:only |just )?(?:wants|needs|takes|gets|steals|borrows|grabs) ${N}(?: \\w+)?(?:,| so| and| then)+ the ${N} (?:becomes|turns into|is|has|keeps|shrinks to) (?:an? )?${N}`,
    (m) => `${m[3]} minus ${m[2]} is ${m[4]}`,
  ],
  [
    `^(?:if you |when you )?(?:pop|eat|take|cross|burp|sell|break|drop|lose|hide|send)(?: away| off| out)? ${N} of (?:the |your |my |those |these )?${N}` +
      `(?: \\w+)?(?:,| and| so| then| you| we)+ (?:have |keep |see )?${N}\\b`,
    (m) => `${m[2]} minus ${m[1]} is ${m[3]}`,
  ],
  // groups by another name: "4 layers of 16 is 64", "7 flats make 700"
  [
    `^${N} (?!tens|ones|hundreds|thousands|halves|thirds|fourths|fifths|sixths|eighths|tenths|wholes)\\w+s of ${N} (?:is|are|makes?) ${N}$`,
    (m) => `${m[1]} times ${m[2]} is ${m[3]}`,
  ],
  [`^${N} flats? (?:is|are|makes?) ${N}$`, (m) => `${m[1]} times 100 is ${m[2]}`],
  [`^${N} is made (?:of|from|up of) (?:(?:two|2) parts,? )?${N} and ${N}$`, (m) => `${m[2]} plus ${m[3]} is ${m[1]}`],
  [`^${N} and ${N} are (?:a )?factor pairs? of ${N}$`, (m) => `${m[1]} times ${m[2]} is ${m[3]}`],
  [
    `^(?:all )?(?:the )?factors of (\\d+) are ((?:\\d+(?: ?, ?(?:and )?| and ))+\\d+)$`,
    (m) => {
      const n = +m[1],
        all = Array.from({ length: n }, (_, i) => i + 1).filter((i) => n % i === 0);
      return `${all.length} is ${all.join() === m[2].split(/[^\d]+/).join() ? all.length : 0}`;
    },
  ],
  [`${N} to the power (?:of )?(\\d) (?:is|equals|means|makes) ${N}`, (m) => `${val(m[1]) ** +m[2]} is ${m[3]}`],
  [`^(10+) has ${N} zeros?(?:,? so .*?\\b(\\d+)\\b.*)?$`, (m) => `${m[1].length - 1} is ${m[3] && val(m[3]) !== val(m[2]) ? m[3] : m[2]}`],
  [
    `^(even|odd) numbers (?:always |all )?end (?:in|with|on) (.+)$`,
    (m) => ((m[2].match(/\d+/g) || []).every((d) => d % 2 === (m[1] === 'odd' ? 1 : 0)) ? 'they do' : '1 is 2'),
  ],
  [`^(?:then )?${N} and ${N} (?:is|are|makes?) ${N} (?:${PARTS}|twelfths|hundredths)$`, (m) => `${m[1]} plus ${m[2]} is ${m[3]}`],
  [
    `^(${N.slice(1, -1)}(?:(?: ?, ?(?:and )?| and )${N.slice(1, -1)}){2,}) (?:is|makes?|are) ${N}$`,
    (m) =>
      `${m[1]
        .split(/ ?, ?(?:and )?| and /)
        .map(val)
        .reduce((a, b) => a + b, 0)} is ${m[2]}`,
  ],
  [`^${LIST}(?: all)? (?:go|goes|belong|fit) (?:in|on|to) the .+$`, () => 'some numbers go there'],
  [`^${N} equal parts,? so the bottom (?:number )?is ${N}$`, (m) => `${m[1]} is ${m[2]}`],
  [
    `${N}( (?:${PARTS}|ninths|twelfths))? is (?:about|close to|almost|around|nearly) ${N}`,
    (m) => (roundly(val(m[1] + (m[2] || '')), val(m[3])) ? 'they are close' : `${val(m[1] + (m[2] || ''))} is ${m[3]}`),
    'in',
  ],
  [
    `^(?:so )?${N} (hours|minutes|days|weeks|years|feet|yards|meters|kilometers|kilograms|liters|dollars|quarts|pints|gallons|pounds|centimeters) (?:is|are) ${N} times ${N}$`,
    (m) => (val(m[1]) === val(m[3]) && FACTOR[m[2]].includes(val(m[4])) ? `${m[3]} times ${m[4]}` : null),
  ],
  // the pieces alone: "7 and 6 is 13 eighths"
  [`^(\\d+) and (\\d+) (?:is|are|makes?) (\\d+)/\\d+$`, (m) => `${m[1]} plus ${m[2]} is ${m[3]}`],
  // growing and shrinking
  [`${A}(?: \\w+)? (?:grew|grows|went up|goes up|gained|gains|rose|jumped up) (?:by )?${A}${GET} ${A}`, (m) => `${m[1]} plus ${m[2]} is ${m[3]}`],
  [`${A}(?: \\w+)? (?:shrank|shrinks|went down|goes down|dropped|drops|fell|falls) (?:by )?${A}${GET} ${A}`, (m) => `${m[1]} minus ${m[2]} is ${m[3]}`],
  [`^with ${N} more ?,? (?:your |the |his |her |that )?${N} (?:turns? into|becomes|is|makes) ${N}`, (m) => `${m[2]} plus ${m[1]} is ${m[3]}`],
  // groups
  [
    `^(?:if |when |so )?(?:there are )?${N} \\w+ (?:each|all) (?:gets?|has|have|eats?|holds?|takes?|brings?|draws?|makes?) ${N}(?: \\w+)?(?:,? ?(?:so|` +
      `then|and))* ?,? ?(?:(?:that|it|there|they|you|we)(?: all)? (?:is|are|makes?|has|have|needs?)|in all)(?: \\w+)? ${N}`,
    (m) => `${m[1]} times ${m[2]} is ${m[3]}`,
  ],
  [`half of (?:the |those |your |these )?${N}(?: \\w+)? .*?(?:,| so| and| then)+ ${N}`, (m) => `half of ${m[1]} is ${m[2]}`],
  [
    `^(?:if |when |so )?${N} (?!more|less|of)\\w+ (?:with|hold|holds|have|has|get|gets) ${N}(?: \\w+)?(?: in| on)? each(?:,? ?(?:so|` +
      `then|and))* ?,? ?(?:(?:that|it|there|they|you|we) )?(?:is|are|makes?|has|have|holds?|needs?) ${N}`,
    (m) => `${m[1]} times ${m[2]} is ${m[3]}`,
  ],
  [
    `^${N}(?: \\w+)? (?:on|in|into|onto|for|split|shared|over|among|between) (?:into |by |on |in |between |among |with )?${N} \\w+ (?:is|` +
      `means|makes|gives|leaves|puts|gets)(?: you| them)? ${N}(?: \\w+)?(?: (?:on|in|for|to|at))? (?:each|every)`,
    (m) => `${m[1]} divided by ${m[2]} is ${m[3]}`,
  ],
  [`^${N}(?: \\w+)? (?:split|cut|shared|put|broken|divided) ${N} ways ${IS} ${N}`, (m) => `${m[1]} divided by ${m[2]} is ${m[3]}`],
  [
    `^${N}(?: \\w+)? (?:split|cut|shared|put|broken|divided) (?:up )?into groups of ${N} ${IS} ${N}(?: groups?)?`,
    (m) => `${m[1]} divided by ${m[2]} is ${m[3]}`,
    'in',
  ],
  [`(?:make|get|fit|build|find) ${N} (?:full )?groups of ${N} (?:from|out of|in|with) ${N}`, (m) => `${Math.floor(val(m[3]) / val(m[2]))} is ${m[1]}`],
  // money back
  [
    `costs? ${A} (?:and|,) ?(?:you|he|she|blip|we) (?:pay|give|hand over|have) ${A} ?,? (?:so |and |then )?(?:you |he |she |we )?(?:gets?|have) ${A}`,
    (m) => `${m[2].replace(/^(?:a|one)\\b/, '1')} minus ${m[1]} is ${m[3]}`,
  ],
  [
    `costs? ${A} and (?:you|he|she|we) (?:pay|give) (?:a|one) dollar ?,? (?:so |and )?(?:you |he |she |we )?gets? ${A}`,
    (m) => `100 cents minus ${m[1]} is ${m[2]}`,
  ],
  [`(?:pay|give|gives|pays) ${A} for an? ${A} \\w+ (?:and|,|so)+ ?(?:you |he |she )?gets? ${A}`, (m) => `${m[1]} minus ${m[2]} is ${m[3]}`],
  // time that goes by
  [
    `(?:starts?|begins?|leaves?|opens?) at (\\d+:\\d\\d)\\b.*?\\b(?:for|lasts?|takes?|is|runs?) ${A}(?:,| so| and| then| it| you|` +
      ` we| he| she| they)* (?:stops?|ends?|finish(?:es)?|is over|are done|is done|gets? there|get home|closes?|is home)(?: at| by)? (\\d+:\\d\\d)`,
    (m) => `${m[1]} plus ${m[2]} is ${m[3]}`,
  ],
  // shapes
  [`(?:perimeter|way around) of (?:an? |the |this )?square with sides? of ${N}(?: \\w+)? is`, (m) => `4 times ${m[1]} is`, 'in'],
  [`area of (?:an? |the |this )?square with sides? of ${N}(?: \\w+)? is`, (m) => `${m[1]} times ${m[1]} is`, 'in'],
  [`square with sides? of ${N}(?: \\w+)? has an? (perimeter|area) of ${N}`, (m) => `${m[2] === 'area' ? m[1] : 4} times ${m[1]} is ${m[3]}`],
  [
    `(?:rectangle|garden|room|rug|box|field|yard|page)\\b.*? ${N}(?: \\w+)? long and ${N}(?: \\w+)? wide\\b.*?(area|perimeter) of ${N}`,
    (m) => (m[3] === 'area' ? `${m[1]} times ${m[2]} is ${m[4]}` : `${2 * (val(m[1]) + val(m[2]))} is ${m[4]}`),
  ],
  [
    `(?:rectangle|garden|room|rug|box|field|yard|page)\\b.*? ${N}(?: \\w+)? long and ${N}(?: \\w+)? wide (?:covers?|has|holds?|is) ${N} (?:\\w+ )?squares?`,
    (m) => `${m[1]} times ${m[2]} is ${m[3]}`,
  ],
  ['\\b(?:a )?quarter (?:of an )?hour is', () => '15 minutes is', 'in'],
  ['\\b(?:right angle|square corner|quarter turn) (?:is|has|measures|equals)', () => '90 degrees is', 'in'],
  ['\\b(?:straight angle|straight line|half turn) (?:is|has|measures|equals)', () => '180 degrees is', 'in'],
  ['\\b(?:full turn|full circle|whole turn|whole circle) (?:is|has|measures|equals)', () => '360 degrees is', 'in'],
  [
    '^(?:all )?(?:the )?(?:3 |three |4 |four )?angles (?:in|of|inside) (?:an?|any|every|the) (triangle|square|rectangle) (?:always )?(?:add up to|make|makes|are|sum to|is|come to)',
    (m) => `${m[1] === 'triangle' ? 180 : 360} degrees is`,
    'in',
  ],
];
const COMPILED = RULES.map(([p, f, how]) => [rx(p), f, how]);

export function plainly(t) {
  // the same sentence in plain words, or the sentence itself
  let s = String(t).trim();
  for (let i = 0; i < 3; i++) {
    let hit = false;
    for (const [r, f, how] of COMPILED) {
      const m = r.exec(s);
      if (!m) continue;
      const to = f(m);
      if (!to || to === m[0]) continue;
      const next = how === 'in' ? s.slice(0, m.index) + to + s.slice(m.index + m[0].length) : to;
      if (next === s) continue;
      s = next;
      hit = true;
      if (how !== 'in') return s;
    }
    if (!hit) break;
  }
  return s;
}

/* ---------- a story with something left, or something more ---------- */
export const LOSE =
  '(?:crawl|jump|roll|slide|swim|climb|sneak|float|wander|drift|skip|march|walk|zoom|bounce|blow|swam|slid|blew)(?:s|ed)? (?:off|away|out)|' +
  'eats?|ate|eaten|loses?|lost|gives? away|gave away|gave|gives?|spends?|spent|drops?|dropped|pops?|popped|breaks?|broke|sells?|sold|uses?|used|takes?(?: away)?|' +
  'took|taken|flew (?:off|away)|fly (?:off|away)|flies (?:off|away)|' +
  'hop(?:s|ped)? (?:off|away)|ran (?:off|away)|run (?:off|away)|swam away|swim away|walked away|left|leaves?|went (?:home|away|' +
  'out)|melts?|melted|fell(?: off)?|reads?|cross(?:ed|es)? off|gone|burps? up|gobbles?(?: up)?|gobbled';
export const GAIN =
  'finds?|found|gets?|got|adds?|added|buys?|bought|comes?(?: in| over)?|came(?: in| over)?|joins?|joined|picks? up|picked up|' +
  'collects?|collected|wins?|won|earns?|earned|jumps? in|jumped in|hops? in|hopped in|shows? up|showed up|arrives?|arrived|swim(?:s)? by|' +
  'bakes?|baked|makes? more';
const ENDS = '(?:left(?: over)?|remain|stay|stayed|still|now|in all|altogether|together|total|there)';
const HOLD =
  '(?:had|has|have|sees?|saw|with|are|were|was|is|there (?:are|were)|starts? with|started with|counts?|counted|sat|sit|made|baked|bought|packs?|owns?|there is)';

const one = (t, r) => r.exec(t);
// Two numbers in, one number out: "had 13 and gave away 6" -> 13 minus 6. The third number, if there is one, is what the story says it comes to.
export function story(t, stock) {
  const s = ` ${t} `;
  // "You have 3 bags. 4 marbles hide in each one."
  const each =
    stock != null &&
    new RegExp(
      `^ (?:there (?:is|are) |you see )?(${NUM})(?: \\w+){1,2} (?:in|on|for|to) (?:each|every)(?: \\w+)? $|^ (?:each|every) \\w+ (?:has|holds|gets|shows) (${NUM})(?: \\w+)? $`,
    ).exec(s);
  if (stock != null && /^ (?:then |but |and )?half (?:of (?:them|the \w+) )?(?:left|ran|flew|hopped|swam|went|popped|melted|broke|fell|got eaten)\b/.test(s))
    return { from: stock, calc: stock / 2 };
  if (each) return { from: stock, calc: stock * val(each[1] || each[2]) };
  if (/\b(?:odd|even|prime|buddy|partner|each|every|times|per|of the (?:way|time))\b|\d+:\d\d|\/\d|\bhalf\b/.test(s)) return null;
  const all = [...s.matchAll(new RegExp(`(?<![\\w.])${NUM}(?![\\w/:])`, 'g'))].filter((m) => !/^one$/.test(m[0]));
  const gapOf = (i, j) => s.slice(i < 0 ? 0 : all[i].index + all[i][0].length, j >= all.length ? s.length : all[j].index);
  const way = (g) => (new RegExp(`\\b(?:${LOSE})\\b`).test(g) ? '-' : new RegExp(`\\b(?:${GAIN})\\b`).test(g) ? '+' : null);
  const v = all.map((m) => val(m[0]));
  if (v.some(Number.isNaN) || !v.length || v.length > 3) return null;
  const sum = (a, b, w) => (w === '-' ? a - b : a + b);
  // "9 apples, eat 4" and "15 frogs and 7 hopped away": the verb stands before or after the second number
  const signAt = (i) => way(gapOf(i - 1, i)) || way(gapOf(i, i + 1).split(/,|\bso\b|\bthat\b/)[0]);
  const final = (i) =>
    new RegExp(`\\b(?:so|and|now|then|leaves|leaving|with)\\b|,`).test(gapOf(i - 1, i)) &&
    (new RegExp(`\\b${ENDS}\\b`).test(gapOf(i - 1, i) + gapOf(i, i + 1)) || /\b(?:has|have|is|are|leaves|leaving|with) $/.test(gapOf(i - 1, i)));
  if (v.length === 3 && /\b(?:(?:won|wins?|ahead|beat \w+) by|needs?|difference (?:is|of)) $/.test(gapOf(1, 2)))
    return { from: v[0], calc: Math.abs(v[0] - v[1]), end: v[2] };
  if (
    v.length === 3 &&
    new RegExp(`^ (?:\\w+ )?(?:${MORE})\\b`).test(gapOf(1, 2)) &&
    /\b(?:so|and|then|that)\b|,/.test(gapOf(1, 2)) &&
    !/\bthan\b/.test(gapOf(1, 2))
  )
    return { from: v[0], calc: sum(v[0], v[1], /fewer|less|shorter|younger|smaller|lighter|lower/.test(gapOf(1, 2)) ? '-' : '+'), end: v[2] };
  if (v.length === 3 && final(2)) {
    const w = signAt(1);
    if (w && !new RegExp(`\\b(?:${MORE}) than\\b`).test(s)) return { from: v[0], calc: sum(v[0], v[1], w), end: v[2] };
    // "Ace scored 12 and Blip scored 8, so Ace won by 5", "40 tall and 52, so 11 taller"
    if (new RegExp(`\\b(?:by|need|needs) $|\\b(?:won|ahead) by $`).test(gapOf(1, 2)) || new RegExp(`^(?: \\w+)? (?:${MORE})\\b`).test(gapOf(2, 3)))
      return { from: v[0], calc: Math.abs(v[0] - v[1]), end: v[2] };
    // "you scored 7 and 6, so your total is 14", "5 red gems and 8 blue"
    if (/\b(?:total|in all|altogether|together|sum)\b/.test(gapOf(1, 3))) return { from: v[0], calc: v[0] + v[1], end: v[2] };
  }
  if (v.length === 2) {
    // "Mine is 5, so yours is 3 blocks higher"
    if (stock != null && final(1) && new RegExp(`^ (?:\\w+ )?(?:${MORE})\\b`).test(gapOf(1, 2)) && !way(gapOf(-1, 0)))
      return { from: stock, calc: Math.abs(stock - v[0]), end: v[1] };
    if (stock != null && final(1)) {
      const w = signAt(0);
      if (w) return { from: stock, calc: sum(stock, v[0], w), end: v[1] };
    }
    // "found 6 shells and then 7 more": the first verb counts for both
    const more = /\b(?:and|then|plus)\b/.test(gapOf(0, 1)) && /^ more\b(?! than)/.test(gapOf(1, 2));
    const w = signAt(1) || (more ? way(gapOf(-1, 0)) : null);
    if (more && w) return { from: v[0], calc: v[0] + v[1] };
    if (w && one(s, new RegExp(`\\b${HOLD}\\b|^ ?${NUM} \\w+`))) return { from: v[0], calc: sum(v[0], v[1], w) };
    if (
      /^ and $| and (?:\w+ )?$/.test(gapOf(0, 1).replace(/^ \w+(?: \w+)?/, '')) &&
      /\b(?:has|have|had|there (?:are|were)|ran|scored|got|ate|eats?|counts?|counted|found|see|sees|saw)\b/.test(gapOf(-1, 0))
    )
      return { from: v[0], calc: v[0] + v[1], soft: true };
  }
  if (v.length === 1) {
    if (stock != null) {
      const w = /\b(?:more|away|off|out)\b/.test(s) || way(gapOf(-1, 0)) ? way(s) || (/\bmore\b/.test(s) ? '+' : null) : null;
      if (w) return { from: stock, calc: sum(stock, v[0], w) };
    }
    if (stock != null && /^ (?:\w+|\d+) left $/.test(s)) return { from: stock, calc: stock - v[0] }; // "Four left."
    if (one(s, new RegExp(`\\b${HOLD}\\b|^ ?${NUM} \\w+ \\w+`))) return { stock: v[0] };
  }
  return null;
}
// "The whole is 14 and one part is 8." The next sentence must say 6.
const DUE = [
  [`^(?:hop|jump|count|go|walk|start) from ${N} (?:up |down |back |on )?to ${N}$`, (m) => Math.abs(val(m[2]) - val(m[1]))],
  [`^(?:share|split|deal|put|cut) ${N}(?: \\w+)? (?:into|between|among|on|in|for) ${N}(?: (?:equal|fair|even|same))?(?: \\w+)?$`, (m) => val(m[1]) / val(m[2])],
  [`^(?:the )?whole is ${N} and (?:one|the first|a|this) part is ${N}$`, (m) => val(m[1]) - val(m[2])],
  [
    `^(?:you|we|he|she|blip|ace|it) (?:jumped|hopped|went|moved|walked|climbed|counted|goes|go|jumps) from ${N} (?:up |down |back )?to ${N}$`,
    (m) => Math.abs(val(m[2]) - val(m[1])),
  ],
  [
    `^(?:you|we|he|she|blip|ace) (?:count|counted|hop|hopped|jumped|jump) (on|up|forward|back|down|backwards?) ${N} from ${N}$`,
    (m) => val(m[3]) + (/back|down/.test(m[1]) ? -1 : 1) * val(m[2]),
  ],
  [
    `^(?:you|we|i|he|she|blip|ace) \\w+ ${N}(?: of (?:the |a |his |her |your )?\\w+)? and (?:you|we|i|he|she|blip|ace) \\w+ ${N}(?: of (?:the |a |his |her |your )?\\w+)?$`,
    (m) => (/\//.test(m[1]) ? val(m[1]) + val(m[2]) : null),
  ],
  [
    `^(?:you|we|he|she|blip|ace|i) (?:split|shared|cut|dealt|put) ${N}(?: \\w+)? (?:into|between|with|on|among|in) ${N}(?: \\w+)?$`,
    (m) => val(m[1]) / val(m[2]),
  ],
  [
    `^(?:you|we|he|she|blip|ace|i) (?:ate|used|took|lost|gave|sold|popped|gave away|moved) ${N} (?:of|from|out of) (?:my |your |his |her |the |our |those )?${N}(?: \\w+)?(?: (?:to|away|over).*)?$`,
    (m) => val(m[2]) - val(m[1]),
  ],
  [`^${N} \\w+ (?:are|is) \\w+ and ${N} (?:\\w+ )?(?:are|is) \\w+$`, (m) => val(m[1]) + val(m[2])],
  [`(?:fill|finish|make|top up) (?:up )?(?:the |a |your )?(?:ten|frame|ten frame) with ${N} from the ${N}$`, (m) => val(m[2]) - val(m[1])],
  [`^(?:\\w+ )?(?:needs?|wants?) ${N}(?: \\w+)? and (?:\\w+ )?(?:has|have|already has) ${N}(?: \\w+)?$`, (m) => val(m[1]) - val(m[2])],
].map(([p, f]) => [rx(p), f]);
// "Take 1 from the 6 and give it to the 9. Now you have 10 and 5." Both numbers must fit.
export function swapOf(t) {
  const m = rx(
    `(?:take|move|slide|give|pull|send) ${N}(?: \\w+)? (?:from|of|out of) (?:the |your )?${N}(?: \\w+)? (?:and (?:give|slide|feed|move|add|send|hand) (?:it|them) )?(?:over )?to (?:the |your )?${N}$`,
  ).exec(String(t).trim());
  return m ? [val(m[3]) + val(m[1]), val(m[2]) - val(m[1])] : null;
}
export function dueOf(t) {
  for (const [r, f] of DUE) {
    const m = r.exec(String(t).trim()),
      v = m && f(m);
    if (v != null && Number.isFinite(v)) return v;
  }
  return null;
}
// "How many tens are in 60?" -> 6, so the "There are 5" that follows can be checked.
const FIT_IN = rx(`how many ${N}s? (?:are |go )?(?:in(?:to)?|make) ${N}`),
  TENS_IN = rx(`how many (tens|hundreds) (?:are |go )?in(?:to)? ${N}`);
export function answerOf(question) {
  let q = String(question).replace(/^(?:so|and|now|ok|then) /, '');
  let m = FIT_IN.exec(q);
  if (m && val(m[1])) return val(m[2]) / val(m[1]);
  m = TENS_IN.exec(q);
  if (m) return Math.floor(val(m[2]) / (m[1] === 'tens' ? 10 : 100));
  q = q.replace(/^what is /, '').replace(/^(?:how much|how many) is /, '');
  if (/\bwhat(?: number)?\b/.test(q)) {
    const v = solve(q.replace(/\bwhat(?: number)?\b/, '?').replace(/\b(?:makes?|is|equals?|gets? you(?: to)?)\b/, '='));
    return v?.q ? num(v.q) : null;
  }
  const v = evaluate(q);
  return v?.calc ? num(v.q) : null;
}
export const patterns = [...COMPILED, ...DUE].map(([r]) => r).concat(FIT_IN, TENS_IN); // for warm.js
