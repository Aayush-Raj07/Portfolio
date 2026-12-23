export const SITE_URL = 'https://aayush-raj-portfolio.vercel.app';
export const EMAIL = 'aayushraj070707@gmail.com';
export const GITHUB_URL = 'https://github.com/Aayush-Raj07';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/aayushraj08/';
export const RESUME_PDF_URL = '/Aayush-Raj-Resume.pdf';

export const LIVE_LINKS = {
  cropcare: 'https://cropcare-ai-topaz.vercel.app/',
  cropcareRepo: 'https://github.com/Aayush-Raj07/cropcare-ai',
  focushero: 'https://focushero-omega.vercel.app/',
  focusheroApk: 'https://github.com/Aayush-Raj07/FocusHero/raw/master/FocusHero.apk',
  focusheroRepo: 'https://github.com/Aayush-Raj07/FocusHero',
  lendenApk: 'https://github.com/Aayush-Raj07/Lenden/releases/latest/download/LenDen.apk',
  lendenRepo: 'https://github.com/Aayush-Raj07/Lenden',
} as const;

export const NAV_ITEMS = [
  { label: 'Work', to: '/#work', spyId: 'work' },
  { label: 'Playground', to: '/#lab', spyId: 'lab' },
  { label: 'Notes', to: '/notes' },
  { label: 'About', to: '/#about', spyId: 'about' },
  { label: 'Contact', to: '/#contact', spyId: 'contact' },
] as const;

export const HERO_PRODUCTS = [
  {
    name: 'CropCareAI',
    tag: 'Live',
    note: 'AI plant care platform',
    href: LIVE_LINKS.cropcare,
    className: 'crop',
  },
  {
    name: 'FocusHero',
    tag: 'Live + APK',
    note: 'Yearly time & habit tracker',
    href: LIVE_LINKS.focushero,
    className: 'focus',
  },
  {
    name: 'Len-Den',
    tag: 'APK v1.2.0',
    note: 'Offline-first money ledger',
    href: LIVE_LINKS.lendenApk,
    className: 'lenden',
  },
] as const;

export const STATS = [
  { value: 3, pad: 2, label: 'Shipped products', note: 'AI · web · Android', suffix: '' },
  { value: 103, pad: 0, label: 'Tests passing', note: 'Vitest + Jest', suffix: '' },
  { value: 2, pad: 2, label: 'Signed APKs', note: 'Capacitor + EAS', suffix: '' },
  { value: 7, pad: 2, label: 'Languages', note: 'in CropCareAI', suffix: '' },
] as const;

export const PROOF_POINTS = [
  '03 shipped products',
  '103 tests passing',
  '56 crops in CropCareAI',
  '7 interface languages',
  '02 signed Android APKs',
  '54 Vitest tests · FocusHero',
  '49 Jest tests · Len-Den',
  'Zero cloud accounts in Len-Den',
  'SQLite on-device',
  'Weekly reminder cron',
] as const;

export const NOW_ITEMS = [
  {
    label: 'Building',
    value: 'Three shipped products',
    note: 'CropCareAI, FocusHero and Len-Den — all live or installable.',
  },
  {
    label: 'Studying',
    value: 'B.Tech CSE (AI & ML)',
    note: 'Newton School of Technology, Delhi, India.',
  },
  {
    label: 'Open to',
    value: 'SWE internships',
    note: 'Frontend, full-stack or mobile product teams.',
  },
] as const;

export const STACK_GROUPS = [
  {
    title: 'Web',
    items: ['React', 'Next.js 16', 'Vite', 'Tailwind CSS', 'TypeScript'],
  },
  {
    title: 'Mobile',
    items: ['React Native', 'Expo SDK 58', 'Expo Router', 'Capacitor', 'EAS Build'],
  },
  {
    title: 'Backend & data',
    items: ['PostgreSQL', 'Neon', 'Drizzle ORM', 'SQLite', 'Zod', 'REST APIs'],
  },
  {
    title: 'AI & cloud',
    items: ['Gemini Vision', 'OpenWeatherMap', 'Resend', 'Vercel', 'Vercel Cron', 'GitHub Actions'],
  },
] as const;

export const HOME_NOTES_ORDER = [
  'why-len-den-parses-upi-receipts-with-regex',
  'integer-paise-group-splits-and-the-remainder-problem',
  'what-it-actually-takes-to-ship-a-signed-apk',
] as const;
