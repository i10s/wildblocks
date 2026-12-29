// gen/data.js: graphs, tallies, line plots.
import { section } from './def.js';
import { ri, pick, chance, shuffle, range, until, slip, choices, sum, rnd, word, plural, parts, spoken } from './kit.js';
const def = section('Graphs and data');
const TOPIC = [
  ['pets', ['cats', 'dogs', 'pigs', 'fish'], 'cat'],
  ['snacks', ['cookies', 'apples', 'donuts', 'pizza'], 'cookie'],
  ['bugs', ['ants', 'bees', 'worms', 'moths'], 'bug'],
  ['burps', ['Blip', 'Zuzu', 'Gloop', 'Mim'], 'monster'],
  ['socks', ['red', 'blue', 'green', 'pink'], 'sock'],
  ['games', ['tag', 'ball', 'hide', 'chess'], 'ball'],
];
const graphOf = (r, a) => {
  const sc = a.scale || 1,
    n = a.n || 3,
    [name, l, t] = pick(r, TOPIC),
    type = a.type || pick(r, ['bar', 'pict', 'tally']),
    top = type === 'tally' ? 12 : type === 'pict' ? 9 : 10,
    cats = shuffle(r, l).slice(0, n),
    vals = until(
      r,
      () => cats.map(() => sc * ri(r, 1, top)),
      (v) => new Set(v).size === n,
    );
  return {
    name,
    cats,
    vals,
    t,
    type,
    sc,
    b: { k: 'graph', type, cats, vals, ...(sc > 1 ? { scale: sc } : {}), ...(type === 'pict' ? { thing: t } : {}) },
  };
};
def('graph_read', {
  c: ['1.MD.C.4', '2.MD.D.10', '3.MD.B.3', 'K.MD.B.3'],
  about: 'Answer a question about a graph.',
  args: {
    type: 'bar, pict or tally',
    scale: 'what one line or one picture is worth',
    n: 'how many groups, 3 or 4',
    ask: 'how (how many), more (how many more), total, fewer, two (two steps: these two together against another one), most or least (tap the name)',
  },
  ex: [
    { type: 'bar', ask: 'how' },
    { type: 'pict', ask: 'more' },
    { type: 'bar', scale: 5, ask: 'total', n: 4 },
    { type: 'tally', ask: 'total' },
    { type: 'bar', scale: 5, ask: 'two' },
  ],
  run(r, a) {
    const G = graphOf(r, { ...a, type: a.scale > 1 && a.type === 'tally' ? 'bar' : a.type }),
      k = a.ask || pick(r, ['how', 'more', 'total']),
      [i, j] = shuffle(r, range(0, G.cats.length - 1)),
      [x, y] = G.vals[i] > G.vals[j] ? [i, j] : [j, i],
      V = G.vals,
      C = G.cats,
      sc = G.sc,
      off = sc > 1 ? 'one-line' : 'off-by-one', // one line up is 10 more when every line is 10
      votes = G.name === 'burps' ? 'burps' : 'votes';
    const steps = (s, l) => [
      { say: sc > 1 ? `Careful! One ${G.type === 'pict' ? 'picture' : 'line'} is worth ${sc}.` : 'Find the right names first.', b: G.b },
      { say: s, b: { ...G.b, cap: l } },
    ];
    if (k === 'two') {
      const [p, q, w] = shuffle(r, range(0, C.length - 1)),
        all = V[p] + V[q],
        d = Math.abs(all - V[w]);
      if (d > 0)
        return {
          ask:
            all > V[w]
              ? `How many more ${votes} do ${C[p]} and ${C[q]} have together than ${C[w]}?`
              : `${C[p]} and ${C[q]} team up. How many more ${votes} do they need to have as many as ${C[w]}?`,
          b: G.b,
          ans: d,
          slips: [
            slip('one-step', all, `That is ${C[p]} and ${C[q]} together. Now how far is that from ${C[w]}?`),
            V[p] !== V[w] && slip('one-step', Math.abs(V[p] - V[w]), `That is only ${C[p]} against ${C[w]}. ${C[q]} has ${V[q]} too.`),
            all > V[w] && slip('added', all + V[w], `You added ${C[w]} too. We want how far apart they are.`),
            sc > 1 && slip('read-scale', d / sc),
          ],
          steps: [
            { say: `First ${C[p]} and ${C[q]} together: ${V[p]} plus ${V[q]} is ${all}.`, b: { ...G.b, cap: `${V[p]} + ${V[q]} = ${all}` } },
            {
              say: `Then look at ${C[w]}: ${V[w]}. ${Math.max(all, V[w])} take away ${Math.min(all, V[w])} is ${d}.`,
              b: { ...G.b, cap: `${Math.max(all, V[w])} − ${Math.min(all, V[w])} = ${d}` },
            },
          ],
        };
    }
    if (k === 'how')
      return {
        ask: `How many ${votes} for ${C[i]}?`,
        b: G.b,
        ans: V[i],
        slips: [
          sc > 1 && slip('read-scale', V[i] / sc),
          slip('wrong-row', V[j], `That is ${C[j]}. Find ${C[i]}.`),
          slip(off, V[i] + sc),
          slip(off, V[i] - sc),
        ],
        steps: steps(`${C[i]} has ${V[i]}.`, `${C[i]}: ${V[i]}`),
      };
    if (k === 'most' || k === 'least') {
      const w = V.indexOf((k === 'most' ? Math.max : Math.min)(...V));
      if (V.filter((v) => v === V[w]).length === 1)
        return {
          ask: `Which one has the ${k === 'most' ? 'most' : 'fewest'} ${votes}?`,
          mode: 'pick',
          b: G.b,
          ans: C[w],
          opts: choices(
            r,
            C[w],
            C.filter((_, q) => q !== w).map((q) => slip('wrong-row', q, `Look again. ${q} has ${V[C.indexOf(q)]}.`)),
          ),
          steps: steps(`${C[w]} has ${V[w]}. That is the ${k === 'most' ? 'most' : 'fewest'}.`, `${C[w]}: ${V[w]}`),
        };
    }
    if (k === 'total') {
      const t = sum(V);
      return {
        ask: `How many ${votes} in all?`,
        b: G.b,
        ans: t,
        slips: [
          slip('missed-one', t - V[C.length - 1]),
          slip('missed-one', t - V[0]),
          sc > 1 && slip('read-scale', t / sc),
          slip('wrong-row', Math.max(...V), 'That is just the biggest one. Add them all.'),
        ],
        steps: steps(`Add them all: ${V.join(', ')}. That is ${t}.`, `${V.join(' + ')} = ${t}`),
      };
    }
    const d = V[x] - V[y],
      few = k === 'fewer';
    return {
      ask: few ? `How many fewer ${votes} for ${C[y]} than ${C[x]}?` : `How many more ${votes} for ${C[x]} than ${C[y]}?`,
      b: G.b,
      ans: d,
      slips: [
        slip('used-total', V[x], `That is everyone for ${C[x]}: ${V[x]}. How many more is that than for ${C[y]}?`),
        slip('added', V[x] + V[y]),
        sc > 1 && slip('read-scale', d / sc),
        slip('same-number', V[y]),
        slip(off, d + sc),
      ],
      steps: steps(`${V[x]} take away ${V[y]} is ${d}.`, `${V[x]} − ${V[y]} = ${d}`),
    };
  },
});
def('graph_make', {
  c: ['1.MD.C.4', '2.MD.D.10', '3.MD.B.3'],
  about: 'Build the graph from the numbers.',
  args: { type: 'bar, pict or tally', scale: 'what one line or picture is worth' },
  ex: [{ type: 'bar' }, { type: 'pict', scale: 2 }],
  run(r, a) {
    const G = graphOf(r, { type: 'bar', ...a }),
      w = G.cats.map((c, i) => `${c} ${G.vals[i]}`).join(', ');
    return {
      ask: `Show this: ${w}.`,
      mode: 'build',
      b: { ...G.b, vals: G.vals.map(() => 0), ...(G.type === 'bar' ? { max: 10 * G.sc } : {}), hands: 'set' },
      ans: { vals: G.vals },
      slips: [
        G.sc > 1 &&
          slip('read-scale', { vals: G.vals.map((v) => (v / G.sc) * 1) }, `One ${G.type === 'pict' ? 'picture' : 'line'} is worth ${G.sc}.`),
        slip('wrong-row', { vals: [G.vals[1], G.vals[0], ...G.vals.slice(2)] }, `${G.cats[0]} and ${G.cats[1]} got mixed up. Look at the names.`),
        slip('missed-one', { vals: G.vals.map((v, i) => (i === G.vals.length - 1 ? 0 : v)) }, `${G.cats.at(-1)} is still empty.`),
        slip(
          'off-by-one',
          { vals: G.vals.map((v, i) => (i ? v : v + G.sc)) },
          G.sc > 1
            ? `Look at ${G.cats[0]} again. One ${G.type === 'pict' ? 'picture' : 'line'} too high!`
            : `Look at ${G.cats[0]} again. One too many!`,
        ),
      ],
      steps: [
        {
          say: `Start with ${G.cats[0]}. Go up to ${G.vals[0]}.`,
          b: { ...G.b, vals: G.vals.map((v, i) => (i ? 0 : v)), ...(G.type === 'bar' ? { max: 10 * G.sc } : {}) },
        },
        { say: 'Then the others.', b: G.b },
      ],
    };
  },
});
def('sort_count', {
  c: ['K.MD.B.3', '1.MD.C.4', 'K.CC.B.5'],
  about: 'Count one kind in a mixed group.',
  args: { max: 'most of one kind' },
  ex: [{ max: 6 }],
  run(r, a) {
    const [t, u, w] = shuffle(r, ['frog', 'bug', 'fish', 'star', 'apple', 'sock', 'cat']),
      m = a.max ?? 6,
      n = ri(r, 2, m),
      n2 = until(
        r,
        () => ri(r, 2, m),
        (v) => v !== n,
      ),
      n3 = chance(r, 0.4) ? ri(r, 1, 4) : 0,
      sets = shuffle(r, [{ t, n }, { t: u, n: n2 }, ...(n3 ? [{ t: w, n: n3 }] : [])]),
      b = { k: 'pic', sets, how: 'mix' };
    return {
      ask: `How many ${plural(t)}?`,
      b,
      ans: n,
      slips: [
        slip('used-total', n + n2 + n3, `That is everybody. Count just the ${plural(t)}.`),
        slip('wrong-row', n2, `Those are the ${plural(u)}.`),
        slip('off-by-one', n + 1),
        slip('off-by-one', n - 1),
      ],
      steps: [
        { say: `Look only for the ${plural(t)}.`, b },
        { say: `There are ${n}.`, b: { ...b, how: 'rows' } },
      ],
    };
  },
});
const T = (v, den) => {
    const n = Math.round(v * den);
    return n % den === 0 ? String(n / den) : n > den ? `${Math.floor(n / den)} ${n % den}/${den}` : `${n}/${den}`;
  },
  plot = (r, a) => {
    const den = a.den || 1,
      from = den > 1 ? ri(r, 1, 3) : ri(r, 2, 8),
      to = from + (den === 1 ? 6 : den === 8 ? 1 : 2),
      n = ri(r, 6, 10),
      pts = range(1, n)
        .map(() => rnd(from + ri(r, 0, (to - from) * den) / den, 5))
        .sort((x, y) => x - y);
    return { den, from, to, pts, b: { k: 'graph', type: 'plot', from, to, ...(den > 1 ? { den } : {}), pts, x: 'worm length in cm' } };
  };
def('plot_read', {
  c: ['2.MD.D.9', '3.MD.B.4', '4.MD.B.4'],
  about: 'Read a line plot.',
  args: { den: '1, 2, 4 or 8 parts in a centimeter', ask: 'count (how many of one length), most, all or longer' },
  ex: [{ ask: 'count' }, { den: 4, ask: 'count' }, { den: 2, ask: 'all' }, { ask: 'longer' }],
  run(r, a) {
    const P = until(
        r,
        () => plot(r, a),
        (q) => new Set(q.pts).size > 1 && (a.ask !== 'most' || new Set(q.pts).size < q.pts.length), // a tallest stack needs at least two
      ),
      top = Math.max(...P.pts),
      k = a.ask || pick(r, ['count', 'all', 'longer']),
      v = pick(r, k === 'longer' ? P.pts.filter((q) => q < top) : P.pts), // somebody has to be longer
      c = P.pts.filter((q) => q === v).length,
      t = T(v, P.den);
    if (k === 'all')
      return {
        ask: 'How many worms were measured?',
        b: P.b,
        ans: P.pts.length,
        slips: [
          slip('used-total', new Set(P.pts).size, 'That is how many different lengths. Every X is one worm.'),
          slip('off-by-one', P.pts.length + 1),
          slip('off-by-one', P.pts.length - 1),
        ],
        steps: [
          { say: 'Every X is one worm.', b: P.b },
          { say: `Count every X: ${P.pts.length}.`, b: P.b },
        ],
      };
    if (k === 'longer') {
      const n = P.pts.filter((q) => q > v).length;
      return {
        ask: `How many worms are longer than ${t} cm?`,
        b: P.b,
        ans: n,
        slips: [
          slip('off-by-one', n + c, `Longer than ${t} means do not count the ones that are just ${t}.`),
          slip('wrong-way', P.pts.filter((q) => q < v).length, 'Those are the shorter ones.'),
        ],
        steps: [
          { say: `Find ${t}. Longer ones are to the right.`, b: P.b },
          { say: `${n}!`, b: P.b },
        ],
      };
    }
    if (k === 'most') {
      const cnt = Math.max(...P.pts.map((q) => P.pts.filter((x) => x === q).length));
      return {
        ask: 'Look at the tallest stack. How many worms are in it?',
        b: P.b,
        ans: cnt,
        slips: [slip('used-total', P.pts.length)],
        steps: [
          { say: 'Find the tallest stack.', b: P.b },
          { say: `It has ${cnt}.`, b: P.b },
        ],
      };
    }
    return {
      ask: `How many worms are ${t} cm long?`,
      b: P.b,
      ans: c,
      slips: [
        slip('off-by-one', c + 1),
        slip('off-by-one', c - 1),
        Number.isInteger(v) && slip('same-number', v, 'That is the length. How many X marks are above it?'),
      ],
      steps: [
        { say: `Find ${t} on the line.`, b: P.b },
        { say: `Count the X marks above it: ${c}.`, b: P.b },
      ],
    };
  },
});
def('plot_make', {
  c: ['2.MD.D.9', '3.MD.B.4', '4.MD.B.4', '5.MD.B.2'],
  about: 'Put every measurement on the line plot.',
  args: { den: '1, 2, 4 or 8' },
  ex: [{}, { den: 4 }],
  run(r, a) {
    const P = plot(r, a),
      pts = shuffle(r, P.pts).slice(0, 5),
      b = { ...P.b, pts: [], hands: 'set' };
    return {
      ask: `Show these: ${pts.map((v) => T(v, P.den)).join(', ')}`,
      say: `Here are ${word(pts.length)} worms. ${pts.map((v) => T(v, P.den)).join(', ')} centimeters. Tap above the line to put an X for each one.`,
      mode: 'build',
      b,
      ans: { pts: pts.slice().sort((x, y) => x - y) },
      slips: [
        new Set(pts).size < pts.length &&
          slip('missed-one', { pts: [...new Set(pts)].sort((x, y) => x - y) }, 'Two worms have the same length. Each one gets its own X.'),
        slip('missed-one', { pts: pts.slice(0, -1).sort((x, y) => x - y) }, 'One worm is still missing. Count the X marks.'),
        slip(
          'off-by-one',
          { pts: [...pts.slice(1), pts[0] < P.to ? rnd(pts[0] + 1 / P.den, 5) : rnd(pts[0] - 1 / P.den, 5)].sort((x, y) => x - y) },
          `One X is on the wrong line. Check ${T(pts[0], P.den)}.`,
        ),
      ],
      steps: [
        { say: `Start with ${T(pts[0], P.den)}.`, b: { ...P.b, pts: pts.slice(0, 1) } },
        { say: 'One X for every worm. Stack them when they match.', b: { ...P.b, pts } },
      ],
    };
  },
});
def('plot_total', {
  c: ['4.MD.B.4', '5.MD.B.2'],
  about: 'Add up the lengths, or find the difference, on a fraction line plot.',
  args: { den: '2, 4 or 8', ask: 'diff (longest take away shortest) or total (of one stack)' },
  ex: [
    { den: 4, ask: 'diff' },
    { den: 8, ask: 'total' },
  ],
  run(r, a) {
    const den = a.den || 4,
      P = until(
        r,
        () => plot(r, { den }),
        (p) => p.pts.at(-1) > p.pts[0],
      ),
      k = a.ask || pick(r, ['diff', 'total']);
    if (k === 'diff') {
      const d = rnd(P.pts.at(-1) - P.pts[0], 5),
        n = Math.round(d * den);
      return {
        ask: 'How much longer is the longest worm than the shortest?',
        b: P.b,
        type: 'mixed',
        ans: T(d, den),
        slips: [
          slip('used-total', T(P.pts.at(-1), den), 'That is the longest one. Take away the shortest.'),
          slip('added', T(P.pts.at(-1) + P.pts[0], den)),
          slip('off-by-one', T((n + 1) / den, den)),
        ],
        steps: [
          { say: `The longest is ${T(P.pts.at(-1), den)}. The shortest is ${T(P.pts[0], den)}.`, b: P.b },
          {
            say: `Count the jumps between them. ${T(d, den)}.`,
            b: { k: 'line', from: P.from, to: P.to, den, label: den, hops: [[P.pts[0], P.pts.at(-1), T(d, den)]] },
          },
        ],
      };
    }
    const v = P.pts.map((q) => [q, P.pts.filter((x) => x === q).length]).sort((x, y) => y[1] - x[1])[0],
      num = Math.round(v[0] * den) * v[1];
    return {
      ask: `Lay all the ${T(v[0], den)} cm worms in a row. How long?`,
      b: P.b,
      type: 'mixed',
      ans: T(num / den, den),
      slips: [
        v[1] > 1 && slip('one-step', T(v[0], den), `That is one worm. There ${v[1] === 1 ? 'is 1' : `are ${v[1]}`}.`),
        slip('added-not-times', T(v[0] + v[1], den), `You added the ${v[1]}. Take the length ${v[1]} times.`),
      ],
      steps: [
        { say: `There ${v[1] === 1 ? 'is 1' : `are ${v[1]}`} of them.`, b: P.b },
        { say: `${v[1]} times ${T(v[0], den)} is ${T(num / den, den)}.`, b: { k: 'eq', t: `${v[1]} × ${T(v[0], den)} = ${T(num / den, den)}` } },
      ],
    };
  },
});
// Cups with fractions in them, on a line plot. Pour all of it together, then share it out.
function fairShare(r, a) {
  const den = a.den,
    n = ri(r, 3, 5),
    u = until(
      r,
      () => range(1, n).map(() => ri(r, 1, 2 * den)),
      (v) =>
        sum(v) % n === 0 &&
        new Set(v).size > 1 &&
        new Set(v).size < n + (n < 5 ? 1 : 0) &&
        sum(v) / n !== v.slice().sort((x, y) => x - y)[Math.floor(n / 2)],
    ),
    tot = sum(u),
    avg = tot / n,
    once = sum([...new Set(u)]),
    pts = u.map((v) => rnd(v / den, 5)).sort((x, y) => x - y),
    f = (v) => T(v / den, den),
    b = { k: 'graph', type: 'plot', from: 0, to: 2, den, pts, x: 'cups of slime juice in each glass' },
    mid = u.slice().sort((x, y) => x - y)[Math.floor(n / 2)];
  return {
    ask: `Pour the ${n} glasses together and share it fairly. How much is in each glass now?`,
    say: `Every X is one glass. Pour all ${n} together, then share it so every glass has the same. How much is in each one?`,
    b,
    type: 'mixed',
    ans: f(avg),
    unit: 'cups',
    slips: [
      slip('one-step', f(tot), `That is all of it together. Now share it between ${n} glasses.`),
      slip('wrong-row', f(mid), 'That is the glass in the middle. Pour all of it together first.'),
      once !== tot && once % n === 0 && slip('missed-one', f(once / n), 'Two X marks on one spot are two glasses. Count both.'),
      slip('wrong-row', f(Math.max(...u)), 'That is the fullest glass.'),
      slip('off-by-one', f(avg + 1)),
    ],
    steps: [
      { say: `Add them all: ${tot} ${parts(den, tot)}.`, b: { k: 'eq', lines: [`${pts.map((v) => T(v, den)).join(' + ')}`, `= ${f(tot)}`] } },
      { say: `${tot} shared by ${n} is ${avg}. So every glass gets ${spoken(f(avg))}.`, b: { ...b, pts: pts.map(() => rnd(avg / den, 5)) } },
    ],
  };
}
def('plot_share', {
  c: ['5.MD.B.2', '5.NF.B.3', '3.OA.A.2'],
  about: 'Pour it all together and share it out evenly. How much in each?',
  args: { max: 'most in one cup', den: '2, 4 or 8: cups with fractions, shown on a line plot' },
  ex: [{}, { den: 4 }, { den: 8 }],
  run(r, a) {
    if (a.den > 1) return fairShare(r, a);
    const n = ri(r, 3, 4),
      avg = ri(r, 2, 6),
      vals = until(
        r,
        () => {
          const v = range(1, n - 1).map(() => ri(r, 1, a.max ?? 9));
          return [...v, avg * n - sum(v)];
        },
        (v) => v.at(-1) >= 0 && v.at(-1) <= 10 && new Set(v).size > 1,
      ),
      b = { k: 'jugs', list: vals.map((at) => ({ max: 10, at })), unit: 'cups' };
    return {
      ask: `Share it evenly between the ${n} jugs. How much in each?`,
      b,
      ans: avg,
      unit: 'cups',
      slips: [
        slip('one-step', sum(vals), 'That is all of it together. Now share it.'),
        slip('wrong-row', Math.max(...vals)),
        slip('off-by-one', avg + 1),
        slip('off-by-one', avg - 1),
      ],
      steps: [
        { say: `Pour them all together: ${vals.join(' plus ')} is ${sum(vals)}.`, b },
        { say: `Share ${sum(vals)} between ${n}. ${avg} in each.`, b: { ...b, list: vals.map(() => ({ max: 10, at: avg })) } },
      ],
    };
  },
});
