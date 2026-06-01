// nest-desktop.jsx — Desktop web screens: Discover, Detail, Map split
// All static (non-navigating) since they live as artboards in the canvas.

// ────────────────────────────────────────────────────────────
// Shared desktop top bar
// ────────────────────────────────────────────────────────────
function DesktopNav({ active = 'discover', bilingual }) {
  const items = [
    { id: 'discover', label: '探索', en: 'Discover' },
    { id: 'map', label: '地图', en: 'Map' },
    { id: 'apps', label: '申请', en: 'Tracker' },
    { id: 'inbox', label: '消息', en: 'Inbox' },
    { id: 'roommate', label: '室友', en: 'Roommates' },
  ];
  return (
    <div style={{
      flexShrink: 0, height: 68,
      padding: '0 32px',
      borderBottom: '1px solid var(--line)',
      display: 'flex', alignItems: 'center', gap: 32,
      background: 'var(--paper)',
    }}>
      <NestWordmark size={26}/>
      <nav style={{ display: 'flex', gap: 4 }}>
        {items.map(i => (
          <button key={i.id} style={{
            padding: '8px 14px',
            borderRadius: 999,
            fontSize: 13, fontWeight: i.id === active ? 600 : 500,
            color: i.id === active ? 'var(--ink)' : 'var(--ink-3)',
            background: i.id === active ? 'var(--paper-2)' : 'transparent',
            cursor: 'pointer',
          }}>
            {bilingual === 'en' ? i.en : i.label}
          </button>
        ))}
      </nav>
      <div style={{
        flex: 1, maxWidth: 460,
        height: 44, padding: '0 16px',
        borderRadius: 999,
        background: 'var(--paper-2)',
        display: 'flex', alignItems: 'center', gap: 10,
        marginLeft: 'auto',
      }}>
        <Icon name="search" size={16} style={{ color: 'var(--ink-3)' }}/>
        <span style={{ fontSize: 13, color: 'var(--ink-3)', flex: 1 }}>
          搜索城市、街区、户型……
        </span>
        <span style={{
          display: 'flex', alignItems: 'center', gap: 4,
          padding: '4px 10px', borderRadius: 999,
          background: 'var(--ink)', color: 'var(--paper)',
          fontSize: 11, fontWeight: 600,
        }}>
          <Icon name="ai" size={11} style={{ color: 'var(--butter)' }}/> AI
        </span>
      </div>
      <button className="icon-btn"><Icon name="bookmark" size={16}/></button>
      <button className="icon-btn"><Icon name="message" size={16}/></button>
      <Avatar src={NEST_DATA.me.avatar} size={36}/>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// DESKTOP DISCOVER · magazine grid
// ────────────────────────────────────────────────────────────
function DesktopDiscover({ bilingual }) {
  const data = NEST_DATA;
  return (
    <div style={{
      width: '100%', height: '100%',
      display: 'flex', flexDirection: 'column',
      background: 'var(--paper)', overflow: 'hidden',
    }}>
      <DesktopNav active="discover" bilingual={bilingual}/>

      <div style={{
        flex: 1, overflowY: 'auto',
        padding: '40px 56px 60px',
      }}>
        {/* Editorial masthead */}
        <div style={{ marginBottom: 36 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 }}>
            <span className="kicker">VOL.07 · {bilingual === 'en' ? 'JUNE 2026' : '六月刊'} · SHANGHAI EDITION</span>
            <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>06.05.2026 · FRI</span>
          </div>
          <h1 className="display" style={{
            margin: 0,
            fontSize: 110, fontWeight: 400, letterSpacing: '-0.05em', lineHeight: 0.92,
          }}>
            住得轻，<em style={{ fontStyle: 'italic', color: 'var(--persimmon)' }}>搬</em>得快。
          </h1>
          <p style={{ margin: '18px 0 0', maxWidth: 520, fontSize: 16, color: 'var(--ink-3)', lineHeight: 1.55 }}>
            Move light. Live anywhere. 为这一代不愿在一座城久留的年轻人——产品策展式的找房体验。
          </p>
        </div>

        {/* Featured 2-up */}
        <div style={{
          display: 'grid', gridTemplateColumns: '5fr 4fr', gap: 24,
          marginBottom: 44,
        }}>
          {/* Big editorial */}
          <DesktopFeatured listing={data.listings[0]} bilingual={bilingual}/>
          {/* Story stack */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <DesktopStoryCard story={data.stories[0]} bilingual={bilingual}/>
            <DesktopStoryCard story={data.stories[1]} bilingual={bilingual}/>
          </div>
        </div>

        {/* Section divider */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 24 }}>
          <h2 className="display" style={{ margin: 0, fontSize: 36, fontWeight: 500, letterSpacing: '-0.025em' }}>
            <em style={{ fontStyle: 'italic', fontWeight: 400 }}>新</em> 上架 · 6 月
          </h2>
          <div style={{ display: 'flex', gap: 6 }}>
            <Chip active>全部</Chip>
            <Chip>整租</Chip>
            <Chip>合租</Chip>
            <Chip>短租</Chip>
            <Chip icon="filter">筛选</Chip>
          </div>
        </div>

        {/* Listings grid 3-col */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24,
        }}>
          {data.listings.slice(1).map(l => (
            <DesktopListingCard key={l.id} listing={l} bilingual={bilingual}/>
          ))}
        </div>

        {/* Footer kicker */}
        <div style={{
          marginTop: 60, paddingTop: 30,
          borderTop: '1px solid var(--line)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
        }}>
          <div className="display" style={{ fontSize: 26, fontWeight: 400, fontStyle: 'italic', color: 'var(--ink-3)' }}>
            built for movers, not settlers.
          </div>
          <span className="kicker">© NEST 2026 · v 0.7</span>
        </div>
      </div>
    </div>
  );
}

function DesktopFeatured({ listing, bilingual }) {
  return (
    <div style={{ position: 'relative', cursor: 'pointer' }}>
      <Photo src={listing.photos[0]} ratio="5/6" style={{ borderRadius: 28 }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0) 50%)',
        }}/>
        <div style={{
          position: 'absolute', top: 22, left: 22, right: 22,
          display: 'flex', justifyContent: 'space-between',
        }}>
          <Tag style={{ background: 'rgba(255,255,255,0.92)', fontWeight: 700, color: 'var(--ink)' }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--persimmon)' }}/>
            EDITOR'S PICK
          </Tag>
          {listing.vrAvailable && (
            <Tag style={{ background: 'rgba(24,23,21,0.7)', color: '#fff', backdropFilter: 'blur(20px)' }}>
              <Icon name="vr" size={12}/> VR 看房
            </Tag>
          )}
        </div>

        <div style={{
          position: 'absolute', left: 28, right: 28, bottom: 28,
          color: '#fff',
        }}>
          <div className="kicker" style={{ color: 'rgba(255,255,255,0.85)' }}>
            {listing.city} · {listing.neighborhood}
          </div>
          <h3 className="display" style={{
            margin: '12px 0 0',
            fontSize: 42, fontWeight: 500, letterSpacing: '-0.025em', lineHeight: 1.05,
          }}>{listing.title}</h3>
          <div style={{
            marginTop: 24, paddingTop: 20,
            borderTop: '1px solid rgba(255,255,255,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <div>
              <div className="num" style={{ fontSize: 30 }}>
                {fmtPrice(listing.currency, listing.price)}
                <span style={{ fontSize: 13, opacity: 0.7, fontFamily: 'var(--f-body)', fontWeight: 400, letterSpacing: 0, marginLeft: 4 }}>/月</span>
              </div>
              <div style={{ fontSize: 12, opacity: 0.75, marginTop: 2 }}>
                {listing.bedrooms || 'Studio'} · {listing.sqm}㎡ · {listing.availableFrom} 起入住
              </div>
            </div>
            <button style={{
              padding: '14px 22px', borderRadius: 999,
              background: '#fff', color: 'var(--ink)',
              fontSize: 14, fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: 8,
              cursor: 'pointer',
            }}>
              查看详情 <Icon name="arrowRight" size={16}/>
            </button>
          </div>
        </div>
      </Photo>
    </div>
  );
}

function DesktopStoryCard({ story, bilingual }) {
  return (
    <div style={{ position: 'relative', cursor: 'pointer', flex: 1, minHeight: 0 }}>
      <Photo src={story.cover} style={{ borderRadius: 24, height: '100%', width: '100%' }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(120deg, ${story.tint}cc 0%, ${story.tint}00 70%)`,
        }}/>
        <div style={{
          position: 'absolute', left: 22, right: 22, bottom: 22, color: '#fff',
        }}>
          <div className="kicker" style={{ fontSize: 9, color: 'rgba(255,255,255,0.85)' }}>
            STORY · {story.count} {bilingual === 'en' ? 'homes' : '个家'}
          </div>
          <div className="display" style={{ fontSize: 30, fontWeight: 500, marginTop: 8, letterSpacing: '-0.02em', lineHeight: 1.05 }}>
            {bilingual === 'en' ? story.titleEn : story.title}
          </div>
        </div>
      </Photo>
    </div>
  );
}

function DesktopListingCard({ listing, bilingual }) {
  return (
    <div style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Photo src={listing.photos[0]} ratio="4/5" style={{ borderRadius: 18 }}>
        <button
          className="icon-btn"
          style={{
            position: 'absolute', top: 12, right: 12,
            background: 'rgba(24,23,21,0.45)', color: '#fff', border: 0,
            backdropFilter: 'blur(10px)',
          }}
        >
          <Icon name="heart" size={16}/>
        </button>
        {listing.vrAvailable && (
          <Tag style={{
            position: 'absolute', bottom: 12, left: 12,
            background: 'rgba(24,23,21,0.65)', color: '#fff',
            backdropFilter: 'blur(10px)',
          }}>
            <Icon name="vr" size={11}/> VR
          </Tag>
        )}
      </Photo>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span className="kicker" style={{ fontSize: 10 }}>
            {listing.city} · {listing.neighborhood.split('·').pop().trim()}
          </span>
          <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>
            <Icon name="star" size={11} style={{ display: 'inline-block', verticalAlign: -1, color: 'var(--persimmon)' }}/> {listing.valueScore}
          </span>
        </div>
        <h4 className="display" style={{
          margin: '6px 0 0',
          fontSize: 19, fontWeight: 500, letterSpacing: '-0.015em', lineHeight: 1.15,
        }}>
          {listing.title}
        </h4>
        <div style={{
          marginTop: 10,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div className="num" style={{ fontSize: 20 }}>
            {fmtPrice(listing.currency, listing.price)}
            <span style={{ fontSize: 12, color: 'var(--ink-3)', fontWeight: 400, fontFamily: 'var(--f-body)', letterSpacing: 0, marginLeft: 2 }}>/月</span>
          </div>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--ink-3)' }}>
            <Icon name="bed" size={12}/>{listing.bedrooms || 'S'}
            <Icon name="bath" size={12}/>{listing.bathrooms}
            <Icon name="sqft" size={12}/>{listing.sqm}㎡
          </span>
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// DESKTOP DETAIL · two-column with sticky booking sidebar
// ────────────────────────────────────────────────────────────
function DesktopDetail({ bilingual }) {
  const listing = NEST_DATA.listings[0];
  return (
    <div style={{
      width: '100%', height: '100%',
      display: 'flex', flexDirection: 'column',
      background: 'var(--paper)', overflow: 'hidden',
    }}>
      <DesktopNav active="discover" bilingual={bilingual}/>

      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 56px 60px' }}>
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--ink-3)', marginBottom: 18 }}>
          <span>探索</span>
          <Icon name="forward" size={11}/>
          <span>{listing.city}</span>
          <Icon name="forward" size={11}/>
          <span>{listing.neighborhood.split('·').pop().trim()}</span>
          <Icon name="forward" size={11}/>
          <span style={{ color: 'var(--ink)' }}>{listing.title.split('·')[0].trim()}</span>
        </div>

        {/* Title row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 22, gap: 32 }}>
          <div>
            <div className="kicker" style={{ marginBottom: 8 }}>
              {listing.city} · {listing.neighborhood}
            </div>
            <h1 className="display" style={{
              margin: 0, fontSize: 56, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1,
            }}>
              {listing.title}
            </h1>
            <p style={{ margin: '12px 0 0', fontSize: 14, color: 'var(--ink-3)', fontStyle: 'italic' }}>
              {listing.titleEn}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn ghost sm">分享</button>
            <button className="btn ghost sm">收藏</button>
          </div>
        </div>

        {/* Photo grid hero */}
        <div style={{
          display: 'grid', gridTemplateColumns: '2fr 1fr 1fr',
          gridTemplateRows: '220px 220px',
          gap: 8, marginBottom: 36, borderRadius: 24, overflow: 'hidden',
        }}>
          <div style={{ gridRow: 'span 2', position: 'relative' }}>
            <Photo src={listing.photos[0]} style={{ height: '100%' }}/>
          </div>
          <Photo src={listing.photos[1]}/>
          <Photo src={listing.photos[2]}/>
          <Photo src={listing.photos[3]}/>
          <div style={{ position: 'relative' }}>
            <Photo src={listing.photos[0]} style={{ height: '100%' }}>
              <div style={{
                position: 'absolute', inset: 0,
                background: 'rgba(0,0,0,0.55)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexDirection: 'column', gap: 8, color: '#fff', cursor: 'pointer',
              }}>
                <Icon name="vr" size={28}/>
                <span style={{ fontSize: 13, fontWeight: 600 }}>VR 看房</span>
              </div>
            </Photo>
          </div>
        </div>

        {/* Two-col body */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 48 }}>
          {/* LEFT */}
          <div>
            <h2 className="display" style={{ margin: '0 0 14px', fontSize: 28, fontWeight: 500 }}>
              <em style={{ fontStyle: 'italic', fontWeight: 400 }}>关于</em> 这个家
            </h2>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: 'var(--ink-2)' }}>
              {listing.summary}
            </p>

            {/* Fact strip */}
            <div style={{
              marginTop: 28, padding: 24, borderRadius: 20,
              background: 'var(--paper-2)',
              display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12,
            }}>
              <Fact label="户型" value={listing.bedrooms === 0 ? 'Studio' : `${listing.bedrooms}B${listing.bathrooms}B`}/>
              <Fact label="面积" value={`${listing.sqm}㎡`}/>
              <Fact label="入住" value={listing.availableFrom}/>
              <Fact label="性价比" value={listing.valueScore} highlight/>
            </div>

            {/* Amenities */}
            <h3 className="display" style={{ margin: '36px 0 16px', fontSize: 22, fontWeight: 500 }}>
              <em style={{ fontStyle: 'italic', fontWeight: 400 }}>家配</em>
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              {listing.amenities.map(a => (
                <div key={a.id} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '14px 14px',
                  borderRadius: 12,
                  background: 'var(--card)', border: '1px solid var(--line)',
                }}>
                  <Icon name={a.id} size={18} style={{ color: 'var(--moss)' }}/>
                  <span style={{ fontSize: 13 }}>{a.label}</span>
                </div>
              ))}
            </div>

            {/* Value index */}
            <div style={{
              marginTop: 36, padding: 28, borderRadius: 24,
              background: 'var(--ink)', color: '#fff',
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 36, alignItems: 'center' }}>
                <div>
                  <div className="kicker" style={{ color: 'rgba(255,255,255,0.6)' }}>VALUE INDEX</div>
                  <div className="display" style={{
                    fontSize: 100, fontWeight: 500, letterSpacing: '-0.04em', color: 'var(--butter)', lineHeight: 1, marginTop: 8,
                  }}>
                    {listing.valueScore}
                  </div>
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 8 }}>
                    高于同区域同户型 <span style={{ color: 'var(--butter)' }}>18%</span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {[
                    { label: '租金 / 市场基准', score: 92 },
                    { label: '通勤便利度', score: 88 },
                    { label: '配置完整度', score: 94 },
                    { label: '房东响应速度', score: 96 },
                  ].map(r => (
                    <div key={r.label} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <span style={{ fontSize: 13, flex: 1, color: 'rgba(255,255,255,0.8)' }}>{r.label}</span>
                      <div style={{ width: 180, height: 4, borderRadius: 4, background: 'rgba(255,255,255,0.15)' }}>
                        <div style={{ width: `${r.score}%`, height: '100%', borderRadius: 4, background: 'var(--butter)' }}/>
                      </div>
                      <span className="mono" style={{ fontSize: 12, color: 'rgba(255,255,255,0.85)', width: 28, textAlign: 'right' }}>{r.score}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Reviews */}
            <h3 className="display" style={{ margin: '36px 0 16px', fontSize: 22, fontWeight: 500 }}>
              <em style={{ fontStyle: 'italic', fontWeight: 400 }}>入住者</em>说
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {listing.reviews.map((r, i) => (
                <div key={i} style={{
                  padding: 20, borderRadius: 16,
                  background: 'var(--card)', border: '1px solid var(--line)',
                }}>
                  <div style={{ display: 'flex', gap: 1, color: 'var(--persimmon)', marginBottom: 10 }}>
                    {Array.from({ length: r.score }).map((_, j) => <Icon key={j} name="star" size={13}/>)}
                  </div>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: 'var(--ink-2)' }}>"{r.text}"</p>
                  <div style={{ marginTop: 12, fontSize: 12, color: 'var(--ink-3)' }}>— {r.name}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT · sticky booking */}
          <div>
            <div style={{
              position: 'sticky', top: 16,
              padding: 26, borderRadius: 24,
              background: 'var(--card)', border: '1px solid var(--line)',
              boxShadow: 'var(--sh-2)',
            }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                <span className="num" style={{ fontSize: 36 }}>{fmtPrice(listing.currency, listing.price)}</span>
                <span style={{ fontSize: 14, color: 'var(--ink-3)' }}>/月</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4 }}>
                含水电网 · 押一付一 · 可议短租
              </div>

              {/* Stay flex */}
              <div style={{
                marginTop: 18, padding: 12, borderRadius: 14,
                background: 'var(--paper-2)',
                display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6,
              }}>
                {[
                  { label: '周', v: listing.stay.weekly },
                  { label: '月', v: listing.stay.monthly, hl: true },
                  { label: '季', v: listing.stay.season },
                ].map(s => (
                  <div key={s.label} style={{
                    padding: '10px 4px', textAlign: 'center', borderRadius: 8,
                    background: s.hl ? 'var(--ink)' : 'transparent',
                    color: s.hl ? '#fff' : 'var(--ink)',
                  }}>
                    <div style={{ fontSize: 9, color: s.hl ? 'rgba(255,255,255,0.65)' : 'var(--ink-3)' }}>{s.label}</div>
                    <div className="num" style={{ fontSize: 13, marginTop: 3, color: s.hl ? 'var(--butter)' : 'var(--ink)' }}>
                      {listing.currency}{s.v.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button className="btn persimmon block">立即申请</button>
                <button className="btn ghost block">预约看房</button>
              </div>

              <div style={{
                marginTop: 18, paddingTop: 18,
                borderTop: '1px solid var(--line)',
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <Avatar src={listing.host.avatar} size={40}/>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{listing.host.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>
                    平均回复 {listing.host.responseHr}h · {listing.host.listings} 个房源
                  </div>
                </div>
                <button className="icon-btn"><Icon name="message" size={14}/></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// DESKTOP MAP · split view list + map
// ────────────────────────────────────────────────────────────
function DesktopMap({ bilingual }) {
  const data = NEST_DATA;
  return (
    <div style={{
      width: '100%', height: '100%',
      display: 'flex', flexDirection: 'column',
      background: 'var(--paper)', overflow: 'hidden',
    }}>
      <DesktopNav active="map" bilingual={bilingual}/>

      {/* Filter row */}
      <div style={{
        flexShrink: 0,
        padding: '14px 32px',
        borderBottom: '1px solid var(--line)',
        display: 'flex', alignItems: 'center', gap: 10,
        background: 'var(--paper)',
      }}>
        <Chip active>上海</Chip>
        <Chip>徐汇 · 静安</Chip>
        <Chip>¥4k – 6k</Chip>
        <Chip>整租</Chip>
        <Chip>可带宠物</Chip>
        <div style={{ flex: 1 }}/>
        <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>共 18 个房源</span>
        <Chip icon="sliders">排序</Chip>
      </div>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '460px 1fr', minHeight: 0 }}>
        {/* List */}
        <div style={{
          overflowY: 'auto',
          padding: '20px 24px',
          borderRight: '1px solid var(--line)',
          display: 'flex', flexDirection: 'column', gap: 16,
        }}>
          {data.listings.map(l => (
            <div key={l.id} style={{
              display: 'flex', gap: 14, cursor: 'pointer',
              padding: 10, borderRadius: 16,
              background: l.id === 'L01' ? 'var(--paper-2)' : 'transparent',
            }}>
              <Photo src={l.photos[0]} style={{ width: 130, height: 130, borderRadius: 14, flexShrink: 0 }}/>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minWidth: 0 }}>
                <div>
                  <div className="kicker" style={{ fontSize: 9 }}>{l.city} · {l.neighborhood.split('·').pop().trim()}</div>
                  <div className="display" style={{ fontSize: 17, fontWeight: 500, marginTop: 4, letterSpacing: '-0.015em', lineHeight: 1.2 }}>
                    {l.title}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 4, display: 'flex', gap: 8, alignItems: 'center' }}>
                    <Icon name="bed" size={11}/>{l.bedrooms || 'Studio'}
                    <Icon name="bath" size={11}/>{l.bathrooms}
                    <Icon name="sqft" size={11}/>{l.sqm}㎡
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div className="num" style={{ fontSize: 18 }}>
                    {fmtPrice(l.currency, l.price)}
                    <span style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 400, fontFamily: 'var(--f-body)', letterSpacing: 0, marginLeft: 2 }}>/月</span>
                  </div>
                  <Tag kind="persimmon" sm>性价比 {l.valueScore}</Tag>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Map */}
        <div style={{
          position: 'relative',
          background: `
            radial-gradient(circle at 20% 30%, rgba(15,61,46,0.07), transparent 60%),
            radial-gradient(circle at 80% 70%, rgba(232,79,27,0.06), transparent 60%),
            repeating-linear-gradient(0deg, transparent 0, transparent 80px, rgba(15,61,46,0.04) 80px, rgba(15,61,46,0.04) 81px),
            repeating-linear-gradient(90deg, transparent 0, transparent 80px, rgba(15,61,46,0.04) 80px, rgba(15,61,46,0.04) 81px),
            #f0f1e8
          `,
        }}>
          <svg viewBox="0 0 800 700" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid slice">
            <path d="M -40 220 Q 200 240 400 200 T 840 240" stroke="#d0d8c5" strokeWidth="18" fill="none"/>
            <path d="M 180 -40 Q 200 220 160 400 T 140 740" stroke="#d0d8c5" strokeWidth="18" fill="none"/>
            <path d="M 560 -40 Q 540 200 600 420 T 580 740" stroke="#d0d8c5" strokeWidth="18" fill="none"/>
            <path d="M -40 500 Q 400 480 840 520" stroke="#d0d8c5" strokeWidth="14" fill="none"/>
            <path d="M -40 220 Q 200 240 400 200 T 840 240" stroke="#fff" strokeWidth="2" fill="none" strokeDasharray="8 10"/>
            <path d="M 0 580 Q 400 620 800 560 L 800 720 L 0 720 Z" fill="#cfdbd0" opacity="0.6"/>
            <ellipse cx="640" cy="140" rx="80" ry="55" fill="#cfe3c8" opacity="0.7"/>
            <ellipse cx="240" cy="500" rx="60" ry="40" fill="#cfe3c8" opacity="0.7"/>
          </svg>

          {/* Pins */}
          {data.listings.slice(0, 6).map((l, i) => {
            const pos = [
              { top: '30%', left: '34%' },
              { top: '46%', left: '64%' },
              { top: '38%', left: '18%' },
              { top: '60%', left: '50%' },
              { top: '20%', left: '72%' },
              { top: '70%', left: '30%' },
            ][i];
            const isActive = l.id === 'L01';
            return (
              <button
                key={l.id}
                style={{
                  position: 'absolute', ...pos,
                  transform: 'translate(-50%, -100%)',
                  background: isActive ? 'var(--ink)' : 'var(--card)',
                  color: isActive ? 'var(--paper)' : 'var(--ink)',
                  padding: '8px 14px',
                  borderRadius: 999,
                  fontFamily: 'var(--f-display)', fontWeight: 500,
                  fontSize: 14, letterSpacing: '-0.01em',
                  boxShadow: isActive ? '0 8px 24px rgba(24,23,21,0.35)' : 'var(--sh-2)',
                  border: 0,
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                  zIndex: isActive ? 3 : 1,
                }}
              >
                {fmtPrice(l.currency, l.price)}
                <span style={{
                  position: 'absolute', bottom: -6, left: '50%', transform: 'translateX(-50%)',
                  width: 0, height: 0,
                  borderLeft: '6px solid transparent', borderRight: '6px solid transparent',
                  borderTop: `7px solid ${isActive ? '#181715' : '#fff'}`,
                }}/>
              </button>
            );
          })}

          {/* Map control panel */}
          <div style={{
            position: 'absolute', top: 16, right: 16,
            display: 'flex', flexDirection: 'column', gap: 8,
          }}>
            <button className="icon-btn" style={{ background: 'var(--card)' }}><Icon name="plus" size={16}/></button>
            <button className="icon-btn" style={{ background: 'var(--card)' }}>
              <span style={{ fontSize: 18, lineHeight: 0 }}>−</span>
            </button>
          </div>

          {/* Mini popup */}
          <div style={{
            position: 'absolute', top: '30%', left: '34%',
            transform: 'translate(-50%, -130%)',
            width: 280,
            background: 'var(--card)', borderRadius: 16,
            boxShadow: 'var(--sh-3)',
            overflow: 'hidden',
            border: '1px solid var(--line)',
          }}>
            <Photo src={data.listings[0].photos[0]} ratio="16/10"/>
            <div style={{ padding: 12 }}>
              <div className="kicker" style={{ fontSize: 9 }}>{data.listings[0].neighborhood}</div>
              <div className="display" style={{ fontSize: 15, fontWeight: 500, marginTop: 4 }}>
                {data.listings[0].title}
              </div>
              <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div className="num" style={{ fontSize: 16 }}>{fmtPrice(data.listings[0].currency, data.listings[0].price)}</div>
                <button className="btn persimmon sm" style={{ height: 28, fontSize: 11 }}>查看</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  DesktopNav,
  DesktopDiscover, DesktopDetail, DesktopMap,
});
