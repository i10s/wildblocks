// placement.js: Feed Blip. Ten questions (14 when he does not know his grade), most of them doable, that find where he should start. It is a game: Blip eats every answer.
import { load } from './plan.js';
import { place, pickGrade, current } from './state.js';
import { findLevels } from './climb.js';
import { rng, hashSeed } from './rand.js';
import { problem } from './ask.js';
import { STOP } from './player.js';
import { line } from './lines.js';

export async function placement(pl, S, o = {}) {
  await Promise.all([0, 1, 2, 3, 4, 5].map(load));
  const r = rng(hashSeed(Date.now()));
  try {
    pl.eater = 'blip'; // every answer is a snack for Blip, right or wrong, and at the end he burps
    pl.poster({ big: 'Feed Blip!', small: 'He eats your answers, then comes one giant burp', look: 'zoom', things: ['donut', 'cookie', 'banana', 'sandwich', 'apple', 'cupcake'] });
    pl.room.mood('cheer', 'blip', 3);
    await pl.tell(line('place'), { mood: 'cheer', label: 'Let us play!' });
    pl.clear();
    pl.show(null);
    let guess = o.grade != null && o.grade >= 0 && o.grade <= 5 ? o.grade : null;
    if (guess == null) {
      pl.setAsk(line('grade?'));
      pl.say(line('grade?'), { where: 'ask', mood: 'talk', after: 'listen' }).catch(() => {});
      guess = await pl.answer({ mode: 'pick', opts: [['K', 'Kindergarten'], ['1st', 'grade'], ['2nd', 'grade'], ['3rd', 'grade'], ['4th', 'grade'], ['5th', 'grade'], ['?', 'Not sure']].map(([t,
        sub], i) => ({ v: i, t, sub })) });
    }
    const all = guess > 5 ? 14 : 10;
    const res = await findLevels(async (w, p, n) => {
      pl.turn();
      const q = await problem(pl, p, { quiet: true, help: 0 });
      pl.quietN = 1; // our own short reactions here
      pl.bar.style.width = `${(n / all) * 100}%`;
      if (n % 3 === 0 && n < all) await pl.say(line(q.ok ? 'placeyes' : 'placehard'), { mood: q.ok ? 'clap' : 'comfort' });
      return q.ok;
    }, r, guess > 5 ? null : guess);
    pl.clear();
    pl.show(null);
    pl.setAsk(null);
    pl.hushed();
    await pl.sleep(0.3);
    pl.room.blipBurp?.();
    await pl.sleep(1.7);
    place(S, res.levels, Date.now(), res.grade);
    pickGrade(S, res.grade);
    pl.bar.style.width = '100%';
    return { ...res, start: current(S) };
  } catch (e) {
    if (e === STOP) return null;
    throw e;
  }
}
