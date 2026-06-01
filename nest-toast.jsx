// nest-toast.jsx — global toast stack that renders inside any screen.
// Reads from the transient store (showToast pushes here).

function ToastStack({ inDevice }) {
  const t = useTransient();
  if (!t.toasts || t.toasts.length === 0) return null;
  return (
    <div style={{
      position: 'absolute',
      top: inDevice ? 64 : 24,
      left: 0, right: 0,
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
      zIndex: 100, pointerEvents: 'none',
    }}>
      {t.toasts.map(toast => (
        <div
          key={toast.id}
          style={{
            background: 'rgba(24,23,21,0.92)', color: '#fff',
            padding: '10px 18px', borderRadius: 999,
            fontSize: 13, fontWeight: 500,
            boxShadow: '0 12px 32px rgba(0,0,0,0.18)',
            backdropFilter: 'blur(20px)',
            display: 'flex', alignItems: 'center', gap: 8,
            animation: 'toastIn .25s ease',
            maxWidth: '85%',
          }}
        >
          <span style={{
            width: 6, height: 6, borderRadius: 999,
            background: toast.kind === 'error' ? 'var(--bad)'
                     : toast.kind === 'success' ? 'var(--good)'
                     : 'var(--persimmon)',
          }}/>
          {toast.message}
        </div>
      ))}
      <style>{`
        @keyframes toastIn {
          from { transform: translateY(-8px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

// Generic in-line loading dot animation
function LoadingDots({ size = 6, color }) {
  const c = color || 'var(--ink-3)';
  return (
    <span style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}>
      {[0, 1, 2].map(i => (
        <span key={i} style={{
          width: size, height: size, borderRadius: 999, background: c,
          animation: `bounce 1.2s ${i * 0.18}s infinite`,
        }}/>
      ))}
      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { opacity: 0.3; transform: translateY(0); }
          40% { opacity: 1; transform: translateY(-3px); }
        }
      `}</style>
    </span>
  );
}

Object.assign(window, { ToastStack, LoadingDots });
