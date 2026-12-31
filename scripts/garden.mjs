// One plant growing through a sunset: stats in the sky, projects on the water, commits in the garden.
import { rng, doc, esc } from './svg.mjs';
import { droplet, GLASS_DEFS, GLASS_CSS } from './glass.mjs';

export const W = 1200, INK = '#1b1f4b', RIM = '#ffe58a', STEM = '#23807c', STEM_X = 150;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
// The water from horizon to garden, painted as one sheet
const SEA = ['#ffc9cf', '#f0b9dc', '#dfb6e6', '#cbb3ee', '#b7b2f3', '#9fb0f7', '#86a8f8'];
export const FONT = 'text{font-family:"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif;fill:' + INK + '}';

export const shape = (d, fill, w = 3.5) => `<path d="${d}" fill="none" stroke="${RIM}" stroke-width="${w + 1}" transform="translate(2.5 -2.5)"/><path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/>`;
export const ink = (d, w = 2) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"/>`;
export const stem = (d, w = 16) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 7}"/><path d="${d}" fill="none" stroke="${STEM}" stroke-width="${w}"/><path d="${d}" fill="none" stroke="#6fc3a6" stroke-width="${w / 5}" transform="translate(${w / 4} 0)"/>`;
export const at = (x, y, inner, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${inner}</g>`;
export const sway = (inner, i = 0) => `<g class="sway" style="animation-delay:-${i * 1.7}s">${inner}</g>`;
export const say = (x, y, size, str, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" ${extra}>${esc(str)}</text>`;
export const grad = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;

export const leaf = (fill = '#3b8fd0', shade = '#2459b8') =>
  shape('M0 0C35-58 120-78 205-28C150 26 60 40 0 0Z', fill) + `<path d="M0 0C60 12 130 8 205-28C150 26 60 40 0 0Z" fill="${shade}"/>` + ink('M0 0C60 12 130 8 205-28');

export function star(petals, light, deep, r = 110) {
  const k = r / 110, p = (a, b) => `${(a * k).toFixed(1)} ${(b * k).toFixed(1)}`;
  let out = '';
  for (let i = 0; i < petals; i++) out += `<g transform="rotate(${i * 360 / petals})">${shape(`M0 0C${p(-46, -34)} ${p(-40, -84)} ${p(6, -118)}C${p(36, -80)} ${p(42, -34)} 0 0Z`, light)}<path d="M0 ${-22 * k}C${p(-20, -42)} ${p(-18, -68)} ${p(2, -84)}C${p(18, -66)} ${p(18, -42)} 0 ${-22 * k}Z" fill="${deep}"/>${ink(`M0 ${-28 * k}L${p(1, -70)}M${p(-7, -34)}L${p(-6, -60)}M${p(7, -34)}L${p(8, -60)}`, 1.8)}</g>`;
  return out + `<circle r="${11 * k}" fill="#ffb23e" stroke="${INK}" stroke-width="3"/>`;
}

// Tulip: attached at 0,0 and opening upwards
export const tulip = (fill) => shape('M0 0C-58-14-66-84-46-150L-28-132L-14-156L2-134L18-156L30-132L48-150C66-84 58-14 0 0Z', fill) + ink('M-6-8C-30-50-28-96-22-126M6-8C30-50 28-96 24-126');

const DROP = shape('M0 4C-80 50-76 214 0 228C76 214 80 50 0 4Z', '#8a2a9e')
  + ink('M-10 20C-34 90-36 150-34 196M-4 20C-12 100-8 160-4 214', 2.5)
  + `<circle cx="-34" cy="206" r="15" fill="#ffb23e" stroke="${INK}" stroke-width="3"/><circle cx="-3" cy="226" r="15" fill="#ffb23e" stroke="${INK}" stroke-width="3"/>`
  + shape('M0 0C-96-14-152 66-142 150C-138 200-160 222-200 212C-184 262-108 268-74 226C-44 186-58 84 0 0Z', 'url(#pet)')
  + shape('M0 0C96-14 160 66 156 150C156 200 176 222 214 206C202 258 128 270 94 230C70 190 70 90 0 0Z', 'url(#pet)')
  + shape('M0 0C74 24 92 120 88 184C88 222 104 240 78 256L62 246L46 262L30 248L10 256C2 200 34 90 0 0Z', 'url(#pet)')
  + ink('M-40 26C-84 60-104 110-104 160M44 20C96 60 118 110 118 160M30 60C52 120 52 170 46 210', 2);

export const SWAY = '.sway{animation:sway 6s ease-in-out infinite alternate}@keyframes sway{from{transform:rotate(-2.5deg)}to{transform:rotate(3deg)}}.drift{animation:drift 9s ease-in-out infinite alternate}@keyframes drift{from{transform:translateX(-14px)}to{transform:translateX(18px)}}';

// Paper grain as one cheap repeating tile of dots
export const GRAIN = (() => {
  const r = rng(4); let a = '', b = '';
  for (let i = 0; i < 420; i++) { const s = `M${(r() * 236).toFixed(1)} ${(r() * 236).toFixed(1)}h1.8v1.8h-1.8z`; if (i % 2) a += s; else b += s; }
  return `<pattern id="gr" width="240" height="240" patternUnits="userSpaceOnUse"><path d="${a}" fill="#fff" opacity=".3"/><path d="${b}" fill="#5a4fa8" opacity=".17"/></pattern>`;
})();
const streaks = (list) => list.map(([x, y, w], i) => `<path class="drift" style="animation-delay:-${i * 2.3}s" d="M${x} ${y}q${w / 2}-9 ${w} 0q-${w / 2} 8-${w} 0z" fill="#8f97ea" opacity=".55"/>`).join('');

function sky(d) {
  const H = 720, HZ = 610;
  let line = [];
  if (d.busiest) {
    const [, m, day] = d.busiest.date.split('-').map(Number);
    line = m === 12 && day === 25 ? [`${d.busiest.count} of them on Christmas Day.`, 'Santa shipped less.'] : [`${d.busiest.count} of them on ${day} ${MONTHS[m - 1]}.`, 'Then I had a nap.'];
  }
  const glints = [[880, 628, 250], [872, 652, 200], [892, 676, 140], [880, 700, 84]].map(([x, y, w], i) => `<rect class="glint" style="animation-delay:-${i * .9}s" x="${x - w / 2}" y="${y - 5}" width="${w}" height="11" rx="5.5" fill="#fff3a8"/>`).join('');
  const bird = (x, y, s, i) => `<path class="drift" style="animation-delay:-${i * 3}s" d="M${x} ${y}l${22 * s} ${-9 * s}l${-12 * s} ${10 * s}l${15 * s} ${9 * s}z" fill="${RIM}"/>`;
  return ({
    h: H, title: `${d.total} contributions in the last year. ${line.join(' ')} A tall pink flower leans over the sea at sunset.`,
    defs: grad('sky', [[0, '#639aff'], [.45, '#a3b1f6'], [.72, '#efc0df'], [1, '#ffd6b6']]) + grad('sun', [[0, '#ff9b45'], [1, '#ffe07a']])
      + grad('pet', [[0, '#c04fd6'], [.4, '#ff6fc0'], [1, '#ffc6e2']]) + `<clipPath id="hz"><rect width="${W}" height="${HZ}"/></clipPath>`,
    css: '.glint{transform-box:fill-box;transform-origin:center;animation:gl 3.4s ease-in-out infinite alternate}@keyframes gl{from{transform:scaleX(.82);opacity:.75}to{transform:scaleX(1.06);opacity:1}}',
    body: `<rect width="${W}" height="${HZ}" fill="url(#sky)"/><g clip-path="url(#hz)"><circle cx="880" cy="565" r="128" fill="url(#sun)"/></g><path d="M0 ${HZ}h${W}" stroke="#fff" stroke-width="2" opacity=".7"/>${glints}`
      + bird(1040, 330, 1.2, 0) + bird(1100, 380, .9, 1) + bird(980, 392, .8, 2)
      + at(STEM_X, 560, leaf(), -62, .95) + at(STEM_X, 470, `<g transform="scale(-1 1)">${leaf('#4a9ad6', '#2b63bf')}</g>`, 52, .62)
,
    over: at(372, 232, sway(DROP), 0, .92)
      + say(600, 190, 170, d.total, 'letter-spacing="-4"') + say(606, 246, 40, 'contributions in the last year')
      + line.map((t, i) => say(606, 308 + i * 44, 34, t, 'font-style="italic"')).join(''),
  });
}

const PROJECTS = {
  civiclens: {
    name: 'CivicLens', text: ['Report civic problems in Delhi,', 'in English or Hindi. Potholes fear it.'],
    art: () => stem('M150 262C210 262 268 232 300 170', 10) + at(312, 148, sway(star(5, '#ffedb0', '#ffc970', 116)), -8),
    streaks: [[720, 262, 300], [40, 60, 90]],
  },
  deepfake: {
    name: 'Deepfake Hunt', text: ['Notebooks that tell real faces from', 'fakes. One of these flowers is fake too.'],
    art: () => stem('M150 270C220 262 236 200 246 130', 9) + stem('M150 292C260 296 340 280 372 226', 9)
      + at(248, 112, sway(star(5, '#ffb3dc', '#ff7fc0', 80), 1), 10) + at(378, 206, sway(star(6, '#ffb3dc', '#ff7fc0', 80), 2), 10),
    streaks: [[840, 40, 240], [600, 282, 200]],
  },
  chatapp: {
    name: 'Chat App', text: ['A mobile messenger. The world', 'only had 400, so now it has 401.'],
    art: () => stem('M150 250C200 250 212 226 226 202', 9) + stem('M150 282C300 292 384 274 402 202', 9)
      + at(226, 206, sway(tulip('#ff9a52'), 1), 7) + at(402, 206, sway(tulip('#ff7a6b'), 3), -7),
    streaks: [[780, 270, 320]],
  },
};
const projectNames = Object.keys(PROJECTS);

function project(name) {
  const p = PROJECTS[name], H = 310, i = projectNames.indexOf(name);
  return ({
    h: H, title: `${p.name}. ${p.text.join(' ')}`,
    body: streaks(p.streaks) + p.art()
      + say(530, 122, 70, p.name) + p.text.map((t, n) => say(532, 178 + n * 44, 34, t)).join(''),
  });
}

function tools() {
  const groups = [
    ['For the web', ['TypeScript', 'React', 'Next.js', 'Tailwind']],
    ['For phones', ['JavaScript', 'React Native', 'Firebase']],
    ['For models', ['Python', 'PyTorch', 'OpenCV']],
    ['Underneath it all', ['Postgres', 'AWS']],
  ];
  const ROW = 214, H = groups.length * ROW + 40;
  const colours = [['#3b8fd0', '#2459b8'], ['#4aa7b8', '#23708f'], ['#5b8fe6', '#3350b4'], ['#3fa08a', '#1f6b70']];
  return ({
    h: H, title: `What I build with. ${groups.map(([a, b]) => `${a}: ${b.join(', ')}`).join('. ')}.`,
    defs: GLASS_DEFS, css: GLASS_CSS,
    body: groups.map((_, i) => at(STEM_X, 130 + i * ROW, sway(leaf(...colours[i]), i), -14, 1.15)).join(''),
    over: groups.map(([label, names], i) => say(532, 44 + i * ROW, 30, label, 'font-style="italic"')
      + names.map((n, k) => at(584 + k * 158, 112 + i * ROW, droplet(n, i * 4 + k)) + say(584 + k * 158, 192 + i * ROW, 26, n, 'text-anchor="middle"')).join('')).join(''),
  });
}

function commits(d) {
  const H = 580, MAX = 12, rand = rng(31);
  const active = d.weeks.flat().filter((x) => x.count > 0);
  const days = [...active].sort((a, b) => b.count - a.count).slice(0, MAX).sort((a, b) => a.date.localeCompare(b.date));
  const peak = Math.max(1, ...days.map((x) => x.count)), gap = 640 / Math.max(1, days.length - 1);
  const kinds = [() => star(5, '#ffedb0', '#ffc970', 50), () => at(0, 26, tulip('#ff9a52'), 0, .5), () => star(5, '#ffb3dc', '#ff7fc0', 50), () => at(0, 26, tulip('#7a6cf0'), 0, .5)];
  const heads = days.map((x, i) => ({ x: 480 + i * gap + (rand() - .5) * 14, y: 445 - Math.sqrt(x.count / peak) * 205, i }));

  // The butterfly visits every flower, and each one opens as it lands
  const T = heads.length * 1.7 + 2.5, pc = (t) => (t / T * 100).toFixed(2);
  let css = `.fly{animation:fly ${T}s ease-in-out infinite both}.wing{animation:wing .32s ease-in-out infinite alternate}@keyframes wing{from{transform:scaleX(1)}to{transform:scaleX(.35)}}.tail{animation:tail 2.6s ease-in-out infinite alternate}@keyframes tail{from{transform:rotate(-7deg)}to{transform:rotate(9deg)}}@keyframes fly{0%{transform:translate(380px,150px)}`;
  heads.forEach((f, i) => { const p = `transform:translate(${f.x.toFixed(0)}px,${(f.y - 52).toFixed(0)}px)`; css += `${pc(1 + i * 1.7)}%,${pc(1.6 + i * 1.7)}%{${p}}`; });
  css += '100%{transform:translate(1260px,120px)}}';
  heads.forEach((f, i) => { const t = 1 + i * 1.7; css += `@keyframes o${i}{0%,${pc(t)}%{transform:scale(.6)}${pc(t + .5)}%,97%{transform:scale(1)}100%{transform:scale(.6)}}.o${i}{animation:o${i} ${T}s ease-in-out infinite}`; });

  const blade = (x, h, lean, c) => shape(`M${x - 13} ${H + 6}C${x - 9} ${H - h * .5} ${x + lean * .4} ${H - h * .8} ${x + lean} ${H - h}C${x + lean * .6 + 9} ${H - h * .6} ${x + 15} ${H - h * .4} ${x + 15} ${H + 6}Z`, c, 2.5);
  let grass = '';
  for (let x = 330; x < W + 20; x += 38) grass += blade(x + rand() * 14, 66 + rand() * 62, (rand() - .35) * 60, ['#1f7a5c', '#2a8f6a', '#1b6658'][Math.floor(rand() * 3)]);
  const cat = `<g class="tail">${`<path d="M34-14C92-8 98-62 76-84" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>`}</g>`
    + shape('M-46 0C-62-66-34-112 0-112C34-112 62-66 46 0Z', '#2b2f66') + shape('M-32-128L-31-172L-10-154C-4-156 4-156 10-154L31-172L32-128C32-102-32-102-32-128Z', '#2b2f66');
  const n = active.length;
  return ({
    h: H, css, title: `A garden where every flower is a day I committed, taller when busier. ${n} days in the last year. A cat on a rock watches a butterfly visit them.`,
    body: '',
    over: shape(`M-20 ${H + 10}V462C40 420 90 408 160 404C250 398 300 412 338 452C372 484 420 500 440 ${H + 10}Z`, '#2a2f5e') + ink('M60 452C120 430 180 428 230 436M250 470C290 474 320 492 340 520', 2.5).replaceAll(INK, '#6a74b8')
      + at(262, 414, cat, 0, .95)
      + heads.map((f) => stem(`M${f.x + 6} ${H}C${f.x + 10} ${(H + f.y) / 2} ${f.x - 8} ${f.y + 60} ${f.x} ${f.y}`, 6)).join('')
      + grass + heads.map((f) => at(f.x, f.y, `<g class="o${f.i}">${kinds[f.i % 4]()}</g>`)).join('')
      + `<g class="fly motion"><g transform="rotate(12)"><g class="wing">${shape('M0 0C-12-34-44-34-40-8C-38 8-14 10 0 4C14 10 38 8 40-8C44-34 12-34 0 0Z', '#fff0a0', 2.5)}</g>${ink('M0-6V12', 5)}</g></g>`
      + say(532, 84, 39, n > MAX ? `My ${MAX} busiest days this year.` : 'Every flower is a day I committed.') + say(532, 134, 34, 'Taller means busier. I should plant more.', 'font-style="italic"'),
  });
}

// One picture, one background, one stem: anything painted in strips shows hairlines where they meet.
export function garden(d) {
  const parts = [sky(d), ...projectNames.map(project), tools(), commits(d)];
  const H = parts.reduce((sum, p) => sum + p.h, 0), top = parts[0].h, ground = H - parts.at(-1).h, HZ = 610;
  const layer = (key) => { let y = 0; return parts.map((p) => { const g = p[key] ? `<g transform="translate(0 ${y})">${p[key]}</g>` : ''; y += p.h; return g; }).join(''); };
  return doc({
    w: W, h: H, top: 14, bottom: 14, title: parts.map((p) => p.title).join(' '),
    css: FONT + SWAY + parts.map((p) => p.css ?? '').join(''),
    body: `<defs>${GRAIN}${grad('sea', SEA.map((c, i) => [i / (SEA.length - 1), c]))}${parts.map((p) => p.defs ?? '').join('')}</defs>`
      + `<rect y="${HZ - 1}" width="${W}" height="${H - HZ + 1}" fill="url(#sea)"/>${layer('body')}`
      + stem(`M${STEM_X} ${ground + 440}C138 ${ground + 300} ${STEM_X} ${ground + 200} ${STEM_X} ${ground}V${top}C${STEM_X} 560 128 420 142 300C158 150 330 96 372 236`)
      + `<rect width="${W}" height="${H}" fill="url(#gr)"/>${layer('over')}`,
  });
}
