/**
 * Browser copy of the pure UPI receipt utilities from Len-Den
 * (src/lib/upi.ts, MIT). No network, no side effects, no storage.
 * Extracted values are never treated as verified: the UI must let the user review.
 */

export type ReceiptDirection = 'outgoing' | 'incoming';

export type UpiReceipt = {
  amountPaise: number | null;
  counterparty: string | null;
  upiId: string | null;
  referenceId: string | null;
  occurredDate: string | null; // YYYY-MM-DD
  direction: ReceiptDirection | null;
  source: string | null; // Google Pay / PhonePe / Paytm / …
  warnings: string[]; // fields that could not be read reliably
};

export type DemoFriend = {
  id: string;
  name: string;
  nickname?: string | null;
  archived?: number;
};

export type DemoLedgerTransaction = {
  id: string;
  friend_id: string;
  description: string;
  amount_paise: number;
  delta_paise: number;
  occurred_at: string;
};

const MONTHS: Record<string, string> = {
  jan: '01', feb: '02', mar: '03', apr: '04', may: '05', jun: '06',
  jul: '07', aug: '08', sep: '09', oct: '10', nov: '11', dec: '12',
};

const pad = (value: string) => value.padStart(2, '0');
const validDate = (year: string, month: string, day: string): string | null => {
  const iso = `${year}-${month}-${day}`;
  return Number.isNaN(Date.parse(`${iso}T12:00:00`)) ? null : iso;
};

/** Extract an INR amount as integer paise from receipt text. */
export function parseAmountPaise(text: string): number | null {
  const match = text.match(/(?:₹|rs\.?|inr)\s*([0-9][0-9,]*(?:\.[0-9]{1,2})?)/i);
  if (!match) return null;
  const rupees = Number(match[1].replace(/,/g, ''));
  if (!Number.isFinite(rupees) || rupees <= 0) return null;
  const paise = Math.round(rupees * 100);
  return Number.isSafeInteger(paise) ? paise : null;
}

/** Detect payment direction (money out vs money in). Wording varies per UPI app. */
export function parseDirection(text: string): ReceiptDirection | null {
  const lower = text.toLowerCase();
  if (/\b(received|credited|you have received|refund(?:ed)?)\b/.test(lower)) return 'incoming';
  if (/\b(paid|sent|debited|withdrawn|payment made|transferred)\b/.test(lower)) return 'outgoing';
  return null;
}

/** Detect which app produced the receipt, when identifiable. */
export function parseSource(text: string): string | null {
  const lower = text.toLowerCase();
  if (lower.includes('google pay') || lower.includes('gpay')) return 'Google Pay';
  if (lower.includes('phonepe')) return 'PhonePe';
  if (lower.includes('paytm')) return 'Paytm';
  if (lower.includes('famapp') || lower.includes('fam')) return 'FamApp';
  if (lower.includes('bhim')) return 'BHIM';
  return null;
}

/** Extract a UPI id (name@bank) when the receipt shows one. */
export function parseUpiId(text: string): string | null {
  return text.match(/\b[a-z0-9][\w.\-]{1,63}@[a-z0-9][\w.\-]{1,63}\b/i)?.[0] ?? null;
}

/** Extract a transaction/reference/UTR id when the receipt shows one. */
export function parseReferenceId(text: string): string | null {
  const patterns = [
    /upi\s*(?:ref(?:erence)?|txn|transaction|rrn)\s*(?:no\.?|id|#)?\s*[:#-]?\s*([a-z0-9\-]{6,})/i,
    /\b(?:utr|rrn)\s*(?:no\.?|id|#)?\s*[:#-]?\s*([a-z0-9\-]{6,})/i,
    /\breference\s*(?:no\.?|id|#)?\s*[:#-]?\s*([a-z0-9\-]{6,})/i,
    /\btransaction\s*(?:id|no\.?|number)\s*[:#-]?\s*([a-z0-9\-]{6,})/i,
  ];
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) return match[1].toUpperCase();
  }
  return null;
}

/** Extract a payment date as YYYY-MM-DD, handling common Indian formats. */
export function parseReceiptDate(text: string): string | null {
  // 19 Oct 2026  |  19 Oct 2026, 8:44 pm
  const named = text.match(/\b(\d{1,2})\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{2,4})\b/i);
  if (named) {
    const year = named[3].length === 2 ? `20${named[3]}` : named[3];
    return validDate(year, MONTHS[named[2].toLowerCase()], pad(named[1]));
  }
  // Oct 19, 2026
  const leading = text.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{1,2}),?\s+(\d{2,4})\b/i);
  if (leading) {
    const year = leading[3].length === 2 ? `20${leading[3]}` : leading[3];
    return validDate(year, MONTHS[leading[1].toLowerCase()], pad(leading[2]));
  }
  // 19/10/2026 or 19-10-26 (day first in India)
  const numeric = text.match(/\b(\d{1,2})[/\-.](\d{1,2})[/\-.](\d{2,4})\b/);
  if (numeric) {
    const year = numeric[3].length === 2 ? `20${numeric[3]}` : numeric[3];
    return validDate(year, pad(numeric[2]), pad(numeric[1]));
  }
  // 2026-10-19
  const iso = text.match(/\b(\d{4})-(\d{2})-(\d{2})\b/);
  if (iso) return validDate(iso[1], iso[2], iso[3]);
  return null;
}

const NAME_STOP_WORDS = new Set(['paid', 'sent', 'received', 'to', 'from', 'by', 'the', 'via', 'upi', 'on', 'at', 'for', 'of', 'mr', 'mrs', 'ms', 'dr']);

function cleanName(raw: string): string | null {
  let name = raw
    .split(/\n/)[0]
    .replace(/\b(?:via|on|using)\s+(?:google pay|gpay|phonepe|paytm|upi|famapp).*$/i, '')
    .replace(/@[\w.\-]+.*$/, '')
    .replace(/\b\d{6,}\b.*$/, '')
    .replace(/[.|·•-]{1,}\s*$/, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  // Drop trailing filler words like "on Google Pay", "via UPI"
  name = name.replace(/\s+(?:on|via|through)\s+.*$/i, '').trim();
  if (!name || /^\d+$/.test(name)) return null;
  const words = name.split(/\s+/);
  if (words.length > 5) name = words.slice(0, 5).join(' ');
  if (name.length > 60) name = name.slice(0, 60).trim();
  return name.length >= 2 ? name : null;
}

/** Extract the counterparty (recipient or sender) name from receipt text. */
export function parseCounterparty(text: string): string | null {
  const lines = text.split(/\r\n|\n/).map((line) => line.trim()).filter(Boolean);
  const patterns = [
    // "To: Rahul Sharma" / "From: Harshit Raj"
    /(?:^|\b)(?:to|from|beneficiary|payer|sender|recipient|receiver)\s*[:\-]\s*([^\n|,;]{2,60})/i,
    // "paid to Rahul" / "sent to Rahul" / "received from Rahul"
    /(?:paid to|sent to|received from|transfer to|transferred to|payment to|payment from|from)\s+([^\n|,;]{2,60})/i,
    // "You paid Rahul Sharma" / "Rahul paid you"
    /(?:you\s+(?:paid|sent)\s+|paid\s+by\s+)([^\n|,;.]{2,60})/i,
    // "You paid ₹500 to Rahul" / "Rs. 500 from Rahul" — name after to/from anywhere on the line
    /\b(?:to|from)\s+([^\n|;]{2,60})/i,
  ];
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      const cleaned = cleanName(match[1]);
      if (cleaned) return cleaned;
    }
  }
  // Fall back: a standalone name-looking line (2–4 capitalized words)
  for (const line of lines) {
    if (/^[\p{L}][\p{L}'.\- ]{1,40}$/u.test(line)) {
      const words = line.split(/\s+/);
      if (words.length >= 2 && words.length <= 4 && words.every((word) => /^[A-Z]/.test(word) || NAME_STOP_WORDS.has(word.toLowerCase()))) {
        const cleaned = cleanName(line);
        if (cleaned && !/^\d/.test(cleaned)) return cleaned;
      }
    }
  }
  return null;
}

/** Parse shared receipt text into reviewable fields plus missing-field warnings. */
export function parseUpiReceipt(text: string): UpiReceipt {
  const source = text.trim() ? text : '';
  const amountPaise = parseAmountPaise(source);
  const direction = parseDirection(source);
  const counterparty = parseCounterparty(source);
  const upiId = parseUpiId(source);
  const referenceId = parseReferenceId(source);
  const occurredDate = parseReceiptDate(source);
  const warnings: string[] = [];
  if (amountPaise === null) warnings.push('amount');
  if (direction === null) warnings.push('direction');
  if (!counterparty) warnings.push('counterparty');
  if (!occurredDate) warnings.push('date');
  if (!referenceId) warnings.push('reference');
  return { amountPaise, counterparty, upiId, referenceId, occurredDate, direction, source: parseSource(source), warnings };
}

export type MatchConfidence = 'high' | 'medium' | 'none';

export type MatchCandidate = { friend: DemoFriend; confidence: MatchConfidence };

function normalize(value: string): string {
  return value.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim();
}

/**
 * Score extracted counterparty / UPI id against existing friends.
 * Returns candidates ordered best-first; the caller decides when a match is safe.
 */
export function matchCounterparty(
  receipt: Pick<UpiReceipt, 'counterparty' | 'upiId'>,
  friends: DemoFriend[],
): MatchCandidate[] {
  const name = receipt.counterparty ? normalize(receipt.counterparty) : '';
  const localPart = receipt.upiId ? normalize(receipt.upiId.split('@')[0].replace(/[._\-]/g, ' ')) : '';
  const candidates: MatchCandidate[] = [];
  for (const friend of friends) {
    if (friend.archived) continue;
    const friendName = normalize(friend.name);
    const nickname = normalize(friend.nickname ?? '');
    let best = 0;
    if (name && friendName) {
      if (name === friendName || (nickname && name === nickname)) best = Math.max(best, 3);
      else {
        const firstFriend = friendName.split(' ')[0];
        const firstReceipt = name.split(' ')[0];
        if (firstFriend && firstFriend === firstReceipt && firstFriend.length >= 3) best = Math.max(best, 3);
        else if (friendName.includes(name) || name.includes(friendName)) best = Math.max(best, 2);
        else if (firstFriend && firstReceipt && firstFriend === firstReceipt) best = Math.max(best, 2);
      }
    }
    if (localPart && friendName) {
      const compact = friendName.replace(/\s+/g, '');
      if (localPart.replace(/\s+/g, '') === compact) best = Math.max(best, 3);
      else if (localPart.split(' ').some((token) => token.length >= 3 && friendName.includes(token))) best = Math.max(best, 2);
    }
    if (best >= 2) candidates.push({ friend, confidence: 'high' });
    else if (best === 1) candidates.push({ friend, confidence: 'medium' });
  }
  return candidates.sort((a, b) => rank(a.confidence) - rank(b.confidence));
}

const rank = (confidence: MatchConfidence) => (confidence === 'high' ? 0 : confidence === 'medium' ? 1 : 2);

export type DuplicateCheck = {
  referenceId?: string | null;
  amountPaise: number;
  occurredDate?: string | null;
  friendId?: string;
  direction?: ReceiptDirection | null;
};

/**
 * Find an existing transaction that likely represents the same payment.
 * Reference id is authoritative; otherwise amount + day + person + direction.
 */
export function findDuplicateTransaction(
  check: DuplicateCheck,
  transactions: DemoLedgerTransaction[],
): DemoLedgerTransaction | null {
  const reference = check.referenceId?.trim().toUpperCase();
  if (reference) {
    const byReference = transactions.find((transaction) => transaction.description.toUpperCase().includes(reference));
    if (byReference) return byReference;
  }
  // Without a reference id, only flag a duplicate when it is the same person.
  if (!check.friendId) return null;
  const day = check.occurredDate?.slice(0, 10) ?? null;
  return transactions.find((transaction) => {
    if (transaction.amount_paise !== check.amountPaise) return false;
    if (transaction.friend_id !== check.friendId) return false;
    if (check.direction === 'outgoing' && !(transaction.delta_paise > 0)) return false;
    if (check.direction === 'incoming' && !(transaction.delta_paise < 0)) return false;
    if (day && transaction.occurred_at.slice(0, 10) !== day) return false;
    return true;
  }) ?? null;
}

/** Default ledger type for a direction; the user can still choose another. */
export function defaultTypeForDirection(direction: ReceiptDirection | null): 'lent' | 'received' {
  return direction === 'incoming' ? 'received' : 'lent';
}

/** Reference ids are stored inside the description so duplicates can be detected later. */
export function buildDescription(note: string, referenceId: string | null, source: string | null): string {
  const base = note.trim() || (source ? `${source} payment` : 'UPI payment');
  return referenceId ? `${base} · UPI ref ${referenceId}` : base;
}

export function formatPaise(paise: number): string {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2, minimumFractionDigits: 2 }).format(paise / 100);
}
