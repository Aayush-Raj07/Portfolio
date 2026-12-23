import type { Block, CaseStudySlug } from './projects';

export type NoteAccent = 'teal' | 'mint' | 'lime';

export type Note = {
  slug: string;
  index: string;
  title: string;
  summary: string;
  topic: string;
  accent: NoteAccent;
  projectSlug: CaseStudySlug;
  relatedNoteSlugs: string[];
  blocks: Block[];
};

export const NOTES: Note[] = [
  {
    slug: 'why-len-den-parses-upi-receipts-with-regex',
    index: '01',
    title: 'Why Len-Den parses UPI receipts with regex, not OCR',
    summary:
      'A receipt parser that runs offline, explains every field and fails with warnings — and why that was the right scope for Len-Den.',
    topic: 'Len-Den · Parsing',
    accent: 'teal',
    projectSlug: 'len-den',
    relatedNoteSlugs: ['integer-paise-group-splits-and-the-remainder-problem'],
    blocks: [
      {
        kind: 'p',
        text: "When someone pastes a UPI payment receipt into Len-Den, the app fills in as much of the transaction form as it can: amount, direction, counterparty, UPI ID, reference ID and date. There is no OCR model in the APK, no API call, and no attempt to understand a screenshot. The parser is a pure TypeScript module built from regular expressions.",
      },
      { kind: 'h2', id: 'what-the-parser-does', text: 'What the parser actually does' },
      {
        kind: 'p',
        text: '`parseUpiReceipt` is a short orchestration over seven small functions. Each one looks for a specific kind of evidence in the text:',
      },
      {
        kind: 'ul',
        items: [
          '**Amount.** `parseAmountPaise` looks for `₹`, `Rs.` or `INR` followed by a number, strips commas and rounds to integer paise. Zero or unreadable amounts return `null`.',
          '**Direction.** `parseDirection` treats received, credited or refund wording as incoming, and paid, sent, debited, withdrawn or transferred wording as outgoing. Ambiguous text returns `null` instead of guessing.',
          '**Source and handles.** `parseSource` recognises Google Pay, PhonePe, Paytm, FamApp and BHIM. `parseUpiId` extracts a `name@bank` handle. `parseReferenceId` reads labelled UPI ref, transaction, UTR, RRN, reference or transaction-ID patterns.',
          '**Date and counterparty.** `parseReceiptDate` handles `19 Oct 2026`, `Oct 19, 2026`, day-first numeric dates and ISO dates. `parseCounterparty` reads labels such as `To:` and `From:`, phrases like `paid to` or `received from`, and falls back to a standalone capitalised name line.',
        ],
      },
      {
        kind: 'p',
        text: "The result is a plain object plus a `warnings` array listing whichever of amount, direction, counterparty, date or reference could not be read. Those warnings drive the review screen — the user sees exactly which fields need attention and edits any of them before saving.",
      },
      { kind: 'h2', id: 'why-not-ocr', text: 'Why not OCR?' },
      {
        kind: 'p',
        text: "An on-device OCR model or a cloud vision API would let someone share a screenshot instead of text. It would also add real cost to an app whose main promise is that nothing leaves the phone. A cloud call breaks the privacy claim outright. An on-device model adds weight to an APK that is already 112 MB, brings platform-specific setup and, most importantly for a ledger, makes extraction less predictable: the same image can come back with slightly different guesses.",
      },
      {
        kind: 'p',
        text: "There is also a quieter point. OCR only converts pixels into text; the hard part of a receipt is still deciding which line is the amount, which name is the counterparty and whether the payment was sent or received. Len-Den's regex parser is that second layer. Screenshots would only change its input.",
      },
      { kind: 'h2', id: 'determinism', text: 'Determinism is a feature in money software' },
      {
        kind: 'p',
        text: "Every parsing rule in Len-Den is explicit and testable. The module has 33 Jest tests covering amounts, direction, source detection, UPI IDs, references, four date shapes, counterparty extraction, friend matching, duplicate checks and complete sample receipts. The same text always produces the same fields. When a receipt format changes, a test can describe the new case and the fix stays local.",
      },
      {
        kind: 'p',
        text: "The code comments state the contract plainly: extracted values are never treated as verified, and callers must let the user review. That is why `parseUpiReceipt` does not quietly fill gaps. If there is no reference ID, the result says so. If direction is unclear, it stays empty rather than defaulting inside the parser. The review screen applies a convenient starting type later — incoming suggests received, otherwise lent — but the user can still change it.",
      },
      { kind: 'h2', id: 'matching-a-friend', text: 'Matching a name to a friend' },
      {
        kind: 'p',
        text: "Parsing is only half the job. `matchCounterparty` normalises the extracted name and UPI ID and compares them with non-archived friends: exact name or nickname matches first, then first-name matches of at least three characters, then substring and UPI local-part matches. It returns ranked candidates; it does not silently merge a receipt into a friend's ledger.",
      },
      {
        kind: 'p',
        text: "Duplicate detection is equally cautious. A reference ID is authoritative: the app stores it in the transaction description as `· UPI ref <id>` and looks for it later. Without a reference, a duplicate is flagged only when amount, friend, direction and day all match. That catches the common double-paste while avoiding false alarms when someone genuinely lends the same amount twice.",
      },
      { kind: 'h2', id: 'trade-off', text: 'The trade-off, stated plainly' },
      {
        kind: 'p',
        text: "Regex is brittle against formats it has never seen. Len-Den's answer is not to pretend otherwise. Unusual receipts produce warnings instead of confident nonsense, and the share intent's support for images and PDFs is not sold as image understanding — the parser reads text only. There is room for a future OCR layer to feed recognised text into this same pure parser while keeping the warnings and review flow intact. That layer does not exist today.",
      },
      {
        kind: 'p',
        text: "For a privacy-first Android ledger, deterministic text parsing is the right size of solution: small, offline, explainable and covered by tests. The warnings are the feature.",
      },
    ],
  },
  {
    slug: 'integer-paise-group-splits-and-the-remainder-problem',
    index: '02',
    title: 'Integer paise, group splits, and the remainder problem',
    summary:
      'Why Len-Den never stores rupees as decimals, how equal splits stay exact, and why the spare paise go to the earliest participants.',
    topic: 'Len-Den · Money math',
    accent: 'mint',
    projectSlug: 'len-den',
    relatedNoteSlugs: ['why-len-den-parses-upi-receipts-with-regex'],
    blocks: [
      {
        kind: 'p',
        text: "₹2,000 split three ways is not ₹666.66… in Len-Den. It is 66,667, 66,667 and 66,666 paise, assigned in that order, every time. Keeping money as whole paise and making the remainder rule explicit removed an entire category of bugs from the ledger.",
      },
      { kind: 'h2', id: 'integers-not-decimals', text: 'Why integers, not decimals' },
      {
        kind: 'p',
        text: "Binary floating-point cannot represent most decimal fractions exactly. The classic `0.1 + 0.2` is `0.30000000000000004`; repeat that across splits, partial repayments and running balances and tiny errors become visible rounding drift. JavaScript numbers represent integers exactly up to 2^53 − 1, which is more than enough room for personal paise amounts.",
      },
      {
        kind: 'p',
        text: "Len-Den enforces the rule at the boundary. `assertPaise` throws unless a value is a safe integer greater than or equal to zero. `transactionDelta` rejects zero and decimals. The UPI parser converts a rupee match with `Math.round(rupees * 100)` and returns `null` if the result is not a safe integer. No screen or helper hands a rupee decimal to the ledger.",
      },
      {
        kind: 'code',
        caption: 'Whole paise at every entry point.',
        code: "assertPaise(250_00)            // ok\nassertPaise(12.5)              // throws\nparseAmountPaise('Rs. 250.00') // 25000",
      },
      { kind: 'h2', id: 'signed-deltas', text: 'One signed number per friend' },
      {
        kind: 'p',
        text: "Every transaction becomes a `delta_paise` from my perspective. `transactionDelta` maps the four entry types: lent and repaid are positive, received and borrowed are negative. A positive balance means the friend owes me; a negative balance means I owe the friend. A balance is just the sum of those deltas for that friend.",
      },
      {
        kind: 'p',
        text: "The sign rule handles overpayments without a special case. If I borrowed ₹300, the ledger records −30,000 paise. If I repay ₹400, that adds +40,000, leaving +10,000 — the friend now owes me ₹100. `summarizeBalances` totals receivables, payables, the net position and the count of unsettled friends.",
      },
      { kind: 'h2', id: 'remainder-problem', text: 'The remainder problem' },
      {
        kind: 'p',
        text: "Equal shares are where round numbers stop dividing evenly. If ₹2,000 is split across three people and each share is rounded to the nearest paise, you get 66,667 three times — ₹2,000.01, one paise more than exists. Round down instead and the total is ₹1,999.98. Either way, the group expense no longer reconciles with the money that actually left someone's account.",
      },
      {
        kind: 'p',
        text: '`equalShares` solves this by dividing in integers and distributing the remainder deterministically. The base share is floor division; the number of spare paise is the remainder; the first participants in the list get one extra paise each:',
      },
      {
        kind: 'code',
        caption: 'From Len-Den src/lib/accounting.ts',
        code: 'const base = Math.floor(totalPaise / participants.length);\nconst remainder = totalPaise % participants.length;\nreturn participants.map((_, index) => base + (index < remainder ? 1 : 0));',
      },
      {
        kind: 'p',
        text: 'For ₹2,000 across three participants, `base` is 66,666 and the remainder is 2, so the result is `[66_667, 66_667, 66_666]`. For a single paise across three people it is `[1, 0, 0]`. The shares always sum exactly to the total — no exceptions, no fractional paise, no database check left to catch a mismatch.',
      },
      {
        kind: 'p',
        text: "Giving the spare paise to the earliest participants is a choice, not a mathematical necessity. It is stable: the same participant order and total always produce the same result, so tests can pin the exact outcome and a rerun cannot shuffle who owes what by one paise.",
      },
      { kind: 'h2', id: 'custom-shares', text: 'Custom shares and group expenses' },
      {
        kind: 'p',
        text: "`validateCustomShares` covers uneven splits: every share must be a non-negative safe integer, there must be at least one, and the shares must add up exactly to the total. A split of `[40, 59]` against 100 paise is rejected rather than silently adjusted.",
      },
      {
        kind: 'p',
        text: "Group expenses then translate those shares into ledger entries that record only my side of the story. `expenseLedgerEntries` takes the payer and the participant shares: if I paid, each non-self participant's share becomes a positive delta on their ledger; if another friend paid, only my own share becomes a negative delta owed to that friend. Other participants' debts to each other are not mine to track. The tests check both directions: a ₹2,000 expense I paid across three people produces entries for two friends, while the same expense paid by one friend produces a single −40,000 paise entry when shares are ₹400 each.",
      },
      { kind: 'h2', id: 'what-it-buys', text: 'What it buys, and what it does not do' },
      {
        kind: 'p',
        text: "Account balances are sums over integers; equality comparisons are exact; there is no decimal rounding anywhere in the ledger. The accounting module is 83 lines and sits beside the database and parser suites in a 49-test Jest run.",
      },
      {
        kind: 'p',
        text: "The limits are worth naming too. Len-Den is a personal ledger, not an accounting package: it does not model interest, currency conversion or expenses where several people chip in unequal amounts beyond custom shares. Within that scope, integer paise plus an explicit remainder rule is enough to make every split explainable — and it means the numbers on screen are the numbers in storage.",
      },
    ],
  },
  {
    slug: 'what-it-actually-takes-to-ship-a-signed-apk',
    index: '03',
    title: 'What it actually takes to ship a signed APK',
    summary:
      'Two release paths — Capacitor for FocusHero, EAS for Len-Den — and the unglamorous details that decide whether an APK installs, updates and keeps its data.',
    topic: 'Android · Release engineering',
    accent: 'lime',
    projectSlug: 'focushero',
    relatedNoteSlugs: [],
    blocks: [
      {
        kind: 'p',
        text: "Two of my apps end in a downloadable `.apk`: FocusHero, a React and Vite app wrapped with Capacitor, and Len-Den, a React Native app built with Expo and EAS. Both are signed and installable. Neither is on the Play Store, and that difference matters for what “shipped” means.",
      },
      { kind: 'h2', id: 'two-pipelines', text: 'Two stacks, two pipelines' },
      {
        kind: 'p',
        text: "FocusHero is React 18, Vite and TypeScript in the browser, wrapped with Capacitor 8. `npx cap sync android` copies the built web bundle into the Android project, then Gradle builds the APK. The release build reads signing details from `android/keystore.properties` and a keystore under `android/keystore/`; both are gitignored. The finished release APK is copied to the project root as `FocusHero.apk`: version 1.0.0, 4.2 MB, package `com.focushero.app`, minimum Android 7.0 (API 24).",
      },
      {
        kind: 'p',
        text: "Len-Den goes a different route. It is React Native with Expo SDK 58 and Expo Router. EAS Build's preview and production profiles output APK artifacts rather than Android App Bundles, and the signed universal APK is attached to GitHub Releases as `LenDen.apk`: version 1.2.0, versionCode 4, 112 MB with all Android ABIs. It lives in Releases because it exceeds GitHub's 100 MB repository file limit.",
      },
      { kind: 'h2', id: 'signing', text: 'Signing is not a formality' },
      {
        kind: 'p',
        text: "Android only installs an update if the new APK is signed with the same key as the installed one. FocusHero's README says this directly: if an older release build was signed with a different certificate, it has to be uninstalled first, and uninstalling clears local data. Losing a release keystore means never being able to update installed copies again. The keystore, `keystore.properties` and EAS credentials stay out of git.",
      },
      {
        kind: 'p',
        text: "Verification is its own step. `apksigner verify --verbose --print-certs FocusHero.apk` checks the signature, and the README records the APK's SHA-256 checksum. Both builds are self-signed, which is fine for direct installation but not for Play Store distribution until a Play signing setup exists. Calling them “signed” without that caveat would be misleading.",
      },
      { kind: 'h2', id: 'webview-persistence', text: 'The WebView problem nobody warns you about' },
      {
        kind: 'p',
        text: "FocusHero's web build persists to localStorage under `focushero.data.v1`. In a Capacitor WebView, localStorage can sit in memory for seconds before Android flushes it to disk. If the process is killed in that window, recent entries vanish. A browser user closing a tab rarely notices; a phone user swiping the app away might.",
      },
      {
        kind: 'p',
        text: "The fix is a native mirror. `mirrorNativeSnapshot` writes every commit to `focushero-data.json` inside the app's data directory through the Filesystem plugin, wrapped in an envelope with the schema version and a `savedAt` timestamp. Writes are serialised through a promise chain so fast updates cannot interleave. On launch, `readNativeSnapshot` validates the envelope and the data shape, and the store compares `savedAt` with the localStorage copy, keeping whichever is newer. A corrupt or missing file returns `null` instead of crashing startup.",
      },
      {
        kind: 'p',
        text: "That is also why “it worked in the browser” is not a release test. The emulator check force-stopped the app 400 ms after a save and confirmed the imported and newly created data survived.",
      },
      { kind: 'h2', id: 'notifications', text: 'Notifications are a platform negotiation' },
      {
        kind: 'p',
        text: "Evening reminders on Android use `@capacitor/local-notifications`. The app schedules one-shot notifications for the next 60 evenings and skips dates that are already reviewed; each time it opens, the window is refreshed. Android can delay exact alarms when permission is denied, and some OEM battery managers restrict background work, so FocusHero falls back to inexact scheduling and says so in Settings. The reminder behaviour was verified on an emulator, not on every physical device. On the web, notifications only work while the page is open, so the in-app evening banner is the dependable path.",
      },
      { kind: 'h2', id: 'size-and-data', text: 'Size and data expectations' },
      {
        kind: 'p',
        text: "A 4.2 MB Capacitor APK and a 112 MB universal React Native APK are very different downloads. FocusHero's data is local only and exports as JSON or CSV; on Android, export writes to the app cache and opens the system share sheet. Len-Den exports CSV and a versioned, Zod-validated JSON backup through the system file picker. Neither app has accounts or cloud recovery. Uninstalling or clearing storage deletes the data, and Len-Den's database and backups are not encrypted. Those limits belong in the install instructions, not in a footer.",
      },
      { kind: 'h2', id: 'release-checklist', text: 'A short release checklist' },
      {
        kind: 'ol',
        items: [
          '**Bump versions.** Update `versionName`/`versionCode` in the Android config or Expo app config before building.',
          '**Run the checks.** FocusHero: 54 Vitest tests, typecheck, Vite build. Len-Den: 49 Jest tests, typecheck, lint, `expo export --platform android`.',
          '**Build a signed release.** `./gradlew assembleRelease` for FocusHero; `eas build --platform android --profile preview` for Len-Den.',
          '**Verify and smoke-test.** Check the signature, install cleanly, launch, create data, kill and reopen the app, and test backup export and import.',
          '**Publish the artifact.** Attach the APK to a release, state the version and package name, and record the checksum and size.',
        ],
      },
      { kind: 'h2', id: 'what-shipped-means', text: "What 'shipped' means here" },
      {
        kind: 'p',
        text: "These are direct-install APKs, not store listings. That keeps them honest: no store review has vetted them, there is no automatic update channel, and physical-device coverage is partial. It also means the release build itself is the product — not the debug build, not the browser preview. A signed APK is where the app meets real Android behaviour: storage flushes, battery managers and all.",
      },
    ],
  },
];

export function getNote(slug: string | undefined): Note | undefined {
  return NOTES.find((note) => note.slug === slug);
}

export function noteReadingMinutes(note: Note): number {
  const words = note.blocks
    .map((block) => {
      if (block.kind === 'h2' || block.kind === 'p') return block.text;
      if (block.kind === 'h3') return block.text;
      if (block.kind === 'ul' || block.kind === 'ol') return block.items.join(' ');
      if (block.kind === 'callout') return block.text;
      if (block.kind === 'code') return '';
      return '';
    })
    .join(' ')
    .replace(/[`*]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 210));
}

export function noteTableOfContents(note: Note) {
  return note.blocks
    .filter((block): block is Extract<Block, { kind: 'h2' }> => block.kind === 'h2')
    .map((block) => ({ id: block.id, text: block.text }));
}
