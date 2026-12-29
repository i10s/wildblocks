// Is every problem right? This file never looks at how a maker works. It reads what the child sees (the words and the picture)
// and works the answer out again in its own way. usage: node test/school_gen.test.mjs [samples per maker] [name | weeks]
// weeks: also with every way the lessons use a maker (takes about two minutes)
import { rng } from '../js/math.js';
import { make, GENS, check, spoken, blipShows, SLIPS } from '../js/school/gen.js';
import { checkSpec, fits, read, act, draw } from '../js/school/boards.js';
import { FLAT, FOLDS } from '../js/school/boards/shape.js';
import { columnCells } from '../js/school/boards/written.js';
const N = +process.argv[2] || 400,
  weeks = process.argv[3] === 'weeks',
  only = weeks ? null : process.argv[3],
  USED = {};
if (weeks)
  for (let g = 0; g < 6; g++)
    for (const w of (await import(`../js/school/weeks/g${g}.js`)).default)
      for (const q of [...w.together, ...w.solo, ...w.build.items, ...w.story, ...w.test, w.sprint, w.blip])
        if (q) (USED[q[0]] ??= {})[JSON.stringify(q[1] || {})] = q[1] || {};

// ---------- exact numbers: every value is [top, bottom] ----------
const gcd = (a, b) => (b ? gcd(b, a % b) : a < 0n ? -a : a);
const Q = (n, d = 1n) => {
  if (d < 0n) [n, d] = [-n, -d];
  const g = gcd(n, d) || 1n;
  return [n / g, d / g];
};
const add = (a, b) => Q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]),
  sub = (a, b) => add(a, [-b[0], b[1]]),
  mul = (a, b) => Q(a[0] * b[0], a[1] * b[1]),
  div = (a, b) => Q(a[0] * b[1], a[1] * b[0]);
const eqQ = (a, b) => a[0] * b[1] === b[0] * a[1],
  cmp = (a, b) => {
    const v = a[0] * b[1] - b[0] * a[1];
    return v < 0n ? -1 : v > 0n ? 1 : 0;
  };
function num(t) {
  // "1 3/4", "0.25", "€3.50", "45¢", "12,000", 7
  let s = String(t).trim().replace(/,/g, '');
  const cents = /¢$/.test(s);
  s = s.replace(/[€$¢]/g, '');
  let m;
  if ((m = /^(\d+) (\d+)\/(\d+)$/.exec(s))) return add(Q(BigInt(m[1])), Q(BigInt(m[2]), BigInt(m[3])));
  if ((m = /^(\d+)\/(\d+)$/.exec(s))) return Q(BigInt(m[1]), BigInt(m[2]));
  if ((m = /^(-?\d*)(?:\.(\d+))?$/.exec(s)) && s !== '')
    return Q(BigInt((m[1] || '0') + (m[2] || '')), 10n ** BigInt((m[2] || '').length + (cents ? 2 : 0)));
  throw new Error('no number: ' + t);
}
const n1 = (v) => Number(v[0]) / Number(v[1]);
// Works out a line like "2 × [3 + (4 − 1)]" with its own little parser.
function calc(t) {
  const T =
    String(t)
      .replace(/−/g, '-')
      .replace(/÷/g, ':')
      .replace(/×/g, '*')
      .replace(/(\d) (\d+\/\d+)/g, '$1_$2')
      .match(/\d[\d,]*_\d+\/\d+|\d+\/\d+|[€$]?\d[\d,]*(?:\.\d+)?¢?|[€$]?\.\d+|[-+*:^()[\]{}]/g) || [];
  let i = 0;
  const atom = () => {
    const k = T[i++];
    if ('([{'.includes(k)) {
      const v = sum();
      i++;
      return v;
    }
    if (k === undefined || '+-*:^)]}'.includes(k)) throw new Error('odd line ' + t);
    return num(k.replace('_', ' '));
  };
  const pow = () => {
    let v = atom();
    if (T[i] === '^') {
      i++;
      const e = n1(atom());
      let p = Q(1n);
      for (let q = 0; q < e; q++) p = mul(p, v);
      v = p;
    }
    return v;
  };
  const prod = () => {
    let v = pow();
    while (T[i] === '*' || T[i] === ':') v = T[i++] === '*' ? mul(v, pow()) : div(v, pow());
    return v;
  };
  const sum = () => {
    let v = prod();
    while (T[i] === '+' || T[i] === '-') v = T[i++] === '+' ? add(v, prod()) : sub(v, prod());
    return v;
  };
  const v = sum();
  if (i < T.length) throw new Error('left over in ' + t);
  return v;
}
const sentence = (t) => {
  const s = t.split('=');
  if (s.length < 2) throw new Error('no = in ' + t);
  const v = s.map(calc);
  return v.every((q) => eqQ(q, v[0]));
};
const nums = (t) => (String(t).match(/[€$]?\d[\d,]*(?:\.\d+)?/g) || []).map((v) => +v.replace(/[€$,]/g, ''));

// ---------- the stories: what has to be done, read from the words alone ----------
const total = (v) => v.reduce((a, b) => a + b, 0);
const BY_SIT = {
  join: (p, v) => (p.find === 'result' ? v[0] + v[1] : v[1] - v[0]), // with a missing start the numbers are read as change, end
  leave: (p, v) => (p.find === 'result' ? v[0] - v[1] : p.find === 'change' ? v[0] - v[1] : v[0] + v[1]),
  parts: (p, v) =>
    /The rest|brought the rest|forgot theirs|on two feet|are beans\.|are for the morning|were for the morning/.test(p.ask)
      ? v[0] - v[1]
      : v[0] + v[1],
  three: (p, v) => total(v),
};
// Who has what: a small reader for the comparing stories.
function compareStory(p, v) {
  const t = p.ask;
  if (/How many (more|fewer) /.test(t)) return Math.abs(v[0] - v[1]);
  const second = t.split('. ')[1],
    x = v[0],
    y = v[1];
  if (/^That is/.test(second)) return /more than/.test(second) ? +x - y : +x + y; // that is y more than b, so b has less
  return / more than|\d+ more/.test(second) ? +x + y : +x - y;
}
function twoStep(p, v) {
  let t = v[0];
  const [, y, z] = v,
    s = p.ask;
  const up1 = /gives \w+ \d+ more|on Monday, |more come in|for \d+ more, then/.test(s),
    dn1 = /fall in the mud|\d+ get off\. At|The dog eats|go POP|It eats/.test(s);
  if (up1 === dn1) return undefined;
  t += up1 ? y : -y;
  const up2 = /finds \d+ more|on Friday|bakes \d+ more|spits \d+ back/.test(s),
    dn2 = /Then \w+ eats|\d+ more get off|go home|loses \d+|wind takes/.test(s);
  if (up2 === dn2) return undefined;
  return t + (up2 ? z : -z);
}
// The words of a story where every group is the same and we want all of them: times.
const TIMES = [
  /each eat/,
  /Each bag has/,
  /There are \d+ [a-z]+ in every boat/,
  /with \d[\d,]* [a-z]+ in each\. How many/,
  /times each\. How many burps/,
  /plates have/,
  /eyes are looking/,
  /does \w+ pay\?/,
  /after \d+ nights\?/,
  /eggs each\. How many/,
  /wet socks each/,
];
function groupStory(p, v) {
  const [a, b] = v,
    s = noExtra(p);
  if (TIMES.some((q) => q.test(s))) return a * b;
  return Math.max(a, b) / Math.min(a, b);
}
function arrayStory(p, v) {
  return /How many (rows|rows are full)\?|in each row\?|sit in each row|are in each row|are in one row/.test(noExtra(p))
    ? Math.max(...v) / Math.min(...v)
    : v[0] * v[1];
}
function multiStory(p, v) {
  const s = noExtra(p);
  if (/loose ones/.test(s)) return v[0] * v[1] + v[2];
  if (/fills \d+ plates/.test(s)) return v[0] * v[1] - v[2];
  if (/The rest go on/.test(s)) return (v[0] - v[1]) / v[2];
  if (/shares them fairly/.test(s)) return (v[0] + v[1]) / v[2];
  if (/pays with/.test(s)) return v[2] - v[0] * v[1];
  if (/blink/.test(s)) return v[0] * v[1] - v[2];
  if (/on Sunday/.test(s)) return v[0] + v[1] * v[2];
  if (/more \w+ swim/.test(s)) return v[0] * v[1] + v[2];
  return undefined;
}
function leftStory(p, v) {
  const s = p.ask,
    one = /^(One dragon ride costs|Eggs go in|A monster car needs)/.test(s),
    n = one ? v[1] : v[0],
    g = one ? v[0] : v[1];
  if (/boats do they|loads is that|tents do they|boxes does \w+ need|trips does it/.test(s)) return Math.ceil(n / g);
  if (/whole coats|boxes are full|rides can|cars can/.test(s)) return Math.floor(n / g);
  return n % g;
}
const cents = (t) => (/¢/.test(t) ? +t.replace('¢', '') : Math.round(+String(t).replace(/[€$,]/g, '') * 100)),
  money = (t) => (String(t).match(/[€$][\d,]+(?:\.\d\d)?|\d+¢/g) || []).map(cents),
  tim = (t) => {
    const [h, m] = t.split(':');
    return (+h % 12) * 60 + +m;
  };
const DEN = { half: 2, halves: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10, twelfth: 12 },
  dw = (w) => DEN[w] || DEN[w.replace(/s$/, '')];
const words = (() => {
  const o = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(
      ' ',
    ),
    t = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  return (s) => {
    let all = 0,
      cur = 0;
    for (const w of s.replace(/-/g, ' ').split(' ')) {
      if (o.includes(w)) cur += o.indexOf(w);
      else if (t.includes(w)) cur += 10 * t.indexOf(w);
      else if (w === 'hundred') cur *= 100;
      else if (w === 'thousand') {
        all += cur * 1000;
        cur = 0;
      } else if (w === 'million') {
        all += cur * 1e6;
        cur = 0;
      } else throw new Error('word ' + w);
    }
    return all + cur;
  };
})();
const decWords = (s) => {
  const m = /^(?:(.+) and )?(.+) (tenth|hundredth|thousandth)s?$/.exec(s),
    d = { tenth: 10, hundredth: 100, thousandth: 1000 }[m[3]];
  return (m[1] ? words(m[1]) : 0) + words(m[2]) / d;
};
const pts = (b) => b.pts || [];
const PER = {
  cm_mm: 10,
  dm_cm: 10,
  m_dm: 10,
  m_cm: 100,
  km_m: 1000,
  kg_g: 1000,
  L_mL: 1000,
  m_mm: 1000,
  ft_in: 12,
  yd_ft: 3,
  gallons_quarts: 4,
  quarts_pints: 2,
  quarts_cups: 4,
  pints_cups: 2,
  lb_oz: 16,
  mi_ft: 5280,
  days_hours: 24,
  hours_minutes: 60,
  minutes_seconds: 60,
  weeks_days: 7,
  tons_lb: 2000,
  cups_oz: 8,
  years_months: 12,
};
const per = (a, b) => {
  const k = (x) => x.replace(/^(gallon|quart|pint|cup|day|hour|minute|second|week|year|month|ton)$/, '$1s');
  const u = k(a),
    w = k(b);
  return PER[`${u}_${w}`] ? [PER[`${u}_${w}`], 1] : PER[`${w}_${u}`] ? [1, PER[`${w}_${u}`]] : null;
};
const area = (b) => {
  if (b.rects) {
    const on = new Set();
    for (const [x, y, w, h] of b.rects) for (let i = x; i < x + w; i++) for (let j = y; j < y + h; j++) on.add(i + ',' + j);
    return on.size;
  }
  return b.r * b.c;
};
const sideCount = {
  triangle: 3,
  right_triangle: 3,
  tall_triangle: 3,
  odd_triangle: 3,
  square: 4,
  rectangle: 4,
  rhombus: 4,
  trapezoid: 4,
  parallelogram: 4,
  kite: 4,
  quad: 4,
  pentagon: 5,
  hexagon: 6,
  octagon: 8,
  circle: 0,
  oval: 0,
};
const COIN = { p: 1, c2: 2, n: 5, d: 10, q: 20, h: 50, b1: 100, b2: 200, b5: 500, b10: 1000, b20: 2000, b50: 5000, b100: 10000 },
  coinSum = (b) => Object.keys(COIN).reduce((a, k) => a + (b[k] || 0) * COIN[k], 0);

// The answer worked out again, for makers whose question is not a plain number sentence. undefined means: nobody could check this one.
const O = {
  count_things: (p) => p.b.sets[0].n,
  count_touch: (p) => ({ count: p.b.sets[0].n }),
  count_out: (p) => ({ n: nums(p.ask)[0] }),
  write_frame: (p) => p.b.n,
  sort_count: (p) => {
    const w = spoken(p.ask).replace(/^How many |\?$/g, '');
    return p.b.sets.find((s) => w.startsWith(s.t.slice(0, 3))).n;
  },
  count_next: (p) => {
    const l = p.ask.split(', ').map((v) => (v === '?' ? null : +v.replace(/,/g, ''))),
      i = l.indexOf(null),
      k = l.findIndex((v, j) => v !== null && l[j + 1] != null),
      d = l[k + 1] - l[k];
    return l[k] + d * (i - k);
  },
  one_more: (p) => {
    const [a, b] = nums(p.ask);
    return / more /.test(p.ask) ? b + a : b - a;
  },
  chart_find: (p) => p.b.hide[0],
  hear_num: (p) => words(p.say.replace(/^Type the number |\.$/g, '')),
  chart_mark: (p) => {
    const k = nums(p.ask)[0],
      l = [];
    for (let v = k; v <= p.b.to; v += k) l.push(v);
    return { mark: l };
  },
  skip_count: (p) => {
    const k = nums(p.ask)[0],
      r = p.b.rows[0],
      i = r.findIndex((v) => v !== null);
    return {
      fill: r
        .map((v, j) => [v, r[i] + (j - i) * k])
        .filter((q) => q[0] === null)
        .map((q) => q[1]),
    };
  },
  compare_groups: (p) => {
    const [a, b] = p.b.sets;
    if (/same number/.test(p.ask)) return a.n === b.n ? 'yes' : 'no';
    const w = a.n > b.n === /more/.test(p.ask) ? 0 : 1,
      m = /The (\w+), or the (\w+)\?/.exec(p.say);
    return m[w + 1];
  },
  compare_nums: (p) => (/bigg/.test(p.ask) ? Math.max : Math.min)(...p.opts.map((o) => o.v)),
  compare_sign: (p) => {
    const [a, , b] = p.b.t.split(' '),
      c = cmp(num(a), num(b));
    return { fill: [c < 0 ? '<' : c > 0 ? '>' : '='] };
  },
  compare_blocks: (p) => {
    const [a, b] = p.b.rows;
    return { sign: a < b ? '<' : a > b ? '>' : '=' };
  },
  order_nums: (p) => ({ order: p.b.list.slice().sort((a, b) => cmp(num(a), num(b))) }),
  odd_even: (p) => ('02468'.includes(String(nums(p.ask)[0]).at(-1)) ? 'even' : 'odd'),
  sort_nums: (p) => {
    const [x] = p.b.bins,
      t = nums(x)[0],
      f =
        x === 'odd'
          ? (v) => v % 2
          : /less/.test(x)
            ? (v) => v < t
            : /prime/.test(x)
              ? (v) => v > 1 && ![2, 3, 5, 7].some((d) => d < v && v % d === 0)
              : (v) => t % v === 0;
    return { bins: Object.fromEntries(p.b.bins.map((b, i) => [b, p.b.list.filter((v) => !!f(+v) === !i).sort()])) };
  },
  line_find: (p) => ({ at: n1(num(/pin on (.+)\.$/.exec(p.ask)[1])) }),
  line_read: (p) => {
    const m = p.b.marks[0];
    return typeof m === 'object' ? m.v : m;
  },
  how_far: (p) => {
    const [a, b] = nums(p.ask);
    return b - a;
  },
  teen_build: (p) => (/\?$/.test(p.ask) && p.b?.k === 'blocks' ? 10 * p.b.t + p.b.o : undefined),
  tens_ones: (p) => {
    if (p.mode === 'fill') {
      const n = nums(p.ask)[0];
      return { fill: (n > 99 ? [Math.floor(n / 100)] : []).concat(Math.floor(n / 10) % 10, n % 10) };
    }
    if (p.b) return p.b.n;
    if (/^How many tens/.test(p.ask)) return nums(p.ask)[0] / 10;
    let t = 0;
    for (const [, v, w] of p.ask.matchAll(/(\d+) (hundred|ten|one)s?/g)) t += v * { hundred: 100, ten: 10, one: 1 }[w];
    return t;
  },
  build_num: (p) => {
    const n = nums(p.ask)[0];
    return { ...(n > 99 ? { h: Math.floor(n / 100) } : {}), t: Math.floor(n / 10) % 10, o: n % 10 };
  },
  dec_build: (p) => {
    const c = Math.round(nums(p.ask)[0] * 100);
    return { h: Math.floor(c / 100), t: Math.floor(c / 10) % 10, o: c % 10 };
  },
  digit_value: (p) => {
    const [, s, d] = /In ([\d,.]+), how much is the (\d) worth/.exec(p.ask),
      t = s.replace(/,/g, ''),
      i = t.indexOf(d),
      dot = t.indexOf('.') < 0 ? t.length : t.indexOf('.');
    return d * 10 ** (i < dot ? dot - i - 1 : dot - i);
  },
  ten_times: (p) => {
    const v = nums(p.ask);
    return /1\/10/.test(p.ask) ? v.at(-1) / 10 : v[0] / v[1];
  },
  num_words: (p) => (/ths?$/.test(p.ask) ? decWords(p.ask) : words(p.ask)),
  make_digits: (p) => {
    const l = [];
    const go = (pre, left) =>
      left.length
        ? left.forEach((d, i) =>
            go(
              pre + d,
              left.filter((_, j) => j !== i),
            ),
          )
        : l.push(+pre);
    go('', p.b.tray);
    return { n: (/biggest/.test(p.ask) ? Math.max : Math.min)(...l) };
  },
  round_num: (p) => {
    const to = {
        ten: 10,
        hundred: 100,
        thousand: 1000,
        'ten thousand': 1e4,
        'hundred thousand': 1e5,
        'whole number': 1,
        tenth: 0.1,
        hundredth: 0.01,
      }[/nearest ([a-z ]+)[.?]$/.exec(p.ask)[1]],
      x = num(/([\d,]+(?:\.\d+)?)/.exec(p.ask)[1]),
      k = to < 1 ? Q(1n, BigInt(Math.round(1 / to))) : Q(BigInt(to)),
      h = add(div(x, k), Q(1n, 2n));
    return n1(mul(Q(h[0] / h[1]), k));
  },
  round_back: (p) => {
    if (p.mode === 'sort') {
      const [a, b] = p.b.bins.map((v) => +v.replace(/,/g, ''));
      return {
        bins: Object.fromEntries(
          p.b.bins.map((n, i) => [
            n,
            p.b.list
              .filter((v) => {
                const x = +v.replace(/,/g, '');
                return x - a >= b - x === !!i;
              })
              .sort(),
          ]),
        ),
      };
    }
    const c = +/rounds to ([\d,]+)/.exec(p.ask)[1].replace(/,/g, ''),
      to = { ten: 10, hundred: 100, thousand: 1000 }[/nearest (\w+)/.exec(p.ask)[1]],
      all = [];
    for (let v = c - to; v <= c + to; v++) if (Math.floor((v + to / 2) / to) * to === c) all.push(v);
    return /smallest/.test(p.ask) ? Math.min(...all) : Math.max(...all);
  },
  estimate: (p) => {
    const m = /much is (.+)\?/.exec(p.ask)[1],
      real = n1(calc(m));
    return p.opts.map((o) => o.v).sort((a, b) => Math.abs(a - real) - Math.abs(b - real))[0];
  },
  estimate_frac: (p) => {
    if (/Could/.test(p.ask)) {
      const [l, r] = /says (.+)\. Could/.exec(p.ask)[1].split(' = ');
      return eqQ(calc(l), num(r)) ? 'yes' : 'no';
    }
    const real = n1(calc(/much is (.+)\?/.exec(p.ask)[1]));
    return p.opts.map((o) => o.v).sort((a, b) => Math.abs(n1(num(a)) - real) - Math.abs(n1(num(b)) - real))[0];
  },
  bond_missing: (p) => {
    const [a, b] = nums(p.ask);
    return a - b;
  },
  split_num: (p) => {
    const n = p.b.whole,
      k = nums(p.ask)[0];
    return { parts: [n - k, k] };
  },
  eq_true: (p) => (sentence(p.ask) ? 'true' : 'false'),
  balance_it: (p) => {
    const L = total(p.b.left),
      g = L - total(p.b.right);
    return p.b.tray.includes(1) && g > 0 ? { even: true } : undefined;
  },
  // these four are typed, and the picture beside them must show the same numbers
  add_trade: (p) => {
    const [a, b] = nums(p.ask);
    return p.b.t * 10 + p.b.o === a + b && p.b.o > 9 ? a + b : undefined;
  },
  sub_feed: (p) => {
    const [a, b] = nums(p.ask);
    return p.b.n === a ? a - b : undefined;
  },
  hop_add: (p) => (p.b.pin === nums(p.ask)[0] ? n1(calc(p.ask.replace(' = ?', ''))) : undefined),
  fill_ten: (p) => {
    const [a, b] = nums(p.ask);
    return p.b.n === a && p.b.loose === b ? a + b : undefined;
  },
  equal_groups: (p) => (/\?$/.test(p.ask) && /×/.test(p.ask) ? undefined : (p.b.g || p.b.rows[0]) * (p.b.s || p.b.cols[0])),
  share_out: (p) => (p.b.pile % p.b.g === 0 ? { pile: 0, same: true } : undefined),
  share_fact: (p) => {
    const [n, g] = nums(p.ask);
    return n / g;
  },
  group_fact: (p) => {
    const [n, g] = nums(p.ask);
    return n / g;
  },
  array_total: (p) => p.b.r * p.b.c,
  array_build: (p) => {
    const [r, c] = nums(p.ask);
    return { r, c };
  },
  mul_area: (p) => ({ fill: p.b.rows.flatMap((r) => p.b.cols.map((c) => r * c)) }),
  factors_all: (p) => {
    const n = nums(p.ask).find((v) => p.b.lines[0].endsWith(`= ${v}`)),
      l = [];
    for (let i = 1; i * i <= n; i++) if (n % i === 0) l.push([i, n / i]);
    if (!p.b.lines[0].startsWith('1 ×') || p.b.lines.length !== l.length) return undefined;
    if (!p.b.lines.at(-1).startsWith('□')) return { fill: l.map((q) => q[1]) };
    const any = l.slice(1).reduce(
      (a, [x, y]) =>
        a.flatMap((q) =>
          x === y
            ? [[...q, x, y]]
            : [
                [...q, x, y],
                [...q, y, x],
              ],
        ),
      [[n]],
    );
    return { any: any.map((fill) => ({ fill })) };
  },
  factor_which: (p) => p.opts.map((o) => o.v).filter((v) => nums(p.ask)[0] % v === 0)[0],
  multiple_which: (p) => p.opts.map((o) => o.v).filter((v) => v % nums(p.ask)[0] === 0)[0],
  prime_which: (p) => {
    const n = nums(p.ask)[0];
    let c = 0;
    for (let i = 1; i <= n; i++) if (n % i === 0) c++;
    return c === 2 ? 'prime' : 'composite';
  },
  rule_next: (p) => {
    const v = nums(p.ask);
    if (/Every time/.test(p.ask)) return /times what/.test(p.ask) ? v[1] / v[0] : Math.abs(v[1] - v[0]);
    const l = v.slice(1),
      d = l[1] - l[0];
    return /^Times/.test(p.ask) ? l[3] * v[0] : l[3] + d;
  },
  io_table: (p) => {
    const r = p.b.rows,
      [[a, b], [c, d]] = r,
      ok = [(x) => x + b - a, (x) => (x * b) / a].filter((f) => f(c) === d);
    return ok.length === 1 || ok.every((f) => r.slice(2).every(([x]) => f(x) === ok[0](x))) ? { fill: r.slice(2).map(([x]) => ok[0](x)) } : undefined;
  },
  two_rules: (p) => {
    if (p.b.k === 'grid') {
      const [x, y] = nums(p.say);
      return { all: [0, 1, 2, 3].map((i) => `${i * x},${i * y}`).sort() };
    }
    const [x, y] = p.b.head.map((h) => nums(h)[0]);
    if (p.mode === 'num') return p.b.rows.every(([a, b]) => b * x === a * y) ? y / x : undefined;
    return { fill: p.b.rows.map((r, i) => (r[1] === null ? i * y : null)).filter((v) => v !== null) };
  },
  write_expr: (p) => {
    const v = nums(p.ask),
      t = p.ask;
    if (p.mode === 'order') {
      // every way to lay all the cards that says the words: the right value, and the part that goes first really stands together
      const o = p.ans.any.map((q) => q.order),
        [a, b, c] = v,
        f = /^Add/.test(t)
          ? [`(${a}+${b})`, c, '*']
          : /^Mult/.test(t)
            ? [`${a}*${b}`, c, '+']
            : /^Take/.test(t)
              ? [`(${b}-${a})`, c, '*']
              : [`(${b}+${c})`, a, '*'],
        turn = (q) => q.replace(/(\d+)([+*])(\d+)/, '$3$2$1'),
        want = new Set([f[0], turn(f[0])].flatMap((q) => [`${q}${f[2]}${f[1]}`, `${f[1]}${f[2]}${q}`])),
        got = o.map((q) => q.join('').replace('×', '*').replace('−', '-'));
      if (got.length !== want.size || !got.every((q) => want.has(q))) return undefined;
      return o.every((q) => [...q].sort().join() === [...p.b.list].sort().join()) ? { any: p.ans.any } : undefined;
    }
    const w = /^Add/.test(t)
      ? (v[0] + v[1]) * v[2]
      : /^Multiply/.test(t)
        ? v[0] * v[1] + v[2]
        : /^Take/.test(t)
          ? (v[1] - v[0]) * 2
          : v[0] * (v[1] + v[2]);
    const l = p.opts.filter((o) => n1(calc(o.v)) === w);
    return l.length === 1 ? l[0].v : undefined;
  },
  expr_compare: (p) => nums(p.ask)[0],
  times_as_many: (p) => {
    const v = nums(p.ask);
    return /^What is/.test(p.ask) ? v[0] * v[1] : v[0] / v[1];
  },
  letter_eq: (p) => {
    const m = /^(.+)\. What is (\w)\?$/.exec(p.ask),
      l = [];
    for (let i = 0; i <= 200; i++)
      try {
        if (sentence(m[1].replace(new RegExp(`\\b${m[2]}\\b`), String(i)))) l.push(i);
      } catch {
        /* 0 below the line */
      }
    return l.length === 1 ? l[0] : undefined;
  },
  power_exp: (p) => {
    let k = nums(p.ask)[0],
      e = 0;
    while (k > 1) {
      k /= 10;
      e++;
    }
    return e;
  },
  equal_parts: (p) => p.opts.find((o) => !o.b.uneven).v,
  // sharing stories: the words of the story, turned into numbers here
  story_shares: (p) => {
    const N = { half: 2, halves: 2, third: 3, thirds: 3, fourth: 4, fourths: 4, one: 1, two: 2, three: 3, four: 4 },
      ask = p.ask,
      cut = [...ask.matchAll(/into (halves|thirds|fourths)/g)].map((m) => N[m[1]]);
    let m = /and (\d) friends? share one/.exec(ask);
    if (m) return p.opts.find((o) => new RegExp(['', '', 'half', 'third', 'fourth'][+m[1] + 1]).test(o.v)).v;
    if ((m = /eats (one|two|three) /.exec(ask))) return p.opts.find((o) => N[o.v.split(' ')[0]] === cut[0] - N[m[1]]).v;
    if (/bigger pieces/.test(ask)) return cut[0] < cut[1] ? /^(\w+) cuts/.exec(ask)[1] : /\. (\w+) cuts/.exec(ask)[1];
    return +/has (\d) /.exec(ask)[1] * cut[0];
  },
  parts_in_whole: (p) => {
    const d = dw(/How many (\w+)/.exec(p.ask)[1]),
      w = /(\d+) wholes/.exec(p.ask);
    return d * (w ? +w[1] : 1);
  },
  part_words: (p) => {
    const d = p.b.list[0].d,
      m = /Color (?:the )?(\w+)/.exec(p.ask)[1];
    return { n: m === 'whole' || /whole thing/.test(p.ask) ? d : { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8 }[m], d };
  },
  frac_name: (p) => {
    const l = p.b.bars || p.b.list;
    return l.map((q) => Q(BigInt(q.n), BigInt(q.d))).reduce(add);
  },
  frac_shade: (p) => {
    const [n, d] = /(\d+)\/(\d+)/.exec(p.ask).slice(1).map(Number);
    return { n, d };
  },
  frac_set: (p) => {
    const w = /fraction (?:are|of .* are) (\w+)/.exec(p.ask)[1],
      s = p.b.sets,
      i = s.findIndex((q) => w.startsWith(q.t.slice(0, 3)));
    return Q(BigInt(s[i].n), BigInt(total(s.map((q) => q.n))));
  },
  frac_equiv_build: (p) => {
    const [a, b] = p.b.bars;
    return b.d % a.d === 0 || true ? { n: (a.n * b.d) / a.d, d: b.d } : undefined;
  },
  frac_simplify: (p) => {
    const f = num(/Write (\S+)/.exec(p.ask)[1]);
    return `${f[0]}/${f[1]}`;
  },
  frac_whole: (p) => {
    const m = /^How many (\w+) are in (\d+) wholes?\?/.exec(p.ask),
      one = /^Write (\d+) as/.exec(p.ask);
    return m ? { fill: [m[2] * dw(m[1])] } : one ? { fill: [+one[1]] } : undefined;
  },
  mixed_to_improper: (p) => {
    const m = /^(\d+ \d+\/\d+) is how many (\w+)\?/.exec(p.ask);
    return n1(mul(num(m[1]), Q(BigInt(dw(m[2])))));
  },
  improper_to_mixed: (p) => {
    const [n, d] = /(\d+)\/(\d+)/.exec(p.ask).slice(1).map(Number);
    return `${Math.floor(n / d)} ${n % d}/${d}`;
  },
  frac_area: (p) => {
    const [a, b] = p.ask.match(/\d+\/\d+/g);
    return mul(num(a), num(b));
  },
  frac_of: (p) => {
    const m = /^(\d+\/\d+) of (\d+)/.exec(p.ask);
    return mul(num(m[1]), num(m[2]));
  },
  frac_scale: (p) => {
    const [, a] = /Is (.+) bigger/.exec(p.ask),
      b = /than (\d+)/.exec(p.ask)[1],
      c = cmp(calc(a), num(b));
    return { 1: 'bigger', '-1': 'smaller', 0: 'the same' }[c];
  },
  frac_as_div: (p) => {
    if (/÷/.test(p.ask)) return undefined;
    const [n, g] = nums(p.ask);
    return Q(BigInt(n), BigInt(g));
  },
  dec_frac: (p) => num(/Write (\S+) as/.exec(p.ask)[1]),
  dec_blocks: (p) => p.b.n,
  dec_words: (p) => ({ fill: [['tenths', 'hundredths', 'thousandths'][p.b.t.split(' ')[0].split('.')[1].length - 1]] }),
  cut_ways: (p) => {
    const d = nums(p.ask)[0],
      old = p.b.list[1],
      l = [];
    for (let r = 1; r <= 6; r++) for (let c = 1; c <= 6; c++) if (r * c === d && !(old && old.r === r && old.c === c)) l.push({ r, c });
    return l.length > 1 ? { any: l } : l[0];
  },
  cut_pick: (p) => {
    const d = dw(/into (\w+)\./.exec(p.ask)[1]);
    return {
      on: p.b.list
        .map((q, i) => (q.how !== 'uneven' && (q.how === 'x' ? 4 : q.how === 'corner' ? 2 : q.r * q.c) === d ? i : -1))
        .filter((i) => i >= 0),
    };
  },
  measure_blocks: (p) => p.b.size,
  lay_blocks: (p) => ({ laid: p.b.size }),
  ruler_read: (p) => p.b.size,
  ruler_flag: (p) => ({ at: (p.b.from || 0) + p.b.size }),
  ruler_draw: (p) => ({ size: nums(p.ask)[0] }),
  len_diff: (p) => Math.abs(p.b.size - p.b.size2),
  order_len: (p) => ({
    order: [...p.ask.matchAll(/(\w+)'s? \w+ is (\d+)/g)].sort((a, b) => a[2] - b[2]).map((m) => p.b.list.find((t) => t.startsWith(m[1]))),
  }),
  clock_read: (p) => ({ time: p.b.h * 60 + p.b.m }),
  clock_set: (p) => {
    const [h, m] = /(\d+):(\d\d)/.exec(p.ask).slice(1).map(Number);
    return { h, m };
  },
  time_words: (p) => {
    const h = nums(p.ask)[0],
      t = p.ask;
    return { time: /^Half/.test(t) ? h * 60 + 30 : /^Quarter past/.test(t) ? h * 60 + 15 : /^Quarter to/.test(t) ? h * 60 - 15 : h * 60 };
  },
  time_later: (p) => later(p),
  story_time: (p) => later(p),
  time_between: (p) => {
    const [a, b] = p.ask.match(/\d+:\d\d/g).map(tim);
    return (b - a + 720) % 720;
  },
  coin_name: (p) => coinSum(p.b),
  money_count: (p) => (p.type === 'money' ? { cents: coinSum(p.b) } : coinSum(p.b)),
  money_make: (p) => {
    const m = /(\d+)¢|[€$](\d+)\.(\d\d)/.exec(p.ask),
      c = m[1] ? +m[1] : m[2] * 100 + +m[3];
    return { cents: c, ...(/fewest/.test(p.ask) ? { count: least(c, p.b.tray) } : {}) };
  },
  money_fewest: (p) => O.money_make(p),
  pay_price: (p) => {
    const c = /(\d+)¢/.exec(p.ask)?.[1],
      d = money(p.ask)[0];
    return least(c ? +c : d, p.b.tray) < 99 ? { cents: c ? +c : d } : undefined;
  },
  money_change: (p) => {
    const c = /costs (\d+)¢/.exec(p.ask);
    if (c) return 100 - c[1];
    const [a, b] = money(p.ask);
    return { cents: b - a };
  },
  jug_read: (p) => p.b.list[0].at,
  jug_pour: (p) => ({ at: [nums(p.ask)[0]] }),
  jug_math: (p) => (/both/.test(p.ask) ? p.b.list[0].at + p.b.list[1].at : p.b.list[0].at - p.b.list[1].at),
  scale_read: (p) => p.b.at,
  scale_set: (p) => ({ at: nums(p.ask)[0] }),
  convert: (p) => {
    const m = /^([\d,.]+) ([a-zA-Z ]+) = \? ([a-zA-Z ]+)$/.exec(p.ask),
      k = per(m[2], m[3]);
    return k && (+m[1].replace(/,/g, '') * k[0]) / k[1];
  },
  convert_table: (p) => {
    const [a, b] = p.b.head,
      k = per(a, b);
    return k && { fill: p.b.rows.filter((r) => r[1] === null).map((r) => (r[0] * k[0]) / k[1]) };
  },
  area_count: (p) => area(p.b),
  area_rect: (p) => {
    const v = p.b.r ? [p.b.r, p.b.c] : nums(p.b.list?.[0]?.t || p.say);
    return v[0] * v[1];
  },
  area_build: (p) => ({ total: nums(p.ask)[0] }),
  area_ell: (p) => area(p.b),
  perimeter: (p) => (p.b.k === 'poly' ? total(p.b.sides) : p.b.r ? 2 * (p.b.r + p.b.c) : 2 * total(nums(p.b.list[0].t).slice(0, 2))),
  side_missing: (p) => {
    const [a, s] = nums(p.ask);
    return /area/.test(p.ask) ? a / s : a / 2 - s;
  },
  area_split: (p) => {
    const [r, c] = nums(p.ask.split(': ')[1]);
    const l = p.b.lines;
    const f = l.map((t) => n1(calc(t.split('=')[0])));
    return f[0] + f[1] === r * c ? { fill: p.ans.fill.length === 3 ? [f[0], f[1], r * c] : f } : undefined;
  },
  fence_twin: (p) => {
    const [a, b] = nums(p.ask),
      l = [],
      ar = /as many squares/.test(p.ask),
      v = (r, c) => (ar ? r * c : r + c);
    for (let r = 1; r <= 12; r++) for (let c = 1; c <= 12; c++) if (v(r, c) === v(a, b) && Math.min(r, c) !== Math.min(a, b)) l.push({ r, c });
    return l.length > 1 ? { any: l } : l[0];
  },
  fence_gap: (p) => {
    const [a, b, c, d, e] = nums(p.ask);
    return /both have/.test(p.ask)
      ? a * b === c * d && a * b === e
        ? 2 * (a + b) - 2 * (c + d)
        : undefined
      : 2 * (a + b) === e && 2 * (c + d) === e
        ? c * d - a * b
        : undefined;
  },
  volume_count: (p) => p.b.l * p.b.w * p.b.h,
  volume_box: (p) => p.b.l * p.b.w * p.b.h,
  volume_build: (p) => ({ vol: nums(p.ask)[0] }),
  volume_two: (p) => p.b.l * p.b.w * p.b.h + p.b.add.l * p.b.add.w * p.b.add.h,
  volume_missing: (p) => {
    const [v, l, w] = nums(p.ask);
    return v / l / w;
  },
  angle_read: (p) => p.b.deg,
  angle_set: (p) => ({ deg: nums(p.ask)[0] }),
  angle_kind: (p) => (p.b.deg === 90 ? 'right' : p.b.deg < 90 ? 'acute' : 'obtuse'),
  angle_missing: (p) => {
    const [w, x] = nums(p.ask);
    return w - x;
  },
  angle_turn: (p) => {
    const w = {
        'one half': 2,
        'a half': 2,
        'one third': 3,
        'one fourth': 4,
        'a quarter': 4,
        'one sixth': 6,
        'one eighth': 8,
        'one tenth': 10,
        'one twelfth': 12,
        'one fifth': 5,
      },
      m = Object.keys(w).find((k) => p.ask.includes(k));
    if (m) return 360 / w[m];
    const f = /(\d+)\/(\d+)/.exec(spoken('') || p.ask) || /(\w+) (\w+)s of a turn/.exec(p.ask);
    if (/three quarter/.test(p.ask)) return 270;
    if (/full turn|whole turn|all the way/.test(p.ask)) return 360;
    return f ? (360 * ({ two: 2, three: 3, five: 5 }[f[1]] || +f[1])) / (dw(f[2]) || +f[2]) : undefined;
  },
  graph_read: (p) => {
    const g = p.b,
      at = (w) => g.vals[g.cats.indexOf(w)],
      two = /do (\w+) and (\w+) have together than (\w+)\?/.exec(p.ask),
      team = /^(\w+) and (\w+) team up\..* as (\w+)\?/.exec(p.ask);
    if (two) return at(two[1]) + at(two[2]) - at(two[3]);
    if (team) return at(team[3]) - at(team[1]) - at(team[2]);
    const m = /for (\w+)(?: than (\w+))?\?/.exec(p.ask);
    if (p.mode === 'pick') return g.cats[g.vals.indexOf((/most/.test(p.ask) ? Math.max : Math.min)(...g.vals))];
    return !m ? total(g.vals) : m[2] ? Math.abs(at(m[1]) - at(m[2])) : at(m[1]);
  },
  graph_make: (p) => ({ vals: nums(p.ask) }),
  plot_make: (p) => ({
    pts: p.ask
      .split(': ')[1]
      .split(', ')
      .map((t) => n1(num(t)))
      .sort((a, b) => a - b),
  }),
  plot_read: (p) => {
    const v = pts(p.b),
      m = /(\d+(?: \d+\/\d+)?|\d+\/\d+) (?:cm|inch)/.exec(p.ask),
      k = m && n1(num(m[1])),
      c = (f) => v.filter(f).length;
    if (/were measured/.test(p.ask)) return v.length;
    if (/longer than/.test(p.ask)) return c((x) => x > k + 1e-6);
    if (/shorter than/.test(p.ask)) return c((x) => x < k - 1e-6);
    if (m) return c((x) => Math.abs(x - k) < 1e-6);
    return /tallest stack/.test(p.ask) ? Math.max(...v.map((k) => c((x) => x === k))) : undefined;
  },
  plot_total: (p) => {
    const v = pts(p.b);
    if (/longest/.test(p.ask)) return Math.max(...v) - Math.min(...v);
    const k = n1(num(/the (\d+(?: \d+\/\d+)?|\d+\/\d+) (?:cm|inch)/.exec(p.ask)[1]));
    return v.filter((x) => Math.abs(x - k) < 1e-6).length * k;
  },
  plot_share: (p) => (p.b.k === 'jugs' ? total(p.b.list.map((j) => j.at)) / p.b.list.length : total(pts(p.b)) / pts(p.b).length),
  partition: (p) => p.b.r * p.b.c,
  shape_sides: (p) => sideCount[p.b.list[0].s],
  solid_faces: (p) => {
    const m = /flat faces|faces/.test(p.ask)
      ? { cube: 6, box: 6, cylinder: 2, cone: 1, sphere: 0, pyramid: 5 }
      : { cube: 8, box: 8, cylinder: 0, cone: 0, sphere: 0, pyramid: 5 };
    return m[p.b.list[0].s];
  },
  right_angles: (p) => ({ ell: 5, square: 4, rectangle: 4, right_triangle: 1 })[p.b.list[0].s] ?? 0,
  sym_count: (p) =>
    ({
      triangle: 3,
      tall_triangle: 1,
      square: 4,
      rectangle: 2,
      rhombus: 2,
      trapezoid: 1,
      kite: 1,
      pentagon: 5,
      hexagon: 6,
      octagon: 8,
      arrow: 1,
      heart: 1,
      semicircle: 1,
    })[p.b.list[0].s] ?? 0,
  grid_put: (p) => {
    const m = /\((\d+), (\d+)\)/.exec(p.ask);
    return { x: +m[1], y: +m[2] };
  },
  grid_read: (p) => ({ fill: [pts(p.b).at(-1).x, pts(p.b).at(-1).y] }),
  grid_story: (p) => {
    const x = nums(p.ask)[0];
    return pts(p.b).find((q) => q.x === x)?.y;
  },
  where_put: (p) => ({
    rel: { above: 'above', below: 'below', 'next to': 'beside', in: 'in', on: 'on', behind: 'behind', 'in front of': 'front' }[
      /Put the \w+ (.+) the box/.exec(p.ask)[1]
    ],
  }),
  flat_solid: (p) => {
    const so = ['cube', 'box', 'sphere', 'cylinder', 'cone', 'pyramid', 'prism'],
      i = p.b.bins.findIndex((b) => /solid/.test(b));
    return { put: p.b.list.map((q) => (so.includes(q.s) ? i : 1 - i)) };
  },
  // sorting and matching
  sort_things: (p) => ({ put: p.b.list.map((q) => p.b.bins.findIndex((b) => (b.c ? q.c === b.c : b.size ? q.size === b.size : q.t === b.t))) }),
  bins_count: (p) => {
    const n = p.b.bins.map((_, i) => p.b.put.filter((v) => v === i).length);
    if (/all the bins/.test(p.ask)) return p.b.list.length;
    const at = (t) => p.b.bins.findIndex((b) => t.startsWith(b.n));
    const m = /more (.+) than (.+)\?/.exec(p.ask);
    return m ? n[at(m[1])] - n[at(m[2])] : n[at(p.ask.replace('How many ', ''))];
  },
  odd_one: (p) => {
    const k = p.b.list.map((q) => JSON.stringify(q)),
      i = k.findIndex((v) => k.filter((w) => w === v).length === 1);
    return { on: [i] };
  },
  make_same: (p) => ({ b: p.b.a.n }),
  match_more: (p) => Math.abs(p.b.a.n - p.b.b.n),
  quick_look: (p) => total(p.b.parts),
  mirror_half: (p) => (p.b.cells.every(([x]) => x < p.b.w) ? { sym: true } : undefined),
  pick_op: (p) => {
    const s = p.ask;
    const t =
      /gobbles|fall off|fall out|finds \d+ of them|gives \d+ to|go POP|fly away|It eats|go out\.|get off|loses|sneaks|has read|knocks off|get lost|How many (more|fewer) /.test(
        s,
      )
        ? '−'
        : /share|the same (in each|for each|number|every)|evenly|How many (bags|boats|boxes|plates|monsters (get|burped|are|helped)|rides can|nights|hens)|all laid the same|How many gems is one/.test(
              s,
            )
          ? '÷'
          : / each |[Ee]ach bag|every boat|in each\.|times each|each\.|every night|Every monster has|takes \d+ rides/.test(s)
            ? '×'
            : '+';
    return { fill: [t] };
  },
  // stories
  story_compare: (p) => compareStory(p, nums(noExtra(p))),
  story_two: (p) => (/ \d+ more than /.test(p.ask) ? nums(noExtra(p))[0] * 2 + nums(noExtra(p))[1] : twoStep(p, nums(noExtra(p)))),
  story_groups: (p) => groupStory(p, nums(noExtra(p))),
  story_array: (p) => arrayStory(p, nums(noExtra(p))),
  story_multi: (p) => multiStory(p, nums(noExtra(p))),
  story_left: (p) => leftStory(p, nums(p.ask)),
  story_times: (p) => {
    const [a, b] = nums(p.ask);
    return /is \d+ times as/.test(p.ask) && !/That is/.test(p.ask) ? a * b : Math.max(a, b) / Math.min(a, b);
  },
  story_ten_more: (p) => {
    const v = nums(p.ask),
      t = p.ask,
      n = v[0],
      by = v[1] ?? 1;
    return /loses|falls off|down|drops|gives (\w+) a|gives a|costs|gulps|takes 10|eats/.test(t) && !/gives \w+ a bag with/.test(t) ? n - by : n + by;
  },
  story_place: (p) => {
    if (/Ten fit in a bag/.test(p.ask)) return nums(p.ask)[0] / 10;
    let t = 0;
    for (const m of p.ask.matchAll(/(\d+) (?:box(?:es)?|bags?) of (\d+)|(\d+) loose/g)) t += m[3] ? +m[3] : m[1] * m[2];
    return t;
  },
  story_many: (p) => total(nums(noExtra(p)).slice(-(p.args.n || 3))),
  story_round: (p) => O.round_num({ ...p, ask: `Round ${/[\d,.]*\d/.exec(p.ask)[0]} to the nearest ${/nearest ([a-z ]+)\?/.exec(p.ask)[1]}.` }),
  story_ten_times: (p) => {
    const t = p.ask,
      k = /(\d[\d,]*) times/.exec(t),
      f = /1\/(\d+)/.exec(t),
      s = +/\d[\d,.]*\d|\d/.exec(t)[0].replace(/,/g, '');
    return n1(k ? mul(num(String(s)), num(k[1])) : div(num(String(s)), num(f[1])));
  },
  story_length: (p) => {
    const [a, b] = nums(noExtra(p));
    return /one long line|digs a tunnel/.test(p.ask) ? a + b : Math.abs(a - b);
  },
  story_money: (p) => {
    const t = p.ask;
    if (p.type === 'money') {
      const [a, b] = money(t);
      return { cents: /pays with/.test(t) ? b - a : a + b };
    }
    const v = nums(t);
    return /buys|together/.test(t) ? v[0] + v[1] : Math.abs(v[0] - v[1]);
  },
  story_measure: (p) => {
    const [a, b] = nums(p.ask),
      t = p.ask;
    return /holds/.test(t) ? a * b : /pours|share/.test(t) ? Math.max(a, b) / Math.min(a, b) : /gets \d+|and then/.test(t) ? a + b : a - b;
  },
  story_area: (p) => {
    const [a, b, c, d] = nums(p.ask);
    if (d) return a * b + c * d;
    return /square (?:meters|feet)|How many tiles/.test(p.ask) ? a * b : 2 * (a + b);
  },
  story_pairs: (p) => {
    const n = nums(p.ask)[0];
    return /no partner/.test(p.ask) ? n % 2 : n / 2;
  },
  story_sticks: (p) =>
    nums(p.ask).at(-1) * sideCount[Object.keys(sideCount).find((s) => p.ask.includes(' ' + s) && p.ask.includes(`${nums(p.ask).at(-1)} ${s}`))],
  story_factors: (p) => {
    const v = nums(p.ask),
      f = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
    if (/together again|happen again/.test(p.ask)) {
      let t = Math.max(v[0], v[1]);
      while (t % v[0] || t % v[1]) t++;
      return t;
    }
    if (p.mode === 'pick') {
      const l = p.opts.filter((o) => v[0] % o.v === 0);
      return l.length === 1 ? l[0].v : undefined;
    }
    return f(v[0]).length;
  },
  story_rule: (p) => {
    let [s, d, w] = nums(p.ask);
    while (w--) s = /times as many/.test(p.ask) ? s * d : s + d;
    return s;
  },
  story_hops: (p) => {
    const t = p.ask,
      each = /5 fingers|5 cents|5 times on/.test(t) ? 5 : /10 cents|10 toes|10 stickers/.test(t) ? 10 : 100;
    return each * nums(t).find((v) => v !== each || nums(t).filter((q) => q === each).length > 1);
  },
  // pieces of pizzas, crumbs of a cake, and two trips on the line: read from the words only
  story_pieces: (p) => {
    const d = +/into (\d+) equal/.exec(p.ask)[1],
      N = +(/(?:eats|are) (\d+) slices/.exec(p.ask)?.[1] || 0),
      m = /eats (\d+) (\d+)\/(\d+)/.exec(p.ask);
    if (m) return +m[1] * +m[3] + +m[2];
    if (/left over/.test(p.ask)) return N % d;
    return /How many whole/.test(p.ask) ? Math.floor(N / d) : Q(BigInt(N), BigInt(d));
  },
  story_crumbs: (p) => {
    const [E, n] = (p.ask.match(/\d[\d,.]*\d|\d/g) || []).map((v) => +v.replace(/,/g, ''));
    if (/How many/.test(p.ask)) return Math.round(E * n);
    return Q(BigInt(/ left\?/.test(p.ask) ? E - n : n), BigInt(E));
  },
  hop_two: (p) => {
    const [x, y, z] = nums(p.ask),
      [s, t] = [...p.ask.matchAll(/hops (forward|back)/g)].map((m) => (m[1] === 'forward' ? 1 : -1));
    return p.b.pin === x ? x + s * y + t * z : undefined;
  },
  story_who: (p) => {
    if (p.args.dec) {
      const names = p.opts.map((o) => o.v),
        v = p.ask.match(/\d+(?:\.\d+)?/g).map(Number),
        at = v.indexOf(/farthest|heaviest/.test(p.ask) ? Math.max(...v) : Math.min(...v)),
        said = [...p.ask.matchAll(new RegExp(`\\b(${names.join('|')})\\b`, 'g'))].map((m) => m[1]);
      return v.length === 3 ? said[at] : undefined;
    }
    const l = [...p.ask.matchAll(/(\w+) (?:has|jumped) ([\d,]+)/g)].map((m) => [m[1], +m[2].replace(/,/g, '')]).sort((a, b) => a[1] - b[1]);
    return l.length === 3 ? (/most/.test(p.ask.split('. ').at(-1)) ? l[2][0] : l[0][0]) : undefined;
  },
  shape_repeat: (p) => {
    const l = p.b.list.map((q) => q.s),
      n = nums(p.ask).at(-1);
    let L = 1;
    while (!l.every((s, i) => s === l[i % L])) L++;
    const at = (i) => l[(i - 1) % L];
    if (p.mode === 'pick') return at(n);
    const w = /How many (\w+?)s are/.exec(p.ask)[1];
    return Array.from({ length: n }, (_, i) => at(i + 1)).filter((s) => s === w).length;
  },
  // counts the squares of the three drawn shapes and lets the jumps go on
  shape_grow: (p) => {
    const cells = new Set();
    for (const [x, y, w, h] of p.b.rects) for (let i = x; i < x + w; i++) for (let j = y; j < y + h; j++) cells.add(i + ',' + j);
    const cols = [...cells].map((c) => +c.split(',')[0]),
      near = (x) => p.b.tags.map((t, i) => [Math.abs(t[0] - x - 0.5), i]).sort((a, b) => a[0] - b[0])[0][1],
      c = [0, 1, 2].map((i) => cols.filter((x) => near(x) === i).length),
      n = nums(p.ask).at(-1),
      d = c[1] - c[0],
      dd = c[2] - 2 * c[1] + c[0];
    return c[0] + (n - 1) * d + ((n - 1) * (n - 2) * dd) / 2;
  },
  rule_hidden: (p) => {
    const [s, d] = nums(p.ask),
      l = Array.from({ length: 60 }, (_, i) => s + i * d),
      T = {
        'all even': (v) => v % 2 === 0,
        'all odd': (v) => v % 2 === 1,
        'between odd and even': (v, i) => !i || v % 2 !== l[i - 1] % 2,
        'end in 0 or 5': (v) => /[05]$/.test(v),
        'the 3 times': (v) => v % 3 === 0,
        'the 4 times': (v) => v % 4 === 0,
      },
      ok = p.opts.filter((o) => l.every(Object.entries(T).find(([k]) => o.v.includes(k))[1]));
    return ok.length === 1 ? ok[0].v : undefined;
  },
  story_steps: (p) => {
    const v = nums(noExtra(p)),
      t = p.ask;
    if (/gems in each/.test(t)) return v[0] * v[1] + v[2] - v[3];
    if (/pirates each/.test(t)) return v[0] * v[1] + v[2] - v[3];
    if (/trays/.test(t)) return (v[0] * v[1] - v[2]) / v[3];
    if (/baskets/.test(t)) return (v[0] + v[1]) / v[2] - v[3];
    if (/Grandpa/.test(t)) return v[0] * v[1] + v[2] - v[3];
    if (/A book has/.test(t)) return v[0] - v[1] * v[2] - v[3];
    return undefined;
  },
  story_units: (p) => {
    const t = noExtra(p),
      Q2 = [
        ...t.matchAll(
          /(\d[\d,]*) (feet|foot|inch|inches|yards|gallons|quarts?|pints?|pounds|ounces?|cups?|liters|milliliters|kilograms|grams|kilometers|meters|decimeters|centimeters|millimeters|euros?|cents?|hours|minutes?|weeks|days?)/g,
        ),
      ].map((m) => [+m[1].replace(/,/g, ''), m[2]]),
      SMALL = {
        feet: 12,
        yards: 36,
        gallons: 16,
        quarts: 4,
        pints: 2,
        cups: 1,
        pounds: 16,
        ounces: 1,
        liters: 1000,
        milliliters: 1,
        kilograms: 1000,
        grams: 1,
        euros: 100,
        cents: 1,
      },
      LEN = { kilometers: 1000000, meters: 1000, decimeters: 100, centimeters: 10, millimeters: 1, hours: 60, minutes: 1, weeks: 7, days: 1 },
      s = ([n, u]) => {
        const k = u === 'inch' ? 'inches' : /^f[eo]+t$/.test(u) ? 'feet' : /s$/.test(u) ? u : u + 's';
        return n * (k === 'inches' ? 1 : (SMALL[k] ?? LEN[k]));
      };
    if (Q2.length !== 2) return undefined;
    const [x, y] = Q2.map(s),
      [B, S] = [Math.max(x, y), Math.min(x, y)],
      end = t.split(/[.?] /).at(-1),
      u = /How many (inches|pints|ounces|grams|milliliters|millimeters|centimeters|decimeters|cents|minutes|days)/.exec(end)?.[1],
      back = u ? { inches: 1, pints: 2, ounces: 1, grams: 1, milliliters: 1, millimeters: 1, centimeters: 10, decimeters: 100, cents: 1, minutes: 1, days: 1 }[u] : 0;
    if (!u) return B / S;
    return (/ is that| in all/.test(end) ? x + y : B - S) / back;
  },
  story_divide: (p) => {
    const v = nums(noExtra(p)),
      [n, d] = [Math.max(...v), Math.min(...v)];
    if (/nobody stays behind|must come/.test(p.ask)) return Math.ceil(n / d);
    if (/do not fit/.test(p.ask)) return n % d;
    return /whole necklaces/.test(p.ask) ? Math.floor(n / d) : n / d;
  },
  story_volume: (p) => nums(p.ask).reduce((a, b) => a * b, 1),
  story_frac: (p) => {
    const [a, b] = p.ask.match(/\d+\/\d+/g).map(num);
    return / another /.test(p.ask) ? add(a, b) : sub(a, b);
  },
  story_frac_mul: (p) => {
    const f = p.ask.match(/\d+\/\d+/g).map(num);
    if (f.length > 1) return mul(f[0], f[1]);
    const k = nums(p.ask.replace(/\d+\/\d+/g, ''))[0];
    return mul(f[0], Q(BigInt(k)));
  },
  story_frac_div: (p) => {
    const f = num(/1\/\d+/.exec(p.ask)[0]),
      k = Q(BigInt(nums(p.ask.replace(/\d+\/\d+/g, ''))[0]));
    return /How many (birds|bows|monsters|slime balls)/.test(p.ask) ? div(k, f) : div(f, k);
  },
  story_dec: (p) => {
    const v = p.ask.match(/\d+(?:\.\d+)?/g).map(num),
      t = p.ask;
    return /more meters|grows|more liters/.test(t)
      ? add(v[0], v[1])
      : /farther|longer|are left/.test(t)
        ? sub(v[0], v[1])
        : /square meters|dollars a|every hour/.test(t)
          ? mul(v[0], v[1])
          : /cups is|pieces is|chickens is/.test(t)
            ? div(v[0], v[1])
            : /share|together/.test(t)
              ? div(v[1], v[0])
              : /cuts a/.test(t)
                ? div(v[0], v[1])
                : mul(v[0], v[1]);
  },
  story_frac_part: (p) => {
    const [d, n] = nums(noExtra(p));
    return /is left|still there|not purple|still to go|not get/.test(p.ask) ? Q(BigInt(d - n), BigInt(d)) : Q(BigInt(n), BigInt(d));
  },
  story_frac_compare: (p) => {
    const [a, b] = p.ask.match(/\d+\/\d+/g),
      w = p.ask.match(/(\w+) ate/g).map((t) => t.split(' ')[0]),
      c = cmp(num(a), num(b));
    return p.mode === 'pick' ? w[c > 0 ? 0 : 1] : { fill: [c > 0 ? '>' : '<'] };
  },
  story_frac_same: (p) => {
    const f = num(/\d+\/\d+/.exec(p.ask)[0]),
      D = +/into (\d+) pieces/.exec(p.ask)[1];
    return n1(mul(f, Q(BigInt(D))));
  },
  story_mixed: (p) => {
    const [a, b] = p.ask.match(/\d+ \d+\/\d+/g).map(num);
    return /pizzas are gone|miles is that|go in the pot/.test(p.ask) ? add(a, b) : sub(a, b);
  },
  story_mixed_mul: (p) => {
    const f = p.ask.match(/\d+ \d+\/\d+/g),
      r = p.ask.replace(/\d+ \d+\/\d+/g, ''),
      k = nums(r);
    return f.length > 1 ? mul(num(f[0]), num(f[1])) : mul(num(f[0]), Q(BigInt(k[0])));
  },
  story_angle: (p) => {
    const t = noExtra(p),
      v = nums(t);
    if (/turn|slice\?/.test(t) && !/degrees more|degree tip/.test(t)) {
      const f = /1\/(\d)/.exec(t);
      return 360 / (f ? +f[1] : v[0]);
    }
    return /degrees more|both slices/.test(t) ? v[0] + v[1] : Math.max(v[0], v[1]) - Math.min(v[0], v[1]);
  },
  story_letter: (p) => {
    const v = nums(p.ask),
      t = p.ask,
      full = /pays with/.test(t) ? [v[2], v[0], v[1]] : /The rest go on/.test(t) ? v : /on Sunday/.test(t) ? [v[1], v[2], v[0]] : v;
    const n = multiStory(p, v);
    const a = [...full, n];
    return /The rest go on/.test(t)
      ? { fill: a }
      : { any: /pays with/.test(t) ? [{ fill: a }, { fill: [a[0], a[2], a[1], a[3]] }] : [{ fill: a }, { fill: [a[1], a[0], a[2], a[3]] }] };
  },
  story_profit: (p) => {
    const t = p.ask,
      m = money(t),
      k = +/(\d+) (?:cups|mud|burp|rubber|swamp)/.exec(t.replace(/\$[\d.,]+|\d+¢/g, ''))[1];
    return { cents: /spends .* on/.test(t) ? k * m[1] - m[0] : /They all cost/.test(t) ? m[0] / k : k * m[0] + m[1] };
  },
  story_fit: (p) => {
    const a = p.ans;
    if (p.b.type === 'parts') {
      const q = a.parts || a.sorted.map((v) => (v === '?' ? v : +v)),
        k = [a.total, ...q];
      if (k.filter((v) => v === '?').length !== 1) return undefined;
      const all = q.includes('?') ? a.total - q.find((v) => v !== '?') > 0 : true;
      return all && nums(p.ask).every((v) => k.includes(v) || p.extra === v) ? a : undefined;
    }
    if (p.b.type === 'compare') {
      const [x, y] = a.rows,
        d = a.diff;
      return (x === '?' || y === '?' ? true : x - y > 0 && d === '?') && nums(p.ask).every((v) => [x, y, d].includes(v)) ? a : undefined;
    }
    const k = [a.total, a.each, a.g];
    return nums(p.ask).every((v) => k.includes(v)) && (a.total === '?' || a.total % (a.each === '?' ? a.g : a.each) === 0) ? a : undefined;
  },
};
const noExtra = (p) =>
  p.extra == null
    ? p.ask
    : p.ask
        .split(/(?<=[.?!]) /)
        .filter(
          (s) =>
            !new RegExp(
              `(is ${p.extra} years old|has ${p.extra} noses|wearing ${p.extra} (hats|bow ties)|raining for ${p.extra} days|are ${p.extra} clouds|is ${p.extra} minutes before|tail is ${p.extra} feet)`,
            ).test(s),
        )
        .join(' ');
const later = (p) => {
  const t = p.ask,
    m = t.match(/\d+:\d\d/g).map(tim);
  if (m.length === 2) return (m[1] - m[0] + 720) % 720;
  const d = (/(\d+) hours?/.exec(t)?.[1] || 0) * 60 + +(/(\d+) minutes?/.exec(t)?.[1] || 0);
  return { time: /ago/.test(t) ? m[0] - d : m[0] + d };
};
function least(c, tray) {
  const best = Array(c + 1).fill(99);
  best[0] = 0;
  for (let v = 1; v <= c; v++) for (const k of tray) if (v >= COIN[k]) best[v] = Math.min(best[v], best[v - COIN[k]] + 1);
  return best[c];
}
// Shapes, words and pictures where only a person can say what is right: checked by looking, and by the rules at the end of this file.
const BY_EYE = new Set([
  'spot',
  'explain',
  'blip',
  'longer',
  'heavier',
  'holds_more',
  'what_tool',
  'len_chain',
  'unit_size',
  'len_guess',
  'am_pm',
  'best_unit',
  'area_or_perimeter',
  'shape_name',
  'shape_pick',
  'shape_sort',
  'shape_puzzle',
  'puzzle_count',
  'where_is',
  'lines_name',
  'lines_pick',
  'sym_fold',
  'quad_family',
  'shape_riddle',
  'line_riddle',
]);

// Words that may never follow a lonely 1.
const MANY = [
  'cookies apples donuts bananas cupcakes pizzas sandwiches carrots socks buttons marbles shells gems keys rocks',
  'stars balloons crayons frogs bugs chicks bunnies whales slimes pigs cats dogs mice blocks cups inches feet',
  'yards meters liters grams pounds monsters burps groups rows boxes bags plates boats tens ones hundreds minutes',
  'hours cents dollars pieces parts squares cubes layers degrees points steps pages eyes rides nights',
]
  .join(' ')
  .replaceAll(' ', '|');
// Shape riddles: every word of the riddle is measured on the corners of the shape. Only one shape may fit.
const flatFacts = (s) => {
  const P = FLAT[s],
    n = P?.length || 0,
    v = (a, b) => [b[0] - a[0], b[1] - a[1]],
    len = (q) => Math.hypot(...q),
    E = n ? P.map((q, i) => v(q, P[(i + 1) % n])) : [];
  const deg = E.map((e, i) => {
      const f = E[(i + n - 1) % n];
      return 180 - (Math.acos((e[0] * f[0] + e[1] * f[1]) / len(e) / len(f)) * 180) / Math.PI;
    }),
    L = E.map(len),
    like = (a, b, k) => Math.abs(a - b) < k,
    same = L.every((x) => like(x, L[0], 0.06));
  let par = 0;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.abs((E[i][0] * E[j][1] - E[i][1] * E[j][0]) / L[i] / L[j]) < 0.03) par++;
  return {
    n,
    same,
    par,
    all: L.every((x, i) => L.every((y, j) => i === j || !like(x, y, 0.1))),
    sq: deg.filter((d) => like(d, 90, 2.5)).length,
    wide: deg.some((d) => d > 95),
    even: deg.every((d) => like(d, deg[0], 4)),
    folds: (FOLDS[s] || []).length,
    two: n === 4 && !same && like(L[0], L[2], 0.02) && like(L[1], L[3], 0.02),
  };
};
const CLUES = [
  [/I have (\d) sides|Count my sides: 1, 2, (\d)/, (f, m) => f.n === +(m[1] || m[2])],
  [/have (\d) corners/, (f, m) => f.n === +m[1]],
  [/one more side than a square/, (f) => f.n === 5],
  [/twice as many sides as a triangle|2 more corners than a square/, (f) => f.n === 6],
  [/one side less than a square/, (f) => f.n === 3],
  [/all (?:of )?(?:them|my sides|my 4 sides) are the same|My 4 sides are all the same|All my 4 sides are the same|4 equal sides/, (f) => f.same],
  [/not all the same/, (f) => !f.same],
  [/Two (?:are|sides are) long and two are short/, (f) => f.two],
  [/4 (?:square corners|right angles)/, (f) => f.sq === 4],
  [/No square corners|no right angles/, (f) => f.sq === 0],
  [/one right angle/, (f) => f.sq === 1],
  [/obtuse/, (f) => f.wide],
  [/all my angles are the same/, (f) => f.even],
  [/different length/, (f) => f.all],
  [/[Mm]y 4 sides|4 equal sides/, (f) => f.n === 4],
  [/2 pairs of parallel/, (f) => f.par === 2],
  [/just one pair of them is parallel|Only one pair of my sides is parallel/, (f) => f.par === 1],
  [/no parallel sides/, (f) => f.par === 0],
  [/fold me down the middle/, (f) => f.folds > 0],
  [/2 lines of symmetry/, (f) => f.folds === 2],
  [/a rhombus and a rectangle at the same time/, (f) => f.n === 4 && f.same && f.sq === 4],
  [/not a rectangle, a rhombus or a square/, (f) => f.n === 4 && f.sq < 4 && !f.same],
];
function riddle(p) {
  const c = CLUES.map(([re, f]) => [re.exec(p.ask), f]).filter((q) => q[0]);
  if (!c.length || p.args.set === 'solid') return undefined;
  return { on: p.b.list.map((q, i) => (FLAT[q.s] && c.every(([m, f]) => f(flatFacts(q.s), m)) ? i : -1)).filter((i) => i >= 0) };
}
const FEW = new Set(['coin_name', 'equal_parts']); // there are only four coins

// ---------- the sums that are plain to read ----------
function plain(p) {
  if (p.mode === 'num' && p.ask.includes('?') && p.ask.includes('=')) {
    // put the answer in and see if it is true
    const t = p.ask.replace(/^.* So /, '').replace(/^.*says /, '');
    if (!/^[-\d\s.,/?=+−×÷()[\]{}^$¢]+$/.test(t)) return null;
    return sentence(t.replace('?', String(p.ans)));
  }
  if (p.mode === 'fill' && p.b.k === 'eq') {
    const f = (p.ans.any?.[0] || p.ans).fill.slice(),
      L = (p.b.lines || [p.b.t]).map((t) => t.replace(/□/g, () => String(f.shift())));
    const R = L.map((t) => {
      const m = /^([\d,]+) ÷ (\d+) = (\d+) R (\d+)$/.exec(t);
      if (m) return +m[1].replace(/,/g, '') === m[2] * m[3] + +m[4] && +m[4] < +m[2];
      if (/[a-z]/.test(t)) return null;
      return sentence(t);
    });
    return R.includes(false) ? false : R.includes(true) ? true : null;
  }
  if (p.b?.k === 'column') {
    // read the last row (or the top row when dividing) off the finished board
    const s = p.b,
      C = columnCells(s),
      v = nums(p.ask),
      row = (k) =>
        C.cells
          .filter((c) => c.r === k && !/carry|swap/.test(c.t))
          .sort((x, y) => y.c - x.c)
          .map((c) => c.v)
          .join('');
    if (v[0] !== s.a || v[1] !== s.b) return false;
    if (s.op === '/') return +row(-1) === Math.floor(s.a / s.b) && +C.cells.at(-1).v === s.a % s.b;
    return eqQ(calc(`${s.a} ${{ '+': '+', '-': '−', x: '×' }[s.op]} ${s.b}`), Q(BigInt(row(C.sum2 || C.sum)), 10n ** BigInt(C.dec)));
  }
  return null;
}
const sameAns = (p, w) => {
  const a = p.ans;
  if (w && w.time != null) return tim(a) === ((w.time % 720) + 720) % 720;
  if (w && w.cents != null && typeof a === 'string') return cents(a) === Math.round(w.cents);
  if (Array.isArray(w)) return eqQ(num(a), w);
  if (typeof w === 'number') return typeof a === 'object' ? false : Math.abs(n1(num(a)) - w) < 1e-6;
  if (typeof w === 'string') return String(a) === w;
  if (w?.any && a?.any) return w.any.length === a.any.length && w.any.every((q) => a.any.some((z) => fits(z, q)));
  return fits(a.any ? a.any[0] : a, w);
};
// ---------- a finger that knows the answer: can the picture really be brought there? ----------
const tap = (id) => (s) => act(s, { type: 'tap', id }),
  rep = (n, f) => Array(Math.max(0, n)).fill(f);
const spot = (s, id) => draw(s).nodes.find((q) => q.k === id),
  dropOn = (id, to) => (s) => {
    const q = spot(s, to);
    return act(s, { type: 'drop', id, x: q.x, y: q.y });
  };
function moves(p) {
  const b = p.b,
    a = p.ans.any ? p.ans.any[0] : p.ans;
  if (b.k === 'bins') return b.hands === 'sort' ? a.put.map((v, i) => dropOn('i' + i, 'b' + v)) : a.on.map((i) => tap('i' + i));
  if (b.k === 'match') return a.b > b.b.n ? rep(a.b - b.b.n, tap('more')) : rep(b.b.n - a.b, tap('b0'));
  if (b.k === 'cut') return b.hands === 'pick' ? a.on.map((i) => tap('w' + i)) : [...rep(a.r - 1, tap('r+')), ...rep(a.c - 1, tap('c+'))];
  if (b.k === 'mirror') return b.cells.map(([x, y]) => tap(`q${2 * b.w - 1 - x},${y}`));
  if (b.k === 'blocks' && b.hands === 'sign') return [tap('sign:' + a.sign)];
  if (b.k === 'tens' && b.hands === 'fill') return rep(a.n - b.n, tap('c' + b.n));
  if (b.k === 'eq' && b.hands === 'tiles') return a.fill.map((v) => tap('t' + b.tiles.indexOf(v)));
  if (b.k === 'shapes' && b.hands === 'pick') return a.on.map((i) => tap('s' + i));
  if (b.k === 'coins') {
    const l = [],
      w = b.tray.slice().sort((x, y) => COIN[y] - COIN[x]);
    const go = (c, i, got) => {
      if (!c) {
        l.push(...got);
        return true;
      }
      if (i >= w.length) return false;
      for (let n = Math.min(24 - got.length, Math.floor(c / COIN[w[i]])); n >= 0; n--)
        if (go(c - n * COIN[w[i]], i + 1, [...got, ...Array(n).fill(w[i])])) return true;
      return false;
    };
    go(a.cents, 0, []);
    return a.count ? null : l.map((k) => tap('t' + k));
  }
  return null;
}
function reach(p) {
  const l = moves(p);
  if (!l) return null;
  let s = p.b;
  for (const f of l) {
    s = f(s);
    if (!s) return false;
  }
  return fits(read(s), p.ans);
}
let errs = 0,
  made = 0,
  checked = 0,
  played = 0;
const seen = {},
  blind = new Set();
const bad = (n, m, p) => {
  errs++;
  seen[n + m.slice(0, 40)] = (seen[n + m.slice(0, 40)] || 0) + 1;
  if (seen[n + m.slice(0, 40)] < 3 && errs < 60)
    console.log(`${n} ${JSON.stringify(p?.args || {})}: ${m}\n     ${p?.ask || ''} => ${JSON.stringify(p?.ans)}`);
};
const ONE = new RegExp(`(?<![\\d.,/:$×÷+−=-] ?|\\d[ ,] ?|and |by )\\b1 (?:more |red |blue |big |tiny |loose )?(${MANY})\\b(?! by)`),
  AN = /\ba (?=8\d?\b|11\b|18\b|80|[aeio][a-z]|u(?!ni|se)[a-z])(?!one\b|once\b|eu)|\ban (?=\d)(?!8|11\b|18\b)/;
const texts = (p) => [p.ask, p.say, ...p.slips.map((s) => s.say), ...p.steps.map((s) => s.say)];
const MAX_AGE = [150, 170, 210];
for (const name in GENS) {
  if (only && name !== only) continue;
  const ex = [...(GENS[name].ex.length ? GENS[name].ex : [{}]), ...Object.values(USED[name] || {})],
    keys = new Set(),
    many = Math.max(N, ex.length * 6);
  let ok = 0;
  for (let i = 0; i < many; i++) {
    const args = ex[i % ex.length];
    let p;
    try {
      p = make(name, args, rng(i * 7919 + 13));
    } catch (e) {
      bad(name, 'breaks: ' + e.message, { args });
      continue;
    }
    made++;
    keys.add(p.key);
    // is the answer right?
    let r = null;
    try {
      if (GENS[name].file !== 'Teaching Blip') {
        r = plain(p);
        if (r === null) {
          const f = O[name] || (BY_SIT[p.sit] && ((q) => BY_SIT[q.sit](q, nums(noExtra(q)))));
          const w = f && !BY_EYE.has(name) ? f(p) : undefined;
          if (w !== undefined && w !== null) {
            r = sameAns(p, w);
            if (!r)
              bad(
                name,
                `the answer should be ${typeof w === 'object' ? JSON.stringify(w, (_, v) => (typeof v === 'bigint' ? String(v) : v)) : w}`,
                p,
              );
          } else if (!BY_EYE.has(name)) bad(name, 'nobody could check this one', p);
        } else if (!r) bad(name, 'the sum is not true', p);
      }
    } catch (e) {
      bad(name, 'checker: ' + e.message, p);
    }
    if (name === 'shape_riddle') {
      const w = riddle(p);
      if (w && !sameAns(p, w)) bad(name, `these fit the riddle: ${w.on.map((i) => p.b.list[i].s)}`, p);
      else if (w) r = true;
    }
    if (r) {
      ok++;
      checked++;
    }
    // does it take its own answer, and only that?
    if (p.b?.k === 'column') {
      /* its answer is a state the board works out */
    } else if (!check(p, p.ans?.any ? p.ans.any[0] : p.ans).ok) bad(name, 'refuses its own answer', p);
    for (const s of p.slips) {
      if (p.mode !== 'pick' && p.mode !== 'explain' && s.v != null && check(p, s.v?.any ? s.v.any[0] : s.v).ok)
        bad(name, `slip ${s.why} is right`, p);
      if (!(s.why in SLIPS)) bad(name, `slip ${s.why} has no name`, p);
      if (s.b) for (const e of checkSpec(s.b)) bad(name, 'slip picture: ' + e, p);
    }
    if (new Set(p.slips.map((s) => JSON.stringify(s.v))).size !== p.slips.length) bad(name, 'two slips are the same', p);
    if (!p.slips.length && !['explain'].includes(p.mode)) bad(name, 'has no slips', p);
    if (p.opts) {
      const l = p.opts.map((o) => JSON.stringify([o.v, o.t, o.b]));
      if (new Set(l).size !== l.length || p.opts.length < 2) bad(name, 'choices look the same', p);
      if (p.opts.filter((o) => JSON.stringify(o.v) === JSON.stringify(p.ans)).length !== 1) bad(name, 'needs one right choice', p);
      for (const o of p.opts) if (o.b) for (const e of checkSpec(o.b)) bad(name, 'choice picture: ' + e, p);
    }
    // pictures
    if (!p.steps.length) bad(name, 'has no steps', p);
    for (const s of p.steps) if (s.b) for (const e of checkSpec(s.b)) bad(name, 'step picture: ' + e, p);
    if (p.b) for (const e of checkSpec(p.b)) bad(name, 'picture: ' + e, p);
    if (['build', 'mark', 'set', 'sort', 'order', 'fill'].includes(p.mode)) {
      if (!p.b?.hands) bad(name, 'nothing to touch', p);
      else if (p.mode !== 'fill' && fits(read(p.b), p.ans)) bad(name, 'is already done', p);
      const w = p.b?.hands && !p.blip ? reach(p) : null;
      if (w === false) bad(name, 'cannot be finished by touching', p);
      else if (w) played++;
    }
    if (p.fit) for (const e of checkSpec(p.fit.b)) bad(name, 'bar: ' + e, p);
    // sizes and words
    if (typeof p.ans === 'number' && (p.ans < 0 || !Number.isFinite(p.ans) || p.ans > 9999999)) bad(name, 'silly answer', p);
    if (p.ask.length > MAX_AGE[2]) bad(name, `question is ${p.ask.length} letters`, p);
    for (const t of texts(p)) {
      if (typeof t !== 'string' || !t.trim() || /undefined|NaN|null|\[object|Infinity|—|–/.test(t)) bad(name, 'broken words: ' + t, p);
      else {
        if (ONE.test(t)) bad(name, 'one of many: ' + t, p);
        if (AN.test(t)) bad(name, 'a or an: ' + t, p);
        if (/all (2|two) /.test(t)) bad(name, 'all 2: ' + t, p);
        if (/  /.test(t)) bad(name, 'two spaces: ' + t, p);
        const s = spoken(t);
        if (/[□=×÷+<>−*_{}[\]°¢€$^]|\d\/\d/.test(s)) bad(name, 'reads badly: ' + s, p);
        if (t.length > 260) bad(name, 'too long to listen to: ' + t.length, p);
      }
    }
    if (name === 'blip' && !blipShows(p)) bad(name, 'nothing to see', p);
  }
  if (keys.size < Math.min(N * 0.02, 8) && !BY_EYE.has(name) && !FEW.has(name)) bad(name, `only ${keys.size} different problems`, {});
  if (!ok && !BY_EYE.has(name)) blind.add(name);
}
console.log(
  `${Object.keys(GENS).length} makers, ${made} problems, ${checked} answers worked out again by other code, ` +
    `${played} pictures finished by a robot finger, ${[...BY_EYE].length} makers checked by eye` +
    `${blind.size ? ', NOT CHECKED: ' + [...blind].join(' ') : ''}, ${errs} wrong`,
);
process.exit(errs ? 1 : 0);
