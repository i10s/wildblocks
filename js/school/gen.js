// gen.js: the problem makers. make(name, args, r) gives one problem, check(p, given) marks an answer.
//   import { rng } from '../math.js';  const p = make('add_2d', { max: 100, regroup: true }, rng(5));
//   Problem = { gen, args, ask, say, b, mode, type, ans, opts, slips: [{ why, v, say, b }], steps: [{ say, b }], unit, key }
// mode: num (type it), pick, build, mark, set, sort, order (touch the board, ans is the state we want), fill (type into the board),
//       blip (find what Blip did wrong), explain (say why). The makers live in gen/*.js, all their names are in GENS.md.
import { rng } from '../math.js';
import { fits, read, checkSpec } from './boards.js';
import { GENS } from './gen/def.js';
import { finish, same, toNum, cast, gcd } from './gen/kit.js';
import { tell } from './gen/tips.js';
import './gen/count.js';
import './gen/place.js';
import './gen/add.js';
import './gen/mult.js';
import './gen/fraction.js';
import './gen/decimal.js';
import './gen/measure.js';
import './gen/shape.js';
import './gen/data.js';
import './gen/story.js';
import './gen/early.js';
import './gen/riddles.js';
import './gen/tales.js';
import './gen/deep.js';
import './gen/teach.js';
import { columnTip } from './gen/column.js';
export { cast, GENS };
export { spoken, word, SLIPS } from './gen/kit.js';

export function make(name, args = {}, r = Math.random) {
  const g = GENS[name];
  if (!g) throw new Error(`no problem maker called "${name}"`);
  return finish(name, args, g.run(r, args || {}), tell);
}
// What kind of help a wrong answer needs. slip is null when we do not know what happened.
export function check(p, given) {
  if (p.mode === 'pick' || p.mode === 'explain') {
    const ok = same(given, p.ans);
    return { ok, slip: ok ? null : p.slips.find((s) => same(s.v, given)) || null };
  }
  if (p.mode === 'num' || p.mode === 'blip') {
    let v = given;
    if (p.type === 'money' && typeof v === 'string' && !/[€$¢]/.test(v)) v = '€' + v;
    if (p.type === 'time') {
      const ok = /^\d{1,2}:\d\d$/.test(String(v)) && toNum(v) === toNum(p.ans);
      return { ok, slip: ok ? null : p.slips.find((s) => String(s.v) === String(v)) || null };
    }
    if (p.needMixed && same(v, p.ans) && !/ /.test(String(v).trim()))
      return { ok: false, slip: { why: 'not-mixed', v, say: 'That is the same number! Now pull out the wholes.' } };
    const eq = same(v, p.ans),
      low = !p.simplest || simple(v);
    if (eq && low) return { ok: true, slip: null };
    return {
      ok: false,
      slip: eq
        ? p.slips.find((s) => s.why === 'not-simplest') || {
            why: 'not-simplest',
            v,
            say: 'That is the same size! Now say it with the smallest numbers you can.',
          }
        : p.slips.find((s) => same(s.v, v)) || null,
    };
  }
  const st = p.mode === 'fill' && given && !given.fill ? { fill: given } : given,
    ok = fits(st, p.ans);
  return { ok, slip: ok ? null : p.slips.find((s) => s.v && typeof s.v === 'object' && fits(st, s.v)) || boxTip(p, st) };
}
// A written sum knows which box is the first wrong one, so it can always say something useful.
function boxTip(p, st) {
  if (p.b?.k !== 'column' || !Array.isArray(st?.fill)) return null;
  const { wrong } = read({ ...p.b, fill: st.fill }),
    tip = wrong >= 0 ? columnTip(p.b, wrong) : null;
  return tip && { ...tip, v: { fill: st.fill } };
}
const simple = (v) => {
  const m = /^(?:(\d+) )?(\d+)\/(\d+)$/.exec(String(v).trim());
  return !m || (gcd(+m[2], +m[3]) === 1 && +m[3] > 1 && (!m[1] || +m[2] < +m[3]));
};
// Does a week file ask for something that exists and works? Used by the curriculum tests.
export function checkGen(name, args) {
  if (!GENS[name]) return [`no maker "${name}"`];
  const bad = [];
  for (const k in args || {})
    // terms: true works for every maker: grade 5 says numerator and denominator
    if (k !== 'terms' && !(k in GENS[name].args))
      bad.push(`${name} has no argument "${k}". It takes: ${Object.keys(GENS[name].args).join(', ') || 'nothing'}`);
  if (['blip', 'spot'].includes(name) && args?.of && !GENS[args.of]) return [`${name}: no maker "${args.of}" to wrap`];
  try {
    for (let i = 1; i < 9; i++) {
      const p = make(name, args, rng(i * 77));
      if (name === 'blip' && !blipShows(p))
        return [`blip cannot wrap ${args?.of}(${JSON.stringify(args?.args || {})}): there is no mistake to see. Pick a maker that has slips`];
    }
  } catch (e) {
    bad.push(`${name}(${JSON.stringify(args)}) breaks: ${e.message}`);
  }
  return bad;
}
// Blip's mistake must be there to see: a wrong number on his tag, or a picture that is filled in wrong.
export const blipShows = (p) => !!p.blip?.v || (!!p.b?.hands && !!p.blip?.seen && !checkSpec(p.b).length && !fits(read(p.b), p.ans));
export function genDoc() {
  const J = (o) => '`' + JSON.stringify(o) + '`',
    groups = {};
  for (const n in GENS) (groups[GENS[n].file] ||= []).push(n);
  let t =
    [
      `# Problem makers`,
      `Made by \`node test/school_docs.mjs\` from the code. Do not edit by hand. ${Object.keys(GENS).length} makers.`,
      ``,
      `In a week file a problem is \`[name, args]\`, for example \`['add_2d', { max: 100, regroup: true }]\`. Leave args out for the normal version: \`['clock_read']\`.`,
      `Wrap any maker with \`blip\` (find Blip's mistake): \`['blip', { of: 'add_2d', args: { regroup: true } }]\`. \`explain\` asks why something works: \`['explain', { of: 'trade' }]\`.`,
      ``,
      `Any maker takes \`terms: true\` (also inside the args of a blip): its help lines say numerator and denominator, not top and bottom. The weeks use it from 5-15 on.`,
      ``,
      `How he answers: **num** types a number, a fraction, a time or money. **fill** types into the picture. **build, mark, set, sort, order** touch the picture. **pick** taps a choice ` +
        `(keep these under 3 in 10). **blip** and **explain** teach Blip.`,
      ``,
      `Names of slips (use these in a week's \`why\`, each with \`for\`: the makers that line is true for): SLIPLIST`,
      ``,
    ].join('\n') +
    `\nQuick list: ${Object.keys(GENS)
      .map((n) => '`' + n + '`')
      .join(' ')}\n`;
  const used = new Set();
  for (const f in groups) {
    t += `\n## ${f}\n`;
    for (const n of groups[f]) {
      const g = GENS[n],
        ex = g.ex.length ? g.ex : [{}];
      const modes = new Set(),
        qs = ex.map((a, i) => {
          const p = make(n, a, rng(11 + i * 5));
          modes.add(p.mode);
          for (let k = 0; k < 12; k++) make(n, a, rng(k * 31 + 3)).slips.forEach((s) => used.add(s.why));
          return `  - ${J(a)} ${p.ask}${p.mode === 'num' ? ` **${p.ans}**` : ''}`;
        });
      t += `\n### ${n}\n${g.about} (${[...modes].join(', ')}) ${g.c.join(' ')}\n${
        Object.keys(g.args).length
          ? Object.entries(g.args)
              .map(([k, v]) => `- ${k}: ${v}`)
              .join('\n') + '\n'
          : ''
      }- examples:\n${qs.join('\n')}\n`;
    }
  }
  return t.replace('SLIPLIST', [...used].sort().join(', '));
}
