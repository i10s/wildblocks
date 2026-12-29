// scene.js: the little picture over a word problem. Who the story is about, and one thing from it, in the thick lines of the other drawings.
//   sceneOf(problem) -> { who, what }, or null when there is nothing to draw   together(scene), apart(scene) -> svg text
// Only ever ONE of the thing, so that nobody counts the picture instead of reading the story.
import { INK, round } from './boards/kit.js';
import { THINGS, thingNames, PLURAL } from './boards/things.js';
import { cast } from './gen/kit.js';

const S = `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`, N = 'stroke="none"';
const p = (d, f, o = S) => `<path d="${d}" fill="${f}" ${o}/>`, c = (x, y, r, f, o = S) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
const e = (x, y, a, b, f, o = S) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`, r = (x, y, w, h, q, f,
  o = S) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${o}/>`;
const l = (d, w = 2.6, col = INK) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const rope = (d, col, w = 7) => l(d, w + 5) + l(d, w, col); // a thick line with an ink edge: arms, noodles, snakes
const many = (list, f) => list.map(f).join('');

// ---------- who ----------
const BODY = {
  round: 'M-20 6c0-15 8-23 20-23s20 8 20 23-8 21-20 21-20-6-20-21z',
  box: 'M-19 -8c0-6 3-9 9-9h20c6 0 9 3 9 9v26c0 6-3 9-9 9h-20c-6 0-9-3-9-9z',
  tall: 'M-14 -16c0-9 5-14 14-14s14 5 14 14v35c0 5-4 8-9 8h-10c-5 0-9-3-9-8z',
  wide: 'M-27 14c0-20 8-30 27-30s27 10 27 30c0 10-8 13-27 13s-27-3-27-13z',
  pear: 'M-23 14C-23 4 -13 4 -13 -8c0-10 5-15 13-15s13 5 13 15c0 12 10 12 10 22 0 10-9 13-23 13s-23-3-23-13z',
  blob: 'M-24 26c0-10 3-43 24-43s24 33 24 43c-4 4-7-2-12 0s-7 3-12 0-8 2-12 0-8 4-12 0z',
};
const TOP = {
  horns: (y) => p(`M-14 ${y + 5}c-6-2-8-8-6-13 4 2 9 4 12 9zM14 ${y + 5}c6-2 8-8 6-13-4 2-9 4-12 9z`, '#ffe9b8'),
  feelers: (y) => l(`M-6 ${y + 2}l-4-10M6 ${y + 2}l4-10`) + c(-10, y - 9, 3.2, '#ffc628') + c(10, y - 9, 3.2, '#ffc628'),
  ears: (y, f) => c(-17, y + 2, 8, f) + c(17, y + 2, 8, f) + c(-17, y + 2, 3.4, '#ffb7d5', N) + c(17, y + 2, 3.4, '#ffb7d5', N),
  tuft: (y, f) => p(`M-7 ${y + 3}c-3-6-1-10 0-12 2 2 3 4 4 6 0-4 2-8 5-10 0 4 0 6 0 9 2-2 4-3 7-3-2 4-4 7-7 10z`, f),
  spikes: (y, f) => p(`M-15 ${y + 6}l-3-10 8 5 1-10 8 7 5-9 3 10 8-4-3 11z`, f),
  bow: (y) => p(`M0 ${y + 1}l-10-6v12zM0 ${y + 1}l10-6v12z`, '#ff5a8a') + c(0, y + 1, 3, '#ff5a8a'),
  cap: (y, f) => p(`M-15 ${y + 6}c0-12 6-15 15-15s15 3 15 15z`, f) + p(`M-16 ${y + 6}h38c1 4-2 5-5 5h-33z`, f),
  // Blip's own cap: blue, gold, red, and a propeller, as in the classroom
  beanie: (y) => p(`M-15 ${y + 5}c0-11 6-15 15-15z`, '#2f7de0') + p(`M15 ${y + 5}c0-11-6-15-15-15z`, '#e5303f') + p(`M-5 ${y + 5}c0-9 2-13 5-15 3 2 5 6 5 15z`, '#ffc628') + r(-17, y + 3, 34, 5.5, 2.7, '#e5303f') +
    p(`M0 ${y - 12}l-9-2.500q-3 2.500 0 5zM0 ${y - 12}l9-2.500q3 2.500 0 5z`, '#ffc628') + c(0, y - 12, 2.2, '#e5303f'),
  // the Professor's: white tufts between two horns
  mane: (y) => p(`M-13 ${y + 5}c-5-2-7-8-5-14 5 1 9 5 10 10zM13 ${y + 5}c5-2 7-8 5-14-5 1-9 5-10 10z`, '#ffe9b8') + p(`M-13 ${y + 7}l-3-7 7 2 1-9 6 6 4-8 3 8 6-5 0 9 6-2-3 7c-8-3-18-3-27-1z`, '#f2f5fb'),
};
const eyeAt = (x, y, k, iris) => c(x, y, 5.4 * k, '#fff') + (iris ? c(x + 0.7, y + 0.4, 3.5 * k, iris, N) : '') + c(x + 0.8, y + 0.4, (iris ? 1.9 : 2.4) * k, INK, N) + c(x + 1.7 * k, y - 0.6 * k, 0.9 * k, '#fff', N);
const EYES = { 1: (y) => eyeAt(0, y, 1.6), 2: (y, iris) => eyeAt(-6.4, y, 1, iris) + eyeAt(6.4, y, 1, iris), 3: (y) => eyeAt(-9, y + 1, 0.82) + eyeAt(0, y - 3, 0.95) + eyeAt(9, y + 1, 0.82) };
const MOUTH = {
  grin: (y) => p(`M-10 ${y}h20c0 8-4 10-10 10s-10-2-10-10z`, '#5a1330') + r(-6, y, 4, 4, 1, '#fff', N) + r(2, y, 4, 4, 1, '#fff', N) + e(0, y + 7.4, 4, 1.8, '#ff6f91', N),
  smile: (y) => l(`M-8 ${y}q8 8 16 0`),
  under: (y) => l(`M-10 ${y + 3}q10 4 20 0`) + r(-8, y - 1.5, 4, 5, 1, '#fff') + r(4, y - 1.5, 4, 5, 1, '#fff'),
};
const LOOKS = {
  Blip: { f: '#f58d2e', body: 'round', eyes: 2, iris: '#3a86e8', top: 'beanie', mouth: 'grin', wears: 'shirt', feet: '#3fb9a8' },
  Zuzu: { f: '#ff7ab8', body: 'tall', eyes: 3, top: 'feelers', mouth: 'smile', size: 0.88 },
  Gloop: { f: '#8be04a', body: 'blob', eyes: 1, mouth: 'grin' },
  Mim: { f: '#ffd84a', body: 'round', eyes: 2, top: 'ears', mouth: 'smile', size: 0.86 },
  Bonk: { f: '#ff5a5f', body: 'box', eyes: 2, top: 'horns', mouth: 'grin' },
  Pip: { f: '#7ad0ff', body: 'round', eyes: 2, top: 'tuft', hat: '#3aa0ff', mouth: 'smile', size: 0.82 },
  Grumbo: { f: '#9a6bff', body: 'wide', eyes: 2, top: 'horns', mouth: 'under' },
  Tilly: { f: '#1fc2b8', body: 'round', eyes: 2, top: 'bow', mouth: 'smile' },
  Noodle: { f: '#ffe08a', body: 'tall', eyes: 2, top: 'tuft', hat: '#ff9f3a', mouth: 'smile', size: 0.9 },
  Fizz: { f: '#5f7dff', body: 'box', eyes: 2, top: 'spikes', hat: '#8fe3ff', mouth: 'grin' },
  Wobble: { f: '#ff9f7a', body: 'pear', eyes: 1, top: 'feelers', mouth: 'under' },
  Burpington: { f: '#27a99a', body: 'wide', eyes: 2, iris: '#8a5a2a', top: 'mane', mouth: 'grin', wears: 'vest' },
};
const ANY = { f: '#35c46f', body: 'wide', eyes: 3, top: 'feelers', mouth: 'grin' };
// Clothes lie over the lower part of the body.
const CLIP = { round: 'M-19.500 9h39c0 12-8 17-19.500 17s-19.500-5-19.500-17z', wide: 'M-26.500 8h53c2 14-4 18-26.500 18s-28.500-4-26.500-18z' };
const WEARS = {
  shirt: () => p(CLIP.round, '#f4f6fb') + l('M-18 14.500h36M-15 20.500h30', 3, '#2f7de0') + p(CLIP.round, 'none'),
  vest: () => p('M-26.500 9c5 0 13 4 17 17-13 0-19-4-17-17zM26.500 9c-5 0-13 4-17 17 13 0 19-4 17-17z', '#9a5b2c') + p('M0 21l-7-4v8zM0 21l7-4v8z', '#ff4b5f'),
};
const topOf = { round: -17, box: -17, tall: -30, wide: -16, pear: -23, blob: -17 };
function buddy({ f, body, eyes, iris, top, hat, mouth, size = 1, wears, feet }) {
  const t = topOf[body], y = t + (body === 'tall' ? 14 : 13);
  const g = e(-9, 27, 6.5, 3.6, feet || f) + e(9, 27, 6.5, 3.6, feet || f) + (['horns', 'feelers', 'ears', 'tuft', 'spikes'].includes(top) ? TOP[top](t, hat || f) : '') +
    rope('M-18 10c-6 1-8 5-8 9M18 10c6 1 8 5 8 9', f, 5) +
    p(BODY[body], f) + (wears ? WEARS[wears]() : e(0, 18, body === 'tall' ? 8 : 12, 6.5, 'rgba(255,255,255,.32)', N)) + (['cap', 'bow', 'beanie', 'mane'].includes(top) ? TOP[top](t, hat) : '') +
      EYES[eyes](y, iris) + MOUTH[mouth](y + (eyes === 1 ? 10.5 : 8)) +
    (wears === 'vest' ? `<g fill="none" stroke="#ffc628" stroke-width="2.6">${c(-6.4, y, 7, 'none', '')}${c(6.4, y, 7, 'none', '')}</g>` : '');
  return `<g transform="translate(0 ${round(29 * (1 - size))}) scale(${size})">${g}</g>`;
}
// The child's own hero: the red cap with the star.
const kid = () => e(-6, 27, 6, 3.4, '#7a4a2a') + e(6, 27, 6, 3.4, '#7a4a2a') + rope('M-11 13c-6 1-8 4-8 8M11 13c6 1 8 4 8 8', '#ff5a3c', 5) + r(-12, 6, 24, 21, 7, '#ff5a3c') + r(-16, -17, 32, 27, 12, '#ffd2a6') +
  p('M-16 -6c0-3 0-6 1-8h30c1 2 1 5 1 8-4 0-5-3-6-4-8 3-18 2-20 0-1 2-3 4-6 4z', '#7a4a2a') + c(-6, -1, 2.3, INK, N) + c(6, -1, 2.3, INK, N) + MOUTH.smile(3) +
    p('M-17 -12c0-13 7-17 17-17s17 4 17 17z', '#ff3f35') + p('M-18 -12h40c1 4-2 5-5 5h-35z', '#ff3f35') +
  `<g transform="translate(0 -20) scale(.3)">${p('M0 -17l5 10.5 11.500 1.500-8.500 8 2.200 11.500L0 9l-10.200 5.500L-8 3l-8.500-8L-5 -6.500z', '#ffd84a')}</g>`;

// ---------- what: things that are only in stories ----------
const dot = (x, y, f, a = 3.2, b = a) => e(x, y, a, b, f, N);
const PROPS = {
  ant: l('M-9 6l-6 8M-2 7l-1 9M5 6l5 8M-14 -6l-3-7M-9 -8l1-7') + e(11, 1, 8, 6.5, '#7a4a2a') + e(0, 2, 5.5, 5, '#7a4a2a') + c(-11, -1, 6.6, '#7a4a2a') + c(-13, -2, 1.9, '#fff', N),
  jar: r(-13, -9, 26, 26, 7, '#e4f6ff') + many([[-7, 11, '#ff5a5f'], [1, 12, '#ffc628'], [8, 10, '#35c46f'], [-3, 5, '#9a6bff'], [5, 4, '#ff7ab8'], [-8, 3, '#3aa0ff']], (q) => dot(q[0], q[1], q[2],
    3.8, 2.8)) + r(-13, -9, 26, 26, 7, 'none') + r(-11, -16, 22, 7, 2.5, '#ff9f3a'),
  soup: l('M-6 -10c-3-3 2-4 0-8M5 -10c-3-3 2-4 0-8', 2.4, '#b6c2d9') + p('M-17 -3h34c0 12-7 17-17 17s-17-5-17-17z', '#ff5a5f') + e(0, -3, 17, 5, '#ffb13d') + dot(-5, -3, '#ff7a2e', 2.6, 1.7) + dot(5,
    -2, '#5fcf52', 2.6, 1.7),
  noodle: p('M-17 -1h34c0 12-7 16-17 16s-17-4-17-16z', '#3aa0ff') + rope('M-12 -2c0-9 7-9 7-2 0-10 9-10 9-1 0-9 8-8 8 1', '#ffe08a', 3.4) + rope('M12 -1c6 2 8 8 5 14', '#ffe08a', 3.4),
  snail: p('M-17 14c-2-7 3-9 6-8l24 1c5 0 6 7 0 7z', '#ffd2a0') + l('M-14 6l-3-9M-10 6l1-9') + c(-17, -4, 2, '#fff') + c(-9, -4, 2, '#fff') + c(5, -2, 11.5, '#ff7ab8') + l('M5 -2c0-4 6-3 6 1 0 5-9 7-12 1-2-6 4-10 9-8'),
  slug: l('M-11 2l-3-10M-6 1l1-10') + c(-14, -9, 2.4, '#fff') + c(-5, -10, 2.4, '#fff') + p('M-17 9c0-9 9-10 13-6 6 5 14-4 21 8 1 4-2 4-4 4h-26c-3 0-4-2-4-6z', '#a7d95a') + l('M-13 8q3 3 6 0'),
  chicken: p('M-4 13l-5 6M4 13l5 6', 'none') + p('M-3 -13c-2-4 1-6 3-4 1-3 5-2 4 1 3 0 3 4 0 4z', '#ff4b5f') + p('M-14 9c-1-9 7-7 8-14 0-5 3-8 7-8s7 3 7 8c0 7 7 6 6 14 0 5-6 6-14 6s-14-1-14-6z',
    '#ffd84a') + c(-1, -6, 2, INK, N) + c(5, -6, 2, INK, N) + p('M-1 -2h7l-3.500 5z', '#ff8a2e'),
  pancake: many([10, 4, -2], (y) => e(0, y, 17, 6, '#e8a657')) + p('M-12 -4c3 5-2 9 2 11 3 0 2-6 5-6s1 9 5 9 2-8 5-9 4 0 5-4c-6-4-17-4-22-1z', '#b4571e', N) + r(-4, -9, 9, 6, 1.5, '#ffe66b'),
  cake: p('M-16 1h32v14h-32z', '#ffb7d5') + p('M-16 1c0-4 4-5 16-5s16 1 16 5c0 5-5 5-5 1 0 6-6 6-6 1 0 6-9 6-9 0 0 5-6 5-6 0 0 3-6 3-6-2z', '#fff') + r(-2, -13, 4, 9, 1.5, '#7ad0ff') +
    p('M0 -20c4 4 2 7 0 7s-4-3 0-7z', '#ffc628'),
  ticket: `<g transform="rotate(-12)">${p('M-18 -9h36v5a4 4 0 0 0 0 8v5h-36v-5a4 4 0 0 0 0-8z', '#ffc628')}${l('M8 -7v2M8 -1v2M8 5v2')}</g>` + `<g transform="translate(-5 1) scale(.42)">${THINGS.star}</g>`,
  snowball: c(0, 1, 15, '#fff') + p('M-13 8c9 5 21 2 26-9 3 15-15 24-26 9z', '#cfe6fb', N) + c(0, 1, 15, 'none') + dot(-5, -5, '#dcebf8', 3) + l('M-17 -13v6M-20 -10h6M17 -17v6M14 -14h6', 2.2, '#7ad0ff'),
  ribbon: p('M0 0C-8 -15 -20 -10 -17 0s14 6 17 0zM0 0C8 -15 20 -10 17 0S3 6 0 0z', '#ff5a8a') + p('M-2 2l-9 15 6-2 3 4 4-15zM2 2l9 15-6-2-3 4-4-15z', '#ff8fb0') + r(-4, -4, 8, 8, 3, '#ff5a8a'),
  fence: r(-18, -3, 36, 5, 1, '#fff') + r(-18, 7, 36, 5, 1, '#fff') + many([-15, -3, 9], (x) => p(`M${x} 16V-9l3.500-5 3.500 5v25z`, x === -3 ? '#c39bff' : '#fff')),
  moon: p('M4 -17A17 17 0 1 0 16 9 14 14 0 0 1 4 -17z', '#ffd84a') + l('M7 -8h7l-7 7h7M15 -18h4l-4 4h4', 2.4),
  mud: e(0, 9, 18, 7, '#8a5a2a') + p('M-11 5c-4-9 2-10 4-4 2-10 8-9 7-1 4-6 9-2 6 4', '#8a5a2a') + dot(-6, 9, '#b98148', 4, 1.700) + c(12, -8, 3, '#8a5a2a') + c(-14, -7, 2.2, '#8a5a2a'),
  beads: l('M-15 -12c-2 18 6 26 15 26s17-8 15-26', 2) + many([[-15, -8, '#ff5a5f'], [-13, 1, '#ffc628'], [-7, 9, '#35c46f'], [2, 12, '#3aa0ff'], [10, 7, '#9a6bff'], [14, -2, '#ff7ab8']], (q) => c(q[0], q[1], 4.6, q[2])),
  skateboard: `<g transform="rotate(-8)">${c(-9, 9, 4.4, '#fff')}${c(9, 9, 4.4, '#fff')}${p('M-20 -4c3 0 4 4 8 4h24c4 0 5-4 8-4 1 5-3 9-8 9h-24c-5 0-9-4-8-9z', '#ff5a5f')}</g>`,
  dragon: p('M-10 -4c-12-8-10 6-6 10zM10 -4c12-8 10 6 6 10z', '#8be04a') + p('M-6 -14l-3-6 7 4zM6 -14l3-6-7 4z', '#ffc628') + r(-12, -15, 24, 31, 11, '#35c46f') + e(0, 9, 7, 6, '#d6f7c4', N) + c(-5,
    -6, 4, '#fff') + c(5, -6, 4, '#fff') + dot(-4, -6, INK, 1.700) + dot(6, -6, INK, 1.700) + l('M-5 1q5 4 10 0'),
  bean: `<g transform="rotate(-25)">${p('M-15 -3c0-8 8-10 13-6 3 2 5 2 8 0 5-3 10 1 10 7 0 8-8 12-16 12s-15-5-15-13z', '#ff5a8a')}${l('M-9 -5q2-2 5-1', 3, '#fff')}</g>`,
  sticker: c(0, 0, 16, '#fff') + `<g transform="scale(.74)">${THINGS.star}</g>` + p('M15 5c-4-1-9 2-10 10 6 0 10-5 10-10z', '#dfe6f4'),
  pea: `<g transform="rotate(-18)">${p('M-19 0c6-10 32-10 38 0-6 10-32 10-38 0z', '#5fcf52')}${many([-9, 0, 9], (x) => c(x, 0, 4.8, '#a8f25a'))}</g>`,
  cheese: p('M-17 5L13 -12c4 2 5 8 5 12z', '#ffe27a') + p('M-17 5h35v11h-35z', '#ffc628') + dot(-8, 11, '#e09a1c', 3) + dot(5, 9, '#e09a1c', 2.4) + dot(12, 13, '#e09a1c', 2) + dot(5, -1, '#e8b52e', 2.6, 1.700),
  waffle: r(-15, -15, 30, 30, 8, '#e8a657') + l('M-5 -14v28M5 -14v28M-14 -5h28M-14 5h28', 2.2, '#a9682a') + r(-15, -15, 30, 30, 8, 'none') + r(-4, -5, 9, 7, 2, '#ffe66b'),
  choco: `<g transform="rotate(8)">${r(-15, -16, 30, 32, 4, '#8a5232')}${l('M-5 -15v16M5 -15v16M-14 -6h28', 2, '#5d3420')}${p('M-15 2l5-3 5 3 5-3 5 3 5-3 5 3v11c0 2-1 3-3 3h-24c-2 0-3-1-3-3z', '#ff5a5f')}</g>`,
  pie: p('M-14 3h28l-4 12h-20z', '#c3cbdc') + p('M-18 3c0-10 8-13 18-13s18 3 18 13c-3 3-6 3-9 0-3 3-6 3-9 0-3 3-6 3-9 0-3 3-6 3-9 0z', '#e8a657') + l('M-6 -5l-1 4M0 -6v4M6 -5l1 4', 2.4, '#a9682a') +
    l('M-5 -14c-2-2 1-3 0-6M5 -14c-2-2 1-3 0-6', 2.2, '#b6c2d9'),
  bus: r(-19, -13, 38, 25, 6, '#ffc628') + many([-14, -4, 6], (x) => r(x, -8, 8, 8, 2, '#d9f1ff')) + l('M-18 5h36') + c(-10, 12, 4.8, '#4a5270') + c(10, 12, 4.800, '#4a5270'),
  bag: l('M-6 -12c0-7 12-7 12 0') + r(-14, -12, 28, 29, 9, '#3aa0ff') + p('M-14 -1c8 5 20 5 28 0', 'none') + r(-8, 4, 16, 9, 3, '#8fc8ff') + r(-2.5, -1, 5, 5, 1.500, '#ffc628'),
  jug: p('M9 -6c11-3 11 14 0 13', 'none') + p('M-11 -15h20l2 27c0 3-1 4-4 4h-18c-3 0-4-1-4-4z', '#e4f6ff') + p('M-11 -3c7-4 14 4 21 0l1 15c0 3-1 4-4 4h-18c-3 0-4-1-4-4z', '#ffa321') +
    p('M-11 -15h20l2 27c0 3-1 4-4 4h-18c-3 0-4-1-4-4z', 'none'),
  sticks: rope('M-14 12L4 -14', '#b9793f', 4) + rope('M14 12L-4 -14', '#d39a5c', 4) + rope('M-16 4h32', '#c98a45', 4),
  train: r(-17, -4, 24, 15, 3, '#ff5a5f') + r(3, -15, 15, 26, 3, '#3aa0ff') + r(7, -11, 7, 8, 1.500, '#fff') + r(-14, -13, 6, 9, 1, '#4a5270') + c(-11, 13, 4.500, '#4a5270') + c(-1, 13, 4.500,
    '#4a5270') + c(11, 13, 4.500, '#4a5270') + c(-9, -18, 2.600, '#dfe6f4'),
  elevator: r(-16, -18, 32, 36, 4, '#c3cbdc') + r(-12, -10, 11, 28, 1, '#eef2fb') + r(1, -10, 11, 28, 1, '#eef2fb') + p('M-5 -12l3-4 3 4z', '#35c46f', N) + p('M2 -16l3 4 3-4z', '#ff5a5f', N),
  cushion: p('M-8 12c-9-3-10-12-8-17 3-8 12-11 20-9 9 2 13 10 11 17-2 6-8 10-14 10z', '#ff6f91') + p('M-7 9l-8 9 4 1 6-7z', '#ff6f91') + l('M-4 -7c3-3 8-3 11 0', 3, '#ffb7c8') + dot(-2, 1, INK,
    1.700) + dot(6, 1, INK, 1.700) + l('M-1 5q3 3 6 0', 2.2),
  coin: c(0, 0, 15, '#ffc628') + c(0, 0, 10.500, '#ffde6e') + l('M4 -5.5c-5-3-10 0-10 5.5s5 8.5 10 5.5M-7 -2h8M-7 2h8', 2.600),
  sand: p('M-11 -13c0 8 8 9 8 13s-8 5-8 13h22c0-8-8-9-8-13s8-5 8-13z', '#e4f6ff') + p('M-7 -5h14c-2 3-5 4-5 6h-4c0-2-3-3-5-6zM-9 13c1-5 6-5 9-7 3 2 8 2 9 7z', '#ffb13d', N) + r(-14, -17, 28, 5, 2,
    '#b9793f') + r(-14, 12, 28, 5, 2, '#b9793f'),
  crate: p('M-16 -5L0 -12 16 -5 0 2z', '#f0c48a') + p('M-16 -5L0 2v16l-16-7z', '#d9a066') + p('M16 -5L0 2v16l16-7z', '#c98a45') + l('M-8 -8.500L8 -1.500v6'),
  bird: p('M12 2l9-5-3 9z', '#3aa0ff') + p('M-14 1c0-10 8-14 14-14 8 0 14 6 14 14s-6 13-14 13-14-5-14-13z', '#3aa0ff') + p('M0 1c6-4 11 0 11 4-4 5-11 4-11-4z', '#8fc8ff') + p('M-13 -3l-7 3 7 3z',
    '#ff9f3a') + c(-6, -4, 2.300, INK, N) + l('M-3 14v4M4 14v4'),
  tree: r(-4, 2, 8, 16, 2, '#8a5a2a') + p('M-9 5c-11 0-11-12-4-14-2-10 9-13 13-9 6-5 16 1 13 9 8 3 6 14-4 14z', '#5fcf52') + dot(-6, -5, '#ff4b5f', 2.600) + dot(6, -2, '#ff4b5f', 2.600) + dot(2, -11, '#ff4b5f', 2.600),
  plant: p('M-11 5h22l-3 13h-16z', '#e2763f') + l('M0 5V-8') + p('M0 -3C-4 -13 -14 -12 -15 -11 -14 -3 -6 -1 0 -3zM0 -7C3 -18 13 -18 15 -17 15 -8 7 -5 0 -7z', '#5fcf52'),
  paint: p('M-12 -8h22v20c0 3-2 5-5 5h-12c-3 0-5-2-5-5z', '#dfe6f4') + e(-1, -8, 11, 4, '#9a6bff') + p('M-12 -7c0 6-1 9 1 9s1-4 4-4 1 9 4 9 1-8 4-8', '#9a6bff') + l('M-12 -8c0-12 22-12 22 0', 2) +
    `<g transform="translate(12 -8) rotate(35)">${r(-2, -14, 4, 14, 1.500, '#b9793f') + r(-4, 0, 8, 8, 1.500, '#9a6bff')}</g>`,
  tooth: p('M-12 -9c0-7 7-7 12-5 5-2 12-2 12 5 0 8-3 10-4 17-1 6-5 6-6 0-1-4-3-4-4 0-1 6-5 6-6 0-1-7-4-9-4-17z', '#fff') + dot(-4, -4, INK, 1.700) + dot(4, -4, INK, 1.700) + l('M-3 0q3 3 6 0', 2.200),
  cup: l('M3 -9l4-10h5', 3, '#ff5a5f') + p('M-11 -9h22l-3 25h-16z', '#7ad0ff') + p('M-10 -2h20l-1 7h-18z', '#fff') + r(-13, -12, 26, 5, 2, '#fff'),
  trophy: l('M-10 -10c-9-1-8 11 2 11M10 -10c9-1 8 11-2 11') + p('M-10 -14h20c0 12-3 19-10 19s-10-7-10-19z', '#ffc628') + r(-2, 5, 4, 6, 1, '#ffc628') + r(-9, 11, 18, 6, 2, '#b9793f') + l('M-5 -10v5', 3, '#fff'),
  ball: THINGS.ball,
  drum: l('M-6 -10L-15 -18M7 -10l8-8') + c(-15, -18, 2.400, '#ffc628') + c(15, -18, 2.400, '#ffc628') + p('M-15 -7v17c4 7 26 7 30 0V-7z', '#ff5a5f') + e(0, -7, 15, 5.500, '#fffaf0') +
    l('M-14 -2l7 15 7-13 7 13 7-15', 2, '#ffc628'),
  tent: p('M-19 15L0 -15l19 30z', '#ff5a5f') + p('M-6 -5L0 -15l6 10 5 20h-22z', '#fff', N) + p('M-5 15L0 0l5 15z', '#4a2a3a') + p('M-19 15L0 -15l19 30z', 'none') + p('M0 -15v-5l7 2.500z', '#ffc628'),
  boat: p('M-18 5h36c-2 8-6 11-11 11h-14c-5 0-9-3-11-11z', '#ff5a5f') + l('M0 5v-22') + p('M2 -16c10 4 14 12 14 17h-14z', '#fff') + p('M-2 -11c-6 3-10 7-11 12h11z', '#ffc628'),
  snake: rope('M-16 12c10 6 12-6 6-9s-2-12 6-8 4 12 11 12c5 0 5-6 3-10', '#8be04a', 6) + e(9, -8, 7, 5.5, '#8be04a') + dot(7, -9.5, INK, 1.6) + dot(12, -9.5, INK, 1.6) + l('M10 -3v4l-2 3M10 1l2 3', 1.8, '#ff4b5f'),
  tongue: p('M-17 -14h34v3H-17z', '#8a1f3d') + p('M-11 -11h22c2 10-3 13 2 19 4 5-1 10-7 9-7 0-10-5-9-11 1-7-8-8-8-17z', '#ff7a95') + l('M-1 -9c0 7 4 9 4 14', 2.2, '#d94a6b'),
  puff: p('M-13 10c-8-2-6-12 1-11-2-9 9-13 13-7 6-6 16 0 12 8 7 2 5 11-2 10-2 6-9 6-12 3-4 4-10 3-12-3z', '#b6f06a') + dot(-5, 0, '#e4ffb8', 3) + l('M-17 -9c-3-3 2-4 0-8M14 -14c-3-3 2-4 0-7', 2.4, '#7fcf3a'),
  farm: p('M-17 -3L0 -16 17 -3v20h-34z', '#ff5a5f') + r(-7, 1, 14, 16, 1, '#fff') + l('M-7 1l14 16M7 1l-14 16', 2.200) + p('M-19 -2L0 -17 19 -2', 'none'),
};
// The word in the story, and what to draw for it. The first line that fits wins, the dearest pictures first.
const WORDS = [
  [/jelly ?beans?/, 'jar'], [/chickens?\b|\bhens?\b/, 'chicken'], [/whoopee/, 'cushion'], [/skateboard/, 'skateboard'], [/pancakes?/, 'pancake'], [/candles?|\bcakes?\b/, 'cake'], [/snowballs?|brrr/,
    'snowball'], [/tickets?/, 'ticket'], [/snails?/, 'snail'],
  [/slugs?/, 'slug'], [/dragons?/, 'dragon'], [/noodles?\b/, 'noodle'], [/soup|stew/, 'soup'], [/waffles?/, 'waffle'], [/brownies?|chocolate/, 'choco'], [/\bpies?\b/, 'pie'], [/cheese/, 'cheese'],
    [/\bpeas?\b/, 'pea'], [/necklaces?|beads?/, 'beads'], [/stickers?/, 'sticker'],
  [/\bants?\b/, 'ant'], [/ribbons?/, 'ribbon'], [/fences?/, 'fence'], [/elevator|floor \d/, 'elevator'], [/\btrains?\b/, 'train'], [/\bbus(es)?\b/, 'bus'], [/backpack/, 'bag'], [/tooth|teeth/,
    'tooth'], [/\bbirds?\b|parrots?/, 'bird'], [/slime ball|slimes?\b/, '=slime'], [/fleas?/, '=bug'],
  [/pogo/, 'coin'], [/snakes?/, 'snake'],
  // from here on the thing itself is better, when the story names one
  [/sticks?\b/, 'sticks'], [/beans?/, 'bean'], [/drums?/, 'drum'], [/tents?\b|camp/, 'tent'], [/boats?\b/, 'boat'], [/farm|barn/, 'farm'], [/asleep|snores?|naps?\b|sleeps?/, 'moon'],
    [/paints?|painted/, 'paint'], [/mud\b|swamp/, 'mud'], [/juice|milk|lemonade|jug/, 'jug'],
  [/seeds?|plants?|garden|sprout/, 'plant'], [/trees?\b/, 'tree'], [/points?|score|game|race/, 'trophy'], [/tower|blocks?|cubes?/, '=block'], [/goldfish/, '=fish'], [/pages?|reads?/, '=book'],
    [/dollars?|\bcents?\b|¢|money|\$|\bcoins?\b|\bpays?\b|\bsaves?\b|\bsell\b/, 'coin'], [/minutes?|hours?|\d:\d\d/, 'sand'], [/cups?\b|drinks?/, 'cup'], [/box(es)?|crates?|packs?/, 'crate'],
      [/tongues?/, 'tongue'], [/burps?\b/, 'puff'],
];
const LOOSE = WORDS.findIndex(([, t]) => t === 'sticks');
const OWN = new Map(thingNames.flatMap((t) => [[t, t], [`${t}s`, t], [PLURAL[t] || t, t]]));
const DULL = ['block', 'key', 'rock', 'star', 'cloud', 'heart']; // words that often mean something else, so they come last
function propOf(text) {
  const own = (text.match(/[a-z]+/g) || []).map((w) => OWN.get(w)).filter((t) => t && t !== 'monster'), n = WORDS.findIndex(([re]) => re.test(text)), rule = WORDS[n]?.[1];
  const real = own.find((t) => !DULL.includes(t)) || own[0];
  const pick = real && (n < 0 || n >= LOOSE) ? real : rule?.replace('=', ''); // a coin or an hourglass gives way to the thing itself
  return pick ? PROPS[pick] || THINGS[pick] : '';
}
const NAME = new RegExp(`\\b(${Object.keys(LOOKS).join('|')})\\b`);
// -> { who, what }: two drawings around 0,0, or null
export function sceneOf(q) {
  const text = q?.ask || '';
  if (!q?.b && /\bBlip (says|asks|thinks|did|got)\b/.test(`${text} ${q?.say || ''}`)) return { who: buddy(LOOKS.Blip), what: '' }; // his mix-up, his face
  if ((!q?.story && !/^story/.test(q?.gen || '')) || /Who am I|What am I/.test(text)) return null;
  if (q.gen === 'story_who') { // all of them stand in a row, as in the story
    const crew = [...new Set(text.match(new RegExp(`\\b(${[cast.hero || 'Blip', ...Object.keys(LOOKS)].join('|')})\\b`, 'g')))];
    if (crew.length > 1) return { crew: crew.map((t) => (LOOKS[t] ? buddy(LOOKS[t]) : kid())) };
  }
  const name = NAME.exec(text)?.[1], hero = cast.hero && new RegExp(`\\b${cast.hero}\\b`).test(text) && (!name || text.indexOf(cast.hero) < text.indexOf(name));
  const who = hero ? kid() : name ? buddy(LOOKS[name]) : /\b[Aa] monster has\b/.test(text) ? buddy(ANY) : '', what = propOf(text.replace(/\bNoodle('s)?\b/g, '').toLowerCase());
  return who || what ? { who, what } : null;
}
const spot = (g, cls, x, y, k) => (g ? `<ellipse cx="${x}" cy="31" rx="22" ry="4" fill="rgba(70,45,10,.16)"/><g transform="translate(${x} ${y})"><g class="${cls}"><g transform="scale(${k})">${g}</g></g></g>` : '');
const sheet = (w, body) => `<svg class="scene" viewBox="${-w / 2} -36 ${w} 74" aria-hidden="true">${body}</svg>`;
// Both side by side, or each on its own (then there may be only one).
export const together = ({ who, what, crew }) => (crew ? sheet(crew.length * 66, crew.map((g, i) => spot(g, 'who', (i - (crew.length - 1) / 2) * 66, 0, 1)).join('')) : who && what ? sheet(150,
  spot(who, 'who', -34, 0, 1) + spot(what, 'what', 32, 7, 1.16)) : sheet(84, spot(who, 'who', 0, 0, 1) + spot(what, 'what', 0, 3, 1.5)));
export const apart = ({ who, what }) => [who && sheet(76, spot(who, 'who', 0, 0, 1)), what && sheet(76, spot(what, 'what', 0, 7, 1.16))];
export const sceneParts = { PROPS, LOOKS, buddy, kid };
