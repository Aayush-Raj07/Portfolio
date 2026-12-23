import { LIVE_LINKS } from './site';

export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'h2'; id: string; text: string }
  | { kind: 'h3'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] }
  | { kind: 'callout'; tone?: 'note' | 'warn'; title?: string; text: string }
  | { kind: 'code'; code: string; caption?: string }
  | { kind: 'demo'; demo: 'upi' | 'focus' };

export type CaseStudyLink = {
  label: string;
  href: string;
  kind: 'live' | 'apk' | 'source';
  primary?: boolean;
};

export type CaseStudySlug = 'cropcare-ai' | 'focushero' | 'len-den';

export type CaseStudy = {
  slug: CaseStudySlug;
  index: string;
  title: string;
  meta: string;
  status: string;
  tagline: string;
  description: string;
  cardSummary: string;
  cardProblem: string;
  cardBuilt: string;
  role: string;
  visual: 'cropcare' | 'focushero' | 'lenden';
  stack: string[];
  links: CaseStudyLink[];
  facts: { label: string; value: string }[];
  cardFacts: { value: string; label: string }[];
  blocks: Block[];
  relatedNotes: string[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'cropcare-ai',
    index: '01',
    title: 'CropCareAI',
    meta: 'AI · FULL-STACK · LIVE',
    status: 'Live web app',
    tagline: 'Plant disease diagnosis, from a single photo.',
    description:
      'An AI crop-care platform that turns a plant photo into a structured diagnosis, treatment plan and printable report — in seven languages.',
    cardSummary:
      'One plant photo becomes a structured diagnosis, organic and chemical treatment plans and a printable report — in seven languages.',
    cardProblem:
      'Plant care advice is generic and slow — a search result cannot look at the leaf in front of you or account for the weather where it actually grows.',
    cardBuilt:
      'A photo-to-diagnosis pipeline with location-aware Gemini prompts, PostgreSQL history, printable reports and weekly email reminders.',
    role: 'End-to-end',
    visual: 'cropcare',
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Gemini Vision',
      'PostgreSQL',
      'Drizzle ORM',
      'Resend',
      'Vercel',
    ],
    links: [
      { label: 'Visit live site', href: LIVE_LINKS.cropcare, kind: 'live', primary: true },
      { label: 'Source', href: LIVE_LINKS.cropcareRepo, kind: 'source' },
    ],
    facts: [
      { label: 'Role', value: 'End-to-end' },
      { label: 'Crops in form', value: '56' },
      { label: 'Languages', value: '7' },
      { label: 'Default model', value: 'gemini-3.5-flash' },
      { label: 'Status', value: 'Live on Vercel' },
    ],
    cardFacts: [
      { value: '56', label: 'crop types' },
      { value: '7', label: 'languages' },
      { value: '0–100', label: 'health score' },
    ],
    relatedNotes: [],
    blocks: [
      { kind: 'h2', id: 'overview', text: 'Overview' },
      {
        kind: 'p',
        text: "CropCareAI is a live Next.js 16 web app for finding out what is wrong with a plant before it spreads. A visitor uploads a photo, picks a crop from 56 options, adds a location and optional notes, and gets back a structured diagnosis: a 0–100 health score, severity and spread risk, organic and chemical treatment plans, prevention steps and a recovery timeline.",
      },
      {
        kind: 'p',
        text: "I built it end to end — interface, server routes, database schema, scheduled reminders and deployment. It is the most full-stack of my three products: the browser collects context, a Next.js route talks to Gemini and a weather API, and PostgreSQL keeps the history and reminder subscriptions.",
      },
      { kind: 'h2', id: 'problem', text: 'The problem' },
      {
        kind: 'p',
        text: "Plant care advice is usually either generic or slow. A search result can describe powdery mildew, but it does not look at the leaf in front of you, account for the weather where the plant actually lives, or tell you what to do this week. The design goal was a tool that takes a real photo and returns something specific enough to act on — and an answer that is still there after the tab closes.",
      },
      {
        kind: 'p',
        text: "That shaped three requirements from the start: the diagnosis had to be structured rather than free text, it had to use the growing location as context, and the result had to be revisitable and printable so it could leave the screen.",
      },
      { kind: 'h2', id: 'what-i-built', text: 'What I built' },
      {
        kind: 'ul',
        items: [
          "**Analysis pipeline.** `/analyze` collects the image, crop, location and notes, then posts to `/api/analyze`. The route validates the image payload (about a 10 MB cap), sends it to Gemini with a constrained JSON schema using `gemini-3.5-flash` by default (`GEMINI_MODEL` can override it), strips accidental markdown fences and checks required fields before storing anything. Errors map to explicit 400, 413, 503 or 500 responses instead of a blank failure.",
          "**Location-aware context.** When OpenWeatherMap is configured, the server geocodes the location and adds temperature, humidity, conditions, wind speed and pressure to the prompt. If the weather call fails, the analysis still runs with weather marked as not available — the third-party lookup fails soft.",
          "**History and reports.** Each analysis is persisted to PostgreSQL through Drizzle. The `plant_analyses` table keeps the user context, image string and JSON result. `/history` lists and searches past analyses, `/results/[id]` renders the full report, print styles make it saveable as a clean PDF, and `DELETE /api/history/[id]` removes an entry.",
          "**Weekly reminders.** `/api/reminder` stores a subscription idempotently in the `reminders` table. A Vercel Cron job (Mondays, 09:00 UTC) calls `/api/send-reminders`, which requires `Authorization: Bearer <CRON_SECRET>` and sends email through Resend. `/api/health` pings the database so the connection can be checked without opening the UI.",
          "**Seven languages.** The interface ships in English, Hindi, Bengali, Tamil, Telugu, Marathi and Gujarati. The language choice persists in localStorage with a first-visit popup and a navbar switcher. Voice dictation and geolocation helpers are progressive enhancements — the form still works without them.",
        ],
      },
      { kind: 'h2', id: 'decisions', text: 'Pieces worth calling out' },
      {
        kind: 'p',
        text: "The most useful engineering in CropCareAI is not the model call; it is what surrounds it. AI responses are messy in predictable ways, so the server treats Gemini as an external dependency that needs boundaries.",
      },
      {
        kind: 'ul',
        items: [
          "**The model key stays on the server.** Gemini is only called from a Next.js route. The browser never sees the API key, and every response is parsed and checked before it reaches the UI or the database.",
          "**The expensive request is bounded.** Image size is checked before the Gemini call, the analyze function declares a 60-second maximum duration, and failures map to specific statuses. The database record caps stored image data at 5,000,000 characters so one large upload cannot grow history without limit.",
          "**History stores what a report needs and lets it be deleted.** Rows keep the context and structured result needed to re-render a report, and the delete route removes them on request.",
        ],
      },
      { kind: 'h2', id: 'shipping', text: 'Shipping it' },
      {
        kind: 'p',
        text: "Production deploys run through a GitHub Actions workflow. Pushes to `main` run `tsc --noEmit` and ESLint, build the app, then deploy the prebuilt output to Vercel; pull requests run the checks without deploying. Hosting, database and cron all sit on managed services, so the live app does not depend on a machine staying awake.",
      },
      {
        kind: 'callout',
        tone: 'warn',
        title: 'What is not there yet',
        text: "CropCareAI's CI runs typecheck and lint, not an automated test suite — the 103 automated tests across my portfolio live in FocusHero (54) and Len-Den (49). The product also depends on external services for its core diagnosis (Gemini) and optional layers (OpenWeatherMap, Resend); without keys, those paths fail in controlled ways rather than silently.",
      },
      { kind: 'h2', id: 'takeaways', text: 'What I took from it' },
      {
        kind: 'p',
        text: "CropCareAI taught me to treat AI as an unreliable dependency inside a normal backend: validate the input, validate the output, and make every failure explainable. It also showed me how much product quality lives outside the model call — the print stylesheet, the empty states, the error messages, the reminder that arrives on Monday morning. The stack is Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, PostgreSQL with Drizzle ORM, and Vercel for hosting and cron.",
      },
    ],
  },
  {
    slug: 'focushero',
    index: '02',
    title: 'FocusHero',
    meta: 'PRODUCTIVITY · PWA + ANDROID',
    status: 'Live + signed APK',
    tagline: 'A year of focus, one square at a time.',
    description:
      'A calm, local-first time and habit tracker that turns daily consistency into a year-long heatmap — on the web and as a signed Android app.',
    cardSummary:
      'A local-first yearly time and habit tracker with per-activity targets, a Monday-first heatmap and a signed Android build.',
    cardProblem:
      'Streak apps stop at streaks and flatten every habit onto one scale, so a twenty-minute habit looks empty beside a three-hour one.',
    cardBuilt:
      'Per-activity year heatmaps, timers, effective-dated targets, streaks, insights, JSON/CSV backup and a signed Capacitor Android app.',
    role: 'Solo',
    visual: 'focushero',
    stack: ['React 18', 'Vite', 'TypeScript', 'Capacitor 8', 'PWA', 'Vitest', 'Vercel'],
    links: [
      { label: 'Visit live site', href: LIVE_LINKS.focushero, kind: 'live', primary: true },
      { label: 'Download APK', href: LIVE_LINKS.focusheroApk, kind: 'apk' },
      { label: 'Source', href: LIVE_LINKS.focusheroRepo, kind: 'source' },
    ],
    facts: [
      { label: 'Role', value: 'Solo' },
      { label: 'Tests', value: '54 · 6 suites' },
      { label: 'Release', value: 'v1.0.0 · 4.2 MB' },
      { label: 'Platforms', value: 'Web/PWA + Android' },
      { label: 'Status', value: 'Live + APK' },
    ],
    cardFacts: [
      { value: '54', label: 'Vitest tests' },
      { value: '25·50·75', label: 'level thresholds %' },
      { value: '4.2 MB', label: 'signed APK' },
    ],
    relatedNotes: ['what-it-actually-takes-to-ship-a-signed-apk'],
    blocks: [
      { kind: 'h2', id: 'overview', text: 'Overview' },
      {
        kind: 'p',
        text: "FocusHero is a local-first yearly time and habit tracker. Every activity gets its own Monday-first heatmap for a chosen year, and each square's intensity is calculated against that activity's own daily target — so 30 minutes of running and three hours of coding can each fill a square on their own terms. It runs as a web app/PWA and as a signed Android APK built with Capacitor 8.",
      },
      {
        kind: 'p',
        text: "I designed, built, tested and shipped it solo: React 18 and Vite in the browser, pure domain logic in `src/lib`, a versioned store over localStorage, and a thin native shell for Android.",
      },
      { kind: 'h2', id: 'problem', text: 'The problem' },
      {
        kind: 'p',
        text: "Most habit trackers stop at streaks. They do not show what a whole year actually looked like, and their heatmaps often compare every activity on one global scale, which makes a 20-minute habit look empty next to a three-hour one. The design goal was a year view that stays honest about consistency while respecting each activity's own target.",
      },
      {
        kind: 'p',
        text: "The second constraint was ownership: the tracker should work without an account, a backend or a sync server. That decision shaped the storage layer, the backup format and the Android persistence model.",
      },
      { kind: 'h2', id: 'heatmap', text: 'How the heatmap works' },
      {
        kind: 'p',
        text: "The rule is simple enough to explain in one sentence: `completionLevel(loggedSeconds, targetMinutes)` returns a level from 0 to 4 based on how much of that day's target was logged. Anything above 0% and below 25% is level 1, 25–49% is level 2, 50–74% is level 3, and 75% or more is level 4. A targetless activity shows level 1 for any positive time; zero shows level 0. The visual level caps at 4 when someone overshoots, while the real percentage keeps counting.",
      },
      {
        kind: 'callout',
        tone: 'note',
        title: 'Try the logic',
        text: "This is a browser recreation of `completionLevel` from `src/lib/heatmap.ts`. Move the sliders to see how a different daily target changes the same logged time.",
      },
      { kind: 'demo', demo: 'focus' },
      {
        kind: 'ul',
        items: [
          "**Targets have history.** `targetForDate` picks the latest target whose effective date is on or before the day being rendered, so changing a target today does not repaint months that are already behind you.",
          "**The calendar is Monday-first.** `buildYearGrid` handles leap years and pads the first and last weeks so every column lines up across the year.",
          "**Stats sit on pure functions.** Date keys, timezone/DST handling, timer splits and streaks are tested separately from React.",
        ],
      },
      { kind: 'h2', id: 'features', text: "What's in the app" },
      {
        kind: 'ul',
        items: [
          "Activities with daily targets, a timer with pause/resume, manual time entry, and effective-dated target history.",
          "Daily reviews, evening reminders, optional count tracking with an emoji picker, streaks, an Insights tab, and JSON/CSV backup.",
          "A read-only year view for past dates, with edits made from a day sheet; one active timer at a time; archive, restore and delete for activities.",
        ],
      },
      { kind: 'h2', id: 'local-first', text: 'Local-first, on two platforms' },
      {
        kind: 'p',
        text: "The web build stores data in localStorage under `focushero.data.v1`. On Android, Capacitor's WebView can delay flushing localStorage to disk, so every commit is also mirrored through the Filesystem plugin to `focushero-data.json` in the app's data directory. On launch, FocusHero reads both snapshots and keeps the newer one. There is no account and no cloud sync, so backups are the escape hatch: JSON export opens the Android share sheet, imports go through the system document picker, and the import preview merges without duplicating records.",
      },
      {
        kind: 'p',
        text: "Evening reminders are native on Android through `@capacitor/local-notifications`: the app schedules the next 60 evenings, skips dates already reviewed, and refreshes the window whenever it opens. Exact alarms and OEM battery management can delay notifications, so the Settings screen states that. On the web, notifications only work while the page is open, where the in-app evening banner is the reliable path.",
      },
      { kind: 'h2', id: 'android', text: 'Shipping the Android build' },
      {
        kind: 'p',
        text: "The release is a signed Capacitor APK: v1.0.0, 4.2 MB, package `com.focushero.app`, minimum Android 7.0 (API 24). Release signing reads a gitignored `android/keystore.properties` and keystore; no secrets are committed. The APK is self-signed, which makes it suitable for direct installation rather than Play Store distribution until a Play signing setup exists. The signature was verified with `apksigner`, and the release build was installed and launched on an Android emulator.",
      },
      { kind: 'h2', id: 'testing', text: 'Testing and limits' },
      {
        kind: 'p',
        text: "There are 54 Vitest tests across six suites: backup (7), date (6), heatmap (8), stats (10), timer (4) and store (19). The repository also includes browser functional checks and Android emulator checks for persistence, timer recovery after process death and notification scheduling. The limits are written down rather than hidden: local-only data with no account recovery, one active timer, a read-only past year view, reminder timing that varies by manufacturer, and no sync between devices.",
      },
      {
        kind: 'callout',
        tone: 'warn',
        title: 'Not verified',
        text: "Physical phones, every Android OEM's battery and notification behaviour, and screen-reader use with hardware assistive tech were not tested. Reminder scheduling was verified on an emulator.",
      },
      { kind: 'h2', id: 'takeaways', text: 'What I took from it' },
      {
        kind: 'p',
        text: "FocusHero is where I learned to keep domain logic pure and boring: most of the product's tricky behaviour is date arithmetic, threshold rules and merge precedence, all testable without a browser. The Android wrapper adds the part that is easy to underestimate — making sure data survives a process kill and that reminders fail politely.",
      },
    ],
  },
  {
    slug: 'len-den',
    index: '03',
    title: 'Len-Den',
    meta: 'FINTECH · ANDROID · OFFLINE',
    status: 'Signed APK · v1.2.0',
    tagline: 'Your money, your device. Nobody else’s business.',
    description:
      'An offline-first personal money ledger for loans, repayments and group expenses — with deterministic UPI receipt parsing and zero accounts, ads or cloud sync.',
    cardSummary:
      'An offline-first ledger for loans, repayments and group expenses, with integer-paise math and a deterministic UPI receipt parser.',
    cardProblem:
      'Splitting a dinner or tracking a small loan should not require a sign-up, a bank connection or a cloud account.',
    cardBuilt:
      'An integer-paise ledger, exact group splits, a deterministic UPI receipt parser, on-device SQLite, JSON backup and a signed Expo APK.',
    role: 'Solo',
    visual: 'lenden',
    stack: [
      'React Native',
      'Expo SDK 58',
      'TypeScript',
      'expo-sqlite',
      'Zod',
      'Jest',
      'EAS Build',
    ],
    links: [
      { label: 'Download APK', href: LIVE_LINKS.lendenApk, kind: 'apk', primary: true },
      { label: 'Source', href: LIVE_LINKS.lendenRepo, kind: 'source' },
    ],
    facts: [
      { label: 'Role', value: 'Solo' },
      { label: 'Tests', value: '49 · 3 suites' },
      { label: 'Release', value: 'v1.2.0 · 112 MB' },
      { label: 'Storage', value: 'SQLite on-device' },
      { label: 'Status', value: 'APK on GitHub Releases' },
    ],
    cardFacts: [
      { value: '49', label: 'Jest tests' },
      { value: '33', label: 'parser tests' },
      { value: '0', label: 'cloud accounts' },
    ],
    relatedNotes: [
      'why-len-den-parses-upi-receipts-with-regex',
      'integer-paise-group-splits-and-the-remainder-problem',
    ],
    blocks: [
      { kind: 'h2', id: 'overview', text: 'Overview' },
      {
        kind: 'p',
        text: "Len-Den is an offline-first Android app for keeping a private ledger of who owes whom. It records loans, repayments, borrowings and group expenses, calculates balances in whole paise, and can read a UPI payment receipt from pasted text to pre-fill a transaction. There is no account, no server, no bank connection, no ads and no analytics: records live in an on-device SQLite database named `udhaar.db`.",
      },
      {
        kind: 'p',
        text: "It is built with Expo SDK 58, React Native 0.88, Expo Router typed routes and strict TypeScript. Version 1.2.0 (versionCode 4, package `com.udhaar.ledger`) ships as a signed universal APK attached to GitHub Releases.",
      },
      { kind: 'h2', id: 'problem', text: 'The problem' },
      {
        kind: 'p',
        text: "Splitting a dinner or tracking a small loan should not require a sign-up, a bank integration or a cloud account. The design goals were narrower: work with no network, never lose track of a rupee to floating-point rounding, handle partial settlements and overpayments correctly, and make UPI receipt import deterministic and reviewable.",
      },
      {
        kind: 'p',
        text: "Those goals pointed to an Android app backed by SQLite with pure domain logic for money math and parsing. Privacy is a property of the architecture, not a settings toggle.",
      },
      { kind: 'h2', id: 'what-i-built', text: 'What I built' },
      {
        kind: 'ul',
        items: [
          "**Private ledger.** Friends with nicknames, phone, notes and archive; transactions typed as lent, received, borrowed or repaid; partial settlements and overpayment sign reversal; group expenses paid by me or a friend with equal or custom splits.",
          "**Integer-paise accounting.** Every amount is stored as an integer number of paise and validated by `assertPaise`. Equal splits use floor division and give the remaining paise to the earliest participants, so shares always add back up to the total.",
          "**Deterministic UPI receipt import.** `parseUpiReceipt` extracts amount, direction, source app, counterparty, UPI ID, reference ID and date from pasted receipt text using explicit patterns. Missing fields come back as warnings and every field stays editable before saving.",
          "**Matching and duplicates.** `matchCounterparty` scores receipt names and UPI IDs against non-archived friends. `findDuplicateTransaction` treats a reference ID as authoritative, or otherwise matches amount, friend, direction and day.",
          "**History, reports and backup.** Filterable history, per-friend balances, CSV export, versioned Zod-validated JSON backup and restore, and a confirmed local erase. The five-tab app covers Home, Friends, History, Reports and Settings.",
        ],
      },
      { kind: 'h2', id: 'receipt-parser', text: 'How receipt parsing works' },
      {
        kind: 'p',
        text: "The parser lives in a 265-line pure module with 33 Jest tests. It reads patterns anyone can point to: `₹`, `Rs.` or `INR` for amount; verbs such as paid, sent, received or credited for direction; app names for source; and labelled or contextual names for the counterparty. Dates cover `19 Oct 2026`, `Oct 19, 2026`, day-first numeric forms and ISO dates. Nothing leaves the phone — the parser is a set of pure functions.",
      },
      {
        kind: 'p',
        text: "Just as important is what it does not do. Len-Den's share intent can receive text, images or PDFs, but this parser processes receipt text only — no OCR, no AI, no screenshot understanding. If a receipt arrives as an image, the text has to be pasted instead. The app also never treats parsed values as verified: the review screen shows warnings for missing fields and lets the user correct everything before saving.",
      },
      {
        kind: 'callout',
        tone: 'note',
        title: 'Try the parser',
        text: "This is a browser recreation of the pure functions in Len-Den's `src/lib/upi.ts`. It runs locally on this page and sends nothing anywhere.",
      },
      { kind: 'demo', demo: 'upi' },
      {
        kind: 'p',
        text: "One subtle piece is duplicate detection. `buildDescription` appends `· UPI ref <id>` to the transaction note so a later import can find the same reference inside existing descriptions. Without a reference, the fallback is deliberately narrow: it only warns when amount, friend, direction and day all match.",
      },
      { kind: 'h2', id: 'money-math', text: 'Money math that reconciles' },
      {
        kind: 'p',
        text: "Accounting uses signed integer paise deltas from my perspective. Lending money or recording a repayment adds to what I am owed; receiving money or borrowing reduces it. A repayment larger than the outstanding balance naturally flips the sign — an overpayment becomes a balance in the other direction.",
      },
      {
        kind: 'p',
        text: "Equal splits divide the total in paise with floor division and hand out the remainder one paise at a time to the earliest participants. ₹2,000 across three people becomes 66,667, 66,667 and 66,666 paise; one paise across three becomes 1, 0 and 0. Custom shares must sum exactly to the total. Group expenses only record my side of the ledger: if I paid, each friend's share becomes a receivable; if a friend paid, only my share becomes a payable to them. No float ever touches the ledger.",
      },
      { kind: 'h2', id: 'storage-privacy', text: 'Storage, privacy and limits' },
      {
        kind: 'p',
        text: "Everything is stored in SQLite on the device at schema `user_version` 2, with tables for friends, transactions, group expenses and expense shares. There are no network calls, accounts, analytics or bank integrations. The app does not claim database encryption, and JSON backups are not encrypted either — they are written wherever the user chooses in the system file picker. Uninstalling the app or clearing its storage deletes the database, so Settings points to JSON backup first.",
      },
      {
        kind: 'p',
        text: "The repository has 49 Jest tests: 33 for UPI parsing, 10 for the database layer and 6 for accounting. It runs typecheck and lint, and the Android JS bundle is verified with `expo export`. There is no automated UI test suite for Len-Den, and parsing is limited to the formats the parser knows — unusual receipts produce warnings rather than guesses.",
      },
      { kind: 'h2', id: 'takeaways', text: 'What I took from it' },
      {
        kind: 'p',
        text: "Len-Den pushed me to make money rules explicit. Once amounts are integers, splits have a defined remainder order, and duplicates have a stated precedence, the UI becomes much easier to trust. The same idea shaped the receipt parser: a smaller deterministic system with visible warnings beat a smarter one that could not explain itself offline.",
      },
    ],
  },
];

export function getCaseStudy(slug: string | undefined): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}

export function getAdjacentStudies(slug: CaseStudySlug) {
  const index = CASE_STUDIES.findIndex((study) => study.slug === slug);
  const previous = CASE_STUDIES[(index - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];
  return { previous, next };
}
