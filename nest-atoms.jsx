// nest-atoms.jsx — shared atoms: icons, avatar, tag, button, card, etc.
// Exposes everything on window so other Babel scripts can use them.

const { useState, useEffect, useRef, useMemo, useCallback } = React;

// ────────────────────────────────────────────────────────────
// Icon set — single source for line icons used across screens.
// All 24×24 viewBox, 1.6 stroke, currentColor, round caps.
// ────────────────────────────────────────────────────────────
const ICON_PATHS = {
  home:        'M3 11l9-8 9 8M5 10v10h14V10',
  search:      'M11 19a8 8 0 1 1 5.3-14M21 21l-4.7-4.7',
  map:         'M9 4l-6 2v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14',
  message:     'M4 5h16v12H8l-4 4V5z',
  user:        'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  heart:       'M12 20s-7-4.5-9.5-9A5 5 0 0 1 12 6a5 5 0 0 1 9.5 5C19 15.5 12 20 12 20z',
  heartFill:   'M12 20s-7-4.5-9.5-9A5 5 0 0 1 12 6a5 5 0 0 1 9.5 5C19 15.5 12 20 12 20z',
  bookmark:    'M6 4h12v17l-6-4-6 4V4z',
  back:        'M15 5l-7 7 7 7',
  forward:     'M9 5l7 7-7 7',
  close:       'M6 6l12 12M18 6L6 18',
  plus:        'M12 5v14M5 12h14',
  check:       'M5 12l5 5 9-11',
  filter:      'M3 6h18M6 12h12M10 18h4',
  ai:          'M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3zM18 14l.8 2.2L21 17l-2.2.8L18 20l-.8-2.2L15 17l2.2-.8L18 14z',
  mic:         'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3',
  camera:      'M3 8h4l2-3h6l2 3h4v11H3V8zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  vr:          'M3 7h18v10H15l-3-3-3 3H3V7zM7 12h.01M17 12h.01',
  calendar:    'M3 6h18v14H3V6zM3 10h18M8 3v4M16 3v4',
  pin:         'M12 21s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  star:        'M12 3l2.6 6.2L21 10l-5 4.6 1.5 6.4L12 17.6 6.5 21 8 14.6 3 10l6.4-.8L12 3z',
  translate:   'M3 6h12M9 4v2c0 4-2 8-6 10M5 11c0 4 4 6 8 6M14 21l5-12 5 12M16 17h6',
  bed:         'M3 17v-7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v7M3 12h18M3 21v-4h18v4M7 9h4v3H7z',
  bath:        'M4 12h16v4a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-4zM6 12V6a3 3 0 0 1 6 0',
  sqft:        'M4 4h7v7H4zM13 13h7v7h-7zM11 11l-2 2M20 4l-7 7',
  wifi:        'M3 9a14 14 0 0 1 18 0M6 12.5a9 9 0 0 1 12 0M9 16a4 4 0 0 1 6 0M12 19h.01',
  lightning:   'M13 3L4 14h6l-1 7 9-11h-6l1-7z',
  sliders:     'M4 6h10M18 6h2M4 12h2M10 12h10M4 18h12M18 18h2M16 6a2 2 0 1 0 0-.001M8 12a2 2 0 1 0 0-.001M14 18a2 2 0 1 0 0-.001',
  cards:       'M3 7h6v10H3zM10 5h6v14h-6zM17 9h4v10h-4z',
  list:        'M4 6h16M4 12h16M4 18h16',
  grid:        'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  arrowRight:  'M5 12h14M13 5l7 7-7 7',
  arrowUp:     'M12 19V5M5 12l7-7 7 7',
  arrowDown:   'M12 5v14M5 12l7 7 7-7',
  arrowUR:     'M7 17L17 7M9 7h8v8',
  spark:       'M12 4v4M12 16v4M4 12h4M16 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M6.3 17.7l2.8-2.8M14.9 9.1l2.8-2.8',
  send:        'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z',
  more:        'M5 12h.01M12 12h.01M19 12h.01',
  shield:      'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z',
  globe:       'M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18M3 12a9 9 0 0 1 18 0 9 9 0 0 1-18 0z',
  building:    'M4 21V5l8-2v18M14 21V9l6 2v10M8 8h.01M8 12h.01M8 16h.01M17 13h.01M17 17h.01',
  clock:       'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  check2:      'M4 12l5 5 11-13',
  doc:         'M6 3h9l5 5v13H6V3zM14 3v6h6',
  upload:      'M12 16V4M6 10l6-6 6 6M4 20h16',
  edit:        'M4 20h4l11-11-4-4L4 16v4z',
  trash:       'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
  flame:       'M12 3c2 4 5 5 5 10a5 5 0 1 1-10 0c0-2 1-3 2-4 1 2 2 2 3 0z',
  moon:        'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z',
  sun:         'M12 4V2M12 22v-2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  drag:        'M9 5h.01M9 12h.01M9 19h.01M15 5h.01M15 12h.01M15 19h.01',
  download:    'M12 4v12M6 14l6 6 6-6M4 22h16',
  card:        'M3 7h18v10H3zM3 11h18M7 15h3',
  lock:        'M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3',
  receipt:     'M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2V3zM8 8h8M8 12h8M8 16h5',
};

function Icon({ name, size = 20, strokeWidth = 1.6, style, ...rest }) {
  const d = ICON_PATHS[name];
  if (!d) return null;
  const fill = name === 'heartFill' ? 'currentColor' : 'none';
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill={fill}
      stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0, ...style }} {...rest}
    >
      <path d={d}/>
    </svg>
  );
}

// ────────────────────────────────────────────────────────────
// Logo wordmark — small and large variants
// ────────────────────────────────────────────────────────────
function NestWordmark({ size = 28, color, sub }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
      <span className="display" style={{
        fontSize: size, fontWeight: 500, lineHeight: 1,
        color: color || 'var(--ink)',
        letterSpacing: '-0.04em',
      }}>nest<span style={{ color: 'var(--persimmon)' }}>.</span></span>
      {sub && (
        <span className="kicker" style={{ fontSize: size * 0.32 }}>{sub}</span>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Avatar
// ────────────────────────────────────────────────────────────
function Avatar({ src, size = 36, ring }) {
  return (
    <span
      className="avatar"
      style={{
        width: size, height: size,
        backgroundImage: src ? `url(${src})` : undefined,
        borderColor: ring || 'var(--card)',
        borderWidth: ring ? 2 : 0,
        borderStyle: 'solid',
      }}
    />
  );
}

// ────────────────────────────────────────────────────────────
// Photo with loading shimmer
// ────────────────────────────────────────────────────────────
function Photo({ src, alt = '', style, className = '', ratio, children }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div
      className={'ph ' + className}
      style={{
        position: 'relative',
        aspectRatio: ratio,
        overflow: 'hidden',
        ...style,
      }}
    >
      <img
        src={src} alt={alt}
        onLoad={() => setLoaded(true)}
        style={{
          width: '100%', height: '100%', objectFit: 'cover',
          opacity: loaded ? 1 : 0,
          transition: 'opacity .4s ease',
        }}
      />
      {children}
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Pill / chip / tag — already in CSS, helper components below
// ────────────────────────────────────────────────────────────
function Tag({ children, kind, sm, style }) {
  const cls = ['tag'];
  if (kind) cls.push(kind);
  if (sm) cls.push('sm');
  return <span className={cls.join(' ')} style={style}>{children}</span>;
}
function Chip({ active, onClick, children, style, icon }) {
  return (
    <button className={'chip' + (active ? ' active' : '')} onClick={onClick} style={style}>
      {icon && <Icon name={icon} size={14}/>}{children}
    </button>
  );
}

// ────────────────────────────────────────────────────────────
// Bilingual text — renders zh + optional en sub depending on flag
// ────────────────────────────────────────────────────────────
function Bi({ zh, en, mode = 'zh', as = 'span', style, enStyle }) {
  const Tag = as;
  if (mode === 'en' && en) {
    return <Tag style={style}>{en}</Tag>;
  }
  if (mode === 'both' && en && en !== zh) {
    return (
      <Tag style={style}>
        {zh}
        <span style={{ color: 'var(--ink-3)', fontWeight: 400, marginLeft: 6, ...enStyle }}>{en}</span>
      </Tag>
    );
  }
  return <Tag style={style}>{zh}</Tag>;
}

// ────────────────────────────────────────────────────────────
// Format price — accepts currency + number
// ────────────────────────────────────────────────────────────
function fmtPrice(currency, n) {
  const num = n.toLocaleString();
  if (currency === '¥' || currency === '$' || currency === '€' || currency === 'C$') {
    return `${currency}${num}`;
  }
  return `${num} ${currency}`;
}

// ────────────────────────────────────────────────────────────
// Star bar — value score 0..100 → fancy meter
// ────────────────────────────────────────────────────────────
function ValueBar({ score }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{
        flex: 1, height: 4, borderRadius: 999,
        background: 'var(--paper-3)', overflow: 'hidden',
      }}>
        <div style={{
          width: score + '%', height: '100%',
          background: 'linear-gradient(to right, var(--persimmon), var(--butter))',
        }}/>
      </div>
      <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>
        {score}
      </span>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Export to window
// ────────────────────────────────────────────────────────────
Object.assign(window, {
  Icon, ICON_PATHS,
  NestWordmark, Avatar, Photo,
  Tag, Chip, Bi,
  fmtPrice, ValueBar,
});
