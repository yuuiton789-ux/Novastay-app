// nest-store.jsx — central reactive state + localStorage persistence
// Single source of truth for: favorites · applications · messages · custom
// listings · profile edits · roommate likes · toasts.

const STORE_KEY = 'nest.app.state.v2';

const initialState = {
  favorites: [],            // listing ids
  applications: [],         // {id, listingId, stage, when, note, mode, createdAt}
  messageThreads: {},       // chatId -> [{from, text, t, lang, translated?, pending?}]
  customListings: [],       // user-published listings (full shape)
  publishDraft: null,       // in-progress publish wizard state
  profile: {},              // patches on top of NEST_DATA.me
  roommates: { liked: [], passed: [] },
  searchHistory: [],        // user's recent AI search queries
  cityFilter: null,
  priceMin: null,
  priceMax: null,
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return initialState;
    return { ...initialState, ...JSON.parse(raw) };
  } catch { return initialState; }
}

const _subs = new Set();
let _state = loadState();
let _transient = { toasts: [] };

function _save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(_state)); } catch {}
}
function _notify() { _subs.forEach(fn => fn()); }

const store = {
  get() { return _state; },
  getTransient() { return _transient; },
  set(patch) {
    _state = typeof patch === 'function' ? patch(_state) : { ..._state, ...patch };
    _save(); _notify();
  },
  setTransient(patch) {
    _transient = typeof patch === 'function' ? patch(_transient) : { ..._transient, ...patch };
    _notify();
  },
  subscribe(fn) { _subs.add(fn); return () => _subs.delete(fn); },
  reset() { _state = initialState; _save(); _notify(); },
};

// ─── React hook ───────────────────────────────────────────────
function useStore() {
  const [, force] = useState(0);
  useEffect(() => store.subscribe(() => force(x => x + 1)), []);
  return _state;
}
function useTransient() {
  const [, force] = useState(0);
  useEffect(() => store.subscribe(() => force(x => x + 1)), []);
  return _transient;
}

// ─── Actions ──────────────────────────────────────────────────
function toggleFavorite(id) {
  store.set(s => ({
    ...s,
    favorites: s.favorites.includes(id)
      ? s.favorites.filter(x => x !== id)
      : [...s.favorites, id],
  }));
  showToast(_state.favorites.includes(id) ? '已收藏' : '已取消收藏');
}
function isFavorite(id) { return _state.favorites.includes(id); }

function createApplication({ listingId, stage = 'saved', when = '刚刚', note = '', mode }) {
  const id = 'A' + Date.now().toString(36);
  store.set(s => ({
    ...s,
    applications: [
      { id, listingId, stage, when, note, mode, createdAt: Date.now() },
      ...s.applications.filter(a => !(a.listingId === listingId && a.stage === stage)),
    ],
  }));
  return id;
}
function updateApplicationStage(id, stage) {
  store.set(s => ({
    ...s,
    applications: s.applications.map(a => a.id === id ? { ...a, stage } : a),
  }));
}
function removeApplication(id) {
  store.set(s => ({ ...s, applications: s.applications.filter(a => a.id !== id) }));
}

function getThread(chatId) {
  return _state.messageThreads[chatId];
}
function ensureThread(chatId) {
  if (_state.messageThreads[chatId]) return;
  // Seed from NEST_DATA if exists
  const seed = window.NEST_DATA.chats.find(c => c.id === chatId);
  if (seed) {
    store.set(s => ({
      ...s,
      messageThreads: { ...s.messageThreads, [chatId]: seed.messages },
    }));
  }
}
function appendMessage(chatId, msg) {
  store.set(s => ({
    ...s,
    messageThreads: {
      ...s.messageThreads,
      [chatId]: [...(s.messageThreads[chatId] || []), msg],
    },
  }));
}
function updateMessage(chatId, idx, patch) {
  store.set(s => ({
    ...s,
    messageThreads: {
      ...s.messageThreads,
      [chatId]: (s.messageThreads[chatId] || []).map((m, i) => i === idx ? { ...m, ...patch } : m),
    },
  }));
}

// Custom listings (from publish wizard)
function publishListing(listing) {
  const id = listing.id || ('U' + Date.now().toString(36));
  const newL = { ...listing, id, host: window.NEST_DATA.me ? {
    name: (window.NEST_DATA.me.name || 'You'), avatar: window.NEST_DATA.me.avatar,
    verified: true, responseHr: 1, listings: 1, joined: '2026',
  } : {} };
  store.set(s => ({
    ...s,
    customListings: [newL, ...s.customListings.filter(l => l.id !== id)],
    publishDraft: null,
  }));
  return id;
}
function saveDraft(draft) {
  store.set({ publishDraft: draft });
}

// Profile
function patchProfile(patch) {
  store.set(s => ({ ...s, profile: { ...s.profile, ...patch } }));
}

// Roommates
function likeRoommate(id) {
  store.set(s => ({ ...s, roommates: { ...s.roommates, liked: [...s.roommates.liked, id] } }));
}
function passRoommate(id) {
  store.set(s => ({ ...s, roommates: { ...s.roommates, passed: [...s.roommates.passed, id] } }));
}

// Search history
function pushSearchHistory(q) {
  store.set(s => ({
    ...s,
    searchHistory: [q, ...s.searchHistory.filter(x => x !== q)].slice(0, 8),
  }));
}

// Filter
function setFilter(patch) {
  store.set(s => ({ ...s, ...patch }));
}

// ─── Toast ────────────────────────────────────────────────────
function showToast(message, kind = 'info') {
  const id = Date.now() + Math.random();
  store.setTransient(t => ({
    ...t,
    toasts: [...t.toasts, { id, message, kind }],
  }));
  setTimeout(() => {
    store.setTransient(t => ({ ...t, toasts: t.toasts.filter(x => x.id !== id) }));
  }, 2400);
}

// ─── Combined listing accessor (data + custom) ─────────────────
function getAllListings() {
  const data = window.NEST_DATA.listings;
  const custom = _state.customListings;
  return [...custom, ...data];
}
function findListingById(id) {
  return getAllListings().find(l => l.id === id);
}

// ─── Profile getter merged with store patches ──────────────────
function getMergedProfile() {
  return { ...window.NEST_DATA.me, ..._state.profile };
}

Object.assign(window, {
  NEST_STORE: store,
  useStore, useTransient,
  toggleFavorite, isFavorite,
  createApplication, updateApplicationStage, removeApplication,
  getThread, ensureThread, appendMessage, updateMessage,
  publishListing, saveDraft,
  patchProfile, getMergedProfile,
  likeRoommate, passRoommate,
  pushSearchHistory, setFilter,
  showToast,
  getAllListings, findListingById,
});
