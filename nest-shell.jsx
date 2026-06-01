// nest-shell.jsx — mobile app shell: navigation context, tab bar, screen frame

const { createContext: __createContext } = React;

// ────────────────────────────────────────────────────────────
// Navigation: simple stack-based router with tab roots
// ────────────────────────────────────────────────────────────
const NavCtx = React.createContext(null);

function useNav() {
  return React.useContext(NavCtx);
}

function NavProvider({ children, initial = { screen: 'discover' } }) {
  const [stack, setStack] = useState([initial]);
  const top = stack[stack.length - 1];

  const api = useMemo(() => ({
    top,
    stack,
    push: (s) => setStack(p => [...p, s]),
    pop: () => setStack(p => p.length > 1 ? p.slice(0, -1) : p),
    replace: (s) => setStack(p => [...p.slice(0, -1), s]),
    reset: (s) => setStack([s]),
    go: (screen, params = {}) => setStack(p => [...p, { screen, ...params }]),
  }), [stack, top]);

  return <NavCtx.Provider value={api}>{children}</NavCtx.Provider>;
}

// ────────────────────────────────────────────────────────────
// Top app bar — used by inner screens (not Discover)
// ────────────────────────────────────────────────────────────
function NestAppBar({ title, subtitle, onBack, right, transparent, dark }) {
  const nav = useNav();
  return (
    <div style={{
      position: 'relative', zIndex: 5,
      height: 52, flexShrink: 0,
      display: 'flex', alignItems: 'center',
      padding: '0 12px',
      background: transparent ? 'transparent' : 'var(--paper)',
      borderBottom: transparent ? '0' : '1px solid var(--line)',
      color: dark ? '#fff' : 'var(--ink)',
    }}>
      <button
        className="icon-btn"
        onClick={onBack || (() => nav.pop())}
        style={{
          width: 36, height: 36,
          background: dark ? 'rgba(255,255,255,0.14)' : 'var(--card)',
          color: dark ? '#fff' : 'var(--ink)',
          border: dark ? '0' : '1px solid var(--line)',
          backdropFilter: dark ? 'blur(20px)' : undefined,
        }}
      >
        <Icon name="back" size={18}/>
      </button>
      <div style={{ flex: 1, textAlign: 'center', overflow: 'hidden' }}>
        {title && (
          <div style={{
            fontSize: 14, fontWeight: 600,
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
            color: 'inherit',
          }}>{title}</div>
        )}
        {subtitle && (
          <div className="kicker" style={{ fontSize: 9, marginTop: 1, color: dark ? 'rgba(255,255,255,0.65)' : undefined }}>{subtitle}</div>
        )}
      </div>
      <div style={{ minWidth: 36, display: 'flex', justifyContent: 'flex-end' }}>
        {right}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Tab bar — 5 tabs · Discover · Map · Applications · Messages · Profile
// ────────────────────────────────────────────────────────────
const TABS = [
  { id: 'discover',     label: '探索', labelEn: 'Discover',  icon: 'home' },
  { id: 'map',          label: '地图', labelEn: 'Map',       icon: 'map' },
  { id: 'applications', label: '申请', labelEn: 'Tracker',   icon: 'calendar' },
  { id: 'inbox',        label: '消息', labelEn: 'Inbox',     icon: 'message' },
  { id: 'profile',      label: '我',   labelEn: 'You',       icon: 'user' },
];

function NestTabBar({ active, onTab, bilingual }) {
  return (
    <div className="nest-tabbar">
      {TABS.map(t => (
        <button
          key={t.id}
          className={'nest-tab' + (active === t.id ? ' active' : '')}
          onClick={() => onTab(t.id)}
        >
          <span className="dot"/>
          <Icon
            name={t.icon}
            size={22}
            strokeWidth={active === t.id ? 2 : 1.6}
            style={{ color: active === t.id ? 'var(--persimmon)' : 'var(--ink-3)' }}
          />
          <span style={{ marginTop: 1 }}>
            {bilingual === 'en' ? t.labelEn : t.label}
          </span>
        </button>
      ))}
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Lookup helpers (rely on window.NEST_DATA)
// ────────────────────────────────────────────────────────────
function useData() {
  return window.NEST_DATA;
}
function findListing(id) {
  return window.NEST_DATA.listings.find(l => l.id === id);
}
function findChat(id) {
  return window.NEST_DATA.chats.find(c => c.id === id);
}

Object.assign(window, {
  NavCtx, NavProvider, useNav,
  NestAppBar, NestTabBar, TABS,
  useData, findListing, findChat,
});
