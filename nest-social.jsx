// nest-social.jsx — Inbox / Chat (with translation) / Roommate matching

// ════════════════════════════════════════════════════════════
// INBOX · list of conversations
// ════════════════════════════════════════════════════════════
function InboxScreen({ bilingual }) {
  const data = useData();
  const state = useStore();
  const nav = useNav();

  // Ensure all known chats are seeded so we can show live previews
  useEffect(() => {
    data.chats.forEach(c => ensureThread(c.id));
  }, []);

  return (
    <div className="screen-scroll" style={{ background: 'var(--paper)' }}>
      {/* Header */}
      <div style={{ padding: '20px 22px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <h1 className="display" style={{ margin: 0, fontSize: 36, fontWeight: 500, letterSpacing: '-0.03em' }}>
            <em style={{ fontStyle: 'italic', fontWeight: 400 }}>消息</em>
          </h1>
          <button className="icon-btn"><Icon name="edit" size={16}/></button>
        </div>
        <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--ink-3)' }}>
          自动翻译 · 中 ↔ EN ↔ 日本語
        </p>
      </div>

      {/* Quick filter tabs */}
      <div style={{ padding: '0 22px 12px', display: 'flex', gap: 6 }}>
        {['全部', '房东', '室友', '系统'].map((t, i) => (
          <Chip key={t} active={i === 0}>{t}</Chip>
        ))}
      </div>

      {/* AI assistant card */}
      <div style={{ padding: '0 22px 12px' }}>
        <div style={{
          padding: 16, borderRadius: 18,
          background: 'var(--ink)', color: '#fff',
          display: 'flex', alignItems: 'center', gap: 14,
          cursor: 'pointer',
        }}>
          <div style={{
            width: 42, height: 42, borderRadius: 12,
            background: 'linear-gradient(135deg, var(--persimmon), var(--butter))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name="ai" size={20}/>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Nest 替你回复 · 3 条草稿</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              已为 Mei Chen 准备「确认看房时间」回复…
            </div>
          </div>
          <Icon name="arrowRight" size={16} style={{ color: 'var(--butter)' }}/>
        </div>
      </div>

      {/* Chat rows */}
      <div style={{ padding: '0 8px' }}>
        {data.chats.map(c => {
          const listing = data.listings.find(l => l.id === c.listingId);
          const thread = state.messageThreads[c.id] || c.messages;
          const last = thread[thread.length - 1] || {};
          const preview = last.text || c.preview;
          const lastTs = last.t || c.lastTs;
          // unread only counts when there are messages newer than seed
          const unread = thread.length > c.messages.length
            ? (last.from === 'them' ? 1 : 0)
            : c.unread;
          return (
            <button
              key={c.id}
              onClick={() => nav.go('chat', { chatId: c.id })}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 14px', borderRadius: 14,
                background: 'transparent', border: 0, width: '100%',
                cursor: 'pointer', textAlign: 'left',
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--paper-2)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <Avatar src={c.host.avatar} size={48}/>
                <div style={{
                  position: 'absolute', bottom: -2, right: -2,
                  width: 18, height: 18, borderRadius: 6, overflow: 'hidden',
                  border: '2px solid var(--paper)',
                  backgroundImage: `url(${listing.photos[0]})`, backgroundSize: 'cover',
                }}/>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{c.host.name}</span>
                  <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)' }}>{lastTs}</span>
                </div>
                <div style={{
                  fontSize: 12, color: 'var(--ink-3)',
                  marginTop: 2, lineHeight: 1.4,
                  display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}>
                  {preview}
                </div>
                {c.previewEn && c.previewEn !== c.preview && bilingual !== 'zh' && (
                  <div style={{ fontSize: 11, color: 'var(--ink-4)', fontStyle: 'italic', marginTop: 1 }}>
                    {c.previewEn}
                  </div>
                )}
              </div>
              {unread > 0 && (
                <span style={{
                  width: 20, height: 20, borderRadius: 999,
                  background: 'var(--persimmon)', color: '#fff',
                  fontSize: 10, fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{unread}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Empty divider */}
      <div style={{ padding: '40px 22px 24px', textAlign: 'center' }}>
        <div className="display" style={{ fontSize: 20, fontWeight: 400, color: 'var(--ink-3)', fontStyle: 'italic' }}>
          一切已就绪。
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// CHAT · message thread with per-bubble translate toggle
// ════════════════════════════════════════════════════════════
function ChatScreen({ chatId, bilingual }) {
  const data = useData();
  const state = useStore();
  const chat = data.chats.find(c => c.id === chatId) || data.chats[0];
  const listing = data.listings.find(l => l.id === chat.listingId);
  const [autoTranslate, setAutoTranslate] = useState(bilingual !== 'zh');
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [loadingSugg, setLoadingSugg] = useState(false);
  const scrollRef = useRef(null);

  // Ensure thread is in store
  useEffect(() => { ensureThread(chatId); }, [chatId]);
  const thread = state.messageThreads[chatId] || chat.messages;

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [thread.length, sending]);

  // Load AI suggestions when the latest message is from "them"
  const lastFrom = thread[thread.length - 1]?.from;
  useEffect(() => {
    if (lastFrom !== 'them' || suggestions.length > 0 || loadingSugg) return;
    setLoadingSugg(true);
    aiSuggestReplies(thread, listing)
      .then(setSuggestions)
      .catch(() => setSuggestions([]))
      .finally(() => setLoadingSugg(false));
  }, [lastFrom, thread.length]);

  const handleSend = (text) => {
    if (!text.trim() || sending) return;
    const now = new Date();
    const t = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
    const lang = quickDetectLang(text);
    appendMessage(chatId, { from: 'me', text, lang, t });
    setInput('');
    setSuggestions([]);
    setSending(true);

    // Faux host auto-reply for demo
    setTimeout(() => {
      const replies = [
        '收到了！我会尽快确认。',
        '好的，我看一下我的日程再回您～',
        '可以的，没问题。',
        '稍等，给您查一下空房情况。',
      ];
      const r = replies[Math.floor(Math.random() * replies.length)];
      const t2 = (() => {
        const n = new Date();
        return `${n.getHours()}:${String(n.getMinutes()).padStart(2, '0')}`;
      })();
      appendMessage(chatId, { from: 'them', text: r, lang: 'zh', t: t2 });
      setSending(false);
    }, 1200 + Math.random() * 800);
  };

  return (
    <div className="screen" style={{ background: 'var(--paper)' }}>
      <NestAppBar
        title={chat.host.name}
        subtitle={listing.neighborhood}
        right={<button className="icon-btn"><Icon name="more" size={16}/></button>}
      />

      {/* Property summary strip */}
      <div style={{
        flexShrink: 0,
        padding: '10px 16px',
        background: 'var(--paper-2)',
        borderBottom: '1px solid var(--line)',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <Photo src={listing.photos[0]} style={{ width: 36, height: 36, borderRadius: 8, flexShrink: 0 }}/>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {listing.title}
          </div>
          <div className="num" style={{ fontSize: 12 }}>
            {fmtPrice(listing.currency, listing.price)}<span style={{ fontSize: 10, color: 'var(--ink-3)', fontFamily: 'var(--f-body)', fontWeight: 400, marginLeft: 2 }}>/月</span>
          </div>
        </div>
        <button className="btn ghost sm" style={{ height: 30, fontSize: 11 }}>查看</button>
      </div>

      {/* Translate banner */}
      <button
        onClick={() => setAutoTranslate(!autoTranslate)}
        style={{
          flexShrink: 0,
          padding: '8px 16px',
          background: autoTranslate ? 'var(--moss-soft)' : 'var(--paper-2)',
          color: autoTranslate ? 'var(--moss)' : 'var(--ink-3)',
          fontSize: 11, fontWeight: 600,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          cursor: 'pointer', border: 0, width: '100%',
        }}
      >
        <Icon name="translate" size={13}/>
        {autoTranslate ? '自动翻译已开启 · 中 ↔ EN' : '自动翻译已关闭 · 点击开启'}
      </button>

      <div ref={scrollRef} className="screen-scroll" style={{ padding: '16px 16px 12px' }}>
        <div style={{ textAlign: 'center', marginBottom: 12 }}>
          <span style={{ fontSize: 10, color: 'var(--ink-4)', padding: '4px 10px', background: 'var(--paper-2)', borderRadius: 999 }}>
            今天 {thread[0]?.t || '13:45'}
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {thread.map((m, i) => (
            <MessageBubble key={i} msg={m} idx={i} chatId={chatId} autoTranslate={autoTranslate} bilingual={bilingual}/>
          ))}
          {sending && (
            <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
              <div style={{
                padding: '10px 14px', borderRadius: 18,
                background: 'var(--card)', border: '1px solid var(--line)',
                borderBottomLeftRadius: 6,
              }}>
                <LoadingDots/>
              </div>
            </div>
          )}
        </div>

        {/* AI Quick replies */}
        {(suggestions.length > 0 || loadingSugg) && !sending && (
          <div style={{ marginTop: 16 }}>
            <div className="kicker" style={{ fontSize: 9, marginBottom: 8, color: 'var(--ink-3)' }}>
              <Icon name="ai" size={10} style={{ display: 'inline-block', verticalAlign: -2, color: 'var(--persimmon)' }}/> 智能回复
            </div>
            {loadingSugg ? (
              <div style={{ padding: '12px 14px', fontSize: 12, color: 'var(--ink-3)' }}>
                <LoadingDots/> 准备建议…
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {suggestions.map(s => (
                  <button
                    key={s}
                    onClick={() => handleSend(s)}
                    style={{
                      padding: '10px 14px', borderRadius: 12,
                      background: 'var(--card)',
                      border: '1px solid var(--line)',
                      fontSize: 13, color: 'var(--ink-2)',
                      textAlign: 'left', cursor: 'pointer',
                    }}
                  >{s}</button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Composer */}
      <div style={{
        flexShrink: 0,
        padding: '10px 12px 22px',
        background: 'var(--paper)',
        borderTop: '1px solid var(--line)',
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <button className="icon-btn"><Icon name="plus" size={18}/></button>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleSend(input); }}}
          placeholder="说点什么…"
          style={{
            flex: 1, height: 40,
            padding: '0 14px',
            borderRadius: 999,
            background: 'var(--paper-2)',
            border: 0,
            fontSize: 13, color: 'var(--ink)',
            outline: 'none',
          }}
        />
        <button className="icon-btn"><Icon name="mic" size={18}/></button>
        <button
          onClick={() => handleSend(input)}
          disabled={!input.trim() || sending}
          className="icon-btn solid"
          style={{
            background: input.trim() ? 'var(--persimmon)' : 'var(--paper-2)',
            borderColor: input.trim() ? 'var(--persimmon)' : 'var(--line)',
            color: input.trim() ? '#fff' : 'var(--ink-4)',
            cursor: input.trim() ? 'pointer' : 'not-allowed',
          }}
        >
          <Icon name="send" size={16}/>
        </button>
      </div>
    </div>
  );
}

function MessageBubble({ msg, idx, chatId, autoTranslate, bilingual }) {
  const [showTrans, setShowTrans] = useState(autoTranslate);
  const [translating, setTranslating] = useState(false);
  useEffect(() => setShowTrans(autoTranslate && !!msg.translated), [autoTranslate, msg.translated]);

  const isMe = msg.from === 'me';
  // If autoTranslate is on and msg has no translated, trigger AI translate once
  useEffect(() => {
    if (!autoTranslate || msg.translated || translating || !msg.text) return;
    const myLang = quickDetectLang(msg.text);
    const target = myLang === 'zh' ? 'en' : 'zh';
    setTranslating(true);
    aiTranslate(msg.text, target)
      .then(translated => updateMessage(chatId, idx, { translated, translatedLang: target }))
      .catch(() => {})
      .finally(() => setTranslating(false));
  }, [autoTranslate]);

  const triggerTranslate = async () => {
    if (msg.translated) { setShowTrans(true); return; }
    setTranslating(true);
    try {
      const myLang = quickDetectLang(msg.text);
      const target = myLang === 'zh' ? 'en' : 'zh';
      const translated = await aiTranslate(msg.text, target);
      updateMessage(chatId, idx, { translated, translatedLang: target });
      setShowTrans(true);
    } catch (e) {
      showToast('翻译失败，请稍后再试');
    } finally {
      setTranslating(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
      <div style={{ maxWidth: '78%' }}>
        <div style={{
          padding: '10px 14px',
          borderRadius: 18,
          background: isMe ? 'var(--ink)' : 'var(--card)',
          color: isMe ? 'var(--paper)' : 'var(--ink)',
          fontSize: 14, lineHeight: 1.45,
          borderBottomRightRadius: isMe ? 6 : 18,
          borderBottomLeftRadius: isMe ? 18 : 6,
          border: isMe ? '0' : '1px solid var(--line)',
        }}>
          {msg.text}
          {msg.translated && showTrans && (
            <>
              <div style={{ height: 1, background: isMe ? 'rgba(255,255,255,0.2)' : 'var(--line)', margin: '8px 0' }}/>
              <div style={{ fontSize: 12, opacity: 0.7, fontStyle: 'italic', lineHeight: 1.4 }}>
                {msg.translated}
              </div>
            </>
          )}
        </div>
        <div style={{
          marginTop: 4, padding: '0 4px',
          display: 'flex', alignItems: 'center', gap: 8,
          fontSize: 10, color: 'var(--ink-4)',
          justifyContent: isMe ? 'flex-end' : 'flex-start',
        }}>
          {translating ? (
            <span style={{ color: 'var(--persimmon)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Icon name="translate" size={10}/> 翻译中
            </span>
          ) : !msg.translated ? (
            <button onClick={triggerTranslate} style={{
              fontSize: 10, color: 'var(--persimmon)', display: 'flex', alignItems: 'center', gap: 3, cursor: 'pointer',
            }}>
              <Icon name="translate" size={10}/> 翻译
            </button>
          ) : !showTrans ? (
            <button onClick={() => setShowTrans(true)} style={{
              fontSize: 10, color: 'var(--persimmon)', display: 'flex', alignItems: 'center', gap: 3, cursor: 'pointer',
            }}>
              <Icon name="translate" size={10}/> 翻译
            </button>
          ) : (
            <button onClick={() => setShowTrans(false)} style={{
              fontSize: 10, color: 'var(--ink-4)', display: 'flex', alignItems: 'center', gap: 3, cursor: 'pointer',
            }}>
              收起
            </button>
          )}
          <span>{msg.t}</span>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// ROOMMATE · swipe-style matching
// ════════════════════════════════════════════════════════════
function RoommateScreen({ bilingual }) {
  const data = useData();
  const state = useStore();
  const nav = useNav();
  const [idx, setIdx] = useState(0);
  const r = data.roommates[idx % data.roommates.length];

  const handlePass = () => {
    passRoommate(r.id);
    showToast('跳过');
    setIdx(idx + 1);
  };
  const handleLike = () => {
    likeRoommate(r.id);
    showToast('已发送合租邀请 · 等待回复', 'success');
    setIdx(idx + 1);
  };

  return (
    <div className="screen" style={{ background: 'var(--paper)' }}>
      <NestAppBar
        title="室友"
        subtitle="ROOMMATE MATCH"
        right={<button className="icon-btn"><Icon name="sliders" size={16}/></button>}
      />

      <div className="screen-scroll" style={{ padding: '12px 18px 100px' }}>
        {/* Hero card */}
        <div style={{
          position: 'relative',
          borderRadius: 24, overflow: 'hidden',
          background: 'var(--card)',
          border: '1px solid var(--line)',
          boxShadow: 'var(--sh-2)',
        }}>
          <Photo src={r.photos[0]} ratio="4/5">
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.65), transparent 50%)',
            }}/>
            {/* Top badges */}
            <div style={{
              position: 'absolute', top: 12, left: 12, right: 12,
              display: 'flex', justifyContent: 'space-between',
            }}>
              <Tag style={{
                background: 'rgba(255,255,255,0.92)', color: 'var(--ink)', fontWeight: 600,
              }}>
                {idx + 1} / {data.roommates.length}
              </Tag>
              <div style={{
                background: 'rgba(232,79,27,0.95)', color: '#fff',
                padding: '6px 12px', borderRadius: 999,
                fontSize: 11, fontWeight: 700, letterSpacing: '0.06em',
                display: 'flex', alignItems: 'center', gap: 4,
              }}>
                <Icon name="spark" size={11}/> 兼容度 {r.compat}
              </div>
            </div>
            {/* Bottom intro */}
            <div style={{ position: 'absolute', left: 18, right: 18, bottom: 18, color: '#fff' }}>
              <div className="kicker" style={{ fontSize: 9, color: 'rgba(255,255,255,0.8)' }}>
                {r.city} · 寻找 {r.target}
              </div>
              <div className="display" style={{ fontSize: 26, fontWeight: 500, marginTop: 6, letterSpacing: '-0.02em' }}>
                {r.name}, {r.age}
              </div>
              <div style={{ fontSize: 13, marginTop: 4, color: 'rgba(255,255,255,0.85)' }}>
                {r.occupation}
              </div>
            </div>
          </Photo>

          {/* Tag wall */}
          <div style={{ padding: 16, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {r.tags.map(t => (
              <Tag key={t} kind="moss" sm>{t}</Tag>
            ))}
          </div>
        </div>

        {/* Bio */}
        <div style={{ marginTop: 22, padding: '0 4px' }}>
          <div className="kicker" style={{ fontSize: 9, marginBottom: 8 }}>关于他们 · ABOUT</div>
          <p style={{
            margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--ink-2)',
            textWrap: 'pretty',
          }}>{bilingual === 'en' ? r.bioEn : r.bio}</p>
        </div>

        {/* Practical specs */}
        <div style={{
          marginTop: 18, padding: 16, borderRadius: 16,
          background: 'var(--paper-2)',
        }}>
          <RoommateSpec label="预算 / 人" value={r.budget}/>
          <RoommateSpec label="入住时间" value={r.moveIn}/>
          <RoommateSpec label="目标户型" value={r.target}/>
          <RoommateSpec label="代词" value={r.pronouns} last/>
        </div>

        {/* Shared interest */}
        <div style={{ marginTop: 18 }}>
          <div className="kicker" style={{ fontSize: 9, marginBottom: 10 }}>你们的共同点 · MATCH POINTS</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { icon: 'home', label: '都想住法租界的老房子' },
              { icon: 'lightning', label: '都偏好整租，避开合住经济' },
              { icon: 'moon', label: '都不抽烟，规律作息' },
            ].map((m, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 14px', borderRadius: 12,
                background: 'var(--card)', border: '1px solid var(--line)',
              }}>
                <span style={{
                  width: 30, height: 30, borderRadius: 8,
                  background: 'var(--persimmon-soft)', color: 'var(--persimmon-2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}><Icon name={m.icon} size={14}/></span>
                <span style={{ fontSize: 13 }}>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action bar */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '14px 22px 22px',
        background: 'color-mix(in oklab, var(--paper) 92%, transparent)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--line)',
        display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14,
      }}>
        <button
          onClick={handlePass}
          style={{
            width: 52, height: 52, borderRadius: 999,
            background: 'var(--card)', border: '1px solid var(--line)',
            color: 'var(--ink-3)', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <Icon name="close" size={22}/>
        </button>
        <button
          onClick={() => nav.go('chat', { chatId: 'CH1' })}
          style={{
            flex: 1, height: 56, borderRadius: 999,
            background: 'var(--ink)', color: '#fff',
            fontSize: 14, fontWeight: 600,
            cursor: 'pointer', border: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}
        >
          <Icon name="message" size={16}/> 打个招呼
        </button>
        <button
          onClick={handleLike}
          style={{
            width: 52, height: 52, borderRadius: 999,
            background: 'var(--persimmon)', color: '#fff', border: 0,
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <Icon name="heart" size={22}/>
        </button>
      </div>
    </div>
  );
}
function RoommateSpec({ label, value, last }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
      padding: '10px 0',
      borderBottom: last ? '0' : '1px solid var(--line)',
    }}>
      <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>{label}</span>
      <span style={{ fontSize: 13, fontWeight: 500 }}>{value}</span>
    </div>
  );
}

Object.assign(window, {
  InboxScreen, ChatScreen, RoommateScreen,
});
