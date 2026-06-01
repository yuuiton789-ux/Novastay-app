// nest-payments.jsx — V2 commercial loop:
//   · CheckoutScreen  (支付收银台 · rent checkout · Visa / 微信 / 支付宝 / Interac · deposit escrow)
//   · ScreeningScreen (智能筛选 · landlord auto-filter applicants by income ratio / credit / lease)

// ════════════════════════════════════════════════════════════
// CHECKOUT · 支付收银台
// ════════════════════════════════════════════════════════════
function CheckoutScreen({ listingId, bilingual }) {
  const data = useData();
  const nav = useNav();
  const listing = findListingById(listingId) || data.listings[0];
  const methods = data.paymentMethods;

  const [method, setMethod] = useState('visa');
  const [paying, setPaying] = useState(false);
  const [done, setDone] = useState(false);
  const [autopay, setAutopay] = useState(true);

  const cur = listing.currency;
  const rent = listing.price;
  const deposit = rent;                          // 押一
  const fee = Math.round(rent * 0.06);           // 6% 平台服务费
  const total = rent + deposit + fee;
  const fmt = (n) => `${cur}${n.toLocaleString()}`;

  const txnId = useMemo(
    () => 'NST-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
    []
  );

  const pay = () => {
    if (paying) return;
    setPaying(true);
    setTimeout(() => { setPaying(false); setDone(true); }, 1400);
  };

  // ─── Success state ──────────────────────────────────────────
  if (done) {
    return (
      <div className="screen" style={{ background: 'var(--paper)' }}>
        <NestAppBar title="支付完成" subtitle="PAYMENT CONFIRMED"
          onBack={() => nav.reset({ screen: 'applications' })}/>
        <div className="screen-scroll" style={{ padding: '8px 22px 28px' }}>
          <div className="fade-in" style={{
            marginTop: 18, padding: '34px 24px',
            borderRadius: 28, background: 'var(--ink)', color: '#fff',
            textAlign: 'center', position: 'relative', overflow: 'hidden',
          }}>
            <div style={{
              width: 64, height: 64, borderRadius: 999, margin: '0 auto',
              background: 'var(--moss)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon name="check2" size={32} style={{ color: '#fff' }} strokeWidth={2}/>
            </div>
            <div className="display" style={{ fontSize: 30, fontWeight: 500, marginTop: 18, color: '#fff', letterSpacing: '-0.02em' }}>
              支付成功
            </div>
            <div className="num" style={{ fontSize: 44, color: 'var(--butter)', marginTop: 6 }}>{fmt(total)}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 8 }}>
              已通过 {methods.find(m => m.id === method).label} 完成
            </div>
            <div style={{
              position: 'absolute', bottom: -50, right: -24,
              fontFamily: 'var(--f-display)', fontSize: 200, fontStyle: 'italic',
              color: 'rgba(255,255,255,0.04)', lineHeight: 1,
            }}>✓</div>
          </div>

          {/* Receipt */}
          <div style={{ marginTop: 18, borderRadius: 20, border: '1px solid var(--line)', background: 'var(--card)', overflow: 'hidden' }}>
            <div style={{ padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid var(--line)' }}>
              <Icon name="receipt" size={16} style={{ color: 'var(--persimmon)' }}/>
              <span style={{ fontSize: 13, fontWeight: 600 }}>电子收据</span>
              <span style={{ flex: 1 }}/>
              <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{txnId}</span>
            </div>
            <div style={{ padding: '6px 18px 16px' }}>
              <ReceiptRow k="首月租金" v={fmt(rent)}/>
              <ReceiptRow k="押金 · 平台托管" v={fmt(deposit)}/>
              <ReceiptRow k="平台服务费" v={fmt(fee)}/>
              <div style={{ height: 1, background: 'var(--line)', margin: '8px 0' }}/>
              <ReceiptRow k="实付合计" v={fmt(total)} bold/>
            </div>
          </div>

          <div style={{
            marginTop: 16, padding: 14, borderRadius: 14,
            background: 'var(--moss-soft)', color: 'var(--moss)',
            fontSize: 12, lineHeight: 1.55, display: 'flex', gap: 10,
          }}>
            <Icon name="shield" size={16} style={{ flexShrink: 0, marginTop: 1 }}/>
            <span>押金由 Nest 托管，<strong>入住确认后</strong>释放给房东。{autopay && '次月租金将自动扣款。'}</span>
          </div>

          <button onClick={() => nav.reset({ screen: 'applications' })} className="btn persimmon block lg" style={{ marginTop: 22 }}>
            查看我的租约
          </button>
        </div>
      </div>
    );
  }

  // ─── Checkout form ──────────────────────────────────────────
  return (
    <div className="screen" style={{ background: 'var(--paper)' }}>
      <NestAppBar title="支付收银台" subtitle="SECURE CHECKOUT"/>

      <div className="screen-scroll" style={{ padding: '8px 22px 16px' }}>
        {/* Listing summary */}
        <div style={{ display: 'flex', gap: 12, padding: 12, borderRadius: 16, background: 'var(--paper-2)' }}>
          <Photo src={listing.photos[0]} style={{ width: 64, height: 64, borderRadius: 12, flexShrink: 0 }}/>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="kicker" style={{ fontSize: 9 }}>
              {bilingual === 'en' ? listing.neighborhoodEn : listing.neighborhood}
            </div>
            <div className="display" style={{ fontSize: 16, fontWeight: 500, marginTop: 4, lineHeight: 1.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {bilingual === 'en' ? listing.titleEn : listing.title}
            </div>
            <div style={{ marginTop: 6 }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 4,
                fontSize: 11, color: 'var(--moss)', fontWeight: 600,
              }}>
                <Icon name="check" size={11}/> 房东已发 offer · 待支付
              </span>
            </div>
          </div>
        </div>

        {/* Fee breakdown */}
        <h3 className="display" style={{ margin: '30px 0 12px', fontSize: 22, fontWeight: 500 }}>
          <em style={{ fontStyle: 'italic', fontWeight: 400 }}>费用明细</em>
        </h3>
        <div style={{ borderRadius: 18, border: '1px solid var(--line)', background: 'var(--card)', padding: '6px 18px 14px' }}>
          <ReceiptRow k="首月租金" v={fmt(rent)} sub={`${listing.availableFrom} 起`}/>
          <ReceiptRow k="押金" v={fmt(deposit)} sub="平台托管 · 退租可退" tagEl={<span className="tag sm moss">托管</span>}/>
          <ReceiptRow k="平台服务费" v={fmt(fee)} sub="含支付通道 · 合同电子签"/>
          <div style={{ height: 1, background: 'var(--line)', margin: '10px 0' }}/>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div>
              <div className="kicker" style={{ fontSize: 9 }}>今日实付</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>首月 + 押金 + 服务费</div>
            </div>
            <div className="num" style={{ fontSize: 30, color: 'var(--persimmon)' }}>{fmt(total)}</div>
          </div>
        </div>

        {/* Payment methods */}
        <h3 className="display" style={{ margin: '30px 0 12px', fontSize: 22, fontWeight: 500 }}>
          <em style={{ fontStyle: 'italic', fontWeight: 400 }}>支付方式</em>
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {methods.map(m => {
            const active = m.id === method;
            return (
              <button key={m.id} onClick={() => setMethod(m.id)} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '14px 16px', borderRadius: 14, textAlign: 'left', cursor: 'pointer',
                background: active ? 'var(--ink)' : 'var(--card)',
                color: active ? '#fff' : 'var(--ink)',
                border: active ? '0' : '1px solid var(--line)',
                transition: 'background .15s',
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: active ? 'rgba(255,255,255,0.12)' : 'var(--paper-2)',
                }}>
                  <Icon name={m.icon} size={20} style={{ color: active ? 'var(--butter)' : 'var(--persimmon)' }}/>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{m.label}</div>
                  <div style={{ fontSize: 11, marginTop: 2, color: active ? 'rgba(255,255,255,0.6)' : 'var(--ink-3)' }}>{m.sub}</div>
                </div>
                <span style={{
                  width: 20, height: 20, borderRadius: 999, flexShrink: 0,
                  border: active ? '0' : '1.5px solid var(--line-2)',
                  background: active ? 'var(--butter)' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {active && <Icon name="check" size={13} style={{ color: 'var(--ink)' }} strokeWidth={2.4}/>}
                </span>
              </button>
            );
          })}
        </div>

        {/* Autopay */}
        <button onClick={() => setAutopay(a => !a)} style={{
          marginTop: 14, width: '100%', display: 'flex', alignItems: 'center', gap: 12,
          padding: '14px 16px', borderRadius: 14, cursor: 'pointer',
          background: 'var(--paper-2)', border: '1px solid var(--line)', textAlign: 'left',
        }}>
          <Icon name="calendar" size={18} style={{ color: 'var(--moss)' }}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>每月自动扣款</div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 1 }}>到期前 3 天提醒 · 可随时关闭</div>
          </div>
          <span style={{
            width: 42, height: 26, borderRadius: 999, flexShrink: 0, position: 'relative',
            background: autopay ? 'var(--moss)' : 'var(--line-2)', transition: 'background .15s',
          }}>
            <span style={{
              position: 'absolute', top: 3, left: autopay ? 19 : 3,
              width: 20, height: 20, borderRadius: 999, background: '#fff',
              transition: 'left .15s',
            }}/>
          </span>
        </button>

        {/* Trust note */}
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', color: 'var(--ink-3)' }}>
          <Icon name="lock" size={13}/>
          <span style={{ fontSize: 11 }}>由 Nest 安全收银台处理 · 平台不接触卡号</span>
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: '12px 16px 22px', borderTop: '1px solid var(--line)', background: 'var(--paper)', flexShrink: 0 }}>
        <button onClick={pay} disabled={paying} className="btn persimmon block lg" style={{ opacity: paying ? 0.7 : 1 }}>
          {paying ? <><LoadingDots color="#fff"/> 正在安全处理…</> : <>确认支付 · {fmt(total)}</>}
        </button>
      </div>
    </div>
  );
}

function ReceiptRow({ k, v, sub, bold, tagEl }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, padding: '8px 0' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: bold ? 15 : 13, fontWeight: bold ? 700 : 500, color: 'var(--ink)' }}>{k}</span>
          {tagEl}
        </div>
        {sub && <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>{sub}</span>}
      </div>
      <span className="num" style={{ fontSize: bold ? 20 : 15, color: bold ? 'var(--persimmon)' : 'var(--ink)', whiteSpace: 'nowrap' }}>{v}</span>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// SCREENING · 智能筛选 (landlord auto-filter)
// ════════════════════════════════════════════════════════════
function ScreeningScreen({ bilingual }) {
  const data = useData();
  const nav = useNav();
  const applicants = data.applicants;

  // Hard thresholds
  const [minIncome, setMinIncome] = useState(3.0);   // income / rent multiple
  const [minCredit, setMinCredit] = useState(680);
  const [minLease, setMinLease] = useState(12);      // months
  const [needVerified, setNeedVerified] = useState(true);

  const evaluate = (a) => {
    const fails = [];
    if (a.incomeRatio < minIncome) fails.push(`收入比 ${a.incomeRatio}× < ${minIncome}×`);
    if (a.creditScore < minCredit) fails.push(`信用分 ${a.creditScore} < ${minCredit}`);
    if (a.leaseMonths < minLease) fails.push(`租期 ${a.leaseMonths} 月 < ${minLease} 月`);
    if (needVerified && !a.verified) fails.push('身份未核验');
    return fails;
  };

  const scored = applicants.map(a => ({ ...a, fails: evaluate(a) }));
  const passed = scored.filter(a => a.fails.length === 0);
  const filtered = scored.filter(a => a.fails.length > 0);

  return (
    <div className="screen" style={{ background: 'var(--paper)' }}>
      <NestAppBar title="智能筛选" subtitle="LANDLORD · AUTO-SCREEN"/>

      <div className="screen-scroll" style={{ padding: '8px 22px 28px' }}>
        <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--ink-3)', lineHeight: 1.55 }}>
          设定硬性门槛，系统按<strong style={{ color: 'var(--ink-2)' }}>收入比、信用分、租期</strong>自动过滤不合格申请——只把合适的人留到你面前。
        </p>

        {/* Thresholds */}
        <h3 className="display" style={{ margin: '26px 0 12px', fontSize: 22, fontWeight: 500 }}>
          <em style={{ fontStyle: 'italic', fontWeight: 400 }}>筛选门槛</em>
        </h3>
        <div style={{ borderRadius: 18, border: '1px solid var(--line)', background: 'var(--card)', padding: '18px 18px 8px' }}>
          <ThreshSlider label="收入 / 租金倍数" hint="月收入 ≥ 租金的倍数"
            value={minIncome} min={2} max={5} step={0.5} unit="×"
            onChange={setMinIncome}/>
          <ThreshSlider label="最低信用分" hint="芝麻信用 · Equifax 等"
            value={minCredit} min={600} max={800} step={10}
            onChange={setMinCredit}/>

          <div style={{ padding: '14px 0 6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 600 }}>最短租期</span>
              <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>月</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
              {[3, 6, 12, 24].map(m => (
                <button key={m} onClick={() => setMinLease(m)} style={{
                  height: 42, borderRadius: 12, fontSize: 13, fontWeight: 600, cursor: 'pointer',
                  background: minLease === m ? 'var(--ink)' : 'var(--card)',
                  color: minLease === m ? '#fff' : 'var(--ink)',
                  border: minLease === m ? '0' : '1px solid var(--line)',
                }}>{m}</button>
              ))}
            </div>
          </div>

          <button onClick={() => setNeedVerified(v => !v)} style={{
            width: '100%', display: 'flex', alignItems: 'center', gap: 10,
            padding: '16px 0 12px', cursor: 'pointer', textAlign: 'left', borderTop: '1px solid var(--line)', marginTop: 12,
          }}>
            <Icon name="shield" size={18} style={{ color: 'var(--moss)' }}/>
            <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>仅接受已核验身份</span>
            <span style={{
              width: 42, height: 26, borderRadius: 999, flexShrink: 0, position: 'relative',
              background: needVerified ? 'var(--moss)' : 'var(--line-2)', transition: 'background .15s',
            }}>
              <span style={{ position: 'absolute', top: 3, left: needVerified ? 19 : 3, width: 20, height: 20, borderRadius: 999, background: '#fff', transition: 'left .15s' }}/>
            </span>
          </button>
        </div>

        {/* Live summary */}
        <div style={{
          marginTop: 18, padding: 18, borderRadius: 18,
          background: 'var(--ink)', color: '#fff',
          display: 'flex', alignItems: 'center', gap: 18,
        }}>
          <div>
            <div className="num" style={{ fontSize: 40, color: 'var(--butter)', lineHeight: 1 }}>{passed.length}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>通过筛选</div>
          </div>
          <div style={{ width: 1, alignSelf: 'stretch', background: 'rgba(255,255,255,0.14)' }}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', lineHeight: 1.5 }}>
              系统已自动过滤 <strong style={{ color: '#fff' }}>{filtered.length}</strong> 份不符合硬性条件的申请，
              为你节省反复沟通。
            </div>
          </div>
        </div>

        {/* Passed applicants */}
        <h3 className="display" style={{ margin: '26px 0 12px', fontSize: 22, fontWeight: 500 }}>
          <em style={{ fontStyle: 'italic', fontWeight: 400 }}>通过</em>
          <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)', marginLeft: 8 }}>{passed.length}</span>
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {passed.map(a => <ApplicantCard key={a.id} a={a} pass nav={nav}/>)}
          {passed.length === 0 && (
            <div style={{ padding: '24px 12px', textAlign: 'center', fontSize: 12, color: 'var(--ink-4)' }}>
              当前门槛过高，暂无通过的申请。试着放宽条件。
            </div>
          )}
        </div>

        {/* Filtered applicants */}
        {filtered.length > 0 && (
          <>
            <h3 className="display" style={{ margin: '26px 0 12px', fontSize: 22, fontWeight: 500, color: 'var(--ink-3)' }}>
              <em style={{ fontStyle: 'italic', fontWeight: 400 }}>已过滤</em>
              <span className="mono" style={{ fontSize: 12, color: 'var(--ink-4)', marginLeft: 8 }}>{filtered.length}</span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {filtered.map(a => <ApplicantCard key={a.id} a={a} nav={nav}/>)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function ThreshSlider({ label, hint, value, min, max, step, unit = '', onChange }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div style={{ padding: '8px 0 14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
        <div>
          <span style={{ fontSize: 13, fontWeight: 600 }}>{label}</span>
          {hint && <span style={{ fontSize: 11, color: 'var(--ink-3)', marginLeft: 8 }}>{hint}</span>}
        </div>
        <span className="num" style={{ fontSize: 18, color: 'var(--persimmon)' }}>{value}{unit}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          width: '100%', accentColor: 'var(--persimmon)',
          background: `linear-gradient(to right, var(--persimmon) ${pct}%, var(--line) ${pct}%)`,
        }}/>
    </div>
  );
}

function ApplicantCard({ a, pass, nav }) {
  return (
    <div style={{
      borderRadius: 18, border: '1px solid var(--line)',
      background: pass ? 'var(--card)' : 'var(--paper-2)',
      padding: 16, opacity: pass ? 1 : 0.72,
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <Avatar src={a.avatar} size={48}/>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 15, fontWeight: 600 }}>{a.name}</span>
            {a.verified && (
              <span style={{ width: 15, height: 15, borderRadius: 999, background: 'var(--moss)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="check" size={9} strokeWidth={2.4}/>
              </span>
            )}
          </div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>{a.occupation}</div>
        </div>
        <span style={{
          padding: '4px 10px', borderRadius: 999, flexShrink: 0,
          fontSize: 11, fontWeight: 600,
          background: pass ? 'var(--moss-soft)' : 'transparent',
          color: pass ? 'var(--moss)' : 'var(--ink-4)',
          border: pass ? '0' : '1px solid var(--line-2)',
          display: 'inline-flex', alignItems: 'center', gap: 4,
        }}>
          {pass ? <><Icon name="check" size={11}/>通过</> : '已过滤'}
        </span>
      </div>

      {/* Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 14 }}>
        <Metric label="信用分" value={a.creditScore}/>
        <Metric label="收入比" value={a.incomeRatio + '×'}/>
        <Metric label="租期" value={a.leaseMonths + 'mo'}/>
      </div>

      {pass ? (
        <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
          <button onClick={() => nav.go('profile')} className="btn ghost sm" style={{ flex: 1 }}>查看履历</button>
          <button onClick={() => { showToast('已向 ' + a.name.split(' ')[0] + ' 发送 offer', 'success'); }} className="btn persimmon sm" style={{ flex: 1 }}>发 offer</button>
        </div>
      ) : (
        <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {a.fails.map((f, i) => (
            <span key={i} style={{
              display: 'inline-flex', alignItems: 'center', gap: 4,
              padding: '4px 9px', borderRadius: 999,
              background: 'transparent', border: '1px solid var(--line-2)',
              fontSize: 10, color: 'var(--ink-3)',
            }}>
              <Icon name="close" size={9} style={{ color: 'var(--bad)' }}/> {f}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div style={{ textAlign: 'center', padding: '8px 0', borderRadius: 10, background: 'var(--paper-2)' }}>
      <div className="num" style={{ fontSize: 17 }}>{value}</div>
      <div style={{ fontSize: 9, color: 'var(--ink-3)', marginTop: 2, letterSpacing: '0.04em' }}>{label}</div>
    </div>
  );
}

Object.assign(window, {
  CheckoutScreen, ScreeningScreen,
  ReceiptRow, ThreshSlider, ApplicantCard, Metric,
});
