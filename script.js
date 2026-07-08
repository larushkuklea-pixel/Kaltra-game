/* ============================================================================
   KALTRA — Dress Up Game
   Pure Vanilla JavaScript (ES6). DOM Manipulation, LocalStorage, no deps.
   ============================================================================ */

'use strict';

/* ---------------------------------------------------------------------------
   1. DATA
--------------------------------------------------------------------------- */

const DOLLS = [
  { id: 'doll1', name: 'Mia',  skin: '#ffe0c2', eye: '#6b2d5c', lip: '#e08a9a', hairColorDefault: '#7a3b28' },
  { id: 'doll2', name: 'Luna', skin: '#f6c9a0', eye: '#4a2740', lip: '#c96b86', hairColorDefault: '#2b2320' },
  { id: 'doll3', name: 'Zara', skin: '#8d5a3c', eye: '#3a2050', lip: '#a8506b', hairColorDefault: '#1a1a1a' },
];

// group: which slot a clothing item occupies ('dress' | 'top' | 'bottom' | 'shoes' | 'hair')
const CATEGORIES = [
  { key: 'dresses', label: 'Dresses', emoji: '👗', group: 'dress', items: [
    { id: 'dr_princess', name: 'Princess Dress', emoji: '👗', color: '#ff8ec8', price: 0,  points: 10 },
    { id: 'dr_party',    name: 'Party Dress',    emoji: '💃', color: '#ff4fa3', price: 25, points: 10 },
    { id: 'dr_casual',   name: 'Casual Dress',   emoji: '👚', color: '#ffb6d9', price: 15, points: 10 },
  ]},
  { key: 'tops', label: 'Tops', emoji: '👚', group: 'top', items: [
    { id: 'top_shirt',   name: 'Shirt',    emoji: '👕', color: '#ffd6ea', price: 0,  points: 8 },
    { id: 'top_tshirt',  name: 'T-shirt',  emoji: '👕', color: '#ff9fcb', price: 10, points: 8 },
    { id: 'top_sweater', name: 'Sweater',  emoji: '🧶', color: '#e75480', price: 20, points: 8 },
  ]},
  { key: 'pants', label: 'Pants', emoji: '👖', group: 'bottom', items: [
    { id: 'pt_jeans',    name: 'Jeans',     emoji: '👖', color: '#c76b9b', price: 0,  points: 8 },
    { id: 'pt_shorts',   name: 'Shorts',    emoji: '🩳', color: '#ff8ec8', price: 10, points: 8 },
    { id: 'pt_leggings', name: 'Leggings',  emoji: '🦵', color: '#a94b7a', price: 15, points: 8 },
  ]},
  { key: 'skirts', label: 'Skirts', emoji: '👗', group: 'bottom', items: [
    { id: 'sk_mini',     name: 'Mini Skirt',      emoji: '👗', color: '#ff6fb0', price: 0,  points: 8 },
    { id: 'sk_pink',     name: 'Pink Skirt',      emoji: '🎀', color: '#ff9fd0', price: 12, points: 8 },
    { id: 'sk_princess', name: 'Princess Skirt',  emoji: '👑', color: '#ffc2e0', price: 30, points: 8 },
  ]},
  { key: 'shoes', label: 'Shoes', emoji: '👠', group: 'shoes', items: [
    { id: 'sh_sneak',   name: 'Sneakers', emoji: '👟', color: '#ffffff', price: 0,  points: 5 },
    { id: 'sh_boots',   name: 'Boots',    emoji: '🥾', color: '#a94b7a', price: 15, points: 5 },
    { id: 'sh_heels',   name: 'Heels',    emoji: '👠', color: '#ff2f90', price: 25, points: 5 },
    { id: 'sh_sandals', name: 'Sandals',  emoji: '👡', color: '#ffd6ea', price: 10, points: 5 },
  ]},
  { key: 'hair', label: 'Hair', emoji: '💇', group: 'hair', items: [
    { id: 'hr_long',    name: 'Long Hair',  emoji: '👩',        color: '#7a3b28', price: 0,  points: 5 },
    { id: 'hr_short',   name: 'Short Hair', emoji: '👧',        color: '#2b2320', price: 10, points: 5 },
    { id: 'hr_curly',   name: 'Curly Hair', emoji: '👩‍🦱',     color: '#a85c32', price: 15, points: 5 },
    { id: 'hr_pony',    name: 'Ponytail',   emoji: '🎀',        color: '#5c3a21', price: 12, points: 5 },
    { id: 'hr_braids',  name: 'Braids',     emoji: '👧',        color: '#3d2b1f', price: 18, points: 5 },
  ]},
  { key: 'makeup', label: 'Makeup', emoji: '💄', group: 'makeup', multi: true, items: [
    { id: 'mk_lip',       name: 'Lipstick',  emoji: '💋', color: '#ff2f90', price: 5, points: 10 },
    { id: 'mk_mascara',   name: 'Mascara',   emoji: '👁',  color: '#2b2320', price: 5, points: 10 },
    { id: 'mk_blush',     name: 'Blush',     emoji: '😊', color: '#ff9fbf', price: 5, points: 10 },
    { id: 'mk_eyeshadow', name: 'Eyeshadow', emoji: '✨', color: '#ffb6d9', price: 5, points: 10 },
  ]},
  { key: 'accessories', label: 'Accessories', emoji: '👑', group: 'accessory', multi: true, items: [
    { id: 'ac_crown',     name: 'Crown',     emoji: '👑', price: 30, points: 10 },
    { id: 'ac_necklace',  name: 'Necklace',  emoji: '📿', price: 15, points: 10 },
    { id: 'ac_earrings',  name: 'Earrings',  emoji: '💎', price: 10, points: 10 },
    { id: 'ac_bracelet',  name: 'Bracelet',  emoji: '🔗', price: 8,  points: 10 },
    { id: 'ac_glasses',   name: 'Glasses',   emoji: '👓', price: 12, points: 10 },
    { id: 'ac_bag',       name: 'Bag',       emoji: '👜', price: 18, points: 10 },
    { id: 'ac_hairclip',  name: 'Hair Clip', emoji: '🎀', price: 6,  points: 10 },
  ]},
];

const BACKGROUNDS = [
  { id: 'princess-room',  name: 'Princess Room',  emoji: '🏰', css: 'linear-gradient(160deg,#ffd6ea,#ff9fd0)' },
  { id: 'flower-garden',  name: 'Flower Garden',  emoji: '🌸', css: 'linear-gradient(160deg,#ffe9f5,#c8f7c5)' },
  { id: 'royal-castle',   name: 'Royal Castle',   emoji: '👑', css: 'linear-gradient(160deg,#e6d3ff,#ffb6d9)' },
  { id: 'fashion-runway', name: 'Fashion Runway', emoji: '✨', css: 'linear-gradient(160deg,#2b2038,#ff4fa3)' },
  { id: 'rainbow-world',  name: 'Rainbow World',  emoji: '🌈', css: 'linear-gradient(120deg,#ffd6ea,#c2e9ff,#fff3b0)' },
  { id: 'magic-clouds',   name: 'Magic Clouds',   emoji: '☁',  css: 'linear-gradient(160deg,#eaf6ff,#ffe4ef)' },
];

const ACHIEVEMENT_DEFS = [
  { id: 'ach_fashionqueen', name: 'Fashion Queen',    emoji: '👑', test: s => s.totalScore >= 200 },
  { id: 'ach_pinklover',    name: 'Pink Lover',        emoji: '🌸', test: s => s.savedOutfits.length >= 1 },
  { id: 'ach_princess',     name: 'Princess Designer', emoji: '✨', test: s => s.savedOutfits.some(o => Object.keys(o.outfitSummary || {}).length >= 6) },
  { id: 'ach_creative',     name: 'Creative Girl',     emoji: '💖', test: s => s.savedOutfits.length >= 5 },
  { id: 'ach_master',       name: 'Master Stylist',    emoji: '🏆', test: s => s.coins >= 150 },
];

const ALL_ITEMS = {};
CATEGORIES.forEach(cat => cat.items.forEach(it => { ALL_ITEMS[it.id] = { ...it, catKey: cat.key, group: cat.group, multi: !!cat.multi }; }));

/* ---------------------------------------------------------------------------
   2. STATE
--------------------------------------------------------------------------- */

const STORAGE_KEY = 'kaltra_state_v1';

function emptyOutfit() {
  return { dress: null, top: null, bottom: null, shoes: null, hair: 'hr_long', makeup: {}, accessory: {} };
}

function defaultState() {
  const dolls = {};
  DOLLS.forEach(d => { dolls[d.id] = { outfit: emptyOutfit(), background: 'princess-room' }; });
  return {
    coins: 40,
    stars: 0,
    totalScore: 0,
    unlocked: { hr_long: true, dr_princess: true, top_shirt: true, pt_jeans: true, sk_mini: true, sh_sneak: true },
    achievements: [],
    savedOutfits: [],
    lastDailyReward: null,
    settings: { music: false, sfx: true, dark: false },
    currentDoll: 'doll1',
    dolls,
  };
}

let STATE = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    // shallow-merge to survive future field additions
    return { ...defaultState(), ...parsed, dolls: { ...defaultState().dolls, ...(parsed.dolls || {}) } };
  } catch (e) {
    console.warn('Kaltra: could not load saved data, starting fresh.', e);
    return defaultState();
  }
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE)); }
  catch (e) { console.warn('Kaltra: could not save data.', e); }
}

function currentDollState() { return STATE.dolls[STATE.currentDoll]; }
function currentOutfit() { return currentDollState().outfit; }

/* Undo / Redo history (in-memory only, per session) */
const history = { stack: [], pointer: -1 };
function pushHistory() {
  const snap = JSON.stringify(currentOutfit());
  history.stack = history.stack.slice(0, history.pointer + 1);
  history.stack.push(snap);
  history.pointer = history.stack.length - 1;
  updateUndoRedoButtons();
}
function undo() {
  if (history.pointer <= 0) return;
  history.pointer--;
  currentDollState().outfit = JSON.parse(history.stack[history.pointer]);
  refreshGameView();
  updateUndoRedoButtons();
}
function redo() {
  if (history.pointer >= history.stack.length - 1) return;
  history.pointer++;
  currentDollState().outfit = JSON.parse(history.stack[history.pointer]);
  refreshGameView();
  updateUndoRedoButtons();
}
function updateUndoRedoButtons() {
  $('#btnUndo').disabled = history.pointer <= 0;
  $('#btnRedo').disabled = history.pointer >= history.stack.length - 1;
}

/* ---------------------------------------------------------------------------
   3. HELPERS
--------------------------------------------------------------------------- */

function $(sel, root = document) { return root.querySelector(sel); }
function $all(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }
function el(tag, attrs = {}, children = []) {
  const node = document.createElementNS(attrs.__svg ? 'http://www.w3.org/2000/svg' : undefined, tag);
  return node;
}
function svgEl(tag, attrs = {}) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}
// Reliably append a fragment of SVG markup (string) to an <svg> element.
// insertAdjacentHTML on SVG nodes is unreliable across browsers because the
// HTML parser doesn't always create elements in the SVG namespace, so we
// parse the markup as real XML/SVG and import the resulting nodes instead.
function svgAppend(svg, markup) {
  try {
    const doc = new DOMParser().parseFromString(
      `<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`,
      'image/svg+xml'
    );
    const root = doc.documentElement;
    if (!root || root.nodeName === 'parsererror' || doc.getElementsByTagName('parsererror').length) {
      console.warn('Kaltra: SVG markup parse error', markup);
      return;
    }
    Array.from(root.childNodes).forEach(node => {
      svg.appendChild(document.importNode(node, true));
    });
  } catch (e) {
    console.warn('Kaltra: could not render SVG fragment', e);
  }
}
function findDoll(id) { return DOLLS.find(d => d.id === id); }
function findCategory(key) { return CATEGORIES.find(c => c.key === key); }
function findItem(id) { return ALL_ITEMS[id]; }

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => t.classList.remove('show'), 2200);
}

function countWornSlots(outfit) {
  let n = 0;
  if (outfit.dress) n++;
  if (outfit.top) n++;
  if (outfit.bottom) n++;
  if (outfit.shoes) n++;
  if (outfit.hair) n++;
  n += Object.values(outfit.makeup).filter(Boolean).length ? 1 : 0;
  n += Object.values(outfit.accessory).filter(Boolean).length ? 1 : 0;
  return n;
}

function outfitScore(outfit) {
  let score = 0;
  ['dress', 'top', 'bottom', 'shoes', 'hair'].forEach(slot => {
    const id = outfit[slot];
    if (id && findItem(id)) score += findItem(id).points;
  });
  Object.entries(outfit.makeup).forEach(([id, on]) => { if (on && findItem(id)) score += findItem(id).points; });
  Object.entries(outfit.accessory).forEach(([id, on]) => { if (on && findItem(id)) score += findItem(id).points; });
  return score;
}

function isOutfitComplete(outfit) {
  const hasBottom = !!outfit.dress || (!!outfit.top && !!outfit.bottom);
  const hasMakeup = Object.values(outfit.makeup).some(Boolean);
  const hasAccessory = Object.values(outfit.accessory).some(Boolean);
  return hasBottom && !!outfit.shoes && !!outfit.hair && hasMakeup && hasAccessory;
}

/* ---------------------------------------------------------------------------
   4. AUDIO (Web Audio API — no external files needed)
--------------------------------------------------------------------------- */

let audioCtx = null;
function ctx() { if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)(); return audioCtx; }

function playBeep(freq = 660, dur = 0.12, type = 'sine', vol = 0.15) {
  if (!STATE.settings.sfx) return;
  try {
    const c = ctx();
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = vol;
    osc.connect(gain).connect(c.destination);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
    osc.start();
    osc.stop(c.currentTime + dur);
  } catch (e) { /* audio not available */ }
}
const sfx = {
  wear: () => playBeep(740, 0.1, 'sine', 0.12),
  click: () => playBeep(500, 0.06, 'square', 0.06),
  save: () => { playBeep(660, .09); setTimeout(() => playBeep(880, .12), 90); },
  complete: () => { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => playBeep(f, .18, 'triangle', .12), i * 110)); },
  coin: () => playBeep(988, .08, 'square', .08),
};

let musicNodes = null;
function startMusic() {
  if (musicNodes) return;
  try {
    const c = ctx();
    const osc1 = c.createOscillator(); const osc2 = c.createOscillator();
    const gain = c.createGain();
    osc1.type = 'sine'; osc2.type = 'sine';
    osc1.frequency.value = 261.6; osc2.frequency.value = 329.6;
    gain.gain.value = 0.02;
    osc1.connect(gain); osc2.connect(gain); gain.connect(c.destination);
    osc1.start(); osc2.start();
    musicNodes = { osc1, osc2, gain };
  } catch (e) { /* ignore */ }
}
function stopMusic() { if (musicNodes) { musicNodes.osc1.stop(); musicNodes.osc2.stop(); musicNodes = null; } }

/* ---------------------------------------------------------------------------
   5. PARTICLE EFFECTS (confetti / hearts / sparkle)
--------------------------------------------------------------------------- */

function spawnParticles(container, count, glyphs, opts = {}) {
  const rect = container.getBoundingClientRect();
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    const startX = opts.fromCenter ? rect.width / 2 : Math.random() * rect.width;
    p.style.left = startX + 'px';
    p.style.top = (opts.fromTop ? 0 : rect.height * 0.4) + 'px';
    p.style.fontSize = (14 + Math.random() * 16) + 'px';
    p.style.transition = 'transform 1.1s cubic-bezier(.2,.6,.3,1), opacity 1.1s ease';
    container.appendChild(p);
    requestAnimationFrame(() => {
      const dx = (Math.random() - 0.5) * 220;
      const dy = -(80 + Math.random() * 160);
      p.style.transform = `translate(${dx}px, ${dy}px) rotate(${(Math.random() - 0.5) * 300}deg)`;
      p.style.opacity = '0';
    });
    setTimeout(() => p.remove(), 1200);
  }
}
function fxWear() { spawnParticles($('#wearFx'), 6, ['✨', '💖', '⭐']); }
function fxConfetti() { spawnParticles($('#wearFx'), 30, ['🎉', '💖', '✨', '🌸', '⭐', '🦋'], { fromTop: true }); }
function fxHearts() { spawnParticles($('#wearFx'), 16, ['💖', '💕', '💗']); }

/* background decorative floaters on Home/global */
function initBgDecor() {
  const layer = $('#bgDecor');
  const glyphs = ['🌸', '💖', '⭐', '✨', '🦋'];
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('span');
    s.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    s.style.left = Math.random() * 100 + 'vw';
    s.style.animationDuration = (14 + Math.random() * 16) + 's';
    s.style.animationDelay = (Math.random() * 20) + 's';
    layer.appendChild(s);
  }
}

/* ---------------------------------------------------------------------------
   6. DOLL SVG RENDERING
--------------------------------------------------------------------------- */

function garmentDressPath(color) {
  return `<path d="M150 150 C120 150 108 175 104 210 L88 340 C86 352 96 360 108 360 L192 360 C204 360 214 352 212 340 L196 210 C192 175 180 150 150 150 Z" fill="${color}"/>
          <path d="M150 150 C136 150 126 158 120 172 L128 172 C132 162 140 156 150 156 C160 156 168 162 172 172 L180 172 C174 158 164 150 150 150 Z" fill="${color}" opacity=".7"/>`;
}
function garmentTopPath(color, style) {
  let extra = '';
  if (style === 'top_sweater') {
    extra = `<path d="M108 210 L192 210 M108 225 L192 225 M108 240 L192 240" stroke="rgba(255,255,255,.35)" stroke-width="3"/>`;
  } else if (style === 'top_shirt') {
    extra = `<path d="M138 155 L150 172 L162 155" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="3"/>`;
  }
  return `<path d="M150 150 C122 150 110 172 106 200 L100 250 L120 254 L128 205 L128 260 L172 260 L172 205 L180 254 L200 250 L194 200 C190 172 178 150 150 150 Z" fill="${color}"/>${extra}`;
}
function garmentBottomPath(color, id) {
  if (id === 'pt_shorts') {
    return `<path d="M116 258 L184 258 L188 300 L154 300 L150 285 L146 300 L112 300 Z" fill="${color}"/>`;
  }
  if (id === 'sk_mini') {
    return `<path d="M112 258 L188 258 L198 305 L102 305 Z" fill="${color}"/>`;
  }
  if (id === 'sk_pink') {
    return `<path d="M110 258 L190 258 L204 325 L96 325 Z" fill="${color}"/>`;
  }
  if (id === 'sk_princess') {
    return `<path d="M108 258 L192 258 C208 290 214 330 210 350 L90 350 C86 330 92 290 108 258 Z" fill="${color}"/>`;
  }
  // pants (jeans / leggings) — two legs
  return `<path d="M116 258 L144 258 L140 360 L116 360 Z" fill="${color}"/>
          <path d="M156 258 L184 258 L184 360 L160 360 Z" fill="${color}"/>`;
}
function garmentShoesPath(color, id) {
  const base = `<ellipse cx="130" cy="366" rx="16" ry="8" fill="${color}"/><ellipse cx="170" cy="366" rx="16" ry="8" fill="${color}"/>`;
  if (id === 'sh_heels') {
    return `<path d="M118 362 L142 362 L146 372 L114 372 Z" fill="${color}"/><rect x="138" y="366" width="4" height="10" fill="${color}"/>
            <path d="M158 362 L182 362 L186 372 L154 372 Z" fill="${color}"/><rect x="178" y="366" width="4" height="10" fill="${color}"/>`;
  }
  if (id === 'sh_boots') {
    return `<rect x="116" y="348" width="28" height="26" rx="6" fill="${color}"/><rect x="156" y="348" width="28" height="26" rx="6" fill="${color}"/>`;
  }
  return base;
}
function hairBackPath(id, color) {
  switch (id) {
    case 'hr_long': return `<path d="M96 90 C90 150 92 210 100 250 L118 250 C112 190 112 130 118 92 Z" fill="${color}"/><path d="M204 90 C210 150 208 210 200 250 L182 250 C188 190 188 130 182 92 Z" fill="${color}"/>`;
    case 'hr_pony': return `<path d="M204 70 C226 78 232 110 214 128 L200 108 Z" fill="${color}"/>`;
    case 'hr_braids': return `<path d="M100 95 C92 130 94 175 104 205 L118 200 C112 168 112 130 118 96 Z" fill="${color}"/><path d="M200 95 C208 130 206 175 196 205 L182 200 C188 168 188 130 182 96 Z" fill="${color}"/>`;
    default: return '';
  }
}
function hairFrontPath(id, color) {
  switch (id) {
    case 'hr_short': return `<path d="M96 78 C96 40 204 40 204 78 C204 98 190 66 150 66 C110 66 96 98 96 78 Z" fill="${color}"/>`;
    case 'hr_curly': return `<path d="M92 80 C80 55 100 30 122 40 C132 20 168 20 178 40 C200 30 220 55 208 80 C214 100 196 70 150 70 C104 70 86 100 92 80 Z" fill="${color}"/>`;
    default: return `<path d="M96 78 C96 38 204 38 204 78 C204 100 190 62 150 62 C110 62 96 100 96 78 Z" fill="${color}"/>`;
  }
}

function renderDollSVG(svg, dollId, outfit) {
  const doll = findDoll(dollId);
  svg.innerHTML = '';
  const defs = svgEl('defs');
  svg.appendChild(defs);

  // soft ground shadow
  svg.appendChild(svgEl('ellipse', { cx: 150, cy: 480, rx: 90, ry: 16, fill: doll.eye, opacity: '.12' }));

  const hairId = outfit.hair || 'hr_long';
  const hairColor = findItem(hairId) ? findItem(hairId).color : doll.hairColorDefault;

  // hair back
  svgAppend(svg, hairBackPath(hairId, hairColor));

  // body base (skin) — arms + legs + neck, always modest fitted base layer beneath clothes
  svgAppend(svg, `
    <path d="M150 175 L150 260" stroke="${doll.skin}" stroke-width="0" fill="none"/>
    <path d="M108 175 C92 190 84 220 88 250" stroke="${doll.skin}" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="M192 175 C208 190 216 220 212 250" stroke="${doll.skin}" stroke-width="16" fill="none" stroke-linecap="round"/>
    <rect x="138" y="118" width="24" height="30" fill="${doll.skin}"/>
    <path d="M112 258 L144 258 L142 400 L116 400 Z" fill="${doll.skin}"/>
    <path d="M156 258 L188 258 L184 400 L158 400 Z" fill="${doll.skin}"/>
    <path d="M104 200 C100 240 100 320 108 360 L192 360 C200 320 200 240 196 200 C190 165 110 165 104 200 Z" fill="#ffd6ea"/>
  `);

  // shoes
  const shoesColor = outfit.shoes ? findItem(outfit.shoes).color : null;
  if (shoesColor) svgAppend(svg, garmentShoesPath(shoesColor, outfit.shoes));

  // bottoms / dress / top
  if (outfit.dress) {
    svgAppend(svg, garmentDressPath(findItem(outfit.dress).color));
  } else {
    if (outfit.bottom) svgAppend(svg, garmentBottomPath(findItem(outfit.bottom).color, outfit.bottom));
    if (outfit.top) svgAppend(svg, garmentTopPath(findItem(outfit.top).color, outfit.top));
  }

  // neck + head
  svgAppend(svg, `<circle cx="150" cy="95" r="42" fill="${doll.skin}"/>`);

  // makeup: blush + eyeshadow (drawn on face, before eyes/mouth for eyeshadow layering)
  if (outfit.makeup.mk_eyeshadow) {
    svgAppend(svg, `<ellipse cx="135" cy="92" rx="10" ry="5" fill="${findItem('mk_eyeshadow').color}" opacity=".8"/><ellipse cx="165" cy="92" rx="10" ry="5" fill="${findItem('mk_eyeshadow').color}" opacity=".8"/>`);
  }
  // eyes
  const lashes = outfit.makeup.mk_mascara ? `<path d="M126 94 l-5 -4 M126 96 l-6 0 M174 94 l5 -4 M174 96 l6 0" stroke="#2b2320" stroke-width="1.6" stroke-linecap="round"/>` : '';
  svgAppend(svg, `<circle cx="135" cy="96" r="4" fill="${doll.eye}"/><circle cx="165" cy="96" r="4" fill="${doll.eye}"/>${lashes}`);
  // blush
  if (outfit.makeup.mk_blush) {
    svgAppend(svg, `<ellipse cx="124" cy="108" rx="8" ry="5" fill="${findItem('mk_blush').color}" opacity=".7"/><ellipse cx="176" cy="108" rx="8" ry="5" fill="${findItem('mk_blush').color}" opacity=".7"/>`);
  }
  // mouth / lipstick
  const mouthColor = outfit.makeup.mk_lip ? findItem('mk_lip').color : doll.lip;
  svgAppend(svg, `<path d="M138 112 Q150 120 162 112" stroke="${mouthColor}" stroke-width="4" fill="none" stroke-linecap="round"/>`);

  // hair front (over forehead)
  svgAppend(svg, hairFrontPath(hairId, hairColor));

  // glasses (accessory) drawn over eyes
  if (outfit.accessory.ac_glasses) {
    svgAppend(svg, `<circle cx="135" cy="96" r="12" fill="none" stroke="#6b2d5c" stroke-width="2.4"/><circle cx="165" cy="96" r="12" fill="none" stroke="#6b2d5c" stroke-width="2.4"/><line x1="147" y1="96" x2="153" y2="96" stroke="#6b2d5c" stroke-width="2.4"/>`);
  }
  // crown / hair clip
  if (outfit.accessory.ac_crown) {
    svgAppend(svg, `<text x="150" y="48" font-size="34" text-anchor="middle">👑</text>`);
  }
  if (outfit.accessory.ac_hairclip) {
    svgAppend(svg, `<text x="196" y="70" font-size="20" text-anchor="middle">🎀</text>`);
  }
  // earrings
  if (outfit.accessory.ac_earrings) {
    svgAppend(svg, `<text x="108" y="106" font-size="14" text-anchor="middle">💎</text><text x="192" y="106" font-size="14" text-anchor="middle">💎</text>`);
  }
  // necklace
  if (outfit.accessory.ac_necklace) {
    svgAppend(svg, `<text x="150" y="158" font-size="18" text-anchor="middle">📿</text>`);
  }
  // bracelet
  if (outfit.accessory.ac_bracelet) {
    svgAppend(svg, `<text x="90" y="232" font-size="14" text-anchor="middle">🔗</text>`);
  }
  // bag
  if (outfit.accessory.ac_bag) {
    svgAppend(svg, `<text x="212" y="290" font-size="22" text-anchor="middle">👜</text>`);
  }
}

/* ---------------------------------------------------------------------------
   7. VIEW ROUTING
--------------------------------------------------------------------------- */

function showView(name) {
  $all('.view').forEach(v => v.classList.remove('active'));
  const view = $('#view-' + name);
  if (view) view.classList.add('active');
  $all('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === name));
  if (name === 'game') refreshGameView();
  if (name === 'gallery') renderGallery();
  if (name === 'settings') syncSettingsUI();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------------------------------------------------------------------------
   8. RENDER: NAV / TOP STATS
--------------------------------------------------------------------------- */

function renderTopStats() {
  $('#coinCount').textContent = STATE.coins;
  $('#starCount').textContent = STATE.stars;
}

/* ---------------------------------------------------------------------------
   9. RENDER: GAME VIEW (dolls, categories, options, doll svg, background)
--------------------------------------------------------------------------- */

let activeCategoryKey = 'dresses';

function renderDollTabs() {
  const wrap = $('#dollTabs');
  wrap.innerHTML = '';
  DOLLS.forEach(d => {
    const btn = document.createElement('button');
    btn.className = 'doll-tab' + (d.id === STATE.currentDoll ? ' active' : '');
    btn.textContent = '👧 ' + d.name;
    btn.addEventListener('click', () => { switchDoll(d.id); });
    wrap.appendChild(btn);
  });
}
function switchDoll(id) {
  STATE.currentDoll = id;
  history.stack = []; history.pointer = -1;
  pushHistory();
  saveState();
  refreshGameView();
}

function renderCategories() {
  const wrap = $('#catList');
  wrap.innerHTML = '';
  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'cat-btn' + (cat.key === activeCategoryKey ? ' active' : '');
    btn.innerHTML = `<span class="em">${cat.emoji}</span> ${cat.label}`;
    btn.addEventListener('click', () => { activeCategoryKey = cat.key; sfx.click(); renderCategories(); renderOptions(); });
    wrap.appendChild(btn);
  });
}

function isSelected(outfit, item) {
  if (item.group === 'dress') return outfit.dress === item.id;
  if (item.group === 'top') return outfit.top === item.id;
  if (item.group === 'bottom') return outfit.bottom === item.id;
  if (item.group === 'shoes') return outfit.shoes === item.id;
  if (item.group === 'hair') return outfit.hair === item.id;
  if (item.group === 'makeup') return !!outfit.makeup[item.id];
  if (item.group === 'accessory') return !!outfit.accessory[item.id];
  return false;
}

function renderOptions() {
  const cat = findCategory(activeCategoryKey);
  $('#optTitle').textContent = `${cat.emoji} ${cat.label}`;
  const grid = $('#optGrid');
  grid.innerHTML = '';
  const outfit = currentOutfit();
  cat.items.forEach(item => {
    const unlocked = STATE.unlocked[item.id] || item.price === 0;
    const div = document.createElement('div');
    div.className = 'opt-item' + (isSelected(outfit, item) ? ' selected' : '') + (!unlocked ? ' locked' : '');
    div.setAttribute('draggable', 'true');
    div.dataset.itemId = item.id;
    div.innerHTML = `<span class="em">${item.emoji}</span><span class="nm">${item.name}</span>
      <span class="pr">${unlocked ? '✔ E hapur' : '🪙 ' + item.price}</span>`;
    div.addEventListener('click', () => handlePickItem(item, unlocked));
    div.addEventListener('dragstart', e => { e.dataTransfer.setData('text/plain', item.id); });
    grid.appendChild(div);
  });
}

function handlePickItem(item, unlocked) {
  if (!unlocked) {
    if (STATE.coins >= item.price) {
      STATE.coins -= item.price;
      STATE.unlocked[item.id] = true;
      toast(`Ke zhbllokuar "${item.name}"! 🪙`);
      sfx.coin();
    } else {
      toast(`Nuk ke mjaftueshëm monedha për "${item.name}" 🪙`);
      return;
    }
  }
  applyItem(item);
}

function applyItem(item) {
  const outfit = currentOutfit();
  if (item.group === 'dress') {
    outfit.dress = outfit.dress === item.id ? null : item.id;
    if (outfit.dress) { outfit.top = null; outfit.bottom = null; }
  } else if (item.group === 'top') {
    outfit.top = outfit.top === item.id ? null : item.id;
    if (outfit.top) outfit.dress = null;
  } else if (item.group === 'bottom') {
    outfit.bottom = outfit.bottom === item.id ? null : item.id;
    if (outfit.bottom) outfit.dress = null;
  } else if (item.group === 'shoes') {
    outfit.shoes = outfit.shoes === item.id ? null : item.id;
  } else if (item.group === 'hair') {
    outfit.hair = item.id; // always at least one style
  } else if (item.group === 'makeup') {
    outfit.makeup[item.id] = !outfit.makeup[item.id];
  } else if (item.group === 'accessory') {
    outfit.accessory[item.id] = !outfit.accessory[item.id];
  }
  sfx.wear();
  fxWear();
  pushHistory();
  saveState();
  refreshGameView();
  checkCompletion();
}

function renderBackgroundChips() {
  const wrap = $('#bgSelect');
  wrap.innerHTML = '';
  const cur = currentDollState().background;
  BACKGROUNDS.forEach(bg => {
    const chip = document.createElement('button');
    chip.className = 'bg-chip' + (bg.id === cur ? ' active' : '');
    chip.textContent = `${bg.emoji} ${bg.name}`;
    chip.addEventListener('click', () => {
      currentDollState().background = bg.id;
      saveState();
      applyBackground();
      renderBackgroundChips();
      sfx.click();
    });
    wrap.appendChild(chip);
  });
}
function applyBackground() {
  const bg = BACKGROUNDS.find(b => b.id === currentDollState().background) || BACKGROUNDS[0];
  $('#dollScene').style.background = bg.css;
}

function refreshGameView() {
  renderDollTabs();
  renderCategories();
  renderOptions();
  renderBackgroundChips();
  applyBackground();
  renderDollSVG($('#dollSvg'), STATE.currentDoll, currentOutfit());
  const outfit = currentOutfit();
  $('#liveScore').textContent = outfitScore(outfit);
  $('#itemsWorn').textContent = countWornSlots(outfit);
  renderTopStats();
  updateUndoRedoButtons();
}

/* ---------------------------------------------------------------------------
   10. COMPLETION / SCORE / ACHIEVEMENTS
--------------------------------------------------------------------------- */

function checkCompletion() {
  const outfit = currentOutfit();
  if (isOutfitComplete(outfit)) {
    const score = outfitScore(outfit);
    STATE.totalScore += 0; // don't double count until saved; show potential score in modal
    openCongratsModal(score);
  }
}

function starsForScore(score) {
  const n = Math.max(1, Math.min(5, Math.round(score / 20)));
  return '★'.repeat(n) + '☆'.repeat(5 - n);
}

function openCongratsModal(score) {
  $('#modalStars').textContent = starsForScore(score);
  $('#modalScore').textContent = score;
  const badgesWrap = $('#modalBadges');
  badgesWrap.innerHTML = '';
  ACHIEVEMENT_DEFS.forEach(a => {
    if (!STATE.achievements.includes(a.id) && a.test({ ...STATE, totalScore: STATE.totalScore + score })) {
      STATE.achievements.push(a.id);
      const b = document.createElement('span');
      b.className = 'badge-pop';
      b.textContent = `${a.emoji} ${a.name}`;
      badgesWrap.appendChild(b);
    }
  });
  saveState();
  $('#modalCongrats').classList.add('show');
  sfx.complete();
  fxConfetti();
  fxHearts();
}

/* ---------------------------------------------------------------------------
   11. SAVE / GALLERY / DOWNLOAD
--------------------------------------------------------------------------- */

function svgToDataURL(svgElement, size = 340) {
  const clone = svgElement.cloneNode(true);
  clone.setAttribute('width', size);
  clone.setAttribute('height', size * (500 / 300));
  const xml = new XMLSerializer().serializeToString(clone);
  return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(xml)));
}

function saveOutfit() {
  const outfit = currentOutfit();
  const score = outfitScore(outfit);
  const summary = {};
  ['dress', 'top', 'bottom', 'shoes', 'hair'].forEach(s => { if (outfit[s]) summary[s] = outfit[s]; });
  Object.entries(outfit.makeup).forEach(([k, v]) => { if (v) summary[k] = k; });
  Object.entries(outfit.accessory).forEach(([k, v]) => { if (v) summary[k] = k; });

  const record = {
    id: 'out_' + Date.now(),
    dollId: STATE.currentDoll,
    dollName: findDoll(STATE.currentDoll).name,
    outfit: JSON.parse(JSON.stringify(outfit)),
    background: currentDollState().background,
    score,
    outfitSummary: summary,
    date: new Date().toLocaleDateString('sq-AL'),
    thumb: svgToDataURL($('#dollSvg')),
  };
  STATE.savedOutfits.unshift(record);
  STATE.totalScore += score;
  STATE.coins += Math.round(score / 2);
  STATE.stars += starsForScore(score).split('★').length - 1;
  saveState();
  sfx.save();
  toast('Outfit-i u ruajt në Galeri! 💾');
  renderTopStats();
}

function renderGallery() {
  const grid = $('#galleryGrid');
  grid.innerHTML = '';
  if (!STATE.savedOutfits.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">🌸 Ende nuk ke ruajtur asnjë outfit.<br>Shko te Game dhe krijo look-un tënd të parë!</div>`;
    return;
  }
  STATE.savedOutfits.forEach(rec => {
    const card = document.createElement('div');
    card.className = 'gallery-card';
    card.innerHTML = `
      <img class="thumb" src="${rec.thumb}" alt="Outfit for ${rec.dollName}">
      <div style="font-weight:700;">${rec.dollName} · ⭐ ${rec.score} pikë</div>
      <div style="font-size:.7rem;opacity:.7;">${rec.date}</div>
      <div class="row">
        <button class="btn small ghost" data-act="open">👀 Open</button>
        <button class="btn small ghost" data-act="reuse">🔁 Reuse</button>
        <button class="btn small ghost" data-act="delete">🗑 Delete</button>
      </div>`;
    card.querySelector('[data-act="open"]').addEventListener('click', () => openPreviewFromRecord(rec));
    card.querySelector('[data-act="reuse"]').addEventListener('click', () => reuseOutfit(rec));
    card.querySelector('[data-act="delete"]').addEventListener('click', () => deleteOutfit(rec.id));
    grid.appendChild(card);
  });
}
function openPreviewFromRecord(rec) {
  const psvg = $('#previewSvg');
  renderDollSVG(psvg, rec.dollId, rec.outfit);
  $('#modalPreview').classList.add('show');
}
function reuseOutfit(rec) {
  STATE.currentDoll = rec.dollId;
  currentDollState().outfit = JSON.parse(JSON.stringify(rec.outfit));
  currentDollState().background = rec.background;
  saveState();
  showView('game');
  toast('Outfit-i u rikthye te kukulla! ✨');
}
function deleteOutfit(id) {
  STATE.savedOutfits = STATE.savedOutfits.filter(r => r.id !== id);
  saveState();
  renderGallery();
  toast('Outfit-i u fshi.');
}

function downloadOutfitPNG() {
  const svg = $('#dollSvg');
  const clone = svg.cloneNode(true);
  const size = 600;
  clone.setAttribute('width', size);
  clone.setAttribute('height', size * (500 / 300));
  const xml = new XMLSerializer().serializeToString(clone);
  const svgBlob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = size; canvas.height = size * (500 / 300);
    const bgRec = BACKGROUNDS.find(b => b.id === currentDollState().background);
    const c2d = canvas.getContext('2d');
    c2d.fillStyle = '#fff0f8';
    c2d.fillRect(0, 0, canvas.width, canvas.height);
    c2d.drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    const a = document.createElement('a');
    a.download = `kaltra-outfit-${Date.now()}.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();
    toast('Outfit-i u shkarkua! ⬇');
  };
  img.src = url;
}

/* ---------------------------------------------------------------------------
   12. RANDOM / SURPRISE / CHALLENGE
--------------------------------------------------------------------------- */

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function randomOutfit({ unlockedOnly = false } = {}) {
  const outfit = emptyOutfit();
  const useDress = Math.random() > 0.5;
  const dressItems = findCategory('dresses').items.filter(i => !unlockedOnly || STATE.unlocked[i.id] || i.price === 0);
  const topItems = findCategory('tops').items.filter(i => !unlockedOnly || STATE.unlocked[i.id] || i.price === 0);
  const bottomPool = [...findCategory('pants').items, ...findCategory('skirts').items].filter(i => !unlockedOnly || STATE.unlocked[i.id] || i.price === 0);
  const shoeItems = findCategory('shoes').items.filter(i => !unlockedOnly || STATE.unlocked[i.id] || i.price === 0);
  const hairItems = findCategory('hair').items.filter(i => !unlockedOnly || STATE.unlocked[i.id] || i.price === 0);

  if (useDress && dressItems.length) outfit.dress = pick(dressItems).id;
  else { if (topItems.length) outfit.top = pick(topItems).id; if (bottomPool.length) outfit.bottom = pick(bottomPool).id; }
  if (shoeItems.length) outfit.shoes = pick(shoeItems).id;
  if (hairItems.length) outfit.hair = pick(hairItems).id;

  findCategory('makeup').items.forEach(i => { if (!unlockedOnly || STATE.unlocked[i.id] || i.price === 0) outfit.makeup[i.id] = Math.random() > 0.4; });
  findCategory('accessories').items.forEach(i => { if (Math.random() > 0.6 && (!unlockedOnly || STATE.unlocked[i.id] || i.price === 0)) outfit.accessory[i.id] = true; });

  return outfit;
}

function applyRandomOutfit(unlockedOnly) {
  currentDollState().outfit = randomOutfit({ unlockedOnly });
  pushHistory();
  saveState();
  refreshGameView();
  sfx.wear();
  fxWear();
  checkCompletion();
}

/* ---------------------------------------------------------------------------
   13. DAILY REWARD
--------------------------------------------------------------------------- */

function checkDailyReward() {
  const today = new Date().toDateString();
  if (STATE.lastDailyReward === today) return;
  STATE.lastDailyReward = today;
  STATE.coins += 20;
  STATE.stars += 1;
  saveState();
  renderTopStats();
  toast('🎁 Daily Reward: +20 🪙 dhe +1 ⭐ !');
}

/* ---------------------------------------------------------------------------
   14. SETTINGS
--------------------------------------------------------------------------- */

function syncSettingsUI() {
  $('#toggleMusic').checked = STATE.settings.music;
  $('#toggleSfx').checked = STATE.settings.sfx;
  $('#toggleDark').checked = STATE.settings.dark;
}
function applyDarkMode() { document.body.classList.toggle('dark-pink', STATE.settings.dark); }

/* ---------------------------------------------------------------------------
   15. EVENT WIRING
--------------------------------------------------------------------------- */

function wireEvents() {
  $all('.nav-btn, [data-view]').forEach(btn => {
    btn.addEventListener('click', () => { if (btn.dataset.view) showView(btn.dataset.view); });
  });

  $('#btnPrevDoll').addEventListener('click', () => {
    const idx = DOLLS.findIndex(d => d.id === STATE.currentDoll);
    switchDoll(DOLLS[(idx - 1 + DOLLS.length) % DOLLS.length].id);
  });
  $('#btnNextDoll').addEventListener('click', () => {
    const idx = DOLLS.findIndex(d => d.id === STATE.currentDoll);
    switchDoll(DOLLS[(idx + 1) % DOLLS.length].id);
  });
  $('#btnReset').addEventListener('click', () => {
    currentDollState().outfit = emptyOutfit();
    pushHistory(); saveState(); refreshGameView();
    toast('Outfit-i u rivendos.');
  });
  $('#btnUndo').addEventListener('click', undo);
  $('#btnRedo').addEventListener('click', redo);
  $('#btnRandom').addEventListener('click', () => applyRandomOutfit(false));
  $('#btnSurprise').addEventListener('click', () => applyRandomOutfit(true));
  $('#btnChallenge').addEventListener('click', () => {
    applyRandomOutfit(true);
    toast('🏁 Challenge: Vishe kukullën si të tregohet!');
  });
  $('#btnSave').addEventListener('click', saveOutfit);
  $('#btnDownload').addEventListener('click', downloadOutfitPNG);
  $('#btnPreview').addEventListener('click', () => {
    renderDollSVG($('#previewSvg'), STATE.currentDoll, currentOutfit());
    $('#modalPreview').classList.add('show');
  });
  $('#closePreview').addEventListener('click', () => $('#modalPreview').classList.remove('show'));

  $('#modalSave').addEventListener('click', () => { saveOutfit(); $('#modalCongrats').classList.remove('show'); });
  $('#modalPlayAgain').addEventListener('click', () => {
    $('#modalCongrats').classList.remove('show');
    currentDollState().outfit = emptyOutfit();
    pushHistory(); saveState(); refreshGameView();
  });
  $('#modalGallery').addEventListener('click', () => { $('#modalCongrats').classList.remove('show'); showView('gallery'); });

  // drag & drop onto doll scene
  const scene = $('#dollScene');
  scene.addEventListener('dragover', e => { e.preventDefault(); scene.classList.add('dragover'); });
  scene.addEventListener('dragleave', () => scene.classList.remove('dragover'));
  scene.addEventListener('drop', e => {
    e.preventDefault();
    scene.classList.remove('dragover');
    const itemId = e.dataTransfer.getData('text/plain');
    const item = findItem(itemId);
    if (item) {
      const unlocked = STATE.unlocked[item.id] || item.price === 0;
      handlePickItem(item, unlocked);
    }
  });

  // settings
  $('#toggleMusic').addEventListener('change', e => {
    STATE.settings.music = e.target.checked; saveState();
    if (e.target.checked) startMusic(); else stopMusic();
  });
  $('#toggleSfx').addEventListener('change', e => { STATE.settings.sfx = e.target.checked; saveState(); if (e.target.checked) sfx.click(); });
  $('#toggleDark').addEventListener('change', e => { STATE.settings.dark = e.target.checked; saveState(); applyDarkMode(); });
  $('#btnResetData').addEventListener('click', () => {
    if (confirm('A je e sigurt? Kjo do të fshijë të gjitha të dhënat e ruajtura (monedha, galeria, cilësimet).')) {
      localStorage.removeItem(STORAGE_KEY);
      STATE = defaultState();
      saveState();
      applyDarkMode();
      renderTopStats();
      showView('home');
      toast('Të dhënat u fshinë. Fillim i ri! 🌸');
    }
  });
}

/* ---------------------------------------------------------------------------
   16. INIT
--------------------------------------------------------------------------- */

function init() {
  initBgDecor();
  wireEvents();
  applyDarkMode();
  renderTopStats();
  pushHistory();
  checkDailyReward();
  showView('home');
}

document.addEventListener('DOMContentLoaded', init);
