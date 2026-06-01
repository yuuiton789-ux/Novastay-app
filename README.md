# Handoff: Nest 房源 App（北美一站式租房平台）

## Overview
Nest is a North-American rental platform unifying **short / mid / long-term** leasing — one account, one profile, one credit assessment lets a renter book 7 days, 3 months, or 1 year, and lets landlords list across all three. The prototype covers the full product roadmap:

- **Phase 1 (MVP)** — AI natural-language search, listing publish & display, the credit loop (electronic tenant résumé), and a unified smart inbox (chat + tour booking + translation).
- **Phase 2 (V2)** — AI pricing engine (landlord pricing suggestions + tenant value index), payment checkout (rent + deposit escrow), roommate matching, and landlord auto-screening.

The audience for the product is the 25–32 urban mover (renters, remote workers, young couples, international students).

## About the Design Files
The files in `prototype/` are **design references created in HTML + React (via in-browser Babel)** — they are working prototypes that demonstrate the intended look, layout, copy, and interaction behavior. **They are not production code to ship directly.**

Your task is to **recreate these designs in the target codebase's existing environment** — React Native / Expo, native iOS (SwiftUI), Flutter, or a production React web stack — using that environment's established component library, navigation, and state patterns. If no codebase exists yet, choose the most appropriate framework for a dual mobile-first + responsive-web rental product (a React Native + React web monorepo, or Next.js for web-first, is a reasonable default) and implement the designs there.

The prototype is architected to make this translation easy: it is already componentized, uses a CSS design-token layer (`nest-tokens.css`), keeps all mock content in one file (`nest-data.js`), and isolates intelligence calls (`nest-ai.jsx`).

## Fidelity
**High-fidelity (hifi).** Colors, typography, spacing, radii, shadows, and interactions are all final and intentional. Recreate the UI pixel-faithfully using your codebase's libraries. Exact token values are in the **Design Tokens** section below and in `prototype/nest-tokens.css`.

---

## Architecture of the prototype

| File | Responsibility |
|---|---|
| `nest-tokens.css` | **Design system** — all color/type/shape/shadow tokens, light + dark themes, and base atom classes (`.btn`, `.tag`, `.chip`, `.card`, `.icon-btn`, type primitives). Start here. |
| `nest-data.js` | All mock data: `listings`, `stories`, `collections`, `chats`, `roommates`, `me`, `applications`, `applicants`, `paymentMethods`. Exposed as `window.NEST_DATA`. This defines your **data model**. |
| `nest-atoms.jsx` | Shared primitives: `Icon` (inline SVG path set), `Avatar`, `Photo`, `Tag`, `Button`, `Card`, `NestAppBar`, etc. |
| `nest-shell.jsx` | Mobile app shell — `NavProvider` / `useNav` (a screen-stack navigation context) and `NestTabBar` (5-tab bottom bar). |
| `nest-store.jsx` | Reactive global state + `localStorage` persistence: favorites, applications, messages, drafts. Single source of truth (`useStore`). |
| `nest-ai.jsx` | Wrappers around `window.claude.complete` for: NL search parsing, message translation, pricing suggestions, résumé summarization. **Replace with your real backend/LLM endpoints.** |
| `nest-toast.jsx` | Toast notifications + `LoadingDots`. |
| `nest-discover.jsx` | `DiscoverScreen` (editorial home feed), `MapScreen`, `AISearchScreen`. |
| `nest-listing.jsx` | `DetailScreen`, `VRScreen` (360 walkthrough), `ScheduleScreen` (tour booking). |
| `nest-social.jsx` | `InboxScreen`, `ChatScreen` (with inline translation). |
| `nest-profile.jsx` | `ProfileScreen` (tenant résumé), `ApplicationsScreen` (tracker), `PublishScreen` (landlord listing flow w/ AI pricing). |
| `nest-payments.jsx` | `CheckoutScreen` (支付收银台), `ScreeningScreen` (智能筛选). **V2.** |
| `nest-desktop.jsx` | Responsive web pages: `DesktopDiscover`, `DesktopDetail`, `DesktopMap`. |
| `ios.jsx`, `browser-window.jsx` | Device/browser chrome used only for the prototype frame — **not part of the product**, do not port. |
| `index.html` | Wires everything onto a design canvas with a Tweaks panel (language, dark mode, brand color, density, quick screen-nav). |

---

## Data Model
From `nest-data.js`. Field names are the contract for your API/types.

**Listing** — `id`, `title` / `titleEn`, `neighborhood` / `neighborhoodEn`, `city`, `price`, `currency` (e.g. `C$`), `term` (`short` | `mid` | `long`), `beds`, `baths`, `sqft`, `photos[]`, `lat`, `lng`, `availableFrom`, `host` (`{name, avatar, verified, rating}`), `amenities[]`, `tags[]`, `valueIndex` (0–100), `vr` (bool).

**Application** — `id`, `listingId`, `stage` (`applied` | `viewing` | `offer` | `signed`), `note`, plus derived listing summary. The `offer` stage exposes a **去支付 (go to checkout)** CTA.

**Applicant** (landlord-side, for screening) — `id`, `name`, `occupation`, `avatar`, `creditScore` (≈600–850), `incomeRatio` (income ÷ rent multiple, e.g. `3.4`), `leaseMonths`, `verified` (bool), `moveIn`, `badges[]`, `note`.

**PaymentMethod** — `id`, `label`, `sub`, `icon`, `kind` (`card` | `wallet` | `bank`). The four shipped: Visa 加币信用卡, 微信支付（海外）, 支付宝（海外）, Interac e-Transfer.

**Chat** — `id`, participant, `messages[]` (`{from, text, textEn, time}`), supports inline translation toggle.

---

## Screens / Views

> Layout note: mobile screens are designed at **402 × 874** (iPhone logical points) inside `.screen` (a flex column: scrollable body + optional bottom tab/CTA bar). Web pages are designed at **1280** content width.

### 1. Discover · 探索（智能首页） — `DiscoverScreen`
- **Purpose:** editorial home feed; entry to search, stories, curated collections, listing cards.
- **Layout:** vertical scroll. Top app bar (greeting + location + avatar). A horizontal "stories" rail (circular avatars, 故事). A prominent AI-search entry pill. Featured listing (full-bleed editorial card). Curated collection rails (horizontal scroll). Wide listing cards in a single column.
- **Key components:** `FeaturedListing` (full-bleed image, gradient scrim, `.display` italic serif title overlaid), `ListingCardEditorial`, `ListingCardWide`, story bubble rail, collection rail header (`.display` + "查看全部").
- **Typography:** titles use `--f-display` (Fraunces) 400/italic; prices use `.num`; meta uses `--f-mono` `.kicker`.

### 2. AI Search · AI 智能找房 — `AISearchScreen`
- **Purpose:** natural-language (中/英) search; semantic parse → structured filters → ranked results.
- **Layout:** large search textarea at top with example prompts as tappable chips ("下个月入住，downtown 1B，预算 2200，地铁 10 分钟"). On submit: a parsed-criteria summary row (chips for budget / beds / area / commute) then ranked result cards each with a one-line **match explanation**.
- **Behavior:** calls `parseSearch()` in `nest-ai.jsx` (LLM) → returns `{budget, beds, neighborhoods[], constraints[]}`. Show `LoadingDots` while parsing. Falls back gracefully if the model is unavailable.

### 3. Map · 地图浏览 — `MapScreen`
- **Purpose:** spatial browse.
- **Layout:** full-screen map area with price-pin markers; a draggable bottom sheet with a horizontally-scrolling result carousel synced to pins. Active pin = `--ink` solid; others = `--card` with hairline.

### 4. Listing Detail · 房源详情 — `DetailScreen`
- **Purpose:** full listing.
- **Layout:** swipeable photo gallery (paged dots) → title block (`.display`) + price (`.num`) + term badge → host row (avatar, name, verified check, rating) → key facts grid (beds/baths/sqft/available) → **VR walkthrough** entry button → amenities tag-wrap → map snippet → **tenant value index** (the AI 性价比指数, a 0–100 score with rationale). Sticky bottom CTA bar: 预约看房 (secondary) + 申请 (persimmon primary).
- **Colors:** primary CTA `--persimmon` (#e84f1b), text on it `#fff`.

### 5. VR Walkthrough · VR 看房 — `VRScreen`
- **Purpose:** 360° room tour. Full-bleed panorama with room-switcher chips along the bottom and a drag hint.

### 6. Schedule Tour · 在线预约看房 — `ScheduleScreen`
- **Purpose:** pick a tour slot.
- **Layout:** horizontal date strip → time-slot grid (44px min hit target) → in-person/video toggle → confirm. Selected slot = `--ink` solid fill. Writes to the conversation + calendar on confirm.

### 7. Inbox · 统一智能收件箱 — `InboxScreen`
- **Purpose:** all conversations in one place.
- **Layout:** list of conversation rows (avatar, name, last-message preview, time, unread dot in `--persimmon`). Filter chips (全部 / 房东 / 系统).

### 8. Chat · 会话 · 实时翻译 — `ChatScreen`
- **Purpose:** 1:1 chat with **inline 中/英 translation**.
- **Layout:** message bubbles — outgoing = `--moss` on right, incoming = `--paper-2`/cream on left. Each foreign-language bubble has a "翻译" affordance that reveals the translated text beneath the original (both shown). Tour-request and offer system cards render inline. Composer bar at bottom.
- **Behavior:** `translateMessage()` in `nest-ai.jsx`.

### 9. Applications Tracker · 申请追踪 — `ApplicationsScreen`
- **Purpose:** track every application's stage.
- **Layout:** cards grouped/badged by `stage` (applied → viewing → offer → signed) with a small progress indicator. **When `stage === 'offer'`, the card shows a persimmon `去支付 →` button that navigates to `CheckoutScreen` with that `listingId`.**

### 10. Roommate Match · 合租匹配 — `RoommateScreen`
- **Purpose:** roommate algorithm for the international-student / young segment.
- **Layout:** swipeable candidate cards — photo, compatibility score, lifestyle attributes (作息 / 洁癖度 / 抽烟 / 饮食). Like / pass actions.

### 11. Auto-Screening · 智能筛选（房东） — `ScreeningScreen`  *(V2)*
- **Purpose:** landlord sets hard thresholds; system auto-filters applicants.
- **Layout:**
  - Intro line.
  - **Threshold card:** two `ThreshSlider`s (收入/租金倍数 2–5×, step 0.5; 最低信用分 600–800, step 10), a 4-button segmented **最短租期** picker (3/6/12/24 月), and a **仅接受已核验身份** toggle (switch, `--moss` when on).
  - **Live summary** (`--ink` dark card): big `--butter` count of passed applicants + sentence stating how many were auto-filtered.
  - **通过** list: `ApplicantCard` (pass variant) — avatar, name, verified check, occupation, a 3-up metric grid (信用分 / 收入比 / 租期), and 查看履历 + 发 offer buttons.
  - **已过滤** list: same card at 0.72 opacity, showing per-reason rejection chips (e.g. "信用分 620 < 680", each with a red ✕).
- **Logic (`evaluate`)**: an applicant passes iff `incomeRatio ≥ minIncome` AND `creditScore ≥ minCredit` AND `leaseMonths ≥ minLease` AND `(!needVerified || verified)`. Filtering is **live** as thresholds change (pure derived state, no submit).
- **Default thresholds:** minIncome 3.0×, minCredit 680, minLease 12, needVerified true → yields 3 pass / 2 filtered against the shipped `applicants`.

### 12. Checkout · 支付收银台 — `CheckoutScreen`  *(V2)*
- **Purpose:** pay first month + deposit, pick a payment method, optionally enable autopay.
- **Layout:**
  - App bar "支付收银台 / SECURE CHECKOUT".
  - **Listing summary** strip (thumb + neighborhood kicker + title + "房东已发 offer · 待支付").
  - **费用明细** card: `ReceiptRow`s — 首月租金 (= `listing.price`), 押金 (= one month, badged 托管/escrow, refundable), 平台服务费 (= `round(rent × 0.06)`), divider, **今日实付** total (= rent + deposit + fee) in `--persimmon` `.num`.
  - **支付方式** list: 4 selectable rows (Visa / 微信 / 支付宝 / Interac). Selected row = `--ink` solid with `--butter` icon + check; others = `--card` hairline. Icons from `Icon` set (`card`, `globe`, `building`).
  - **每月自动扣款** toggle (switch, default on; "到期前 3 天提醒").
  - Trust line: lock icon + "由 Nest 安全收银台处理 · 平台不接触卡号".
  - Sticky bottom CTA: **确认支付 · {total}** (persimmon, full-width). While processing shows `LoadingDots` + "正在安全处理…" (~1.4s simulated).
- **Success state:** dark hero card with a `--moss` check badge, "支付成功", total in `--butter`, method label; an **电子收据** card (`ReceiptRow`s + a `NST-XXXXXX` txn id); a `--moss-soft` escrow note ("押金由 Nest 托管，入住确认后释放给房东"; autopay note if on); "查看我的租约" button → resets to applications.
- **Number formatting:** `${currency}${n.toLocaleString()}` → e.g. `C$2,180`.

### 13. Tenant Résumé · 电子租客履历 — `ProfileScreen`
- **Purpose:** the credit-loop artifact a tenant sends with one tap.
- **Layout:** header (avatar, name, verified, credit score), résumé fields (occupation, income proof, rental history, references, move-in), trust badges, a "发送履历给房东" primary action. Also hosts the landlord-mode entry rows: **我是房东 →** (`PublishScreen`) and **申请筛选 · 智能门槛** (`ScreeningScreen`).

### 14. Publish Listing · 房东发布房源 — `PublishScreen`
- **Purpose:** landlord self-listing, multi-step.
- **Layout:** stepper — (1) photos (multi-upload, up to 20) → (2) core attributes (户型/面积/价格/押金/租期偏好) → (3) **AI pricing suggestion** (the 定价引擎: suggested rent range + market median + confidence, from `suggestPrice()` in `nest-ai.jsx`) → (4) review & publish. Requires ownership-proof upload (审核).

### Web · 1–3 — `DesktopDiscover`, `DesktopDetail`, `DesktopMap`
- Responsive magazine-style versions of Discover, Listing Detail, and Map at 1280 content width. Same tokens; multi-column editorial grids; a desktop top nav (`DesktopNav`).

---

## Interactions & Behavior
- **Navigation:** screen-stack model (`useNav`: `go(screen, params)`, `reset(...)`, `back()`). Five top-level tabs: 探索 / 地图 / 申请 / 收件箱 / 我. Non-top-level screens (detail, vr, schedule, chat, publish, aiSearch, roommate, checkout, screening) push over the tab bar and hide it.
- **Key flow — offer → pay:** Applications card at `offer` stage → 去支付 → `CheckoutScreen(listingId)` → 确认支付 → success → 查看我的租约.
- **Key flow — landlord screen:** Profile → 申请筛选 → `ScreeningScreen`; adjust sliders/toggles → list re-filters live → 发 offer toast.
- **Translation:** per-message reveal of translated text; original always retained.
- **Animations:** button press `transform: scale(0.98)` 120ms; card hover `.lift` (translateY -2px + `--sh-2`) 200ms; fade-ins on success; toggle knob slides 150ms. Easing: default ease / ease-out.
- **Loading states:** `LoadingDots`; checkout simulates a ~1.4s processing delay before success.
- **Hit targets:** ≥ 44px on all primary mobile controls.
- **Bilingual:** every screen takes a `bilingual` prop (`zh` | `en`); content objects carry `*` and `*En` fields. Build i18n accordingly.
- **Theming:** light + dark via `.theme-dark` class on the root; brand persimmon and density are tokenized (the prototype's Tweaks panel rewrites them live).

## State Management
- **Global (port to your store — Redux/Zustand/Context/etc.):** favorites (listing ids), applications (with stage), messages/drafts, current user profile, theme + language prefs. Prototype persists these to `localStorage` via `nest-store.jsx`.
- **Local screen state:** checkout (selected method, autopay, paying/done, generated txn id); screening (minIncome, minCredit, minLease, needVerified — all derive the filtered lists, no submit); search (parsed criteria, loading); chat (per-message translation reveal); publish (step index + form fields).
- **Data fetching:** replace `nest-ai.jsx` (`window.claude.complete`) with real endpoints for: NL search parse, translation, pricing suggestion, résumé summary. Replace `nest-data.js` with real API responses matching the field contract above.

## Design Tokens
Authoritative source: `prototype/nest-tokens.css`. Light theme:

**Color — text/surface:** `--ink #181715`, `--ink-2 #3a3733`, `--ink-3 #6b6660`, `--ink-4 #a8a39c`; `--line #e9e3d7`, `--line-2 #d8d2c5`; `--paper #faf6ee`, `--paper-2 #f3ede0`, `--paper-3 #ebe4d3`, `--card #ffffff`.
**Brand:** `--persimmon #e84f1b` (primary CTA), `--persimmon-2 #c33d10` (hover), `--persimmon-soft #fbe3d6`; `--moss #0f3d2e` (secondary), `--moss-2 #1c5a45`, `--moss-soft #d9e6df`; `--butter #f5d76e` (accent/highlight); `--plum #4c2a4d`; `--sky #b8d3e3`.
**Status:** `--good #2f8a4f`, `--warn #c98a13`, `--bad #c0392b`.
**Type families:** display `Fraunces` (+ Noto Serif SC) serif; body `Geist` (+ Noto Sans SC) sans; mono `Geist Mono`. Display uses `font-feature-settings: 'ss01','ss02'` and optical sizing; numerals use `.num` (tabular, Fraunces 500, -0.02em).
**Radius:** `--r-1 6` · `--r-2 10` · `--r-3 14` · `--r-4 20` · `--r-5 28` · `--r-full 999` (px).
**Shadow:** `--sh-1` hairline+soft, `--sh-2` card lift, `--sh-3` modal. (Exact values in CSS.)
**Density:** `--density-pad 16px`, `--density-gap 12px` (tokenized; comfortable vs compact).
Dark theme overrides all of the above under `.theme-dark` (see CSS) — notably `--paper #15130f`, `--card #1f1b14`, `--persimmon #ff6234`, `--moss #3e8466`.

**Atom classes (reusable, in `nest-tokens.css`):** `.btn` (+ `.persimmon`/`.ghost`/`.sm`/`.lg`/`.block`), `.icon-btn`, `.tag` (+ `.persimmon`/`.moss`/`.solid`/`.outline`/`.sm`), `.chip` (+ `.active`), `.card` (+ `.flat`/`.outline`), `.avatar`, `.display`/`.kicker`/`.mono`/`.num`, `.screen`/`.screen-scroll`, `.nest-tabbar`/`.nest-tab`.

## Assets
- **Images:** all listing/avatar/story photos are **Unsplash** URLs referenced by id in `nest-data.js` (via an `av()`/photo helper). Replace with your real CDN/asset pipeline; the prototype shows a `.ph` gradient skeleton until an image loads.
- **Icons:** an inline-SVG path set in `nest-atoms.jsx` (`Icon name=…`). Swap for your icon library (the names map to common glyphs: search, heart, map, chat, check, shield, card, globe, building, calendar, lock, receipt, filter, close, etc.).
- **Fonts:** Fraunces, Geist, Geist Mono, Noto Sans/Serif SC — all from Google Fonts. Bundle or self-host in production.
- No proprietary/third-party brand assets are used.

## Files
All under `prototype/` — see the **Architecture** table above for the role of each. Open `prototype/index.html` to run the full interactive prototype (it loads React + Babel from CDN and wires every module onto a design canvas with a Tweaks panel and a quick screen-jump nav). For a print/overview catalog of every screen, the project also contains `Nest 房源 App-print.html`.
