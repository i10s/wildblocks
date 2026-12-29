// Simulated kids play against the brain. Each one has a true ability; the brain must find it, then help it grow.
import { Brain, SKILLS, SKILL, solve, mistakes, rng, askText, pairTray, plankSet, SOLID, opOf, STORIES, doneText } from '../js/math.js';
import { hint } from '../js/hints.js';
let fails = 0; const check = (c, m) => { if (!c) { fails++; console.log('FAIL', m); } };

// 1. every generator is correct, in range, and has clean choices
const r = rng(7);
for (const s of SKILLS) for (let i = 0; i < 400; i++) {
  const b = new Brain(null, i * 31 + s.lvl); b.place.on = false;
  const p = b.next({ skill: s.id });
  check(Number.isInteger(p.ans) && p.ans >= 0, `${s.id} bad answer ${p.ask} ${p.ans}`);
  check(p.choices.includes(p.ans), `${s.id} answer missing`); check(new Set(p.choices).size === p.choices.length, `${s.id} duplicate choices ${p.ask} ${p.choices}`);
  check(p.choices.length >= 2 && p.choices.length <= 4, `${s.id} choices ${p.choices}`);
  const f = p.fact; if (s.id === 'add21r') check((f.a % 10) + (f.b % 10) > 9 || (f.a % 10) + f.b >= 10, `add21r ${p.ask}`);
  if (s.id === 'add22') check((f.a % 10) + (f.b % 10) < 10 && p.ans < 100, `add22 ${p.ask}`); if (s.id === 'add22r') check((f.a % 10) + (f.b % 10) >= 10 && p.ans < 100, `add22r ${p.ask}`);
  if (s.id === 'sub22r') check(f.n % 10 < f.a % 10 && p.ans > 0, `sub22r ${p.ask}`); if (s.id === 'sub22') check(f.n % 10 >= f.a % 10 && p.ans > 0, `sub22 ${p.ask}`);
}
for (let i = 0; i < 2000; i++) { const n = 5 + (i % 16); const t = pairTray(n, r); check(t.length >= 4 && t.every(a => t.includes(n - a)), `pair ${n} ${t}`); const p = plankSet(Math.min(n, 20), r); check(p.some((a, x) => p.some((b, y) => x < y && a + b === Math.min(n, 20))), `plank ${n} ${p}`); }

// 2. simulated kids
function kid(level, speed = 1, slip = 0.06, learn = 0.05, seed = 1) {
  const know = {}; for (const s of SKILLS) know[s.id] = s.lvl <= level ? 0.95 : s.lvl <= level + 2 ? 0.55 : 0.12;
  const q = rng(seed);
  return { know, q, answer(p) { const k = know[p.skill], help = p.support * 0.1 * (1 - k); const ok = q() < Math.min(0.99, k + help) * (1 - slip) + (1 - k) * 0.22 * 0.6; const ms = (SKILL[p.skill].fast * (k > 0.8 ? 0.7 : 1.5)) * (0.6 + q() * 0.8) * speed; if (SKILL[p.skill].pre.every(x => know[x] > 0.6)) know[p.skill] = Math.min(0.97, k + learn * (1 - k)); return { ok, ms }; } };
}
function run(level, n, opt = {}) {
  let out = { grade: [], acc: 0, back: 0, solid: 0, placeErr: 0, maxRunWrong: 0, target: [] };
  for (let seed = 1; seed <= 30; seed++) {
    let t = 1e12; const b = new Brain(null, seed * 97); b.now = () => t; const k = kid(level, opt.speed, opt.slip, opt.learn, seed * 13);
    let ok = 0, tot = 0, rw = 0, placed = null;
    for (let i = 0; i < n; i++) {
      if (opt.days && i && i % 60 === 0) t += 864e5; t += 14000;
      const p = b.next(); const a = k.answer(p);
      const second = !a.ok && k.q() < 0.6; b.record(p, { ok: a.ok || second, ms: a.ms, helped: false, tries: a.ok ? 1 : 2, picked: null });
      if (placed === null && !b.place.on) placed = { i: i + 1, lvl: b.level(), g: b.gradeLabel() };
      if (i < 8) out.first8 = (out.first8 || 0) + a.ok / 240; if (placed) { tot++; ok += a.ok; } if (a.ok) rw = 0; else { rw++; out.maxRunWrong = Math.max(out.maxRunWrong, rw); }
      out.back += b.events.filter(e => e.type === 'back').length; b.events = [];
    }
    out.acc += ok / tot / 30; out.grade.push(placed?.g); out.solid += SKILLS.filter(s => b.solid(s.id)).length / 30;
    out.target.push(Math.max(...SKILLS.filter(s => b.solid(s.id)).map(s => s.lvl), 0));
    // false mastery: marked solid but the kid really cannot do it
    out.placeErr += SKILLS.filter(s => b.solid(s.id) && k.know[s.id] < 0.5).length / 30;
  }
  const mode = Object.entries(out.grade.reduce((a, g) => (a[g] = (a[g] || 0) + 1, a), {})).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x.join(':')).join(' ');
  console.log(`true level ${String(level).padEnd(4)} n=${n} placed ${mode.padEnd(70)} accuracy ${(out.acc * 100).toFixed(0)}%  solid ${out.solid.toFixed(1)}/${SKILLS.length}  falsely solid ${out.placeErr.toFixed(1)}  step-backs ${(out.back / 30).toFixed(1)}  longest miss run ${out.maxRunWrong}  first 8 right ${(out.first8 * 100).toFixed(0)}%`);
  return out;
}
console.log('skills', SKILLS.length);
for (const l of [0, 3, 6, 9, 13, 17, 22]) { const o = run(l, 200); check(o.acc > 0.66 && o.acc < 0.97, `accuracy out of the fun zone at ${l}: ${o.acc}`); check(o.placeErr < 3, `false mastery at ${l}`); }
console.log('--- no learning at all: should hold steady, not run away');
run(9, 300, { learn: 0 });
console.log('--- fast learner over 10 days'); run(6, 600, { learn: 0.12, days: 1 });
console.log('--- careless clicker (25% slips)'); run(9, 200, { slip: 0.25 });

// 3. "pick the number with the most neighbours" must not beat the wrong choices
const q3 = rng(5); let worst = ['', 0];
for (const s of SKILLS) { if (['cmp', 'place', 'line'].includes(opOf(s))) continue; let hit = 0; const N = 1500; const b = new Brain(null, 3); b.place.on = false; b.skills[s.id].m = 0.6; for (let i = 0; i < N; i++) { b.recent = []; b.requeue = []; const p = b.next({ skill: s.id }), c = p.choices, sc = c.map(v => c.reduce((t, w) => t + (w === v ? 0 : 1 / Math.abs(w - v)), 0)), mx = Math.max(...sc), best = c.filter((_, j) => sc[j] === mx); if (best[Math.floor(q3() * best.length)] === p.ans) hit++; } const h = hit / N; if (h > worst[1]) worst = [s.id, h]; check(h < 0.5, `neighbour trick wins ${(h * 100).toFixed(0)}% on ${s.id}`); }
// 3b. "take the smallest", "take the biggest" and "take the odd one out" must not beat them either, with four choices or three
{ let w = ['', 0]; for (const n of [4, 3]) for (const s of SKILLS) { if (['cmp', 'place', 'line'].includes(opOf(s))) continue; const b = new Brain(null, 11), N = 1200, hit = { smallest: 0, biggest: 0, loner: 0 }; b.place.on = false; for (const q of SKILLS) b.skills[q.id].m = 0.6; let silly = 0; for (let i = 0; i < N; i++) { b.recent = []; b.requeue = []; const p = b.next({ skill: s.id, story: false, n }), c = p.choices, sc = c.map(v => c.reduce((t, x) => t + (x === v ? 0 : 1 / Math.abs(x - v)), 0)); if (p.ans === Math.min(...c)) hit.smallest++; if (p.ans === Math.max(...c)) hit.biggest++; { const lo = Math.min(...sc), t = sc.filter(v => v - lo < 1e-9).length; if (sc[c.indexOf(p.ans)] - lo < 1e-9) hit.loner += 1 / t; } if (p.ans < 20 && opOf(s) !== 'mul' && c.some(v => v - p.ans > 12)) silly++; } for (const k in hit) { const h = hit[k] / N * n; if (h > w[1]) w = [`${s.id}, ${k}, ${n} choices`, h]; check(h < 1.6, `"take the ${k}" wins ${(hit[k] / N * 100).toFixed(0)}% on ${s.id} with ${n} choices`); } check(!silly, `silly far choice on ${s.id}`); } console.log(`best simple trick: ${w[0]}, ${w[1].toFixed(2)} times pure luck`); }
{ let bad = ['', 0]; for (const s of SKILLS) { if (['cmp', 'place', 'line'].includes(opOf(s)) || s.facts) continue; const b = new Brain(null, 4); b.place.on = false; b.skills[s.id].m = 0.6; let h = 0, N = 0; for (let i = 0; i < 1500; i++) { b.recent = []; b.requeue = []; const p = b.next({ skill: s.id }), c = p.choices; if (p.ans < 20) continue; N++; const sc = c.map(v => c.filter(w => [1, 10].includes(Math.abs(w - v))).length), mx = Math.max(...sc), best = c.filter((_, j) => sc[j] === mx); if (best.includes(p.ans)) h += 1 / best.length; } if (N > 200 && h / N > bad[1]) bad = [s.id, h / N]; } console.log(`one-or-ten-away trick: worst skill ${bad[0]} ${(bad[1] * 100).toFixed(0)}% (chance is 25%)`); check(bad[1] < 0.35, 'one-or-ten-away trick'); }
{ const b = new Brain(null, 5); b.place.on = false; const k = b.skills.add10; k.m = 0.9; k.n = 9; for (const f of SKILL.add10.facts) b.facts[f.key] = { c: 2, r: 1, w: 0, ms: 2000, n: 2, due: 9e15 }; const miss = () => { const p = b.next({ skill: 'add10' }); b.record(p, { ok: false, ms: 3000, tries: 2, picked: p.bad[0].v }); }, hit = () => { const p = b.next({ skill: 'add10' }); b.record(p, { ok: true, ms: 3000, tries: 1 }); }; miss(); check(b.solid('add10'), 'one slip keeps the superpower'); hit(); miss(); check(!b.solid('add10'), 'two slips close together lose it'); }
{ let h = 0; const b = new Brain(null, 6); b.place.on = false; for (let i = 0; i < 30; i++) { const p = b.next({ skill: 'add20' }); if (p.hands) { h++; b.skills.add20.hands++; } } check(h === 2, `hands-on card shown ${h} times`); }
{ const b = new Brain(null, 7); b.place.on = false; let t = 1.7e12; b.now = () => t; const p = { skill: 'add20', key: null, fact: SKILL.add20.facts[0], support: 0, bad: [{ v: 3, why: 'subtracted' }, { v: 9, why: 'off-by-one' }, { v: 20, why: 'other' }] }; for (let i = 0; i < 12; i++) b.record({ ...p }, { ok: false, ms: 3000, tries: 2, picked: 3 }); check(b.slips()[0]?.[0] === 'subtracted', 'a real slip shows'); t += 15 * 864e5; check(!b.slips().length, 'and is gone after 14 days'); }
console.log(`neighbour trick: worst skill ${worst[0]} ${(worst[1] * 100).toFixed(0)}% (chance is 25%)`);

// 4. finding the level must not feel miserable, and must land near the truth, even for lopsided kids
function placeRun(make, label, lim) { let three = 0, i8 = 0, hard = 0, n = 0, over = 0, under = 0; for (let seed = 1; seed <= 300; seed++) { const b = new Brain(null, seed * 31), k = make(seed); let rw = 0, bad = 0, i = 0; while (b.place.on && i < 25) { const p = b.next(), a = k.answer(p); if (k.know[p.skill] < 0.3) hard++; if (i < 8) i8 += a.ok; rw = a.ok ? 0 : rw + 1; if (rw >= 3) bad = 1; b.record(p, { ok: a.ok || k.q() < 0.6, ms: a.ms, tries: a.ok ? 1 : 2, picked: null }); i++; } n += i; three += bad; over += SKILLS.filter(s => b.solid(s.id) && k.know[s.id] < 0.5).length; under += SKILLS.filter(s => !b.solid(s.id) && k.know[s.id] > 0.9).length; } console.log(`finder, ${label.padEnd(28)} 3 misses in a row ${(three / 3).toFixed(0)}%  first 8 right ${(i8 / 24).toFixed(0)}%  far too hard ${(hard / 300).toFixed(1)}  over-placed ${(over / 300).toFixed(1)}  under-placed ${(under / 300).toFixed(1)}  problems ${(n / 300).toFixed(0)}`); check(three / 300 < lim, `${label}: too many bad starts`); }
const mixed = (lv) => (seed) => { const k = kid(6, 1, 0.06, 0, seed * 7); for (const s of SKILLS) { const l = lv[s.strand]; k.know[s.id] = s.lvl <= l ? 0.95 : s.lvl <= l + 2 ? 0.55 : 0.12; } return k; };
placeRun(mixed({ facts: 9, place: 9, big: 9, mult: 9 }), 'typical 7', 0.1); placeRun(mixed({ facts: 13, place: 5, big: 8, mult: 6 }), 'facts strong, place weak', 0.12); placeRun(mixed({ facts: 5, place: 6, big: 0, mult: 0 }), 'behind', 0.2); placeRun(mixed({ facts: 13, place: 16, big: 16, mult: 13 }), 'strong 7', 0.1); placeRun(mixed({ facts: 13, place: 20, big: 22, mult: 24 }), 'far ahead', 0.1);

// 5. twenty days of play: does he meet the facts, do they stay, and is coming back after 3 weeks gentle?
{
  let seen = {}, acc = 0, tot = 0, back = 0, backN = 0, bad3 = 0, base = 0, baseN = 0; const KIDS = 40; for (let seed = 1; seed <= KIDS; seed++) {
    let t = 1e12; const b = new Brain(null, seed * 53); b.now = () => t; const k = kid(7, 1, 0.05, 0.06, seed * 11); const forget = {}; const go = () => { t += 14000; const p = b.next({ story: false }), a = k.answer(p), miss = forget[p.skill] && k.q() < forget[p.skill], ok = a.ok && !miss; b.record(p, { ok: ok || k.q() < 0.6, ms: a.ms, tries: ok ? 1 : 2, picked: null }); if (forget[p.skill]) forget[p.skill] *= 0.6; return [ok, p]; };
    for (let d = 0; d < 20; d++) { for (let i = 0; i < 60; i++) { const [ok] = go(); if (d > 2) { acc += ok; tot++; } } t += 864e5 - 60 * 14000; }
    for (const id of ['add10', 'sub10', 'add20', 'make10']) if (b.solid(id)) (seen[id] ||= []).push(b.known(SKILL[id]) / SKILL[id].facts.length);
    for (let i = 0; i < 12; i++) { const [ok] = go(); base += ok; baseN++; } t += 21 * 864e5; for (const s of SKILLS) forget[s.id] = 0.08 + 0.24 * Math.min(1, s.lvl / 14); let rw = 0, bd = 0; for (let i = 0; i < 12; i++) { const [ok] = go(); back += ok; backN++; rw = ok ? 0 : rw + 1; if (rw >= 3) bd = 1; } bad3 += bd;
  }
  const f = Object.entries(seen).map(([id, a]) => `${id} ${(a.reduce((x, y) => x + y, 0) / a.length * 100).toFixed(0)}%`).join('  '); console.log(`20 days, 1200 problems: first-try ${(acc / tot * 100).toFixed(0)}%. Facts got right, of solid skills: ${f}`); console.log(`back after 3 weeks away: first 12 right ${(back / backN * 100).toFixed(0)}% (normal day ${(base / baseN * 100).toFixed(0)}%), 3 misses in a row ${(bad3 / KIDS * 100).toFixed(0)}% of kids`);
  for (const [id, a] of Object.entries(seen)) check(a.reduce((x, y) => x + y, 0) / a.length > 0.75, `facts of ${id} not covered`); check(back / backN > 0.68, 'coming back is too hard');
}
// 6. a random tapper is never promoted, and the rush brake trips
{ let sol = 0; for (let seed = 1; seed <= 30; seed++) { const b = new Brain(null, seed), z = rng(seed + 9); let trips = 0; for (let i = 0; i < 200; i++) { const p = b.next(), c = p.choices.length ? p.choices : [1], v = c[Math.floor(z() * c.length)], ok = v === p.ans; if (b.tap(600, ok)) trips++; b.record(p, { ok: ok || z() < 0.33, ms: 700, tries: ok ? 1 : 2, picked: ok ? null : v, rush: !ok }); } sol += SKILLS.filter(s => b.solid(s.id) && !b.skills[s.id].guess).length; check(trips > 5, 'rush brake never trips'); check(!b.slips().length || b.slips().length < 3, 'random tapper gets a slips report'); } console.log(`random tapper: ${(sol / 30).toFixed(2)} skills solid after 200 taps`); check(sol / 30 < 0.6, 'random tapper promoted'); }
// 7. stories and flipped equations read right
{ const b = new Brain(null, 8); b.place.on = false; let st = 0, fl = 0; for (const s of SKILLS) b.skills[s.id].m = 0.7; for (let i = 0; i < 3000; i++) { const p = b.next({ skill: SKILLS[i % SKILLS.length].id }); if (p.story) { st++; const w = STORIES[p.story]; check(w.op === p.fact.op, 'story op'); check(w.t(p.fact).split(' ').length <= 20, 'story too long: ' + w.t(p.fact)); check(w.v(p.fact).every(x => x !== undefined), 'story voice'); } if (p.fact.form) { fl++; check(/^\d+ = \d+ \+ \?$|^\? \+ \d+ = \d+$/.test(p.ask), 'form ' + p.ask); check(!/\?/.test(doneText(p.fact)), doneText(p.fact)); } } console.log(`stories ${st}, flipped ${fl} of 3000`); check(st > 80 && fl > 40, 'too few stories or flips'); }
// 8. starting at 1st grade (Ander) or 4th grade (Ion), and every skill produces a valid visual hint
{
  const g1 = Brain.forGrade(1, 101), k1 = kid(7, 1, 0.04, 0.04, 101);
  for (let i = 0; i < 40; i++) { const p = g1.next(), a = k1.answer(p); g1.record(p, { ok: a.ok || k1.q() < 0.6, ms: a.ms, tries: a.ok ? 1 : 2, picked: null }); }
  check(/1st/.test(g1.gradeLabel()), `1st grade start landed at ${g1.gradeLabel()}`);
  const g4 = Brain.forGrade(4, 202), k4 = kid(28, 1, 0.04, 0.04, 202);
  const firstLvl = SKILL[g4.next().skill].lvl;
  check(firstLvl >= 22, `4th grade hero first question lvl=${firstLvl}`);
  for (let i = 0; i < 120; i++) { const p = g4.next(), a = k4.answer(p); g4.record(p, { ok: a.ok || k4.q() < 0.6, ms: a.ms, tries: a.ok ? 1 : 2, picked: null }); }
  check(/4th/.test(g4.gradeLabel()), `4th grade start landed at ${g4.gradeLabel()}`);
  for (const s of SKILLS) {
    const b = new Brain(null, 9); b.place.on = false;
    for (let i = 0; i < 5; i++) {
      const p = b.next({ skill: s.id, story: false });
      const h0 = hint(p.fact, p.ans, false), h1 = hint(p.fact, p.ans, true);
      check(h0.html && h0.tip && h1.html, `missing hint on ${s.id}`);
    }
  }
}
console.log(fails ? `${fails} FAILED` : 'ALL PASS'); process.exit(fails ? 1 : 0);
