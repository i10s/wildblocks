// path.js: help without any AI. It never guesses the sum from the words of a problem: it only uses what the maker of the problem knows,
// which is the steps, the pictures, the usual slips and the answer.
//   1. what happened: the slip his answer shows, with its picture
//   2. one like it: a new problem from the same maker, worked step by step, with one tiny question for him on the way
//   3. back to his own problem: the first move is done for him, the rest is his. The answer to his own problem is never said or drawn.
//   const path = helpPath(problem, given, { gen, boards, r });  path.beats -> turns in the same shape the talk screen always gets
import { claims, evaluate, amounts, num, sameValue, show, solve } from './reader.js';
import { gapIn, looksAt } from './look.js';

const text = (v) => (v == null || typeof v === 'object' ? '' : String(v));
const flat = (v) => JSON.stringify(v ?? null);
const TOUCH = ['build', 'mark', 'set', 'sort', 'order'];
const still = (b) => {
  // the same picture, only to look at
  if (!b) return null;
  const { hands, ...o } = b;
  return o;
};
const shuffled = (l, r) =>
  l
    .map((v) => [r(), v])
    .sort((a, b) => a[0] - b[0])
    .map((x) => x[1]);
const numbersOf = (v) => (v == null ? [] : typeof v === 'object' ? Object.values(v).flatMap(numbersOf) : typeof v === 'number' ? [String(v)] : [String(v)]);

/* ---------- does this line or picture give away his answer? ---------- */
// Right for words like "7:30" and "3/4" and for things he builds. When in doubt it says yes, and the line is left out.
export function givesAway(p, say, b, boards) {
  const ans = p.ans,
    known = `${p.ask} ${p.say}`,
    last = p.steps.at(-1);
  if (last && say && say === last.say && p.steps.length > 1) return true;
  if (b && flat(still(b)) !== flat(still(p.b))) {
    if (last?.b && flat(still(b)) === flat(still(last.b))) return true;
    if (typeof ans === 'object' && ans && boards) {
      try {
        if (b.k === p.b?.k && boards.fits(boards.read(b), ans)) return true;
      } catch {
        return true;
      }
    }
  }
  const inSeats = worthOf(say); // "5 hundreds, 6 tens and 6 ones" is 566
  if (inSeats && sameSaid(inSeats, ans) && !hasWord(known, ans)) return true;
  const fresh = (t) => t && !hasWord(known, t),
    seen = [say, b?.cap, b?.title, b?.t].filter(Boolean).join(' . ');
  if (p.mode === 'pick' || p.mode === 'explain') {
    const o = (p.opts || []).find((x) => x.v === ans),
      t = o?.t || text(ans);
    if (/^[\d.,/: ]+$/.test(t) && drawn(b, boards).includes(t) && flat(still(b)) !== flat(still(p.b))) return true;
    if (t.length > 1 && fresh(t) && hasWord(seen, t)) return true;
    if (typeof ans === 'object' || !/\d/.test(text(ans)) || p.opts?.every((x) => x.b)) return false;
  }
  if (typeof ans === 'object' && ans) {
    const parts = numbersOf(ans).filter((t) => /\d/.test(t));
    return parts.length > 0 && parts.length < 4 && parts.every((t) => fresh(t) && hasWord(seen, t));
  }
  const want = evaluate(text(ans));
  if (!want?.q && !want) return fresh(text(ans)) && hasWord(seen, text(ans));
  const same = (v) => !!v && sameValue(want, v) === true;
  if (amounts(known).some((v) => v.word !== 'one' && same(v))) return false; // the number is already in his problem, so it says nothing new
  if (amounts(seen).some((v) => v.word !== 'one' && same(v))) return true;
  if (!b || flat(still(b)) === flat(still(p.b))) return false;
  const old = drawn(p.b, boards);
  return [...boardWorth(b).map(String), ...drawn(b, boards)].some((v) => !old.includes(v) && same(evaluate(v)));
}
const SEATS = { thousand: 1000, hundred: 100, ten: 10, one: 1 };
const worthOf = (t) => {
  const l = [...String(t || '').matchAll(/(\d+) (thousand|hundred|ten|one)s?\b/g)];
  return l.length > 1 ? l.reduce((n, m) => n + m[1] * SEATS[m[2]], 0) : 0;
};
const hasWord = (t, w) => {
  const esc = String(w)
    .toLowerCase()
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?<![\\w.:/])${esc}(?![\\w:/]|\\.\\d)`).test(String(t).toLowerCase());
};
// Every number written on a picture. The numbers along a line or a clock are only its scale, so there the marks count instead.
const SCALE = /^(line|ruler|chart|clock|graph|grid|scale|angle|place)$/;
function drawn(b, boards) {
  if (!b || !boards?.still) return [];
  if (SCALE.test(b.k)) {
    const tick = (v) => (b.as === 'time' && /^\d+$/.test(v) ? `${Math.floor(v / 60) % 12 || 12}:${String(v % 60).padStart(2, '0')}` : v); // a line of time counts in minutes
    return [b.marks, b.hops, b.mark, b.pin, b.size, b.at, b.cap, b.title]
      .flatMap(numbersOf)
      .flatMap((v) => (/^\d+$/.test(v) ? [tick(v)] : v.match(NUMBERS) || []));
  }
  if (/^(eq|fbar|fcircle)$/.test(b.k))
    return (
      [b.t, ...(b.lines || []), b.cap, b.title]
        .filter(Boolean)
        .join(' | ')
        .replace(/(\d),(?=\d{3})/g, '$1')
        .match(NUMBERS) || []
    ); // a drawn fraction is three texts
  const words = [...boards.still(b).matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map((m) => m[1].replace(/<[^>]+>/g, '')).join(' | ');
  return words.replace(/(\d),(?=\d{3})/g, '$1').match(NUMBERS) || [];
}
const NUMBERS = /\d+ \d+\/\d+|\d+\/\d+|\d+:\d\d|\d*\.\d+|\d+/g;
// What a picture adds up to at a glance.
function boardWorth(b) {
  const n = (v) => (typeof v === 'number' ? v : 0);
  if (b.k === 'tens') return [n(b.n), n(b.n) + n(b.loose)];
  if (b.k === 'blocks') return [n(b.n) || n(b.h) * 100 + n(b.t) * 10 + n(b.o)];
  if (b.k === 'array' && !b.hide) return [n(b.r) * n(b.c), n(b.r), n(b.c)];
  if (b.k === 'groups') return [n(b.g) * n(b.s) + n(b.left), n(b.g), n(b.s), n(b.left)]; // cookies left over can be counted, so they tell him too
  if (b.k === 'pic') return (b.sets || []).map((x) => n(x.n)).concat((b.sets || []).reduce((t, x) => t + n(x.n), 0));
  if (b.k === 'clock') return [`${n(b.h) % 12 || 12}:${String(n(b.m)).padStart(2, '0')}`];
  if (b.k === 'cubes') return [n(b.l) * n(b.w) * n(b.h)];
  if (b.k === 'bonds') return [b.whole, ...(b.parts || [])].filter((v) => typeof v === 'number');
  if (b.k === 'column') return b.step === undefined ? [b.op === '+' ? b.a + b.b : b.op === '-' ? b.a - b.b : b.op === '/' ? b.a / b.b : b.a * b.b] : [];
  if (b.k === 'eq') return [...String(b.t).matchAll(/=\s*([\d.,/: ]+)$/g)].map((m) => m[1].trim());
  return [];
}

/* ---------- one like it ---------- */
const sameSaid = (a, b) => typeof a !== 'object' && typeof b !== 'object' && text(a) === text(b);
export function likeIt(p, { gen, r }) {
  // new numbers, another answer, and best of all one that never says his own answer out loud. null: this maker has only one answer to give
  const mine = text(p.ans),
    letters = p.mode === 'pick' && p.opts?.every((o) => o.b); // A and B are only places on the screen
  for (const args of [p.args || {}, ...(gen.GENS[p.gen]?.ex || []), {}]) {
    let good = null;
    for (let i = 0; i < 50; i++) {
      let q;
      try {
        q = gen.make(p.gen, args, r);
      } catch {
        break;
      }
      if (q.key === p.key || (q.say === p.say && flat(q.b) === flat(p.b)) || (sameSaid(q.ans, p.ans) && !letters)) continue;
      good ??= q;
      if (!mine || letters || !q.steps.some((x) => hasWord(x.say, mine))) return q;
    }
    if (good) return good;
  }
  return null;
}

/* ---------- the tiny question ---------- */
// First choice: a true sum inside a step, like "1 and 9 make 10". The game hides the last number and works it out itself.
const signs = (e) =>
  e
    .replace(/plus/, '+')
    .replace(/minus|take away/, '−')
    .replace(/times|x/, '×')
    .replace(/divided by/, '÷');
function sumIn(q) {
  for (let i = 0; i < q.steps.length; i++)
    for (const c of claims(q.steps[i].say)) {
      const m =
        c.ok === true &&
        /^(?:first |then |now |so |and )*((?:\d[\d,.]*) (?:\+|-|−|×|x|÷|plus|minus|times|and|take away|divided by) (?:\d[\d,.]*)) (?:is|make|makes|equals|=) (\d[\d,.]*)$/i.exec(
          c.t.trim(),
        );
      if (!m) continue;
      const expr = m[1].replace(/\band\b/i, 'plus'),
        ans = evaluate(expr);
      if (ans && sameValue(ans, evaluate(m[2])) === true && Number(m[2].replace(/,/g, '')) < 1e4)
        return { at: i, ask: { mode: 'num', text: `What is ${m[1]}?`, expr, ans }, card: { k: 'eq', t: `${signs(expr)} = □` } };
    }
  return null;
}
const label = (q, v) => {
  if (v == null) return '';
  const o = (q.opts || []).find((x) => x.v === v);
  if (o) return o.t || text(o.v);
  if (typeof v !== 'object') return text(v);
  if (Array.isArray(v.fill)) return v.fill.every((x) => typeof x === 'number' || (typeof x === 'string' && x)) && v.fill.length < 4 ? v.fill.join(' and ') : '';
  return '';
};
// Second choice: the very first bit of a written sum, or of a picture with boxes to fill. The numbers come from the problem itself.
const ask1 = (words, expr, lead) => {
  const ans = solve(expr);
  return ans
    ? { at: 0, lead, ask: { mode: 'num', text: words, expr, ans }, card: { k: 'eq', t: `${expr.replace(/\?/, '□')}${/=/.test(expr) ? '' : ' = □'}` } }
    : null;
};
const RIGHT = 'Start on the right.';
function firstBit(q) {
  const b = q.b?.hands === 'fill' ? q.b : null;
  if (!b) return null;
  if (b.k === 'column') {
    const ten = 10 ** Math.max(places(b.a), places(b.b)),
      [x, y] = [Math.round(b.a * ten), Math.round(b.b * ten)],
      [u, v] = [x % 10, y % 10];
    if (b.op === '+') return ask1(`What is ${u} plus ${v}?`, `${u} + ${v}`, RIGHT);
    if (b.op === '-' && u >= v) return ask1(`What is ${u} take away ${v}?`, `${u} - ${v}`, RIGHT);
    if (b.op === '-')
      return {
        at: 0,
        lead: RIGHT,
        ask: {
          mode: 'pick',
          text: `Can you take ${v} from ${u}?`,
          opts: ['Yes', 'No, trade first'],
          right: 'No, trade first',
          why: { Yes: `Hold up ${u} fingers. Can you put ${v} of them down?` },
        },
      };
    if (b.op === '/') {
      const lead = [...String(x)].reduce((t, d) => (t >= y ? t : t * 10 + +d), 0);
      return lead >= y
        ? {
            at: 0,
            ask: { mode: 'num', text: `How many ${y}s fit in ${lead}?`, expr: `${lead - (lead % y)} ÷ ${y}`, ans: solve(`${lead - (lead % y)} ÷ ${y}`) },
          }
        : null;
    }
    return ask1(`What is ${v} times ${u}?`, `${v} × ${u}`, RIGHT);
  }
  if (b.k === 'array' && b.rows?.length && b.cols?.length)
    return ask1(`What is ${b.rows[0]} times ${b.cols[0]}?`, `${b.rows[0]} × ${b.cols[0]}`, 'Do the first box.');
  const line = [...(b.lines || []), b.t]
    .filter(Boolean)
    .find((l) => /^[\d\s.,+×−÷=□-]+$/.test(l) && l.split('□').length === 2 && !/^\s*□\s*=|=\s*□\s*$/.test(l) && /[2-9]/.test(l) && !/^1 ×/.test(l));
  if (line) return ask1('What goes in the box?', line.replace('□', '?').replace(/−/g, '-'));
  const m = /(\d+) ([×÷]) (\d+)/.exec(q.steps[0]?.b?.t || '');
  return m ? ask1(`What is ${m[1]} ${m[2] === '×' ? 'times' : 'divided by'} ${m[3]}?`, m[0]) : null;
}
const places = (v) => (String(v).split('.')[1] || '').length;
// Third choice: two or three answers to pick from, one of them right, the others real slips. Pictures work too.
function choiceOf(q, r) {
  const pics = q.mode === 'pick' && q.opts?.every((o) => o.b) && q.opts.every((o) => !o.t);
  if (pics) {
    const l = q.opts.map((o, i) => ({ t: String.fromCharCode(65 + i), b: o.b, ok: o.v === q.ans, say: o.say }));
    return {
      mode: 'pick',
      text: q.say,
      opts: l.map((o) => o.t),
      optb: l.map((o) => still(o.b)),
      right: l.find((o) => o.ok).t,
      why: Object.fromEntries(l.map((o) => [o.t, o.say])),
    };
  }
  const right = label(q, q.ans);
  if (!right) return null;
  const wrong = q.opts?.length
    ? q.opts.filter((o) => o.v !== q.ans).map((o) => ({ t: label(q, o.v), say: o.say }))
    : (q.slips || []).map((s) => ({ t: label(q, s.v), say: s.say }));
  const other = wrong.filter((o, i) => o.t && o.t !== right && wrong.findIndex((x) => x.t === o.t) === i).slice(0, q.opts?.length ? 3 : 1);
  if (!other.length) return null;
  const why = Object.fromEntries(other.map((o) => [o.t, o.say]));
  return {
    mode: 'pick',
    text:
      q.mode === 'fill'
        ? 'Which one goes in the empty boxes?'
        : q.mode === 'num' && (q.say.length > 62 || /Blip says/.test(q.say))
          ? 'So what is the answer to this one?'
          : q.say,
    opts: shuffled([right, ...other.map((o) => o.t)], r),
    right,
    why,
  };
}
// For things he builds: he does the example himself, on its own board.
function handsOn(q, gen) {
  if (!TOUCH.includes(q.mode) || !q.b?.hands) return null;
  return { mode: 'build', text: q.say, test: (state) => gen.check(q, state).ok, tip: (state) => gen.check(q, state).slip?.say || '' };
}
/* ---------- the whole path ---------- */
const beat = (say, board, ask, more = {}) => ({
  say: say
    .replace(/\b1 (group|piece|ten|one|dot|cookie|row|bag|plate|block)s\b/g, '1 $1')
    .replace(/\b1 boxes\b/g, '1 box')
    .replace(/\s+/g, ' ')
    .trim(),
  board: board || null,
  ask: ask || { mode: 'next', text: '' },
  mood: 'happy',
  done: false,
  ...more,
});
const NOTYET = ['Not yet. Look at the picture, then try once more.', 'Good try. Touch the picture and count along.'];

export function helpPath(p, given, { gen, boards, r = Math.random } = {}) {
  const beats = [],
    slip = given == null || given === '' ? null : slipOf(p, given, gen);
  // 1. what happened
  if (slip && !givesAway(p, slip.say, slip.b, boards))
    beats.push(beat(slip.say, slip.b ? still(slip.b) : p.b || picture(firstPicture(p, boards)), null, { part: 'slip', mood: 'kind', head: short(p) }));
  // 2. one like it. A few tries, because now and then an example has nothing to ask
  let q = null,
    shown = [];
  for (let i = 0; i < 6 && !shown.length && p.gen; i++) {
    q = likeIt(p, { gen, r });
    if (q) shown = example(q, { gen, boards, r });
  }
  if (!shown.length) shown = own(p, q, { gen, boards, r });
  beats.push(...shown);
  // 3. back to his own
  beats.push(...mine(p, q, boards));
  return { slip, like: q, beats: busy(p, beats, boards) };
}
// He learns by doing, so a step that would only be "Next" gets something to do: the last number of a true sentence, or something to read off the picture.
// On his own problem the question is never one that has his answer as its answer.
const PASSIVE = (b) => b.ask.mode === 'next';
const LONG = 200; // letters he can listen to in one go
// After he worked out a sum, the sentence with the answer is said together with the next step, so he is not only tapping Next in between.
function joinTold(beats) {
  const out = [];
  beats.forEach((b, i) => {
    const last = out.at(-1);
    const go = last?.ask.mode === 'build' || (/num|pick/.test(last?.ask.mode) && beats[i + 1]?.part === 'like');
    if (b.praise && go && last.part === b.part) last.tell = b.say;
    else out.push({ ...b });
  });
  return out;
}
// A turn with nothing to do is said together with the next one, when that is short enough and he misses no picture.
function joinIdle(beats) {
  const out = [];
  for (const b of beats) {
    const last = out.at(-1),
      plain = last && (!last.board || last.board.k === 'eq' || flat(still(last.board)) === flat(still(b.board)));
    const fits = plain && PASSIVE(last) && last.part === b.part && last.part !== 'slip' && last.say.length + b.say.length < LONG;
    if (fits && !(b.ask.ans && said(b.ask, last.say)))
      out[out.length - 1] = { ...b, say: `${last.say} ${b.say}`, board: b.board || last.board, head: b.head || last.head };
    else out.push(b);
  }
  return out;
}
const UNITS = /\b(dollars|euros|cents|ones|tens|hundreds|thousands|halves|thirds|fourths|fifths|sixths|eighths|tenths)\b/g;
const said = (q, say) =>
  q.mode === 'num'
    ? [say, say.replace(UNITS, ',')].some((t) => amounts(t).some((v) => v.q && num(v.q) === num(q.ans.q))) || hasWord(say, String(num(q.ans.q)))
    : hasWord(say, q.right); // a question answered by its own turn is no question
const sentences = (t) => t.split(/(?<=[.!?])\s+/);
function busy(p, beats, boards) {
  const mine = text(p.ans),
    parts = numbersOf(p.ans),
    asked = new Set(beats.map((b) => b.ask.text).filter(Boolean));
  const his = (q) => parts.includes(q.right || String(num(q.ans.q))) || (mine && hasWord(`${q.text} ${(q.opts || []).join(' . ')}`, mine)),
    fresh = (q, own) => q && !asked.has(q.text) && !(own && his(q)),
    took = (q) => asked.add(q.text) && q;
  const all = joinTold(beats);
  const next = (b, i) => {
    if (!PASSIVE(b)) return b;
    const own = b.part !== 'like',
      gap = b.part === 'slip' || b.praise ? null : gapIn(b.say);
    if (gap && fresh(gap, own)) {
      // the sentence itself waits until he has found the number
      const shows = (x) => drawn(x, boards).some((v) => v.split(/[/ :]/).includes(String(num(gap.ans.q)))),
        board = [b.board, all[i - 1]?.part === b.part && all[i - 1].board].find((x) => x && !shows(x)),
        tell = sentences(b.say).find((x) => gapIn(x)?.text === gap.text),
        rest = sentences(b.say)
          .filter((x) => x !== tell)
          .join(' ');
      if (board && tell && !said(gap, rest)) return { ...b, say: rest || 'Now a bit for you.', board, ask: took(gap), tell };
    }
    if (!b.praise) return look(b);
    return b;
  };
  const look = (b) => {
    const own = b.part !== 'like',
      q = looksAt(b.board).find((x) => fresh(x, own) && !said(x, b.say));
    if (q) return { ...b, ask: took(q) };
    // nothing to count here: at least he says whether the slip was his
    return b.part === 'slip' ? { ...b, ask: { mode: 'pick', text: 'Is that what happened?', opts: ['That was it', 'Something else'] } } : b;
  };
  const out = joinIdle(all.map(next)),
    idle = () => out.filter(PASSIVE).length * 2 > out.length - 1;
  // the finished example is only asked about when he has had too little to do
  out.forEach((b, i) => {
    if (b.praise && PASSIVE(b) && idle()) out[i] = look(b);
  });
  return out;
}
// A maker with only one answer to give, like "10 times": then the tiny question is about the first bit of his own problem.
function own(p, q, { boards, r }) {
  const s = p.steps[0],
    sum = firstBit(p) || sumIn({ ...p, steps: p.steps.slice(0, -1) }),
    say = s && p.steps.length > 1 && !givesAway(p, s.say, null, boards) ? s.say : 'Read it once more, slowly.';
  const ask =
    sum && !givesAway(p, `it is ${text(sum.ask.right) || show(sum.ask.ans)}`, null, boards)
      ? sum.ask
      : { mode: 'pick', text: 'What do you do first?', ...firstMove(p, r) };
  return [beat(say, p.b || firstPicture(p, boards) || wordCard(p), ask, { part: 'own', mood: 'think' })];
}
const firstMove = (p, r) => {
  const right = /how many|count/i.test(p.say) ? 'Count or look closely' : 'Look at the picture and the words';
  return { opts: shuffled([right, 'Guess fast'], r), right, why: { 'Guess fast': 'My tummy hates guesses. Look first!' } };
};
function slipOf(p, given, gen) {
  try {
    const c = gen.check(p, given);
    return c.ok ? null : c.slip;
  } catch {
    return null;
  }
}
// a written sum belongs to its own words: "36 divided by 7" must not stand beside 36 ÷ 11
const picture = (b) => (b?.k === 'eq' ? null : b);
const firstPicture = (p, boards) => (p.steps[0]?.b && !givesAway(p, '', p.steps[0].b, boards) ? still(p.steps[0].b) : null);

// A picture he can find the answer on by counting is good for the example. Only a picture with the answer written on it is not.
function toCount(q, boards) {
  const b = q.steps[0]?.b,
    right = label(q, q.ans);
  return b && !drawn(b, boards).includes(right) && !hasWord(`${b.cap || ''} ${b.title || ''}`, right) ? still(b) : null;
}
function example(q, { gen, boards, r }) {
  const out = [],
    steps = q.steps,
    last = steps.length - 1,
    touch = handsOn(q, gen),
    sum = touch ? null : sumIn(q) || firstBit(q),
    choice = touch || sum ? null : choiceOf(q, r),
    pictureNow = (i) => still(steps[i]?.b) || q.b,
    put = (say, b, ask, more) => out.push(beat(say, b, ask, { part: 'like', head: short(q), ...more }));
  if (!touch && !sum && !choice) return [];
  const calm = last > 0 && !(sum?.at === 0) ? toCount(q, boards) : null;
  put(`Here is one like yours. ${q.say}`, q.b || picture(calm) || wordCard(q) || calm);
  if (touch) {
    // his hands on the example: watch the first move, then do it himself
    if (last > 0) put(steps[0].say, pictureNow(0), null, { mood: 'think' });
    put('Your turn with this one.', q.b, touch);
    put(steps[last].say, pictureNow(last), null, { praise: true });
    return out;
  }
  // He is asked just before the first step that says or shows the answer. When even the first one does, he is asked right away.
  const tells = steps.findIndex((s) => givesAway(q, s.say, /^(line|chart)$/.test(s.b?.k) ? s.b : null, boards)),
    turn = tells < 0 ? last - 1 : Math.min(last, tells) - 1,
    at = sum ? sum.at : Math.max(0, turn),
    all = !sum && turn < 0;
  steps.forEach((s, i) => {
    if (i !== at) return put(s.say, pictureNow(i), null, { praise: i === at + 1 && !sum });
    if (sum) {
      put(sum.lead || leadOf(s.say), sum.card || q.b || (i ? pictureNow(i - 1) : null), sum.ask, { mood: 'think' });
      return put(s.say, pictureNow(i), null, { praise: true });
    }
    put(all ? 'Take a good look.' : s.say, all ? q.b || toCount(q, boards) || wordCard(q) : pictureNow(i), choice, { mood: 'think' });
    if (all) put(s.say, pictureNow(i), null, { praise: true });
  });
  return out;
}
const short = (q) => (String(q.ask).length < 150 ? String(q.ask) : '');
// "Start with the easy pair. 2 times 5 is 10." -> "Start with the easy pair."
function leadOf(say) {
  const l = String(say).split(/(?<=[.!?])\s+/);
  return l.length > 1 && !/\d/.test(l[0]) ? l[0] : 'Now a bit for you.';
}
const wordCard = (q) => (String(q.ask).length < 26 ? { k: 'eq', t: String(q.ask).replace(/\?/g, '□') } : null);

const plan = (t) => t.length < 70 && !amounts(t).length && !/\d/.test(t); // the numbers of the example would only mix him up
function mine(p, q, boards) {
  const s = p.steps[0],
    two = p.steps[1],
    more = p.steps.length > 1,
    canSay = s && more && !givesAway(p, s.say, null, boards),
    pic = s?.b && more && !givesAway(p, '', s.b, boards) ? still(s.b) : null,
    after = q?.steps[1]?.say || '';
  // the nudge: his own second move when that is not the end yet, or else how that move went in the example
  const goOn = p.steps.length > 2 && !givesAway(p, two.say, null, boards),
    nudge = goOn
      ? two.say
      : q?.steps.length > 2 && plan(after) && !givesAway(p, after, null, boards)
        ? `Last time the next part was: ${after}`
        : 'Do the next part like last time.';
  const end = { part: 'mine', head: short(p), done: true, last: 'My turn!' },
    own = p.b || pic || wordCard(p);
  if (!canSay) return [beat('Back to your problem. Start it the way we did the last one, one small part at a time.', own, { mode: 'none' }, end)];
  return [
    beat(`Back to your problem. We do the first part together. ${s.say}`, pic || own, null, { part: 'mine', head: short(p) }),
    beat(`${nudge} You finish it!`, goOn && !p.b && two.b && !givesAway(p, '', two.b, boards) ? still(two.b) : own, { mode: 'none' }, end),
  ];
}

/* ---------- walking it ---------- */
// The same calls as every other teacher: next(words, mark) -> the next turn.
export function walkPath(p, given, tools) {
  const path = helpPath(p, given, tools);
  let i = -1,
    misses = 0;
  return {
    path,
    next(said, mark) {
      const now = path.beats[i];
      if (now && mark && mark.right === false) {
        misses++;
        const tip = now.ask.why?.[said] || mark.tip || NOTYET[misses % 2];
        if (misses < 2) return { ...now, say: tip, mood: 'kind' };
        i++;
        misses = 0;
        const b = path.beats[i];
        return { ...b, say: `That one is a big bite. ${now.tell || 'Watch how it goes.'} ${b.say}`, mood: 'kind' };
      }
      const right = now && mark?.right === true;
      misses = 0;
      i = Math.min(i + 1, path.beats.length - 1);
      const b = path.beats[i];
      return right
        ? {
            ...b,
            say: `${['You used the picture.', 'You worked that out.', 'You kept at it.'][i % 3]} ${now.tell || ''} ${b.say}`.replace(/\s+/g, ' '),
            mood: 'burp',
          }
        : b;
    },
  };
}
