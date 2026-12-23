import { useId, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eraser,
  LockKeyhole,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  defaultTypeForDirection,
  formatPaise,
  matchCounterparty,
  parseUpiReceipt,
  type DemoFriend,
} from '../lib/lenden-parser';

const SAMPLES = [
  {
    id: 'gpay',
    label: 'Google Pay receipt',
    text: [
      'Hi, Sudhanshu',
      '',
      'Rs. 250.00',
      '',
      'To: Harshit',
      '',
      'Paid by you on Sun, 19 Oct 2026, 8:44 PM using Google Pay',
      '',
      'UPI ref ID UNBER123456789',
      '',
      'Harshit@okhdfc',
    ].join('\n'),
  },
  {
    id: 'paytm',
    label: 'Paytm receipt',
    text: [
      'Rs. 500 received from Mom',
      '',
      'Paid to Sudhanshu P.',
      '',
      'Sun, 17/05/26, 12:38 AM via Paytm',
    ].join('\n'),
  },
  {
    id: 'minimal',
    label: 'Minimal GPay paste',
    text: [
      'Sudhanshu P.',
      'Rs. 250',
      '',
      'From: Mom',
      '',
      'Paid by you on ',
      '',
      'Sun, 17/05/26, 12:38 AM using Google Pay',
    ].join('\n'),
  },
] as const;

type SampleId = (typeof SAMPLES)[number]['id'] | 'custom';

/** Same shape as Len-Den test fixtures: three saved friends, all active. */
const DEMO_FRIENDS: DemoFriend[] = [
  { id: 'harshit', name: 'Harshit', nickname: '', archived: 0 },
  { id: 'mom', name: 'Mom', nickname: '', archived: 0 },
  { id: 'rahul', name: 'Rahul Sharma', nickname: '', archived: 0 },
];

/**
 * Browser-only recreation of Len-Den's UPI receipt parser. Reads receipt
 * *text* only — there is no OCR and no AI in this component or in the app.
 */
export function UpiParserDemo() {
  const [sampleId, setSampleId] = useState<SampleId>(SAMPLES[0].id);
  const [text, setText] = useState<string>(SAMPLES[0].text);
  const textareaId = useId();

  const receipt = useMemo(() => parseUpiReceipt(text), [text]);
  const matches = useMemo(
    () => matchCounterparty({ counterparty: receipt.counterparty, upiId: receipt.upiId }, DEMO_FRIENDS),
    [receipt],
  );

  const isEmpty = text.trim().length === 0;
  const warningSet = useMemo(() => new Set(receipt.warnings), [receipt]);
  const topMatch = matches[0];

  const fields: { key: string; label: string; value: string; warning: boolean }[] = [
    {
      key: 'amount',
      label: 'Amount',
      value: receipt.amountPaise !== null ? formatPaise(receipt.amountPaise) : '—',
      warning: warningSet.has('amount'),
    },
    {
      key: 'direction',
      label: 'Direction',
      value:
        receipt.direction === 'incoming'
          ? 'Incoming'
          : receipt.direction === 'outgoing'
            ? 'Outgoing'
            : '—',
      warning: warningSet.has('direction'),
    },
    {
      key: 'counterparty',
      label: 'Counterparty',
      value: receipt.counterparty ?? '—',
      warning: warningSet.has('counterparty'),
    },
    {
      key: 'date',
      label: 'Date',
      value: receipt.occurredDate ?? '—',
      warning: warningSet.has('date'),
    },
    {
      key: 'reference',
      label: 'Reference ID',
      value: receipt.referenceId ?? '—',
      warning: warningSet.has('reference'),
    },
    {
      key: 'upi',
      label: 'UPI ID',
      value: receipt.upiId ?? '—',
      warning: false,
    },
    {
      key: 'source',
      label: 'Source app',
      value: receipt.source ?? '—',
      warning: false,
    },
  ];

  let statusText = 'Waiting for receipt text.';
  if (!isEmpty) {
    const bits: string[] = [];
    if (receipt.amountPaise !== null) bits.push(formatPaise(receipt.amountPaise));
    if (receipt.direction) bits.push(receipt.direction);
    if (receipt.counterparty) bits.push(`against ${receipt.counterparty}`);
    const parsed = bits.join(', ');
    if (receipt.warnings.length === 0) {
      statusText = `${parsed}. No missing fields detected — still review before saving.`;
    } else {
      statusText = `${parsed || 'No fields read'}. ${receipt.warnings.length} field${
        receipt.warnings.length === 1 ? '' : 's'
      } need review: ${receipt.warnings.join(', ')}.`;
    }
  }

  let matchText = 'No counterparty yet, so there is nothing to match against saved friends.';
  if (topMatch) {
    matchText = `Friend match: ${topMatch.friend.name} · ${topMatch.confidence} confidence. Candidates are ranked, never merged automatically.`;
  } else if (receipt.counterparty || receipt.upiId) {
    matchText = 'No saved friend matched — you would pick an existing friend or add a new one.';
  }

  const suggestedType = defaultTypeForDirection(receipt.direction);

  return (
    <div className="demo demo--upi">
      <div className="demo-controls">
        <div className="demo-samples" role="group" aria-label="Sample receipts">
          {SAMPLES.map((sample) => (
            <button
              key={sample.id}
              type="button"
              className={`chip-btn ${sampleId === sample.id ? 'is-active' : ''}`}
              aria-pressed={sampleId === sample.id}
              onClick={() => {
                setText(sample.text);
                setSampleId(sample.id);
              }}
            >
              {sample.label}
            </button>
          ))}
        </div>

        <label className="demo-label" htmlFor={textareaId}>
          Receipt text
        </label>
        <textarea
          id={textareaId}
          className="demo-textarea"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setSampleId('custom');
          }}
          rows={12}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          placeholder="Paste the text of a UPI receipt here…"
        />

        <div className="demo-control-foot">
          <button
            type="button"
            className="chip-btn chip-btn--ghost"
            onClick={() => {
              setText('');
              setSampleId('custom');
            }}
            disabled={isEmpty}
          >
            <Eraser size={13} aria-hidden="true" />
            Clear
          </button>
          <span className="demo-privacy">
            <LockKeyhole size={13} aria-hidden="true" />
            Runs locally. Nothing is sent or stored.
          </span>
        </div>
      </div>

      <div className="demo-output">
        <div className="parse-head">
          <span className="parse-kicker">Review before saving</span>
          <p className="parse-summary" role="status" aria-live="polite">
            {statusText}
          </p>
        </div>

        <dl className="parse-grid">
          {fields.map((field) => {
            const flagged = field.warning && !isEmpty;
            return (
              <div className={`parse-field ${flagged ? 'has-warning' : ''}`} key={field.key}>
                <dt>
                  {field.label}
                  {flagged && <span className="parse-flag">missing</span>}
                </dt>
                <dd className={field.value === '—' ? 'is-empty' : undefined}>{field.value}</dd>
              </div>
            );
          })}
        </dl>

        {!isEmpty && (
          <div className="parse-notes">
            {receipt.warnings.length > 0 ? (
              <p className="parse-note parse-note--warn">
                <AlertTriangle size={15} aria-hidden="true" />
                <span>
                  <strong>
                    {receipt.warnings.length} warning{receipt.warnings.length === 1 ? '' : 's'}:
                  </strong>{' '}
                  {receipt.warnings.join(', ')}. Len-Den leaves these blank and lets you fill them in.
                </span>
              </p>
            ) : (
              <p className="parse-note parse-note--ok">
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>
                  <strong>No missing fields detected.</strong> Parsed values are pre-fills, never
                  verified facts — every field stays editable.
                </span>
              </p>
            )}

            <p className="parse-note parse-note--plain">
              {topMatch ? (
                <UserCheck size={15} aria-hidden="true" />
              ) : (
                <Users size={15} aria-hidden="true" />
              )}
              <span>{matchText}</span>
            </p>

            <p className="parse-note parse-note--plain">
              <Sparkles size={15} aria-hidden="true" />
              <span>
                {receipt.direction ? (
                  <>
                    Suggested entry type: <strong>{suggestedType === 'received' ? 'Received' : 'Lent'}</strong>{' '}
                    from the direction — you can still change it.
                  </>
                ) : (
                  'Direction unclear — the parser leaves the choice to you instead of guessing.'
                )}
              </span>
            </p>
          </div>
        )}

        <p className="demo-footnote">
          Text only: no OCR, no screenshot reading, no AI. Ported from Len-Den’s{' '}
          <code>src/lib/upi.ts</code> (MIT).
        </p>
      </div>
    </div>
  );
}
