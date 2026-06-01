// nest-data.js — mock data for the redesigned Nest app
// Repositioned: 25–32 year-old urban movers (renters, remote workers,
// young couples, returnees). Cities: Shanghai · Tokyo · NYC · Berlin · Toronto.

window.NEST_DATA = (function () {
  const u = (id, w = 1200) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;
  const av = (id) => u(id, 200);

  // ───────────────────────────────────────────────────────────
  // Listings
  // ───────────────────────────────────────────────────────────
  const listings = [
    {
      id: 'L01',
      title: 'Wuyuan 梧桐区 · 老洋房单间',
      titleEn: 'Plane-tree Studio in the French Concession',
      city: '上海', cityEn: 'Shanghai',
      neighborhood: '徐汇 · 五原路',
      neighborhoodEn: 'Xuhui · Wuyuan Rd',
      price: 5800, currency: '¥', cadence: 'month',
      bedrooms: 1, bathrooms: 1, sqm: 38,
      lat: 31.2169, lng: 121.4451,
      photos: [
        u('photo-1502672260266-1c1ef2d93688'),
        u('photo-1493809842364-78817add7ffb'),
        u('photo-1505691938895-1758d7feb511'),
        u('photo-1556909114-f6e7ad7d3136'),
      ],
      tags: ['整租', '通风好', '步行7分钟到地铁'],
      tagsEn: ['Whole unit', 'Breezy', '7-min walk to metro'],
      vrAvailable: true,
      moveInReady: true,
      valueScore: 92,
      vibe: '老灵魂',
      vibeEn: 'Old soul',
      host: {
        name: 'Mei C. 陈梅', avatar: av('photo-1544005313-94ddf0286df2'),
        verified: true, responseHr: 1, listings: 4, joined: '2024',
      },
      summary: '五原路梧桐荫下的精装单间，原木地板、铸铁壁炉装饰、南向法式窗。步行可达常熟路 1/7 号线。配 1 Gbps Wi-Fi、智能门锁、洗烘一体。可随时入住。',
      summaryEn: 'Sunlit studio under the plane trees of Wuyuan Rd. Hardwood floors, decorative iron fireplace, south-facing French windows. 7-min walk to Changshu Rd Lines 1/7. 1 Gbps Wi-Fi, smart lock, in-suite laundry.',
      amenities: [
        { id: 'wifi', label: 'Wi-Fi 1 Gbps' },
        { id: 'laundry', label: '洗烘一体' },
        { id: 'lock', label: '智能门锁' },
        { id: 'kitchen', label: '开放厨房' },
        { id: 'desk', label: '专用工位' },
        { id: 'aircon', label: '中央空调' },
      ],
      reviews: [
        { name: 'Yan L.', score: 5, text: '安静、阳光、邻居都很好。' },
        { name: 'Daniel K.', score: 5, text: '签约一气呵成，房东省心。' },
      ],
      availableFrom: '即时',
      availableFromEn: 'Now',
      stay: { weekly: 1450, monthly: 5800, season: 5500 },
    },
    {
      id: 'L02',
      title: '中目黒 · 河畔 1LDK',
      titleEn: 'Riverside 1LDK · Nakameguro',
      city: '东京', cityEn: 'Tokyo',
      neighborhood: '目黒区 · 中目黒',
      neighborhoodEn: 'Meguro · Nakameguro',
      price: 168000, currency: '¥', cadence: 'month',
      bedrooms: 1, bathrooms: 1, sqm: 42,
      lat: 35.6438, lng: 139.6987,
      photos: [
        u('photo-1560448204-e02f11c3d0e2'),
        u('photo-1554995207-c18c203602cb'),
        u('photo-1522708323590-d24dbb6b0267'),
      ],
      tags: ['Whole unit', 'River view', 'Sakura'],
      tagsEn: ['Whole unit', 'River view', 'Sakura'],
      vrAvailable: true,
      moveInReady: true,
      valueScore: 86,
      vibe: 'Minimal',
      vibeEn: 'Minimal',
      host: {
        name: 'Aiko T.', avatar: av('photo-1438761681033-6461ffad8d80'),
        verified: true, responseHr: 2, listings: 7, joined: '2022',
      },
      summary: '目黒川沿いの新築1LDK。リバービュー、東向き。中目黒駅徒歩4分。',
      summaryEn: 'New-build 1LDK along the Meguro River. East-facing river view. 4-min walk to Nakameguro Station.',
      amenities: [
        { id: 'wifi', label: 'Wi-Fi 500 Mbps' },
        { id: 'view', label: '河景' },
        { id: 'gym', label: '健身房' },
        { id: 'lock', label: 'Smart lock' },
      ],
      reviews: [{ name: 'Sora W.', score: 5, text: '樱花季的景色太棒了。' }],
      availableFrom: '2026.07.01',
      availableFromEn: '2026.07.01',
      stay: { weekly: 42000, monthly: 168000, season: 158000 },
    },
    {
      id: 'L03',
      title: 'Williamsburg · 阁楼 Studio',
      titleEn: 'Williamsburg Loft Studio',
      city: '纽约', cityEn: 'New York',
      neighborhood: 'Brooklyn · Williamsburg',
      neighborhoodEn: 'Brooklyn · Williamsburg',
      price: 2950, currency: '$', cadence: 'month',
      bedrooms: 0, bathrooms: 1, sqm: 36,
      lat: 40.7142, lng: -73.9614,
      photos: [
        u('photo-1583847268964-b28dc8f51f92'),
        u('photo-1540518614846-7eded433c457'),
        u('photo-1567767292278-a4f21aa2d36e'),
      ],
      tags: ['Loft', 'Exposed brick', 'L train'],
      tagsEn: ['Loft', 'Exposed brick', 'L train'],
      vrAvailable: false,
      moveInReady: true,
      valueScore: 88,
      vibe: 'Loft',
      vibeEn: 'Loft',
      host: {
        name: 'Wei Z. 张伟', avatar: av('photo-1507003211169-0a1dd7228f2d'),
        verified: true, responseHr: 0.5, listings: 8, joined: '2023',
      },
      summary: '14ft 挑高、裸砖墙、铸铁柱、原工厂窗。Bedford Ave 地铁 5 分钟。包水电网。',
      summaryEn: 'Soaring 14ft ceilings, exposed brick, cast-iron columns, original factory windows. 5-min to Bedford Ave subway. Utilities included.',
      amenities: [
        { id: 'wifi', label: 'Wi-Fi incl.' },
        { id: 'utilities', label: 'Utilities incl.' },
        { id: 'roof', label: 'Roof access' },
        { id: 'desk', label: 'Work nook' },
      ],
      reviews: [
        { name: 'Helen Z.', score: 5, text: 'Felt like a real artist loft.' },
        { name: 'Mark T.', score: 4, text: 'Solid spot, great light.' },
      ],
      availableFrom: '2026.09.01',
      availableFromEn: '2026.09.01',
      stay: { weekly: 800, monthly: 2950, season: 2800 },
    },
    {
      id: 'L04',
      title: 'Mitte · 屋顶平台 1B',
      titleEn: 'Mitte 1BR with Rooftop',
      city: '柏林', cityEn: 'Berlin',
      neighborhood: 'Mitte · Rosa-Luxemburg',
      neighborhoodEn: 'Mitte · Rosa-Luxemburg',
      price: 1450, currency: '€', cadence: 'month',
      bedrooms: 1, bathrooms: 1, sqm: 54,
      lat: 52.5267, lng: 13.4115,
      photos: [
        u('photo-1600596542815-ffad4c1539a9'),
        u('photo-1571055107559-3e67626fa8be'),
        u('photo-1502005229762-cf1b2da7c5d6'),
      ],
      tags: ['Whole unit', 'Rooftop', 'U-Bahn 3min'],
      tagsEn: ['Whole unit', 'Rooftop', 'U-Bahn 3min'],
      vrAvailable: true,
      moveInReady: true,
      valueScore: 90,
      vibe: 'Industrial',
      vibeEn: 'Industrial',
      host: {
        name: 'Catherine N.', avatar: av('photo-1438761681033-6461ffad8d80'),
        verified: true, responseHr: 2, listings: 2, joined: '2025',
      },
      summary: '私人屋顶平台俯瞰柏林墙旧址。可见 TV Tower。Rosenthaler Platz U8 步行 3 分钟。',
      summaryEn: 'Private rooftop overlooking the old wall. TV Tower views. 3-min to Rosenthaler Platz U8.',
      amenities: [
        { id: 'roof', label: 'Rooftop' },
        { id: 'view', label: 'TV Tower view' },
        { id: 'gym', label: 'Gym' },
        { id: 'wifi', label: 'Wi-Fi' },
      ],
      reviews: [],
      availableFrom: '2026.06.01',
      availableFromEn: '2026.06.01',
      stay: { weekly: 380, monthly: 1450, season: 1380 },
    },
    {
      id: 'L05',
      title: 'Markham 独立屋 · 3B2B 整租',
      titleEn: 'Markham Detached 3B2B',
      city: '多伦多', cityEn: 'Toronto',
      neighborhood: '万锦 · Unionville',
      neighborhoodEn: 'Markham · Unionville',
      price: 3800, currency: 'C$', cadence: 'month',
      bedrooms: 3, bathrooms: 2, sqm: 137,
      lat: 43.8561, lng: -79.3370,
      photos: [
        u('photo-1560448075-bb485b067938'),
        u('photo-1560185007-c5ca9d2c014d'),
        u('photo-1560185009-5bf9f2849488'),
      ],
      tags: ['Whole house', 'Backyard', 'Double garage'],
      tagsEn: ['Whole house', 'Backyard', 'Double garage'],
      vrAvailable: true,
      moveInReady: false,
      valueScore: 82,
      vibe: 'Family',
      vibeEn: 'Family',
      host: {
        name: 'James L.', avatar: av('photo-1472099645785-5658abf4ff4e'),
        verified: true, responseHr: 4, listings: 1, joined: '2025',
      },
      summary: 'Unionville 核心区独栋，后院花园 + 双车位车库。',
      summaryEn: 'Detached home in central Unionville. Backyard garden, double garage.',
      amenities: [
        { id: 'parking', label: 'Double parking' },
        { id: 'garden', label: 'Backyard' },
        { id: 'wifi', label: 'Wi-Fi' },
        { id: 'laundry', label: 'Laundry' },
      ],
      reviews: [{ name: 'L. Wang', score: 5, text: '邻居安静，社区安全。' }],
      availableFrom: '2026.08.01',
      availableFromEn: '2026.08.01',
      stay: { weekly: 950, monthly: 3800, season: 3600 },
    },
    {
      id: 'L06',
      title: 'Yaletown · 河景 Studio',
      titleEn: 'Yaletown Waterfront Studio',
      city: '温哥华', cityEn: 'Vancouver',
      neighborhood: 'Downtown · Yaletown',
      neighborhoodEn: 'Downtown · Yaletown',
      price: 2100, currency: 'C$', cadence: 'month',
      bedrooms: 0, bathrooms: 1, sqm: 39,
      lat: 49.2747, lng: -123.1216,
      photos: [
        u('photo-1568605114967-8130f3a36994'),
        u('photo-1502672023488-70e25813eb80'),
        u('photo-1560185127-6ed189bf02f4'),
      ],
      tags: ['Waterfront', 'Skyline', 'SkyTrain'],
      tagsEn: ['Waterfront', 'Skyline', 'SkyTrain'],
      vrAvailable: true,
      moveInReady: true,
      valueScore: 90,
      vibe: 'Skyline',
      vibeEn: 'Skyline',
      host: {
        name: 'Olivia T.', avatar: av('photo-1573497019940-1c28c88b4f3e'),
        verified: true, responseHr: 2, listings: 6, joined: '2021',
      },
      summary: '高层 270° 河景 + 城市天际线。Yaletown-Roundhouse 2 分钟。',
      summaryEn: 'High-floor 270° waterfront and skyline. 2-min to Yaletown-Roundhouse.',
      amenities: [
        { id: 'view', label: 'Waterfront' },
        { id: 'gym', label: 'Gym' },
        { id: 'pool', label: 'Pool' },
      ],
      reviews: [],
      availableFrom: '2026.07.15',
      availableFromEn: '2026.07.15',
      stay: { weekly: 580, monthly: 2100, season: 2000 },
    },
  ];

  // ───────────────────────────────────────────────────────────
  // Curated stories on Discover
  // ───────────────────────────────────────────────────────────
  const stories = [
    { id: 'S1', title: '远程工作之家', titleEn: 'Houses Built for Working Remote', count: 14,
      cover: u('photo-1521017432531-fbd92d768814'), tint: '#0f3d2e' },
    { id: 'S2', title: '一人住的小户型', titleEn: 'Small Homes for Living Alone', count: 22,
      cover: u('photo-1505873242700-f289a29e1e0f'), tint: '#e84f1b' },
    { id: 'S3', title: '会做饭的厨房', titleEn: 'Kitchens for the Cook-At-Home Type', count: 9,
      cover: u('photo-1556909114-f6e7ad7d3136'), tint: '#4c2a4d' },
    { id: 'S4', title: '城市的好邻居', titleEn: 'Neighborhoods Worth Knowing', count: 31,
      cover: u('photo-1502672023488-70e25813eb80'), tint: '#1c5a45' },
  ];

  const collections = [
    { id: 'C1', title: '搬包入住', titleEn: 'Move-in-ready', icon: '◐' },
    { id: 'C2', title: '可短租', titleEn: 'Flex stay', icon: '◑' },
    { id: 'C3', title: '宠物 OK', titleEn: 'Pet-friendly', icon: '◓' },
    { id: 'C4', title: '可合租', titleEn: 'Co-rent', icon: '◔' },
    { id: 'C5', title: '近地铁', titleEn: 'Near transit', icon: '◕' },
    { id: 'C6', title: '老房子', titleEn: 'Heritage', icon: '◖' },
  ];

  // ───────────────────────────────────────────────────────────
  // Chats / messages
  // ───────────────────────────────────────────────────────────
  const chats = [
    {
      id: 'CH1', listingId: 'L01',
      host: listings[0].host,
      lastTs: '14:32', unread: 2,
      preview: '可以的，明天下午 2 点见面看房～',
      previewEn: 'Sure, see you tomorrow at 2pm for the tour ~',
      messages: [
        { from: 'me', text: 'Hi! Is the Wuyuan studio still available for July?', lang: 'en', t: '13:45' },
        { from: 'them', text: '你好！还能租。请问几位入住？', lang: 'zh', t: '13:58',
          translated: 'Hi! Still available. How many tenants?' },
        { from: 'me', text: '一个人住，远程工作，已上传我的电子履历，方便看一下吗？', lang: 'zh', t: '14:15' },
        { from: 'them', text: '收到了，履历很完整。明天下午方便看房吗？', lang: 'zh', t: '14:28',
          translated: 'Got it, profile looks great. Can you tour tomorrow afternoon?' },
        { from: 'them', text: '可以的，明天下午 2 点见面看房～', lang: 'zh', t: '14:32',
          translated: 'Sure, see you tomorrow at 2pm for the tour ~' },
      ],
    },
    {
      id: 'CH2', listingId: 'L02',
      host: listings[1].host,
      lastTs: 'Yesterday', unread: 0,
      preview: 'Of course, I can set up a VR walkthrough this weekend.',
      previewEn: 'Of course, I can set up a VR walkthrough this weekend.',
      messages: [
        { from: 'me', text: '可以预约一个 VR 看房吗？', lang: 'zh', t: 'Yesterday 19:02' },
        { from: 'them', text: 'Of course, I can set up a VR walkthrough this weekend.', lang: 'en', t: 'Yesterday 21:14',
          translated: '当然，本周末可以为你安排一场 VR 看房。' },
      ],
    },
    {
      id: 'CH3', listingId: 'L03',
      host: listings[2].host,
      lastTs: 'Mon', unread: 0,
      preview: 'Lease pack just landed in your inbox.',
      previewEn: 'Lease pack just landed in your inbox.',
      messages: [],
    },
  ];

  // ───────────────────────────────────────────────────────────
  // Roommate candidates
  // ───────────────────────────────────────────────────────────
  const roommates = [
    {
      id: 'R1', name: 'Iris W.', age: 27, pronouns: 'she/her',
      occupation: 'Product designer · 远程',
      city: '上海', target: '法租界 · 2B 整租',
      budget: '¥4.5k–6k / 人', moveIn: '7 月',
      avatar: av('photo-1438761681033-6461ffad8d80'),
      photos: [u('photo-1502672023488-70e25813eb80'), u('photo-1506748686214-e9df14d4d9d0')],
      tags: ['夜猫子', '会做饭', '不养宠物', '安静'],
      compat: 92,
      bio: '设计师，远程上班。爱做饭、不养宠，周末偶尔有朋友来。希望和有自己生活节奏的人合租。',
      bioEn: 'Designer working remotely. Cooks, no pets, occasional weekend hosting. Looking to share with someone who has their own rhythm.',
    },
    {
      id: 'R2', name: 'Kai L.', age: 29, pronouns: 'he/him',
      occupation: 'SWE at fintech',
      city: '上海', target: '徐汇 · 2B/3B',
      budget: '¥5k–7k / 人', moveIn: '8 月',
      avatar: av('photo-1500648767791-00dcc994a43e'),
      photos: [u('photo-1493809842364-78817add7ffb'), u('photo-1505691938895-1758d7feb511')],
      tags: ['早睡', '健身', '不抽烟', '养猫一只'],
      compat: 84,
      bio: '后端工程师，作息规律。周末爱骑车。如果你也讲究边界感我们会很合拍。',
      bioEn: 'Backend engineer, early sleeper. Cyclist on weekends. We will get along if you respect boundaries.',
    },
    {
      id: 'R3', name: 'Mira H.', age: 26, pronouns: 'they/them',
      occupation: 'Indie filmmaker',
      city: '上海', target: '静安 · 老洋房',
      budget: '¥4k–5.5k / 人', moveIn: '随时',
      avatar: av('photo-1494790108377-be9c29b29330'),
      photos: [u('photo-1554995207-c18c203602cb'), u('photo-1522708323590-d24dbb6b0267')],
      tags: ['创作型', '友善', '不规则作息', '有猫狗各一'],
      compat: 71,
      bio: '独立电影人，作息很不规则，有时通宵剪片。希望和能接受家里有动物的室友一起住。',
      bioEn: 'Indie filmmaker. Irregular hours, occasional all-nighters. Looking for someone okay with my pets.',
    },
  ];

  // ───────────────────────────────────────────────────────────
  // User (tenant)
  // ───────────────────────────────────────────────────────────
  const me = {
    name: 'Yuxin L. 李雨欣',
    nameEn: 'Yuxin Li',
    handle: '@yuxin',
    avatar: av('photo-1494790108377-be9c29b29330'),
    age: 26,
    occupation: '产品设计师 · 远程',
    occupationEn: 'Product designer · remote',
    income: 28000, incomeUnit: '¥/mo',
    creditScore: 742,
    creditScoreSource: '芝麻信用 + Equifax',
    rentalHistory: [
      { from: '2024.09', to: '现住', addr: '上海·浦东·张江·锦尚路 320', months: 20, status: 'on-time' },
      { from: '2022.06', to: '2024.08', addr: '杭州·西湖·文三路 18', months: 27, status: 'on-time' },
    ],
    badges: [
      { id: 'verified', label: '身份已核' },
      { id: 'ontime', label: '20 月按时' },
      { id: 'reviews', label: '5★ × 3' },
      { id: 'remote', label: '远程办公' },
    ],
    languages: ['中文 母语', 'English C1', '日本語 N3'],
    pets: '小型犬一只',
    smoke: false,
    moveIn: '2026.07.01',
    budget: { min: 4500, max: 6500, currency: '¥' },
    intro: '产品设计师，远程办公。规律作息，不吸烟，有一只小狗。已稳定续租 20 个月。',
    introEn: 'Product designer, fully remote. Predictable schedule, non-smoker, one small dog. 20 months on-time rent.',
    verified: ['身份证件', '在职证明', '银行流水', '征信报告', '前房东背调'],
  };

  // ───────────────────────────────────────────────────────────
  // Applications
  // ───────────────────────────────────────────────────────────
  const applications = [
    { id: 'A1', listingId: 'L01', stage: 'tour', stageLabel: '已约看房', when: '6.05 · 周五 14:00', note: '现场看房 · 房东已确认' },
    { id: 'A2', listingId: 'L04', stage: 'review', stageLabel: '资料审核中', when: '已等待 2 天', note: '需补充收入证明' },
    { id: 'A3', listingId: 'L06', stage: 'offer', stageLabel: '已发 offer', when: '请于 6.08 前回复', note: '租金可议 ¥50/月' },
    { id: 'A4', listingId: 'L03', stage: 'saved', stageLabel: '已收藏', when: '昨天加入', note: '' },
  ];

  // ───────────────────────────────────────────────────────────
  // Applicants — incoming applications a landlord screens (V2)
  // ───────────────────────────────────────────────────────────
  const applicants = [
    {
      id: 'AP1', name: 'Yuxin L. 李雨欣', occupation: '产品设计师 · 远程',
      avatar: av('photo-1494790108377-be9c29b29330'),
      creditScore: 742, incomeRatio: 3.4, leaseMonths: 12,
      verified: true, moveIn: '2026.07.01',
      badges: ['身份已核', '20 月按时', '5★ × 3'],
      note: '远程办公 · 稳定续租 20 个月',
    },
    {
      id: 'AP2', name: 'Kai L.', occupation: '金融科技 · 后端工程师',
      avatar: av('photo-1500648767791-00dcc994a43e'),
      creditScore: 781, incomeRatio: 4.1, leaseMonths: 12,
      verified: true, moveIn: '2026.08.01',
      badges: ['身份已核', '高收入', '无违约'],
      note: '作息规律 · 银行流水充足',
    },
    {
      id: 'AP3', name: 'Mira H.', occupation: '独立电影人 · 自由职业',
      avatar: av('photo-1534528741775-53994a69daeb'),
      creditScore: 648, incomeRatio: 2.6, leaseMonths: 6,
      verified: true, moveIn: '随时',
      badges: ['自由职业', '已核身份'],
      note: '收入不稳定 · 短租意向',
    },
    {
      id: 'AP4', name: 'Tom W.', occupation: '留学生 · 多伦多大学',
      avatar: av('photo-1507003211169-0a1dd7228f2d'),
      creditScore: 620, incomeRatio: 2.1, leaseMonths: 8,
      verified: false, moveIn: '2026.09.01',
      badges: ['有担保人'],
      note: '无本地信用记录 · 提供担保人',
    },
    {
      id: 'AP5', name: 'Sara P.', occupation: '医生 · 全职',
      avatar: av('photo-1573497019940-1c28c88b4f3e'),
      creditScore: 805, incomeRatio: 5.2, leaseMonths: 12,
      verified: true, moveIn: '2026.07.15',
      badges: ['身份已核', '高收入', '高信用'],
      note: '高收入稳定 · 长租意向',
    },
  ];

  // ───────────────────────────────────────────────────────────
  // Payment methods (V2 · checkout)
  // ───────────────────────────────────────────────────────────
  const paymentMethods = [
    { id: 'visa', label: 'Visa 信用卡', sub: '加币 · **** 4290', icon: 'card', kind: 'card' },
    { id: 'wechat', label: '微信支付', sub: '海外钱包 · 跨境合规', icon: 'globe', kind: 'wallet' },
    { id: 'alipay', label: '支付宝', sub: '海外版 · 实时汇率', icon: 'globe', kind: 'wallet' },
    { id: 'interac', label: 'Interac e-Transfer', sub: '加拿大本地转账', icon: 'building', kind: 'bank' },
  ];

  return { listings, stories, collections, chats, roommates, me, applications, applicants, paymentMethods };
})();
