// nest-discover.jsx — Discover (home feed), Map browse, AI search

// ════════════════════════════════════════════════════════════
// SHARED · listing cards (used across screens)
// ════════════════════════════════════════════════════════════

function ListingCardEditorial({ listing, bilingual, onOpen }) {
  const cover = listing.photos[0];
  const state = useStore();
  const fav = state.favorites.includes(listing.id);
  return (
    <div
      onClick={onOpen}
      style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 10 }}
    >
      <Photo src={cover} ratio="4/5" style={{ borderRadius: 18 }}>
        <button
          className="icon-btn"
          onClick={(e) => { e.stopPropagation(); toggleFavorite(listing.id); }}
          style={{
            position: 'absolute', top: 10, right: 10,
            width: 32, height: 32,
            background: 'rgba(24,23,21,0.5)', color: fav ? 'var(--persimmon)' : '#fff', border: 0,
            backdropFilter: 'blur(10px)',
          }}
        >
          <Icon name={fav ? 'heartFill' : 'heart'} size={16}/>
        </button>
        {listing.vrAvailable && (
          <div style={{
            position: 'absolute', bottom: 10, left: 10,
            display: 'flex', alignItems: 'center', gap: 4,
            height: 24, padding: '0 8px',
            borderRadius: 999,
            background: 'rgba(24,23,21,0.65)', color: '#fff',
            fontSize: 10, fontWeight: 600, letterSpacing: '0.06em',
            backdropFilter: 'blur(10px)',
          }}>
            <Icon name="vr" size={12}/> VR
          </div>
        )}
      </Photo>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="kicker" style={{ fontSize: 9 }}>
            {bilingual === 'en' ? listing.cityEn : listing.city} · {bilingual === 'en' ? listing.neighborhoodEn.split('·').pop().trim() : listing.neighborhood.split('·').pop().trim()}
          </div>
          <div className="display" style={{ fontSize: 16, marginTop: 4, fontWeight: 500, letterSpacing: '-0.015em', lineHeight: 1.15 }}>
            {bilingual === 'en' ? listing.titleEn : listing.title}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div className="num" style={{ fontSize: 18 }}>
          {fmtPrice(listing.currency, listing.price)}
          <span style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 400, fontFamily: 'var(--f-body)', letterSpacing: 0, marginLeft: 2 }}>/月</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink-3)', fontSize: 11 }}>
          <Icon name="bed" size={12}/>{listing.bedrooms || 'S'}
          <Icon name="bath" size={12}/>{listing.bathrooms}
          <Icon name="sqft" size={12}/>{listing.sqm}㎡
        </div>
      </div>
    </div>
  );
}

function ListingCardWide({ listing, bilingual, onOpen }) {
  return (
    <div
      onClick={onOpen}
      style={{
        cursor: 'pointer', display: 'flex', gap: 12,
        padding: 10, borderRadius: 16,
        background: 'var(--card)',
        border: '1px solid var(--line)',
      }}
    >
      <Photo src={listing.photos[0]} style={{ width: 92, height: 92, borderRadius: 12, flexShrink: 0 }}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minWidth: 0 }}>
        <div>
          <div className="kicker" style={{ fontSize: 9 }}>
            {bilingual === 'en' ? listing.cityEn : listing.city}
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, marginTop: 3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {bilingual === 'en' ? listing.titleEn : listing.title}
          </div>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Icon name="bed" size={10}/>{listing.bedrooms || 'S'}
            <Icon name="bath" size={10}/>{listing.bathrooms}
            <Icon name="sqft" size={10}/>{listing.sqm}㎡
          </div>
        </div>
        <div className="num" style={{ fontSize: 15 }}>
          {fmtPrice(listing.currency, listing.price)}
          <span style={{ fontSize: 10, color: 'var(--ink-3)', fontWeight: 400, fontFamily: 'var(--f-body)', letterSpacing: 0, marginLeft: 2 }}>/月</span>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// DISCOVER · home feed · editorial magazine layout
// ════════════════════════════════════════════════════════════
function DiscoverScreen({ bilingual, layout }) {
  const data = useData();
  const state = useStore();
  const nav = useNav();
  const open = (id) => nav.go('detail', { listingId: id });

  const allListings = getAllListings();
  const featured = allListings.find(l => !state.customListings.includes(l)) || allListings[0];
  const rest = allListings.filter(l => l.id !== featured.id);

  const [city, setCity] = useState('上海');
  const cities = ['上海', '东京', '纽约', '柏林', '多伦多', '温哥华'];

  return (
    <div className="screen-scroll" style={{ background: 'var(--paper)' }}>
      {/* HERO — magazine masthead */}
      <div style={{ padding: '20px 20px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 22 }}>
          <NestWordmark size={26} sub="vol.07"/>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="icon-btn" style={{ width: 36, height: 36 }}><Icon name="ai" size={16}/></button>
            <button className="icon-btn" style={{ width: 36, height: 36 }}><Icon name="heart" size={16}/></button>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 6 }}>
          <span className="kicker" style={{ fontSize: 10 }}>
            {bilingual === 'en' ? 'This week in' : '本周'} · {bilingual === 'en' ? city.toUpperCase() : city}
          </span>
          <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)' }}>06.05 · FRI</span>
        </div>
        <h1 className="display" style={{
          margin: 0,
          fontSize: 52, fontWeight: 400,
          letterSpacing: '-0.04em', lineHeight: 0.94,
          textWrap: 'pretty',
        }}>
          住得轻，
          <br/>
          <em style={{ fontStyle: 'italic', color: 'var(--persimmon)' }}>搬</em>得快。
        </h1>
        {bilingual !== 'zh' && (
          <p style={{
            margin: '10px 0 0',
            fontSize: 13, color: 'var(--ink-3)', lineHeight: 1.5,
          }}>
            Move light. Live anywhere. 为这一代年轻人而建。
          </p>
        )}

        {/* AI search bar — playful */}
        <button
          onClick={() => nav.go('aiSearch')}
          style={{
            marginTop: 20, width: '100%',
            display: 'flex', alignItems: 'center', gap: 10,
            height: 52, padding: '0 16px',
            borderRadius: 999,
            background: 'var(--ink)', color: 'var(--paper)',
            cursor: 'pointer', textAlign: 'left',
            border: 0,
          }}
        >
          <Icon name="ai" size={18} style={{ color: 'var(--butter)' }}/>
          <span style={{ flex: 1, fontSize: 13, fontWeight: 500, opacity: 0.9 }}>
            告诉 Nest 你想要什么样的家…
          </span>
          <span style={{
            width: 28, height: 28, borderRadius: 999,
            background: 'var(--persimmon)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name="arrowRight" size={14}/>
          </span>
        </button>
      </div>

      {/* CITY SWITCHER */}
      <div className="scroll-x" style={{ padding: '0 20px 18px' }}>
        {cities.map(c => (
          <Chip key={c} active={c === city} onClick={() => setCity(c)}>
            <span style={{ marginRight: 4 }}>{c === city ? '●' : '○'}</span>{c}
          </Chip>
        ))}
      </div>

      {/* COLLECTION CHIPS */}
      <div style={{ padding: '0 20px 16px' }}>
        <div className="scroll-x">
          {data.collections.map(c => (
            <button
              key={c.id}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                gap: 6, padding: '4px 6px',
                background: 'transparent', border: 0, cursor: 'pointer',
                color: 'var(--ink)',
              }}
            >
              <div style={{
                width: 52, height: 52, borderRadius: 16,
                background: 'var(--paper-2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, color: 'var(--persimmon)',
              }}>
                {c.icon}
              </div>
              <span style={{ fontSize: 11, color: 'var(--ink-2)' }}>
                {bilingual === 'en' ? c.titleEn : c.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* FEATURED · big editorial */}
      <FeaturedListing listing={featured} bilingual={bilingual} onOpen={() => open(featured.id)}/>

      {/* STORY ROW */}
      <div style={{ padding: '24px 20px 8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
          <h2 className="display" style={{ margin: 0, fontSize: 22, fontWeight: 500 }}>
            <em style={{ fontStyle: 'italic', fontWeight: 400 }}>故事</em> · 编辑精选
          </h2>
          <span className="kicker" style={{ fontSize: 9 }}>STORIES</span>
        </div>
      </div>
      <div className="scroll-x" style={{ padding: '0 20px 4px' }}>
        {data.stories.map(s => (
          <div key={s.id} style={{ width: 220, flexShrink: 0, cursor: 'pointer' }}>
            <Photo src={s.cover} ratio="4/5" style={{ borderRadius: 18 }}>
              <div style={{
                position: 'absolute', inset: 0,
                background: `linear-gradient(to top, ${s.tint}cc 0%, ${s.tint}00 55%)`,
              }}/>
              <div style={{
                position: 'absolute', left: 14, right: 14, bottom: 14,
                color: '#fff',
              }}>
                <div className="kicker" style={{ fontSize: 9, color: 'rgba(255,255,255,0.85)' }}>
                  Vol · {s.count} {bilingual === 'en' ? 'homes' : '个家'}
                </div>
                <div className="display" style={{ fontSize: 22, lineHeight: 1.05, marginTop: 6, letterSpacing: '-0.015em' }}>
                  {bilingual === 'en' ? s.titleEn : s.title}
                </div>
              </div>
            </Photo>
          </div>
        ))}
      </div>

      {/* GRID · all listings 2-col */}
      <div style={{ padding: '28px 20px 8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 16 }}>
          <h2 className="display" style={{ margin: 0, fontSize: 22, fontWeight: 500 }}>
            <em style={{ fontStyle: 'italic', fontWeight: 400 }}>新房源</em>
          </h2>
          <button style={{ fontSize: 12, color: 'var(--ink-3)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <Icon name="filter" size={12}/> 筛选
          </button>
        </div>
      </div>
      <div style={{
        padding: '0 20px',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16,
      }}>
        {rest.map(l => (
          <ListingCardEditorial key={l.id} listing={l} bilingual={bilingual} onOpen={() => open(l.id)}/>
        ))}
      </div>

      {/* Footer */}
      <div style={{ padding: '40px 20px 30px', textAlign: 'center' }}>
        <div className="display" style={{ fontSize: 28, fontWeight: 400, letterSpacing: '-0.02em', color: 'var(--ink-3)' }}>
          built for movers, <em style={{ fontStyle: 'italic' }}>not settlers.</em>
        </div>
      </div>
    </div>
  );
}

// Big editorial featured card with multi-photo
function FeaturedListing({ listing, bilingual, onOpen }) {
  return (
    <div onClick={onOpen} style={{ padding: '8px 20px 0', cursor: 'pointer' }}>
      <Photo src={listing.photos[0]} ratio="3/4" style={{ borderRadius: 24 }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 45%)',
        }}/>
        <div style={{ position: 'absolute', top: 16, left: 16, right: 16, display: 'flex', justifyContent: 'space-between' }}>
          <Tag style={{ background: 'rgba(255,255,255,0.92)', color: 'var(--ink)', fontWeight: 600 }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--persimmon)' }}/>
            EDITOR'S PICK
          </Tag>
          <button
            className="icon-btn"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 36, height: 36,
              background: 'rgba(255,255,255,0.92)', border: 0,
            }}
          >
            <Icon name="bookmark" size={16}/>
          </button>
        </div>

        <div style={{
          position: 'absolute', left: 16, right: 16, bottom: 16,
          color: '#fff',
        }}>
          <div className="kicker" style={{ fontSize: 9, color: 'rgba(255,255,255,0.85)' }}>
            {bilingual === 'en' ? listing.cityEn : listing.city} · {bilingual === 'en' ? listing.neighborhoodEn : listing.neighborhood}
          </div>
          <div className="display" style={{ fontSize: 28, lineHeight: 1.05, marginTop: 6, letterSpacing: '-0.025em', fontWeight: 500 }}>
            {bilingual === 'en' ? listing.titleEn : listing.title}
          </div>
          <div style={{
            marginTop: 12,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.25)',
          }}>
            <div className="num" style={{ fontSize: 22, color: '#fff' }}>
              {fmtPrice(listing.currency, listing.price)}
              <span style={{ fontSize: 12, fontWeight: 400, fontFamily: 'var(--f-body)', letterSpacing: 0, marginLeft: 2, opacity: 0.85 }}>/月</span>
            </div>
            <span style={{
              display: 'flex', alignItems: 'center', gap: 6,
              fontSize: 12, color: 'rgba(255,255,255,0.9)',
            }}>
              查看详情 <Icon name="arrowUR" size={14}/>
            </span>
          </div>
        </div>
      </Photo>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// MAP · full screen map with bottom sheet listings
// ════════════════════════════════════════════════════════════
function MapScreen({ bilingual }) {
  const data = useData();
  const nav = useNav();
  const [active, setActive] = useState('L01');
  const activeListing = data.listings.find(l => l.id === active);

  return (
    <div className="screen-scroll" style={{
      background: '#e8ece2',
      overflow: 'hidden', display: 'flex', flexDirection: 'column',
      position: 'relative',
    }}>
      {/* Map canvas (stylized) */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `
          radial-gradient(circle at 20% 30%, rgba(15,61,46,0.08), transparent 50%),
          radial-gradient(circle at 80% 70%, rgba(232,79,27,0.06), transparent 50%),
          repeating-linear-gradient(0deg, transparent 0, transparent 80px, rgba(15,61,46,0.04) 80px, rgba(15,61,46,0.04) 81px),
          repeating-linear-gradient(90deg, transparent 0, transparent 80px, rgba(15,61,46,0.04) 80px, rgba(15,61,46,0.04) 81px),
          #f0f1e8
        `,
      }}>
        {/* Stylized "streets" */}
        <svg viewBox="0 0 400 700" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid slice">
          <path d="M -20 200 Q 100 220 200 180 T 420 220" stroke="#d0d8c5" strokeWidth="14" fill="none"/>
          <path d="M 100 -20 Q 110 200 80 360 T 60 720" stroke="#d0d8c5" strokeWidth="14" fill="none"/>
          <path d="M 280 -20 Q 270 180 310 380 T 290 720" stroke="#d0d8c5" strokeWidth="14" fill="none"/>
          <path d="M -20 480 Q 200 460 420 500" stroke="#d0d8c5" strokeWidth="10" fill="none"/>
          <path d="M -20 200 Q 100 220 200 180 T 420 220" stroke="#fff" strokeWidth="2" fill="none" strokeDasharray="6 8"/>
          {/* Water */}
          <path d="M 0 560 Q 200 600 400 540 L 400 720 L 0 720 Z" fill="#cfdbd0" opacity="0.6"/>
          {/* Park */}
          <ellipse cx="320" cy="120" rx="60" ry="40" fill="#cfe3c8" opacity="0.7"/>
        </svg>
      </div>

      {/* Top filter pills floating */}
      <div style={{
        position: 'absolute', top: 14, left: 14, right: 14, zIndex: 3,
        display: 'flex', gap: 8, alignItems: 'center',
      }}>
        <button
          className="icon-btn"
          onClick={() => nav.pop()}
          style={{ background: 'var(--card)', boxShadow: 'var(--sh-2)' }}
        >
          <Icon name="back" size={18}/>
        </button>
        <div style={{
          flex: 1, display: 'flex', alignItems: 'center', gap: 8,
          height: 44, padding: '0 14px',
          background: 'var(--card)', borderRadius: 999,
          boxShadow: 'var(--sh-2)',
        }}>
          <Icon name="search" size={16} style={{ color: 'var(--ink-3)' }}/>
          <span style={{ fontSize: 13, color: 'var(--ink-3)', flex: 1 }}>上海 · 徐汇 · ¥4–6k</span>
          <Icon name="sliders" size={16} style={{ color: 'var(--ink-2)' }}/>
        </div>
      </div>

      {/* Pin overlay */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {data.listings.slice(0, 4).map((l, i) => {
          const pos = [
            { top: '28%', left: '32%' },
            { top: '46%', left: '64%' },
            { top: '38%', left: '14%' },
            { top: '58%', left: '46%' },
          ][i];
          const isActive = l.id === active;
          return (
            <button
              key={l.id}
              onClick={() => setActive(l.id)}
              style={{
                position: 'absolute', ...pos,
                transform: 'translate(-50%, -100%)',
                pointerEvents: 'auto',
                background: isActive ? 'var(--ink)' : 'var(--card)',
                color: isActive ? 'var(--paper)' : 'var(--ink)',
                padding: '6px 12px',
                borderRadius: 999,
                fontFamily: 'var(--f-display)', fontWeight: 500,
                fontSize: 13, letterSpacing: '-0.01em',
                boxShadow: isActive ? '0 8px 24px rgba(24,23,21,0.35)' : 'var(--sh-2)',
                border: 0,
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                transition: 'transform .15s',
                zIndex: isActive ? 4 : 2,
              }}
            >
              {fmtPrice(l.currency, l.price)}
              <span style={{
                position: 'absolute', bottom: -5, left: '50%', transform: 'translateX(-50%)',
                width: 0, height: 0,
                borderLeft: '5px solid transparent', borderRight: '5px solid transparent',
                borderTop: `6px solid ${isActive ? '#181715' : '#fff'}`,
              }}/>
            </button>
          );
        })}
      </div>

      {/* Bottom sheet — preview card */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        background: 'var(--card)',
        borderTopLeftRadius: 24, borderTopRightRadius: 24,
        padding: '12px 16px 18px',
        boxShadow: '0 -8px 24px rgba(24,23,21,0.08)',
        zIndex: 5,
      }}>
        <div style={{ width: 36, height: 4, borderRadius: 4, background: 'var(--line-2)', margin: '0 auto 12px' }}/>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div className="kicker">{data.listings.length} 个房源 · 列表视图</div>
          <button style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--ink-2)' }}>
            <Icon name="list" size={14}/> 列表
          </button>
        </div>

        {activeListing && (
          <div
            onClick={() => nav.go('detail', { listingId: activeListing.id })}
            style={{ display: 'flex', gap: 12, cursor: 'pointer' }}
          >
            <Photo src={activeListing.photos[0]} style={{ width: 100, height: 100, borderRadius: 14, flexShrink: 0 }}/>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minWidth: 0 }}>
              <div>
                <div className="kicker" style={{ fontSize: 9 }}>
                  {bilingual === 'en' ? activeListing.cityEn : activeListing.city} · {bilingual === 'en' ? activeListing.neighborhoodEn : activeListing.neighborhood}
                </div>
                <div className="display" style={{ fontSize: 17, marginTop: 4, fontWeight: 500, letterSpacing: '-0.015em', lineHeight: 1.15 }}>
                  {bilingual === 'en' ? activeListing.titleEn : activeListing.title}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6, color: 'var(--ink-3)', fontSize: 11 }}>
                  <Icon name="bed" size={11}/>{activeListing.bedrooms || 'Studio'}
                  <Icon name="bath" size={11}/>{activeListing.bathrooms}
                  <Icon name="sqft" size={11}/>{activeListing.sqm}㎡
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div className="num" style={{ fontSize: 18 }}>
                  {fmtPrice(activeListing.currency, activeListing.price)}
                  <span style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 400, fontFamily: 'var(--f-body)', letterSpacing: 0, marginLeft: 2 }}>/月</span>
                </div>
                <Tag kind="persimmon" sm>性价比 {activeListing.valueScore}</Tag>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// AI SEARCH · chat-like prompt → results
// ════════════════════════════════════════════════════════════
function AISearchScreen({ bilingual }) {
  const data = useData();
  const state = useStore();
  const nav = useNav();
  const [q, setQ] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [error, setError] = useState(null);

  const suggestions = [
    '梧桐区，¥6k 以内，可远程办公',
    '一个人住的小户型，要有自然光',
    '可以带狗的整租 1B',
    '中目黑附近，能看到河的房子',
  ];

  const onSubmit = async (text) => {
    if (!text || loading) return;
    setQ(text); setSubmitted(true); setLoading(true); setError(null);
    pushSearchHistory(text);
    try {
      const res = await aiSmartSearch(text, getAllListings());
      setAiResult(res);
    } catch (e) {
      setError('AI 暂时无法响应，请稍后再试');
      // fallback: simple substring match
      const q2 = text.toLowerCase();
      const matches = getAllListings()
        .filter(l => (l.title + l.neighborhood + l.tags.join('') + (l.summary||'')).toLowerCase().includes(q2.slice(0, 6)))
        .slice(0, 3).map(l => ({ id: l.id, reason: '' }));
      setAiResult({ matches, summary: '' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="screen" style={{ background: 'var(--ink)', color: '#fff' }}>
      <NestAppBar dark transparent title="" right={
        <button className="icon-btn" style={{ background: 'rgba(255,255,255,0.14)', color: '#fff', border: 0, width: 36, height: 36 }}>
          <Icon name="more" size={18}/>
        </button>
      }/>

      <div className="screen-scroll" style={{ padding: '0 22px 24px' }}>
        {/* Intro */}
        <div style={{ marginTop: 4 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '6px 12px', borderRadius: 999,
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.12)',
            fontSize: 11, fontWeight: 500,
          }}>
            <Icon name="ai" size={12} style={{ color: 'var(--butter)' }}/>
            NEST AI · BETA
          </div>
          <h1 className="display" style={{
            margin: '24px 0 0',
            fontSize: 36, fontWeight: 400,
            letterSpacing: '-0.03em', lineHeight: 1.02,
            color: '#fff',
          }}>
            描述你<em style={{ fontStyle: 'italic', color: 'var(--persimmon)' }}>想住</em>
            <br/>的家是什么样。
          </h1>
          <p style={{ marginTop: 12, fontSize: 14, color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>
            城市 · 户型 · 通勤 · 生活习惯 · 任何条件，都可以说。
          </p>
        </div>

        {submitted && (
          <div style={{ marginTop: 28 }}>
            {/* User bubble */}
            <div style={{
              padding: 14, borderRadius: 18,
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              fontSize: 14, lineHeight: 1.5,
              borderBottomRightRadius: 6,
              alignSelf: 'flex-end', maxWidth: '85%',
            }}>{q}</div>

            {/* AI reply */}
            <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{
                width: 26, height: 26, borderRadius: 8,
                background: 'linear-gradient(135deg, var(--persimmon), var(--butter))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name="ai" size={14}/>
              </span>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', lineHeight: 1.6 }}>
                {loading ? (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    Nest 正在为你寻找匹配的家 <LoadingDots color="var(--butter)"/>
                  </span>
                ) : error ? (
                  <span style={{ color: 'var(--bad)' }}>{error}</span>
                ) : aiResult ? (
                  <span>
                    {aiResult.summary || `已为你匹配 ${aiResult.matches.length} 个候选`}
                  </span>
                ) : null}
              </div>
            </div>

            {/* Result cards */}
            {!loading && aiResult && (
              <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {aiResult.matches.map((m, idx) => {
                  const l = findListingById(m.id);
                  if (!l) return null;
                  return (
                    <div
                      key={l.id}
                      onClick={() => nav.go('detail', { listingId: l.id })}
                      style={{
                        display: 'flex', gap: 12, padding: 12, cursor: 'pointer',
                        borderRadius: 18,
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        position: 'relative',
                      }}
                    >
                      <div style={{
                        position: 'absolute', top: -7, left: 12,
                        padding: '2px 8px', borderRadius: 999,
                        background: 'var(--persimmon)', color: '#fff',
                        fontSize: 9, fontWeight: 700, letterSpacing: '0.06em',
                      }}>#{idx + 1} · 匹配 {Math.round((1 - idx * 0.15) * 100)}%</div>
                      <Photo src={l.photos[0]} style={{ width: 84, height: 84, borderRadius: 12, flexShrink: 0 }}/>
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minWidth: 0 }}>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                            <div className="display" style={{ fontSize: 15, fontWeight: 500, color: '#fff' }}>
                              {l.title.split('·')[0]}
                            </div>
                            <div className="num" style={{ fontSize: 15, color: 'var(--butter)' }}>
                              {fmtPrice(l.currency, l.price)}
                            </div>
                          </div>
                          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', marginTop: 2 }}>
                            {l.city} · {l.neighborhood.split('·').pop().trim()}
                          </div>
                        </div>
                        {m.reason && (
                          <div style={{
                            fontSize: 11, color: 'var(--butter)',
                            padding: '4px 8px', marginTop: 6,
                            background: 'rgba(245,215,110,0.1)', borderRadius: 8,
                            display: 'inline-block', alignSelf: 'flex-start',
                            border: '1px solid rgba(245,215,110,0.2)',
                          }}>
                            ✦ {m.reason}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
                {aiResult.matches.length === 0 && (
                  <div style={{
                    padding: 24, textAlign: 'center', color: 'rgba(255,255,255,0.55)', fontSize: 13,
                    border: '1px dashed rgba(255,255,255,0.15)', borderRadius: 14,
                  }}>
                    没找到匹配的家。试试放宽条件，比如换个区域或调高预算。
                  </div>
                )}

                <button
                  onClick={() => { setSubmitted(false); setAiResult(null); setQ(''); }}
                  style={{
                    marginTop: 4, padding: '10px 14px', borderRadius: 999,
                    background: 'rgba(255,255,255,0.06)', color: '#fff',
                    border: '1px solid rgba(255,255,255,0.12)',
                    fontSize: 12, cursor: 'pointer',
                    alignSelf: 'flex-start',
                  }}
                >
                  ← 重新描述
                </button>
              </div>
            )}
          </div>
        )}

        {!submitted && (
          <>
            {state.searchHistory.length > 0 && (
              <div style={{ marginTop: 28 }}>
                <div className="kicker" style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 10 }}>
                  最近搜过
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {state.searchHistory.map(h => (
                    <button
                      key={h}
                      onClick={() => onSubmit(h)}
                      style={{
                        padding: '6px 12px', borderRadius: 999,
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: 'rgba(255,255,255,0.85)',
                        fontSize: 12, cursor: 'pointer',
                      }}
                    >{h}</button>
                  ))}
                </div>
              </div>
            )}

            {/* Suggestion chips */}
            <div style={{ marginTop: 36, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="kicker" style={{ color: 'rgba(255,255,255,0.5)' }}>
                试试这些
              </div>
              {suggestions.map(s => (
                <button
                  key={s}
                  onClick={() => onSubmit(s)}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
                    width: '100%', padding: '14px 16px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 14, color: '#fff', textAlign: 'left',
                    fontSize: 13, cursor: 'pointer',
                  }}
                >
                  <span>{s}</span>
                  <Icon name="arrowUR" size={14} style={{ color: 'rgba(255,255,255,0.4)' }}/>
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Composer */}
      <div style={{ padding: '12px 16px 22px', background: 'var(--ink)', flexShrink: 0 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '8px 8px 8px 16px',
          background: 'rgba(255,255,255,0.08)',
          borderRadius: 999,
        }}>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="比如：上海徐汇，¥5–6k，带工位"
            style={{
              flex: 1, height: 38,
              background: 'transparent', border: 0,
              fontSize: 14, color: '#fff', outline: 'none',
            }}
          />
          <button className="icon-btn" style={{ width: 38, height: 38, background: 'transparent', border: 0, color: '#fff' }}>
            <Icon name="mic" size={18}/>
          </button>
          <button
            onClick={() => q && onSubmit(q)}
            className="icon-btn"
            style={{ width: 38, height: 38, background: 'var(--persimmon)', color: '#fff', border: 0 }}
          >
            <Icon name="send" size={16}/>
          </button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  DiscoverScreen, MapScreen, AISearchScreen,
  ListingCardEditorial, ListingCardWide, FeaturedListing,
});
