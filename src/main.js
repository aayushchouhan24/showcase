import { types, projects } from "./projects.js";

const $ = (id) => document.getElementById(id);
const base = import.meta.env.BASE_URL;
const CDN = 'https://ik.imagekit.io/technoaayush/portfolio/'; // every picture and film lives there, none in this repo
const LOOP_V = 8; // bump after re-uploading a card loop or replacing its poster, so browsers drop the cached copy
const shotOf = (p) => CDN + (p.shot || `shots/${p.id}.webp`);
// npm cards are a still picture; a card can borrow another card's preview (p.preview)
const previewOf = (p) => (p.view === 'npm' || p.fresh ? shotOf(p) : CDN + (p.preview || `previews/${p.id}.webp`));
const mediaTag = (s, alt = '', lazy = '') => /\.mp4$/.test(s) ? `<video ${lazy ? 'data-' : 'autoplay '}src="${/^https?:/.test(s) ? s : CDN + s}" muted loop playsinline preload="none"${alt ? ' controls' : ''}></video>` : `<img src="${CDN + s}" alt="${alt}"${lazy}>`;
// Grid videos get data-src and load only when their card nears the screen, and pause off-screen (ImageKit bandwidth).
const vio = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting: on }) => {
  if (!on) return v.pause();
  if (!v.getAttribute('src')) v.src = v.dataset.src;
  v.play().catch(() => {});
}), { rootMargin: '200px' });
const srcOf = (p) => (p.view === 'live' ? p.url : p.view === 'local' ? `${base}p/${p.slug}/index.html` : p.view === 'readme' ? `${base}readme/${p.code}.html` : p.view === 'npm' ? p.url : p.view === 'info' ? p.url : /^https?:/.test(p.src || p.images[0]) ? (p.src || p.images[0]) : CDN + (p.src || p.images[0]));

let shown = projects;
let current = -1;
let sel = new Set(); // selected types; a card must have all of them
let query = '';
const textOf = (p) => [p.title, p.kind, p.desc, ...p.types].join(' ').toLowerCase();
let moreTypes = false;

const LANGS = ['JS / TS', 'Python', 'C++', 'Java', 'Flutter'];

// main types first (in the order of `types`), then every other type by how many projects have it.
// Types used by two projects or fewer are left out of the filters (still on the card and searchable), unless selected.
function allTypes() {
  const n = {};
  projects.forEach((p) => p.types.forEach((t) => (n[t] = (n[t] || 0) + 1)));
  const show = (t) => n[t] > 2 || sel.has(t);
  const rest = Object.keys(n).filter((t) => !types.includes(t) && !LANGS.includes(t) && show(t)).sort((a, b) => n[b] - n[a] || a.localeCompare(b));
  return { main: types.filter((t) => !LANGS.includes(t) && n[t] && show(t)), rest, langs: LANGS.filter((t) => n[t] && show(t)), n };
}

function renderFilters() {
  const { main, rest, langs, n } = allTypes();
  const btn = (t) => `<button data-type="${t}" aria-pressed="${sel.has(t)}">${t} <span>${n[t]}</span></button>`;
  // keep selected extra types visible even when the list is folded
  const extra = moreTypes ? rest : rest.filter((t) => sel.has(t));
  $('filters').innerHTML =
    `<button data-type="" aria-pressed="${!sel.size}">All <span>${projects.length}</span></button>` +
    main.map(btn).join('') +
    extra.map(btn).join('') +
    (rest.length ? `<button class="more" data-more>${moreTypes ? 'FEWER ▴' : `+${rest.length} MORE ▾`}</button>` : '');
  $('langs').innerHTML = langs.map(btn).join('');
}

function renderGrid() {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  shown = projects.filter((p) => [...sel].every((t) => p.types.includes(t)) && words.every((w) => textOf(p).includes(w)));
  renderFilters();
  $('n-shown').textContent = `${shown.length} of ${projects.length}`;
  $('f-clear').hidden = !sel.size && !query;
  $('grid').innerHTML = shown
    .map(
      (p, i) => `
    <button class="card${i === 0 && shown.length === projects.length ? ' big' : ''}" data-i="${i}" data-id="${p.id}">
      <div class="thumb">
        <span class="ph">${p.title}</span>
        ${p.view === 'collage'
          ? `<div class="collage n${p.images.length}">${p.images.map((s) => mediaTag(s, '', ' loading="lazy"')).join('')}</div>`
          : p.anim
            ? `<video data-src="${CDN}shots/${p.id}.mp4?v=${LOOP_V}" poster="${shotOf(p)}?v=${LOOP_V}" muted loop playsinline preload="none"></video>`
            : `<img src="${previewOf(p)}" data-fallback="${shotOf(p)}" alt="" loading="lazy" onerror="if(this.dataset.fallback){this.src=this.dataset.fallback;this.dataset.fallback=''}else this.remove()">`}
        <span class="badge">${p.view === 'npm' ? 'NPM ↗' : p.view === 'readme' ? 'README · CODE ↗' : p.view === 'info' ? (p.url ? 'ABOUT · CODE ↗' : 'ABOUT') : p.view === 'video' ? '▶ VIDEO' : p.view === 'collage' ? (p.url ? 'SCREENSHOTS · CODE ↗' : 'PHOTOS') : p.view === 'live' ? '● LIVE' : '● RUNS HERE'}</span>
      </div>
      <div class="body">
        <span class="kind">${p.kind}</span>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="tags">${p.types.map((t) => `<span>${t}</span>`).join('')}</div>
      </div>
    </button>`
    )
    .join('');
  vio.disconnect();
  $('grid').querySelectorAll('video[data-src]').forEach((v) => vio.observe(v));
  $('n-projects').textContent = projects.length;
  // every project lands in exactly one bucket, so the lines add up to the total
  const demo = (p) => (p.view === 'live' && /demo UI/.test(p.kind)) || (p.view === 'video' && !p.keyed);
  const bucket = (p) => ((p.view === 'live' && !demo(p)) || p.keyed ? 'live' : demo(p) ? 'demo' : p.view === 'npm' ? 'npm' : 'code');
  const count = (b) => projects.filter((p) => bucket(p) === b).length;
  for (const b of ['live', 'demo', 'npm', 'code']) $('n-' + b).textContent = count(b);
}

function open(i) {
  current = (i + shown.length) % shown.length;
  const p = shown[current];
  $('v-title').textContent = p.title;
  $('v-kind').textContent = p.kind;
  $('v-desc').textContent = p.desc;
  const src = srcOf(p);
  $('v-open').href = p.url || src || ''; // repo cards open their GitHub page
  $('v-open').hidden = !(p.url || src);
  $('v-gh').href = p.repo || '';
  $('v-gh').hidden = !p.repo || p.repo === $('v-open').href;
  $('v-photos').hidden = !p.photos;
  $('v-photos').dataset.label = p.photos?.every((s) => s.endsWith('.mp4')) ? 'VIDEO' : 'PHOTOS';
  $('v-code').hidden = !p.code;
  setMode(p, home(p));
  if (!$('viewer').open) $('viewer').showModal();
  history.replaceState(null, '', '#' + p.id);
}

// extra views on top of the main one: 'photos' (p.photos) or 'code' (rendered GitHub README).
// photosFirst cards open on their photos/video, with the running app one click away.
const home = (p) => (p.photosFirst ? 'photos' : null);
let mode = null;
function setMode(p, m) {
  mode = m;
  $('v-photos').textContent = m === 'photos' ? (p.photosFirst ? 'APP' : 'BACK') : $('v-photos').dataset.label;
  $('v-code').textContent = m === 'code' ? 'BACK' : 'CODE';
  if (m === 'code') $('v-stage').innerHTML = `<iframe src="${base}readme/${p.code}.html" title="${p.title} README"></iframe>`;
  else show(p, m === 'photos');
}

function show(p, photos) {
  const stage = $('v-stage');
  const src = srcOf(p);
  if (p.view === 'info') {
    // private or offline work: no build to show, just what it is
    stage.innerHTML = `<div class="info"><h2>${p.title}</h2><p>${p.desc}</p><div class="tags">${p.types.map((t) => `<span>${t}</span>`).join('')}</div><p class="note">${p.note || (p.url ? 'Press OPEN for the code.' : 'Private or internal build: the code is not public.')}</p></div>`;
  } else if (p.view === 'npm') {
    // npmjs.com refuses to be framed, so this is a local copy of the package page (built by npmpages.py)
    stage.innerHTML = `<iframe src="${base}npmpage/${p.url.split('/package/')[1]}.html" title="${p.title} on npm"></iframe>`;
  } else if (p.view === 'video') {
    stage.innerHTML = `<video src="${src}" poster="${shotOf(p)}" controls autoplay muted loop playsinline></video>`;
  } else if (photos) {
    // a row at full height, scrolled sideways: photos of any shape, no black bars
    stage.innerHTML = `<div class="vstrip">${p.photos.map((s) => mediaTag(s, p.title)).join('')}</div>`;
  } else if (p.view === 'collage') {
    const media = p.images, n = media.length;
    const cols = n <= 3 ? n : Math.ceil(Math.sqrt(n)), rem = n % cols;
    stage.innerHTML = `<div class="vcollage" style="--cols:${cols}">${media.map((s) => mediaTag(s, p.title)).join('')}</div>`;
    // last item stretches over the empty cells of a short last row
    if (rem) stage.querySelector('.vcollage').lastElementChild.style.gridColumn = `span ${cols - rem + 1}`;
  } else if (p.noFrame) {
    stage.innerHTML = `<div class="blocked"><img src="${shotOf(p)}" alt="Screenshot of ${p.title}"><p>${p.title} runs on its own page. <a href="${src}" target="_blank" rel="noopener">Open ${p.title} ↗</a></p></div>`;
  } else {
    stage.innerHTML = `<div class="loading">Loading ${p.title}…</div><iframe src="${src}" title="${p.title}" allow="autoplay; fullscreen; camera; microphone; xr-spatial-tracking; cross-origin-isolated" allowfullscreen></iframe>`;
    stage.querySelector('iframe').addEventListener('load', () => stage.querySelector('.loading')?.remove());
  }
}

function close() {
  $('viewer').close();
}

$('viewer').addEventListener('close', () => {
  if ($('viewer').open) return; // 'close' fires async; skip if already reopened
  $('v-stage').innerHTML = '';
  history.replaceState(null, '', location.pathname);
});

$('langs').addEventListener('click', (e) => {
  const t = e.target.closest('button')?.dataset.type;
  if (!t) return;
  sel.has(t) ? sel.delete(t) : sel.add(t);
  renderGrid();
});

$('filters').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.hasAttribute('data-more')) return (moreTypes = !moreTypes), renderFilters();
  const t = b.dataset.type;
  if (!t) sel.clear();
  else sel.has(t) ? sel.delete(t) : sel.add(t);
  renderGrid();
});

$('grid').addEventListener('click', (e) => {
  const c = e.target.closest('.card');
  if (!c) return;
  open(+c.dataset.i);
});

$('q').addEventListener('input', (e) => {
  query = e.target.value;
  renderGrid();
});

$('f-clear').addEventListener('click', () => {
  sel.clear();
  query = $('q').value = '';
  renderGrid();
});

$('v-close').addEventListener('click', close);
$('v-photos').addEventListener('click', () => setMode(shown[current], mode === 'photos' ? null : 'photos'));
$('v-code').addEventListener('click', () => setMode(shown[current], mode === 'code' ? home(shown[current]) : 'code'));
$('v-prev').addEventListener('click', () => open(current - 1));
$('v-next').addEventListener('click', () => open(current + 1));
document.addEventListener('keydown', (e) => {
  if (!$('viewer').open) return;
  if (e.key === 'ArrowLeft') open(current - 1);
  if (e.key === 'ArrowRight') open(current + 1);
});

renderGrid();

// a game controller moves a pointer over the page (same file as in the portfolio)
addEventListener('gamepadconnected', () => import('./pad.js'), { once: true });

// deep link: #project-id opens that project
const hit = projects.findIndex((p) => p.id === location.hash.slice(1));
if (hit >= 0) open(hit);

// Inside the portfolio this page hangs in a frame: Escape goes back to the street there, and links leave the frame.
if (parent !== window) {
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !document.querySelector('dialog[open]')) parent.postMessage('shut', '*'); });
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href^=http]'); if (a) a.target = '_blank'; }, true);
}
