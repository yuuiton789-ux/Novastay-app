// nest-ai.jsx — wrappers around window.claude.complete for app intelligence

// ─── helpers ─────────────────────────────────────────────────
async function callClaude(prompt) {
  if (!window.claude || !window.claude.complete) {
    throw new Error('Claude API not available');
  }
  try {
    return await window.claude.complete(prompt);
  } catch (e) {
    console.warn('Claude call failed', e);
    throw e;
  }
}
function _extractJSON(text, fallback) {
  try {
    const m = text.match(/```json\s*([\s\S]*?)```/) || text.match(/(\[[\s\S]*\]|\{[\s\S]*\})/);
    const block = m ? m[1] || m[0] : text;
    return JSON.parse(block);
  } catch (e) {
    return fallback;
  }
}

// ─── AI: smart listing search ────────────────────────────────
async function aiSmartSearch(query, listings) {
  const summarise = (l) => ({
    id: l.id,
    title: l.title,
    neighborhood: l.neighborhood,
    city: l.city,
    price: `${l.currency}${l.price}/${l.cadence || 'month'}`,
    rooms: l.bedrooms === 0 ? 'studio' : `${l.bedrooms}B${l.bathrooms}B`,
    sqm: l.sqm,
    tags: l.tags,
    amenities: (l.amenities || []).map(a => a.label),
    vibe: l.vibe,
    valueScore: l.valueScore,
  });

  const prompt = `You are Nest's smart-search engine for an urban-rental marketplace. Match the user's natural-language query to the best listings.

USER QUERY: ${query}

LISTINGS (JSON array):
${JSON.stringify(listings.map(summarise))}

Return a JSON object with this exact shape:
{
  "matches": [
    {"id": "<listing id>", "reason": "<one short sentence in the user's language, < 25 chars, explaining why this matches>"}
  ],
  "summary": "<one short sentence in the user's language describing the overall result>"
}

Rank the top 3 matches; if fewer match well, return fewer. The reason must be specific to the query (cite the matching attribute: location, price, vibe, amenity, etc.). Reply with ONLY the JSON, no preamble.`;

  const out = await callClaude(prompt);
  const parsed = _extractJSON(out, { matches: [], summary: '' });
  return parsed;
}

// ─── AI: translate a single message ──────────────────────────
async function aiTranslate(text, targetLang) {
  const target = targetLang === 'en' ? 'natural conversational English'
                : targetLang === 'zh' ? '自然口语中文'
                : '自然口语日本語';
  const prompt = `Translate the following message to ${target}. Keep it concise and natural — it's an instant chat message between a tenant and landlord, not a formal document. Reply with ONLY the translated text, no quotes, no preamble.

MESSAGE:
${text}`;

  const out = await callClaude(prompt);
  return out.trim().replace(/^["「]|["」]$/g, '');
}

// ─── AI: detect language ─────────────────────────────────────
function quickDetectLang(text) {
  if (/[\u4e00-\u9fff]/.test(text)) return 'zh';
  if (/[\u3040-\u30ff]/.test(text)) return 'ja';
  return 'en';
}

// ─── AI: suggest tenant reply options ────────────────────────
async function aiSuggestReplies(messages, listing) {
  const tail = messages.slice(-5).map(m =>
    `${m.from === 'me' ? 'Tenant' : 'Landlord'}: ${m.text}`
  ).join('\n');

  const prompt = `You are helping a young urban tenant reply to their landlord on Nest, a rental app. Given the recent conversation and listing context, suggest 3 short reply options the tenant might want to send next. Each reply must be < 22 Chinese characters / 35 English chars, natural, polite, in the same language the tenant last used.

LISTING: ${listing.title} (${listing.neighborhood}, ${listing.currency}${listing.price}/${listing.cadence})

RECENT CONVERSATION:
${tail}

Reply with ONLY a JSON array of 3 strings: ["...", "...", "..."]. No preamble.`;

  const out = await callClaude(prompt);
  return _extractJSON(out, []);
}

// ─── AI: generate a listing description ──────────────────────
async function aiGenerateDescription(facts) {
  const prompt = `You are Nest's listing copywriter. Write a single short, editorial-style Chinese description (50-80 chars) for the following listing. Tone: confident, sensory, specific — not generic marketing. Mention 2-3 standout details from the facts. Reply with ONLY the description text, no quotes, no preamble.

FACTS:
${JSON.stringify(facts)}`;

  const out = await callClaude(prompt);
  return out.trim().replace(/^["「『]|["」』]$/g, '');
}

// ─── AI: suggest a price ─────────────────────────────────────
async function aiSuggestPrice(facts) {
  const prompt = `You are Nest's price-suggestion engine. Given a Chinese-market urban rental listing, suggest a fair monthly rent in the local currency. Also suggest a tighter range (low, high). Consider neighborhood, size, amenities. Return ONLY this JSON:

{"currency": "...", "suggested": <number>, "low": <number>, "high": <number>, "rationale": "<one short sentence in Chinese>"}

FACTS:
${JSON.stringify(facts)}`;
  const out = await callClaude(prompt);
  return _extractJSON(out, null);
}

Object.assign(window, {
  aiSmartSearch, aiTranslate, aiSuggestReplies,
  aiGenerateDescription, aiSuggestPrice,
  quickDetectLang,
});
