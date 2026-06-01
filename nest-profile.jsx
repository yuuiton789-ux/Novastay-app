// nest-profile.jsx — Profile/resume, Application tracker, Publish (landlord)

// ════════════════════════════════════════════════════════════
// PROFILE · electronic résumé / verified credentials
// ════════════════════════════════════════════════════════════
function ProfileScreen({ bilingual }) {
  const data = useData();
  const nav = useNav();
  const me = data.me;

  return (
    <div className="screen-scroll" style={{ background: 'var(--paper)' }}>
      {/* Top bar */}
      <div style={{
        padding: '20px 22px 14px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span className="kicker" style={{ fontSize: 10 }}>RESIDENT PROFILE · 002841</span>
        <button className="icon-btn"><Icon name="sliders" size={16}/></button>
      </div>

      {/* Hero — magazine cover style */}
      <div style={{ padding: '0 22px 24px' }}>
        <div style={{
          padding: 24, borderRadius: 28,
          background: 'var(--ink)',
          color: '#fff',
          position: 'relative', overflow: 'hidden',
        }}>
          {/* big serif name + avatar overlap */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ flex: 1 }}>
              <div className="kicker" style={{ color: 'rgba(255,255,255,0.55)', fontSize: 9 }}>
                {me.handle}
              </div>
              <h1 className="display" style={{
                margin: '8px 0 0',
                fontSize: 32, fontWeight: 500,
                letterSpacing: '-0.025em', lineHeight: 1.05, color: '#fff',
              }}>
                {bilingual === 'en' ? me.nameEn : me.name}
              </h1>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', marginTop: 6 }}>
                {bilingual === 'en' ? me.occupationEn : me.occupation}
              </div>
            </div>
            <Avatar src={me.avatar} size={68} ring="var(--butter)"/>
          </div>

          {/* Stats row */}
          <div style={{
            marginTop: 22, paddingTop: 18,
            borderTop: '1px solid rgba(255,255,255,0.12)',
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4,
          }}>
            <ProfileStat num={me.creditScore} label="信用分" sub={me.creditScoreSource}/>
            <ProfileStat num="20mo" label="按时缴租"/>
            <ProfileStat num="5★×3" label="前房东推荐"/>
          </div>

          {/* Decorative */}
          <div style={{
            position: 'absolute', bottom: -40, right: -20,
            fontFamily: 'var(--f-display)', fontSize: 180,
            color: 'rgba(255,255,255,0.04)',
            fontStyle: 'italic',
          }}>R</div>
        </div>
      </div>

      {/* Verified credentials */}
      <Section title="已核验" titleEn="Verified" bilingual={bilingual}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {me.verified.map(v => (
            <span key={v} style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '8px 12px', borderRadius: 999,
              background: 'var(--moss-soft)', color: 'var(--moss)',
              fontSize: 12, fontWeight: 500,
            }}>
              <Icon name="check" size={12}/> {v}
            </span>
          ))}
        </div>
      </Section>

      {/* Intro */}
      <Section title="自我介绍" titleEn="About me" bilingual={bilingual}>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65, color: 'var(--ink-2)' }}>
          {bilingual === 'en' ? me.introEn : me.intro}
        </p>
        <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {me.badges.map(b => (
            <Tag key={b.id} kind="persimmon" sm>{b.label}</Tag>
          ))}
        </div>
      </Section>

      {/* Rental history timeline */}
      <Section title="租住履历" titleEn="Rental history" bilingual={bilingual}>
        <div style={{
          padding: 18, borderRadius: 16,
          background: 'var(--card)', border: '1px solid var(--line)',
        }}>
          {me.rentalHistory.map((h, i) => (
            <div key={i} style={{
              display: 'flex', gap: 14, alignItems: 'flex-start',
              paddingBottom: 16,
              borderBottom: i === me.rentalHistory.length - 1 ? '0' : '1px solid var(--line)',
              marginBottom: i === me.rentalHistory.length - 1 ? 0 : 16,
            }}>
              <div style={{ width: 4, height: 4, borderRadius: 999, background: 'var(--persimmon)', marginTop: 6, flexShrink: 0 }}/>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{h.addr}</span>
                  <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)' }}>{h.months}mo</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 3 }}>
                  {h.from} → {h.to}
                </div>
                <div style={{
                  marginTop: 6,
                  display: 'inline-flex', alignItems: 'center', gap: 4,
                  fontSize: 11, color: 'var(--good)',
                }}>
                  <Icon name="check" size={11}/> 按时缴租 · 无违约
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Languages + budget */}
      <Section>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <ProfileCard label="语言能力" lines={me.languages}/>
          <ProfileCard label="租房预算" lines={[
            `${me.budget.currency}${me.budget.min.toLocaleString()} – ${me.budget.max.toLocaleString()}`,
            `入住 · ${me.moveIn}`,
          ]}/>
        </div>
      </Section>

      {/* Settings list */}
      <Section title="设置" titleEn="Settings" bilingual={bilingual}>
        <div style={{
          borderRadius: 16,
          background: 'var(--card)',
          border: '1px solid var(--line)',
          overflow: 'hidden',
        }}>
          {[
            { icon: 'doc', label: '我的合同' },
            { icon: 'shield', label: '身份与隐私' },
            { icon: 'globe', label: '语言与地区' },
            { icon: 'building', label: '我是房东 →', action: () => nav.go('publish') },
            { icon: 'filter', label: '申请筛选 · 智能门槛', action: () => nav.go('screening') },
          ].map((s, i, arr) => (
            <button
              key={s.label}
              onClick={s.action}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                width: '100%', padding: '14px 16px',
                background: 'transparent', border: 0,
                borderBottom: i === arr.length - 1 ? '0' : '1px solid var(--line)',
                fontSize: 14, color: 'var(--ink)',
                textAlign: 'left', cursor: 'pointer',
              }}
            >
              <Icon name={s.icon} size={16} style={{ color: 'var(--ink-3)' }}/>
              <span style={{ flex: 1 }}>{s.label}</span>
              <Icon name="forward" size={14} style={{ color: 'var(--ink-4)' }}/>
            </button>
          ))}
        </div>
      </Section>

      <div style={{ height: 30 }}/>
    </div>
  );
}

function ProfileStat({ num, label, sub }) {
  return (
    <div>
      <div className="num" style={{ fontSize: 24, color: 'var(--butter)' }}>{num}</div>
      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.85)', marginTop: 2 }}>{label}</div>
      {sub && <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', marginTop: 1 }}>{sub}</div>}
    </div>
  );
}
function ProfileCard({ label, lines }) {
  return (
    <div style={{
      padding: 16, borderRadius: 16,
      background: 'var(--card)', border: '1px solid var(--line)',
    }}>
      <div className="kicker" style={{ fontSize: 9 }}>{label}</div>
      <div style={{ marginTop: 8 }}>
        {lines.map((l, i) => (
          <div key={i} style={{ fontSize: 13, marginTop: i === 0 ? 0 : 4, color: 'var(--ink-2)' }}>{l}</div>
        ))}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// APPLICATIONS · tracker timeline
// ════════════════════════════════════════════════════════════
function ApplicationsScreen({ bilingual }) {
  const data = useData();
  const state = useStore();
  const nav = useNav();

  // Merge seed applications with user-created ones (user wins on conflict)
  const userIds = new Set(state.applications.map(a => a.listingId + ':' + a.stage));
  const allApps = [
    ...state.applications,
    ...data.applications.filter(a => !userIds.has(a.listingId + ':' + a.stage)),
  ];

  const stages = [
    { id: 'saved', label: '已收藏', color: '#a8a39c' },
    { id: 'tour', label: '已约', color: '#e84f1b' },
    { id: 'review', label: '审核中', color: '#c98a13' },
    { id: 'offer', label: 'Offer', color: '#0f3d2e' },
  ];

  return (
    <div className="screen-scroll" style={{ background: 'var(--paper)' }}>
      <div style={{ padding: '20px 22px 16px' }}>
        <div className="kicker" style={{ fontSize: 10 }}>APPLICATION TRACKER</div>
        <h1 className="display" style={{
          margin: '8px 0 0',
          fontSize: 38, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1,
        }}>
          你的<em style={{ fontStyle: 'italic', fontWeight: 400 }}>找房进度</em>
        </h1>
        <p style={{ margin: '10px 0 0', fontSize: 13, color: 'var(--ink-3)' }}>
          所有看过、约过、申请过的家都在这里
        </p>
      </div>

      {/* Sticky toggle: pipeline vs calendar */}
      <div style={{ padding: '0 22px 16px', display: 'flex', gap: 6 }}>
        <Chip active>看板</Chip>
        <Chip>日历</Chip>
        <div style={{ flex: 1 }}/>
        <Chip icon="plus">+ 申请</Chip>
      </div>

      {/* Pipeline (Kanban-ish columns) */}
      <div className="scroll-x" style={{
        padding: '0 22px',
        gap: 12,
      }}>
        {stages.map(s => {
          const items = allApps.filter(a => a.stage === s.id);
          return (
            <div key={s.id} style={{
              width: 220, flexShrink: 0,
              padding: 14, borderRadius: 18,
              background: 'var(--paper-2)',
              border: '1px solid var(--line)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <span style={{
                  width: 8, height: 8, borderRadius: 999, background: s.color,
                }}/>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{s.label}</span>
                <span style={{ flex: 1 }}/>
                <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{items.length}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {items.map(a => {
                  const l = findListingById(a.listingId);
                  if (!l) return null;
                  const stageOrder = ['saved', 'tour', 'review', 'offer'];
                  const nextStage = stageOrder[stageOrder.indexOf(a.stage) + 1];
                  const isUserApp = state.applications.some(x => x.id === a.id);
                  return (
                    <div
                      key={a.id}
                      onClick={() => nav.go('detail', { listingId: a.listingId })}
                      style={{
                        padding: 12, borderRadius: 12,
                        background: 'var(--card)',
                        border: '1px solid var(--line)',
                        cursor: 'pointer',
                        display: 'flex', flexDirection: 'column', gap: 8,
                        position: 'relative',
                      }}
                    >
                      <Photo src={l.photos[0]} ratio="16/10" style={{ borderRadius: 8 }}/>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.25 }}>
                          {l.title.split('·')[0].trim()}
                        </div>
                        <div className="num" style={{ fontSize: 13, marginTop: 4 }}>
                          {fmtPrice(l.currency, l.price)}
                        </div>
                      </div>
                      <div style={{
                        fontSize: 10, color: s.color, fontWeight: 600,
                        display: 'flex', alignItems: 'center', gap: 4,
                      }}>
                        <Icon name="clock" size={10}/> {a.when}
                      </div>
                      {a.note && (
                        <div style={{ fontSize: 10, color: 'var(--ink-3)', lineHeight: 1.4 }}>
                          {a.note}
                        </div>
                      )}
                      {a.stage === 'offer' && (
                        <button
                          onClick={(e) => { e.stopPropagation(); nav.go('checkout', { listingId: a.listingId }); }}
                          className="btn persimmon sm"
                          style={{ width: '100%', height: 30, marginTop: 2 }}
                        >
                          去支付 →
                        </button>
                      )}
                      {/* Action row */}
                      {isUserApp && (
                        <div style={{
                          marginTop: 4, paddingTop: 8,
                          borderTop: '1px solid var(--line)',
                          display: 'flex', gap: 6, alignItems: 'center',
                        }}>
                          {nextStage && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                updateApplicationStage(a.id, nextStage);
                                showToast(`已移至 ${stages.find(x => x.id === nextStage).label}`);
                              }}
                              style={{
                                flex: 1, padding: '4px 8px', borderRadius: 6,
                                background: 'var(--paper-2)', color: 'var(--ink-2)',
                                fontSize: 10, fontWeight: 600, cursor: 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
                              }}
                            >
                              → {stages.find(x => x.id === nextStage).label}
                            </button>
                          )}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              removeApplication(a.id);
                              showToast('已移除');
                            }}
                            style={{
                              padding: '4px 8px', borderRadius: 6,
                              background: 'transparent', color: 'var(--ink-3)',
                              fontSize: 10, fontWeight: 600, cursor: 'pointer',
                              display: 'flex', alignItems: 'center',
                            }}
                          >
                            <Icon name="trash" size={11}/>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
                {items.length === 0 && (
                  <div style={{
                    padding: '24px 12px', textAlign: 'center',
                    fontSize: 11, color: 'var(--ink-4)',
                  }}>暂无</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Upcoming agenda */}
      <div style={{ padding: '32px 22px 8px' }}>
        <div className="kicker" style={{ fontSize: 9, marginBottom: 12 }}>本周看房 · UPCOMING</div>
      </div>
      <div style={{ padding: '0 22px' }}>
        {[
          { day: '今天', date: '6.05', time: '14:00', addr: 'King West 阳光 1B1B', mode: '现场', tint: 'var(--persimmon)' },
          { day: '周六', date: '6.06', time: '11:00', addr: '中目黒 河畔 1LDK', mode: 'VR', tint: 'var(--moss)' },
          { day: '周一', date: '6.08', time: '16:30', addr: 'Mitte 屋顶 1B', mode: '视频', tint: 'var(--moss)' },
        ].map((u, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 16,
            padding: '14px 0',
            borderBottom: i < 2 ? '1px solid var(--line)' : '0',
          }}>
            <div style={{
              width: 56, textAlign: 'center',
              padding: '8px 0', borderRadius: 12,
              background: 'var(--paper-2)',
            }}>
              <div style={{ fontSize: 10, color: 'var(--ink-3)' }}>{u.day}</div>
              <div className="num" style={{ fontSize: 16, marginTop: 2 }}>{u.date.split('.')[1]}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{u.addr}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                <Icon name="clock" size={10}/> {u.time} · {u.mode}
              </div>
            </div>
            <span style={{
              padding: '4px 10px', borderRadius: 999,
              background: u.tint, color: '#fff',
              fontSize: 11, fontWeight: 600,
            }}>已确认</span>
          </div>
        ))}
      </div>

      <div style={{ height: 30 }}/>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// PUBLISH · landlord onboarding wizard
// ════════════════════════════════════════════════════════════
function PublishScreen({ bilingual }) {
  const nav = useNav();
  const state = useStore();
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState(state.publishDraft || {
    title: '',
    city: '上海',
    neighborhood: '徐汇 · 五原路',
    currency: '¥',
    bedrooms: 1, bathrooms: 1, sqm: 38,
    price: 5800,
    photos: [],
    tags: [],
    summary: '',
    vrAvailable: false,
    moveInReady: true,
    valueScore: 90,
  });
  const [generating, setGenerating] = useState(false);
  const [suggesting, setSuggesting] = useState(false);
  const [priceHint, setPriceHint] = useState(null);

  const photoBank = [
    'photo-1502672260266-1c1ef2d93688',
    'photo-1493809842364-78817add7ffb',
    'photo-1505691938895-1758d7feb511',
    'photo-1556909114-f6e7ad7d3136',
    'photo-1554995207-c18c203602cb',
    'photo-1522708323590-d24dbb6b0267',
    'photo-1583847268964-b28dc8f51f92',
    'photo-1540518614846-7eded433c457',
    'photo-1600596542815-ffad4c1539a9',
  ];
  const fullPhotoUrl = (id) => `https://images.unsplash.com/${id}?w=1200&q=80&auto=format&fit=crop`;

  // Save draft whenever it changes
  useEffect(() => { saveDraft(draft); }, [draft]);

  const update = (patch) => setDraft(d => ({ ...d, ...patch }));
  const togglePhoto = (id) => {
    update({
      photos: draft.photos.includes(id)
        ? draft.photos.filter(x => x !== id)
        : [...draft.photos, id],
    });
  };

  const handleGenerate = async () => {
    if (generating) return;
    setGenerating(true);
    try {
      const out = await aiGenerateDescription({
        city: draft.city,
        neighborhood: draft.neighborhood,
        title: draft.title || `${draft.bedrooms || 'Studio'}房 · ${draft.sqm}㎡`,
        rooms: draft.bedrooms === 0 ? 'Studio' : `${draft.bedrooms}B${draft.bathrooms}B`,
        sqm: draft.sqm,
        price: `${draft.currency}${draft.price}/月`,
        amenities: ['Wi-Fi 1Gbps', '智能门锁', '洗烘一体', '中央空调'],
      });
      update({ summary: out });
    } catch (e) {
      showToast('AI 暂时不可用，稍后再试');
    } finally {
      setGenerating(false);
    }
  };

  const handleSuggestPrice = async () => {
    if (suggesting) return;
    setSuggesting(true);
    try {
      const out = await aiSuggestPrice({
        city: draft.city,
        neighborhood: draft.neighborhood,
        rooms: draft.bedrooms === 0 ? 'Studio' : `${draft.bedrooms}B${draft.bathrooms}B`,
        sqm: draft.sqm,
        amenities: ['Wi-Fi', '智能门锁', '洗烘一体'],
      });
      if (out) {
        setPriceHint(out);
        update({ price: out.suggested, currency: out.currency || draft.currency });
      }
    } catch (e) {
      showToast('AI 定价暂时不可用');
    } finally {
      setSuggesting(false);
    }
  };

  const handlePublish = () => {
    const listing = {
      ...draft,
      title: draft.title || `${draft.neighborhood.split('·').pop().trim()} · 新房源`,
      titleEn: draft.title || 'New Listing',
      cityEn: draft.city, neighborhoodEn: draft.neighborhood,
      cadence: 'month',
      tags: draft.tags.length ? draft.tags : ['新房源', '可议短租'],
      tagsEn: ['New', 'Flex'],
      photos: (draft.photos.length ? draft.photos : photoBank.slice(0, 5)).map(fullPhotoUrl),
      summary: draft.summary || '一处刚刚上架的房源，等待你来发现。',
      summaryEn: draft.summary || 'Newly listed.',
      amenities: [
        { id: 'wifi', label: 'Wi-Fi' },
        { id: 'lock', label: '智能门锁' },
        { id: 'laundry', label: '洗烘一体' },
      ],
      reviews: [],
      availableFrom: '即时',
      availableFromEn: 'Now',
      stay: {
        weekly: Math.round(draft.price / 3.6),
        monthly: draft.price,
        season: Math.round(draft.price * 0.94),
      },
    };
    const id = publishListing(listing);
    showToast('🎉 房源已发布', 'success');
    setTimeout(() => nav.reset({ screen: 'detail', listingId: id }), 700);
  };

  // ─── Steps ────────────────────────────────────────────────
  const stepMeta = [
    { id: 1, label: '基本信息', en: 'Basics' },
    { id: 2, label: '上传图片', en: 'Photos' },
    { id: 3, label: '租金条件', en: 'Pricing' },
    { id: 4, label: '确认发布', en: 'Confirm' },
  ];
  const currentMeta = stepMeta[step - 1];

  const canNext = (() => {
    if (step === 1) return draft.title.length > 0 && draft.neighborhood.length > 0;
    if (step === 2) return draft.photos.length >= 3 || true; // allow with default
    if (step === 3) return draft.price > 0;
    return true;
  })();

  return (
    <div className="screen" style={{ background: 'var(--paper)' }}>
      <NestAppBar
        title="发布房源"
        subtitle={`LANDLORD · STEP ${step} / 4`}
        right={<button style={{ fontSize: 13, color: 'var(--ink-3)' }} onClick={() => { saveDraft(draft); showToast('草稿已保存'); }}>保存</button>}
      />

      {/* Progress bar */}
      <div style={{ padding: '14px 22px 14px', flexShrink: 0 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {stepMeta.map(s => (
            <button
              key={s.id}
              onClick={() => setStep(s.id)}
              style={{
                flex: 1, height: 4, borderRadius: 999, padding: 0, border: 0,
                background: s.id <= step ? 'var(--ink)' : 'var(--line)',
                cursor: 'pointer',
              }}
            />
          ))}
        </div>
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <h1 className="display" style={{ margin: 0, fontSize: 28, fontWeight: 500, letterSpacing: '-0.025em' }}>
            <em style={{ fontStyle: 'italic', fontWeight: 400 }}>{currentMeta.label}</em>
          </h1>
          <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>
            {String(step).padStart(2, '0')} / 04
          </span>
        </div>
      </div>

      <div className="screen-scroll" style={{ padding: '0 22px 16px' }}>
        {step === 1 && <PubStep1 draft={draft} update={update}/>}
        {step === 2 && <PubStep2 draft={draft} togglePhoto={togglePhoto} photoBank={photoBank} fullPhotoUrl={fullPhotoUrl} onGen={handleGenerate} generating={generating}/>}
        {step === 3 && <PubStep3 draft={draft} update={update} onSuggest={handleSuggestPrice} suggesting={suggesting} hint={priceHint}/>}
        {step === 4 && <PubStep4 draft={draft} photoBank={photoBank} fullPhotoUrl={fullPhotoUrl}/>}
      </div>

      {/* CTA */}
      <div style={{
        padding: '12px 16px 22px',
        borderTop: '1px solid var(--line)',
        background: 'var(--paper)',
        flexShrink: 0,
        display: 'flex', gap: 8,
      }}>
        {step > 1 && (
          <button onClick={() => setStep(s => s - 1)} className="btn ghost" style={{ flex: 1 }}>上一步</button>
        )}
        {step < 4 ? (
          <button
            onClick={() => setStep(s => s + 1)}
            disabled={!canNext}
            className="btn persimmon"
            style={{ flex: 2, opacity: canNext ? 1 : 0.5 }}
          >下一步 · {stepMeta[step].label}</button>
        ) : (
          <button onClick={handlePublish} className="btn persimmon" style={{ flex: 2 }}>
            发布房源
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Step 1: Basics ────────────────────────────────────────
function PubStep1({ draft, update }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <PubField label="房源标题">
        <input
          value={draft.title}
          onChange={(e) => update({ title: e.target.value })}
          placeholder="例：五原路阳光老洋房单间"
          style={pubInput}
        />
      </PubField>

      <PubField label="城市">
        <div className="scroll-x" style={{ paddingBottom: 0 }}>
          {['上海', '北京', '杭州', '深圳', '东京', '纽约', '柏林'].map(c => (
            <button
              key={c}
              onClick={() => update({ city: c, currency: c === '东京' ? '¥' : c === '纽约' ? '$' : c === '柏林' ? '€' : '¥' })}
              className={'chip' + (draft.city === c ? ' active' : '')}
            >{c}</button>
          ))}
        </div>
      </PubField>

      <PubField label="街区 / 地址">
        <input
          value={draft.neighborhood}
          onChange={(e) => update({ neighborhood: e.target.value })}
          placeholder="例：徐汇 · 五原路"
          style={pubInput}
        />
      </PubField>

      <PubField label="户型">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {[
            { b: 0, label: 'Studio' },
            { b: 1, label: '1B' },
            { b: 2, label: '2B' },
            { b: 3, label: '3B+' },
          ].map(t => (
            <button
              key={t.label}
              onClick={() => update({ bedrooms: t.b })}
              style={{
                padding: '14px 8px', borderRadius: 12,
                background: draft.bedrooms === t.b ? 'var(--ink)' : 'var(--card)',
                color: draft.bedrooms === t.b ? '#fff' : 'var(--ink)',
                border: draft.bedrooms === t.b ? '0' : '1px solid var(--line)',
                fontSize: 13, fontWeight: 600, cursor: 'pointer',
              }}
            >{t.label}</button>
          ))}
        </div>
      </PubField>

      <PubField label="面积">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <input
            type="range"
            min={15} max={200} step={5}
            value={draft.sqm}
            onChange={(e) => update({ sqm: Number(e.target.value) })}
            style={{ flex: 1, accentColor: 'var(--persimmon)' }}
          />
          <span className="num" style={{ fontSize: 18, minWidth: 60, textAlign: 'right' }}>
            {draft.sqm}㎡
          </span>
        </div>
      </PubField>
    </div>
  );
}

// ─── Step 2: Photos ─────────────────────────────────────────
function PubStep2({ draft, togglePhoto, photoBank, fullPhotoUrl, onGen, generating }) {
  const cover = draft.photos[0] || photoBank[0];
  return (
    <>
      {/* Cover */}
      <div style={{
        height: 200, borderRadius: 20, marginBottom: 12,
        background: `url(${fullPhotoUrl(cover)}) center/cover`,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent 60%)' }}/>
        <div style={{
          position: 'absolute', top: 12, left: 12,
          padding: '4px 10px', borderRadius: 999,
          background: 'rgba(255,255,255,0.92)', color: 'var(--ink)',
          fontSize: 11, fontWeight: 600, letterSpacing: '0.05em',
        }}>封面</div>
        <span style={{ position: 'absolute', bottom: 12, left: 14, fontSize: 11, color: '#fff', fontWeight: 500 }}>
          已选 {draft.photos.length} 张
        </span>
      </div>

      <div className="kicker" style={{ marginBottom: 10 }}>从图库选择 · 点击多选</div>
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8,
        marginBottom: 18,
      }}>
        {photoBank.map((p, i) => {
          const idx = draft.photos.indexOf(p);
          const selected = idx >= 0;
          return (
            <button
              key={p}
              onClick={() => togglePhoto(p)}
              style={{
                aspectRatio: '1', borderRadius: 12, position: 'relative',
                backgroundImage: `url(${fullPhotoUrl(p)})`,
                backgroundSize: 'cover', backgroundPosition: 'center',
                border: selected ? '3px solid var(--persimmon)' : '2px solid transparent',
                padding: 0, cursor: 'pointer',
                outline: 'none',
              }}
            >
              {selected && (
                <span style={{
                  position: 'absolute', top: 6, left: 6,
                  width: 22, height: 22, borderRadius: 999,
                  background: 'var(--persimmon)', color: '#fff',
                  fontSize: 11, fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{idx + 1}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* AI summary */}
      <div style={{
        padding: 16, borderRadius: 16,
        background: 'var(--paper-2)',
      }}>
        <div className="kicker" style={{ fontSize: 9, marginBottom: 8 }}>
          <Icon name="ai" size={10} style={{ display: 'inline-block', verticalAlign: -1, color: 'var(--persimmon)' }}/> AI 自动生成描述
        </div>
        {generating ? (
          <div style={{ padding: '8px 0', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--ink-3)' }}>
            <LoadingDots/> Nest 正在为你撰写…
          </div>
        ) : (
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: 'var(--ink-2)' }}>
            {draft.summary || '点下方按钮，让 AI 根据信息为你写一段编辑式的描述。'}
          </p>
        )}
        <button
          onClick={onGen}
          disabled={generating}
          style={{
            marginTop: 12, fontSize: 12, color: 'var(--persimmon)', fontWeight: 600,
            cursor: generating ? 'wait' : 'pointer',
          }}
        >
          {draft.summary ? '重新生成 ↻' : '生成描述 ✦'}
        </button>
      </div>
    </>
  );
}

// ─── Step 3: Pricing ────────────────────────────────────────
function PubStep3({ draft, update, onSuggest, suggesting, hint }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <PubField label="月租金">
        <div style={{
          display: 'flex', alignItems: 'baseline', gap: 8,
          padding: '14px 16px', borderRadius: 14,
          background: 'var(--paper-2)',
        }}>
          <span className="num" style={{ fontSize: 22, color: 'var(--persimmon)' }}>{draft.currency}</span>
          <input
            type="number"
            value={draft.price}
            onChange={(e) => update({ price: Number(e.target.value) })}
            style={{
              flex: 1, border: 0, background: 'transparent', outline: 'none',
              fontFamily: 'var(--f-display)', fontWeight: 500,
              fontSize: 28, letterSpacing: '-0.02em',
              color: 'var(--ink)',
            }}
          />
          <span style={{ fontSize: 13, color: 'var(--ink-3)' }}>/月</span>
        </div>
      </PubField>

      <div style={{
        padding: 16, borderRadius: 16,
        background: 'var(--ink)', color: '#fff',
      }}>
        <div className="kicker" style={{ color: 'rgba(255,255,255,0.55)', fontSize: 9 }}>
          <Icon name="ai" size={10} style={{ display: 'inline-block', verticalAlign: -1, color: 'var(--butter)' }}/> AI 智能定价
        </div>
        {suggesting ? (
          <div style={{ marginTop: 10, fontSize: 13 }}>
            <LoadingDots color="var(--butter)"/> 正在分析市场数据…
          </div>
        ) : hint ? (
          <>
            <div style={{ marginTop: 10, display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span className="num" style={{ fontSize: 30, color: 'var(--butter)' }}>
                {hint.currency}{hint.suggested.toLocaleString()}
              </span>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>
                区间 {hint.currency}{hint.low.toLocaleString()} – {hint.high.toLocaleString()}
              </span>
            </div>
            <p style={{ margin: '8px 0 0', fontSize: 12, color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>
              {hint.rationale}
            </p>
          </>
        ) : (
          <div style={{ marginTop: 8, fontSize: 12, color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>
            根据地段、面积、配置给出建议价
          </div>
        )}
        <button
          onClick={onSuggest}
          disabled={suggesting}
          style={{
            marginTop: 14, padding: '8px 14px', borderRadius: 999,
            background: 'var(--butter)', color: 'var(--ink)',
            fontSize: 12, fontWeight: 700, border: 0,
            cursor: suggesting ? 'wait' : 'pointer',
          }}
        >
          {hint ? '重新分析' : '给我建议'} ✦
        </button>
      </div>

      <PubField label="押金方式">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
          {['押一付一', '押一付三', '押二付一'].map(t => (
            <button
              key={t}
              style={{
                padding: '12px 4px', borderRadius: 10,
                background: t === '押一付一' ? 'var(--ink)' : 'var(--card)',
                color: t === '押一付一' ? '#fff' : 'var(--ink)',
                border: t === '押一付一' ? '0' : '1px solid var(--line)',
                fontSize: 12, fontWeight: 600, cursor: 'pointer',
              }}
            >{t}</button>
          ))}
        </div>
      </PubField>

      <PubField label="可入住时间">
        <input
          defaultValue="即时"
          style={pubInput}
        />
      </PubField>
    </div>
  );
}

// ─── Step 4: Confirm ────────────────────────────────────────
function PubStep4({ draft, photoBank, fullPhotoUrl }) {
  const photos = (draft.photos.length ? draft.photos : photoBank.slice(0, 5)).map(fullPhotoUrl);
  return (
    <div>
      <p style={{ margin: '0 0 14px', fontSize: 13, color: 'var(--ink-3)' }}>
        预览一下房源卡片，确认无误后即可发布。
      </p>

      {/* preview card */}
      <div style={{ borderRadius: 20, overflow: 'hidden', background: 'var(--card)', border: '1px solid var(--line)' }}>
        <div style={{
          height: 200, backgroundImage: `url(${photos[0]})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
        }}/>
        <div style={{ padding: 16 }}>
          <div className="kicker" style={{ fontSize: 9 }}>{draft.city} · {draft.neighborhood}</div>
          <h3 className="display" style={{ margin: '6px 0 0', fontSize: 22, fontWeight: 500, letterSpacing: '-0.02em' }}>
            {draft.title || '未命名房源'}
          </h3>
          {draft.summary && (
            <p style={{ margin: '10px 0 0', fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.55 }}>
              {draft.summary}
            </p>
          )}
          <div style={{
            marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--line)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <div className="num" style={{ fontSize: 22 }}>
              {draft.currency}{draft.price.toLocaleString()}
              <span style={{ fontSize: 12, fontFamily: 'var(--f-body)', fontWeight: 400, color: 'var(--ink-3)', marginLeft: 2 }}>/月</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink-3)', fontSize: 11 }}>
              <Icon name="bed" size={12}/>{draft.bedrooms || 'Studio'}
              <Icon name="bath" size={12}/>{draft.bathrooms}
              <Icon name="sqft" size={12}/>{draft.sqm}㎡
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 20, padding: 14, borderRadius: 12, background: 'var(--moss-soft)', color: 'var(--moss)', fontSize: 12, lineHeight: 1.55 }}>
        <strong>提示：</strong> 发布后 Nest 会自动为你生成专属房源链接，并在 12 小时内推送给匹配的租客。
      </div>
    </div>
  );
}

function PubField({ label, children }) {
  return (
    <div>
      <div className="kicker" style={{ fontSize: 9, marginBottom: 8 }}>{label}</div>
      {children}
    </div>
  );
}
const pubInput = {
  width: '100%', height: 44, padding: '0 14px',
  borderRadius: 12, background: 'var(--paper-2)', border: 0,
  fontSize: 14, color: 'var(--ink)', outline: 'none',
};

Object.assign(window, {
  ProfileScreen, ApplicationsScreen, PublishScreen,
});
