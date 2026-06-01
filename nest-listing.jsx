// nest-listing.jsx — Detail, VR walkthrough, Schedule tour

// ════════════════════════════════════════════════════════════
// LISTING DETAIL — magazine-style with tabs
// ════════════════════════════════════════════════════════════
function DetailScreen({ listingId, bilingual }) {
  const data = useData();
  const state = useStore();
  const nav = useNav();
  const listing = findListingById(listingId) || data.listings[0];
  const [photoIdx, setPhotoIdx] = useState(0);
  const fav = state.favorites.includes(listing.id);

  const handleApply = () => {
    createApplication({
      listingId: listing.id,
      stage: 'review',
      when: '刚刚提交',
      note: '已发送电子履历，等待房东查阅',
    });
    showToast('已提交申请 · 可在「申请」查看', 'success');
    setTimeout(() => nav.reset({ screen: 'applications' }), 600);
  };

  return (
    <div className="screen-scroll" style={{ background: 'var(--paper)' }}>
      {/* HERO photo carousel */}
      <div style={{ position: 'relative' }}>
        <Photo src={listing.photos[photoIdx]} ratio="4/5" style={{ borderRadius: 0 }}/>
        {/* Top overlay controls */}
        <div style={{
          position: 'absolute', top: 14, left: 14, right: 14,
          display: 'flex', justifyContent: 'space-between',
        }}>
          <button
            className="icon-btn"
            onClick={() => nav.pop()}
            style={{ background: 'rgba(255,255,255,0.92)', border: 0, width: 38, height: 38 }}
          >
            <Icon name="back" size={18}/>
          </button>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={() => toggleFavorite(listing.id)}
              className="icon-btn"
              style={{ background: 'rgba(255,255,255,0.92)', border: 0, width: 38, height: 38, color: fav ? 'var(--persimmon)' : 'var(--ink)' }}
            >
              <Icon name={fav ? 'heartFill' : 'bookmark'} size={18}/>
            </button>
            <button className="icon-btn" style={{ background: 'rgba(255,255,255,0.92)', border: 0, width: 38, height: 38 }}>
              <Icon name="more" size={18}/>
            </button>
          </div>
        </div>
        {/* photo counter & dots */}
        <div style={{
          position: 'absolute', bottom: 14, left: 0, right: 0,
          display: 'flex', justifyContent: 'center', gap: 4,
        }}>
          {listing.photos.map((_, i) => (
            <button
              key={i}
              onClick={() => setPhotoIdx(i)}
              style={{
                width: i === photoIdx ? 18 : 6, height: 6, borderRadius: 999,
                background: i === photoIdx ? '#fff' : 'rgba(255,255,255,0.55)',
                border: 0, transition: 'width .2s',
              }}
            />
          ))}
        </div>
        {/* VR / view all */}
        <div style={{
          position: 'absolute', bottom: 14, right: 14,
          display: 'flex', gap: 8,
        }}>
          {listing.vrAvailable && (
            <button
              onClick={() => nav.go('vr', { listingId })}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '8px 14px', borderRadius: 999,
                background: 'rgba(24,23,21,0.7)', color: '#fff',
                fontSize: 12, fontWeight: 600,
                backdropFilter: 'blur(20px)',
              }}
            >
              <Icon name="vr" size={14}/> VR 看房
            </button>
          )}
        </div>
      </div>

      {/* Title block */}
      <div style={{ padding: '24px 22px 0' }}>
        <div className="kicker" style={{ fontSize: 10 }}>
          {bilingual === 'en' ? listing.cityEn : listing.city}
          　·　
          {bilingual === 'en' ? listing.neighborhoodEn : listing.neighborhood}
        </div>
        <h1 className="display" style={{
          margin: '8px 0 0',
          fontSize: 30, fontWeight: 500,
          letterSpacing: '-0.025em', lineHeight: 1.08,
        }}>
          {bilingual === 'en' ? listing.titleEn : listing.title}
        </h1>
        {bilingual === 'both' && (
          <div style={{ marginTop: 6, fontSize: 13, color: 'var(--ink-3)', fontStyle: 'italic' }}>
            {listing.titleEn}
          </div>
        )}

        {/* fact strip */}
        <div style={{
          marginTop: 18, padding: '14px 16px',
          background: 'var(--paper-2)', borderRadius: 16,
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8,
        }}>
          <Fact label="户型" value={listing.bedrooms === 0 ? 'Studio' : `${listing.bedrooms}B${listing.bathrooms}B`}/>
          <Fact label="面积" value={`${listing.sqm}㎡`}/>
          <Fact label="入住" value={bilingual === 'en' ? listing.availableFromEn : listing.availableFrom}/>
          <Fact label="性价比" value={listing.valueScore} highlight/>
        </div>

        {/* tags */}
        <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {(bilingual === 'en' ? listing.tagsEn : listing.tags).map(t => (
            <Tag key={t} sm>{t}</Tag>
          ))}
        </div>
      </div>

      {/* About */}
      <Section title="关于这个家" titleEn="About this home" bilingual={bilingual}>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65, color: 'var(--ink-2)' }}>
          {bilingual === 'en' ? listing.summaryEn : listing.summary}
        </p>
        <button style={{ marginTop: 12, fontSize: 13, color: 'var(--persimmon)', fontWeight: 600 }}>
          展开更多 →
        </button>
      </Section>

      {/* Host card */}
      <Section>
        <div style={{
          padding: 18, borderRadius: 18,
          background: 'var(--paper-2)',
          display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <Avatar src={listing.host.avatar} size={56}/>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 15, fontWeight: 600 }}>{listing.host.name}</span>
              {listing.host.verified && (
                <span style={{
                  width: 16, height: 16, borderRadius: 999,
                  background: 'var(--moss)', color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 9,
                }}><Icon name="check" size={10}/></span>
              )}
            </div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>
              {listing.host.listings} 个房源 · 平均回复 {listing.host.responseHr}h · 加入 {listing.host.joined}
            </div>
          </div>
          <button
            onClick={() => nav.go('chat', { chatId: 'CH1' })}
            className="icon-btn"
            style={{ background: 'var(--card)' }}
          >
            <Icon name="message" size={16}/>
          </button>
        </div>
      </Section>

      {/* Amenities */}
      <Section title="家配" titleEn="Amenities" bilingual={bilingual}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {listing.amenities.map(a => (
            <div key={a.id} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '12px 12px',
              borderRadius: 12,
              background: 'var(--card)',
              border: '1px solid var(--line)',
            }}>
              <Icon name={a.id} size={18} style={{ color: 'var(--moss)' }}/>
              <span style={{ fontSize: 13 }}>{a.label}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Value score breakdown */}
      <Section title="性价比指数" titleEn="Value index" bilingual={bilingual}>
        <div style={{
          padding: 20, borderRadius: 20,
          background: 'var(--ink)', color: '#fff',
        }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
            <div className="display" style={{ fontSize: 60, fontWeight: 500, letterSpacing: '-0.04em', color: 'var(--butter)', lineHeight: 1 }}>
              {listing.valueScore}
            </div>
            <div style={{ flex: 1 }}>
              <div className="kicker" style={{ color: 'rgba(255,255,255,0.65)' }}>VALUE INDEX</div>
              <div style={{ fontSize: 13, marginTop: 4, color: 'rgba(255,255,255,0.85)', lineHeight: 1.45 }}>
                高于该区域同户型房源 <span style={{ color: 'var(--butter)' }}>18%</span>
              </div>
            </div>
          </div>
          <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { label: '租金 / 市场基准', score: 92 },
              { label: '通勤便利度', score: 88 },
              { label: '配置完整度', score: 94 },
              { label: '房东响应速度', score: 96 },
            ].map(r => (
              <div key={r.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 12, flex: 1, color: 'rgba(255,255,255,0.75)' }}>{r.label}</span>
                <div style={{ width: 100, height: 4, borderRadius: 4, background: 'rgba(255,255,255,0.15)' }}>
                  <div style={{ width: `${r.score}%`, height: '100%', borderRadius: 4, background: 'var(--butter)' }}/>
                </div>
                <span className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.85)', width: 24, textAlign: 'right' }}>{r.score}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Stay options pricing */}
      <Section title="停留方式" titleEn="Stay flex" bilingual={bilingual}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          <StayOption label="一周起" amount={listing.stay.weekly} cur={listing.currency} suffix="/周"/>
          <StayOption label="月租" amount={listing.stay.monthly} cur={listing.currency} suffix="/月" highlight/>
          <StayOption label="季租" amount={listing.stay.season} cur={listing.currency} suffix="/月"/>
        </div>
      </Section>

      {/* Reviews */}
      {listing.reviews.length > 0 && (
        <Section title="入住者说" titleEn="From residents" bilingual={bilingual}>
          {listing.reviews.map((r, i) => (
            <div key={i} style={{
              padding: '14px 0',
              borderTop: i === 0 ? 0 : '1px solid var(--line)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{r.name}</span>
                <span style={{ display: 'flex', gap: 1, color: 'var(--persimmon)' }}>
                  {Array.from({ length: r.score }).map((_, j) => (
                    <Icon key={j} name="star" size={11}/>
                  ))}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: 'var(--ink-2)' }}>"{r.text}"</p>
            </div>
          ))}
        </Section>
      )}

      <div style={{ height: 100 }}/>

      {/* Sticky CTA */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '12px 16px 22px',
        background: 'color-mix(in oklab, var(--paper) 88%, transparent)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--line)',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div>
          <div className="num" style={{ fontSize: 22 }}>
            {fmtPrice(listing.currency, listing.price)}
            <span style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 400, fontFamily: 'var(--f-body)', letterSpacing: 0, marginLeft: 2 }}>/月</span>
          </div>
          <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>含水电网 · 押一付一</div>
        </div>
        <div style={{ flex: 1 }}/>
        <button
          onClick={() => nav.go('schedule', { listingId })}
          className="btn ghost sm"
        >看房</button>
        <button
          onClick={handleApply}
          className="btn persimmon"
        >立即申请</button>
      </div>
    </div>
  );
}

function Section({ title, titleEn, bilingual, children }) {
  return (
    <div style={{ padding: '28px 22px 0' }}>
      {title && (
        <div style={{ marginBottom: 14, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <h2 className="display" style={{ margin: 0, fontSize: 22, fontWeight: 500 }}>
            <em style={{ fontStyle: 'italic', fontWeight: 400 }}>{title}</em>
          </h2>
          {titleEn && bilingual !== 'zh' && (
            <span className="kicker" style={{ fontSize: 9 }}>{titleEn.toUpperCase()}</span>
          )}
        </div>
      )}
      {children}
    </div>
  );
}

function Fact({ label, value, highlight }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div className="num" style={{ fontSize: 18, color: highlight ? 'var(--persimmon)' : 'var(--ink)' }}>{value}</div>
      <div style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>{label}</div>
    </div>
  );
}
function StayOption({ label, amount, cur, suffix, highlight }) {
  return (
    <div style={{
      padding: 14, borderRadius: 14,
      background: highlight ? 'var(--ink)' : 'var(--card)',
      color: highlight ? '#fff' : 'var(--ink)',
      border: highlight ? '0' : '1px solid var(--line)',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: 10, color: highlight ? 'rgba(255,255,255,0.65)' : 'var(--ink-3)' }}>{label}</div>
      <div className="num" style={{ fontSize: 17, marginTop: 6, color: highlight ? 'var(--butter)' : 'var(--ink)' }}>
        {cur}{amount.toLocaleString()}
      </div>
      <div style={{ fontSize: 9, color: highlight ? 'rgba(255,255,255,0.6)' : 'var(--ink-3)', marginTop: 2 }}>{suffix}</div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// VR walkthrough
// ════════════════════════════════════════════════════════════
function VRScreen({ listingId, bilingual }) {
  const data = useData();
  const listing = data.listings.find(l => l.id === listingId) || data.listings[0];
  const [room, setRoom] = useState(0);
  const rooms = ['玄关', '客厅', '卧室', '厨房', '浴室'];
  const cover = listing.photos[room % listing.photos.length];

  return (
    <div className="screen" style={{ background: '#000', color: '#fff' }}>
      {/* Faux 360° viewport */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <img
          src={cover}
          alt=""
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            filter: 'brightness(0.95)',
            transform: 'scale(1.1)',
            transition: 'opacity .4s',
          }}
        />
        {/* radial vignette */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55))',
        }}/>
        {/* compass HUD */}
        <div style={{
          position: 'absolute', top: 70, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '6px 14px', borderRadius: 999,
          background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(20px)',
          fontSize: 11, fontWeight: 600, letterSpacing: '0.1em',
        }}>
          <span style={{ color: 'var(--persimmon)' }}>N</span>
          <span style={{ opacity: 0.55 }}>30°</span>
          <span style={{ opacity: 0.55 }}>E</span>
        </div>
      </div>

      <NestAppBar
        dark transparent title={`VR · ${rooms[room]}`}
        right={<button className="icon-btn" style={{ background: 'rgba(255,255,255,0.14)', color: '#fff', border: 0 }}><Icon name="close" size={16}/></button>}
      />

      {/* Floor plan thumbnail */}
      <div style={{
        position: 'absolute', top: 76, right: 14, zIndex: 4,
        width: 96, height: 96,
        borderRadius: 14, overflow: 'hidden',
        background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.18)',
        padding: 8,
      }}>
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <rect x="6" y="6" width="50" height="38" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.4)"/>
          <rect x="56" y="6" width="38" height="22" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.4)"/>
          <rect x="56" y="28" width="38" height="16" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.4)"/>
          <rect x="6" y="44" width="88" height="52" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.4)"/>
          {/* dot on current */}
          <circle cx={[20, 70, 30, 30, 80][room]} cy={[25, 17, 35, 70, 70][room]} r="4" fill="#e84f1b" stroke="#fff" strokeWidth="1.5"/>
        </svg>
      </div>

      {/* Hotspots */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {[{ top: '55%', left: '30%' }, { top: '45%', left: '68%' }].map((p, i) => (
          <button
            key={i}
            onClick={() => setRoom((room + i + 1) % rooms.length)}
            style={{
              position: 'absolute', ...p,
              pointerEvents: 'auto',
              width: 44, height: 44, borderRadius: 999,
              background: 'rgba(255,255,255,0.15)',
              border: '2px solid rgba(255,255,255,0.85)',
              backdropFilter: 'blur(20px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', cursor: 'pointer',
              animation: 'pulse 2.4s ease-in-out infinite',
            }}
          >
            <Icon name="arrowRight" size={20}/>
          </button>
        ))}
      </div>

      {/* Bottom room switcher */}
      <div style={{
        position: 'absolute', bottom: 24, left: 14, right: 14, zIndex: 4,
        padding: 8,
        background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(20px)',
        borderRadius: 999,
        border: '1px solid rgba(255,255,255,0.15)',
        display: 'flex', gap: 4,
      }}>
        {rooms.map((r, i) => (
          <button
            key={r}
            onClick={() => setRoom(i)}
            style={{
              flex: 1, height: 36, borderRadius: 999,
              background: i === room ? '#fff' : 'transparent',
              color: i === room ? 'var(--ink)' : '#fff',
              fontSize: 11, fontWeight: 600,
              border: 0, cursor: 'pointer',
              transition: 'background .15s',
            }}
          >{r}</button>
        ))}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(255,255,255,0.6); }
          50% { box-shadow: 0 0 0 12px rgba(255,255,255,0); }
        }
      `}</style>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// Schedule a tour
// ════════════════════════════════════════════════════════════
function ScheduleScreen({ listingId, bilingual }) {
  const data = useData();
  const listing = data.listings.find(l => l.id === listingId) || data.listings[0];
  const nav = useNav();
  const [day, setDay] = useState(2);
  const [slot, setSlot] = useState('14:00');
  const [mode, setMode] = useState('in-person');

  const days = [
    { d: 5, w: '今天' },
    { d: 6, w: '周六' },
    { d: 7, w: '周日' },
    { d: 8, w: '周一' },
    { d: 9, w: '周二' },
    { d: 10, w: '周三' },
    { d: 11, w: '周四' },
  ];
  const slots = ['10:00', '11:30', '14:00', '15:30', '17:00', '18:30'];

  return (
    <div className="screen" style={{ background: 'var(--paper)' }}>
      <NestAppBar title="预约看房"/>

      <div className="screen-scroll" style={{ padding: '8px 22px 100px' }}>
        {/* Listing summary */}
        <div style={{
          display: 'flex', gap: 12, padding: 12, borderRadius: 16,
          background: 'var(--paper-2)',
        }}>
          <Photo src={listing.photos[0]} style={{ width: 64, height: 64, borderRadius: 12, flexShrink: 0 }}/>
          <div style={{ flex: 1 }}>
            <div className="kicker" style={{ fontSize: 9 }}>{listing.neighborhood}</div>
            <div className="display" style={{ fontSize: 16, fontWeight: 500, marginTop: 4, lineHeight: 1.2 }}>
              {listing.title}
            </div>
          </div>
        </div>

        {/* Mode toggle */}
        <h3 className="display" style={{ margin: '32px 0 12px', fontSize: 22, fontWeight: 500 }}>
          <em style={{ fontStyle: 'italic', fontWeight: 400 }}>方式</em>
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[
            { id: 'in-person', label: '现场看房', sub: '与房东面对面', icon: 'pin' },
            { id: 'video', label: '视频看房', sub: '不到现场也可以', icon: 'camera' },
          ].map(m => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              style={{
                textAlign: 'left', padding: 14, borderRadius: 16,
                background: mode === m.id ? 'var(--ink)' : 'var(--card)',
                color: mode === m.id ? '#fff' : 'var(--ink)',
                border: mode === m.id ? '0' : '1px solid var(--line)',
                cursor: 'pointer',
              }}
            >
              <Icon name={m.icon} size={18} style={{ color: mode === m.id ? 'var(--butter)' : 'var(--persimmon)' }}/>
              <div style={{ fontSize: 14, fontWeight: 600, marginTop: 8 }}>{m.label}</div>
              <div style={{ fontSize: 11, marginTop: 2, color: mode === m.id ? 'rgba(255,255,255,0.65)' : 'var(--ink-3)' }}>
                {m.sub}
              </div>
            </button>
          ))}
        </div>

        {/* Date picker */}
        <h3 className="display" style={{ margin: '32px 0 12px', fontSize: 22, fontWeight: 500 }}>
          <em style={{ fontStyle: 'italic', fontWeight: 400 }}>日期</em>
        </h3>
        <div className="scroll-x" style={{ marginLeft: -22, paddingLeft: 22, paddingRight: 22 }}>
          {days.map((d, i) => {
            const isActive = i === day;
            return (
              <button
                key={d.d}
                onClick={() => setDay(i)}
                style={{
                  width: 60, flexShrink: 0,
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  padding: '12px 0', borderRadius: 14,
                  background: isActive ? 'var(--persimmon)' : 'var(--card)',
                  color: isActive ? '#fff' : 'var(--ink)',
                  border: isActive ? '0' : '1px solid var(--line)',
                  cursor: 'pointer',
                }}
              >
                <span style={{ fontSize: 10, color: isActive ? 'rgba(255,255,255,0.85)' : 'var(--ink-3)' }}>
                  {d.w}
                </span>
                <span className="num" style={{ fontSize: 22, marginTop: 4 }}>{d.d}</span>
              </button>
            );
          })}
        </div>

        {/* Time slots */}
        <h3 className="display" style={{ margin: '32px 0 12px', fontSize: 22, fontWeight: 500 }}>
          <em style={{ fontStyle: 'italic', fontWeight: 400 }}>时间</em>
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          {slots.map(s => {
            const isActive = s === slot;
            const disabled = s === '11:30';
            return (
              <button
                key={s}
                onClick={() => !disabled && setSlot(s)}
                disabled={disabled}
                style={{
                  height: 46, borderRadius: 12,
                  background: isActive ? 'var(--ink)' : 'var(--card)',
                  color: isActive ? '#fff' : disabled ? 'var(--ink-4)' : 'var(--ink)',
                  border: isActive ? '0' : '1px solid var(--line)',
                  fontSize: 13, fontWeight: 600,
                  cursor: disabled ? 'not-allowed' : 'pointer',
                  textDecoration: disabled ? 'line-through' : 'none',
                }}
              >{s}</button>
            );
          })}
        </div>

        {/* Co-tour */}
        <div style={{
          marginTop: 28, padding: 16, borderRadius: 16,
          background: 'var(--moss-soft)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 999,
            background: 'var(--moss)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name="user" size={18}/>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--moss)' }}>带室友一起看？</div>
            <div style={{ fontSize: 11, color: 'var(--moss)' }}>邀请合租候选人同时到场</div>
          </div>
          <button className="btn sm ghost" style={{ borderColor: 'var(--moss)', color: 'var(--moss)' }}>
            邀请
          </button>
        </div>
      </div>

      {/* CTA */}
      <div style={{
        padding: '12px 16px 22px',
        borderTop: '1px solid var(--line)',
        background: 'var(--paper)',
        flexShrink: 0,
      }}>
        <button
          onClick={() => {
            createApplication({
              listingId,
              stage: 'tour',
              when: `6.${days[day].d} · ${days[day].w} ${slot}`,
              note: `${mode === 'in-person' ? '现场看房' : '视频看房'} · 房东待确认`,
              mode,
            });
            showToast('预约成功 · 房东会尽快确认', 'success');
            setTimeout(() => nav.reset({ screen: 'applications' }), 700);
          }}
          className="btn persimmon block lg"
        >
          确认预约 · 6.{days[day].d} {slot}
        </button>
      </div>
    </div>
  );
}

Object.assign(window, {
  DetailScreen, VRScreen, ScheduleScreen,
  Section, Fact, StayOption,
});
