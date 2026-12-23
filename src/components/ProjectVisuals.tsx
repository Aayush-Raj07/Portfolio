export function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.31-3.76-1.31-.5-1.29-1.24-1.63-1.24-1.63-1.01-.7.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.7-1.5-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.43-2.21 1.15-2.99-.12-.28-.5-1.42.1-2.95 0 0 .93-.3 3.06 1.14a10.6 10.6 0 0 1 5.56 0c2.12-1.44 3.05-1.14 3.05-1.14.6 1.53.22 2.67.1 2.95.72.78 1.15 1.77 1.15 2.99 0 4.27-2.61 5.21-5.09 5.49.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * CropCareAI — real desktop and mobile captures mounted on a warm paper mat.
 * The surrounding text is intentionally decorative (the wrapper has role="img").
 */
export function CropCareVisual() {
  return (
    <div
      className="plate plate--cropcare"
      role="img"
      aria-label="CropCareAI analyze page shown on desktop and mobile: upload a plant photo for an AI diagnosis"
    >
      <span className="plate-numeral" aria-hidden="true">
        01
      </span>
      <div className="plate-drift" data-drift aria-hidden="true">
        <div className="plate-window">
          <div className="plate-window-bar">
            <span className="plate-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="plate-url">cropcare-ai-topaz.vercel.app</span>
            <span className="plate-live">
              <i />
              Live
            </span>
          </div>
          <div className="plate-window-screen">
            <img
              src="/projects/cropcare-desktop.webp"
              alt=""
              loading="lazy"
              width={1800}
              height={1238}
            />
          </div>
        </div>
        <div className="plate-phone">
          <img
            src="/projects/cropcare-mobile.webp"
            alt=""
            loading="lazy"
            width={780}
            height={1688}
          />
        </div>
      </div>
      <p className="plate-caption" aria-hidden="true">
        <span>Fig. 01</span>
        <span>One photo → structured diagnosis</span>
      </p>
    </div>
  );
}

/**
 * FocusHero — real dashboard captures (desktop + mobile) on a deep olive mat.
 */
export function FocusHeroVisual() {
  return (
    <div
      className="plate plate--focushero"
      role="img"
      aria-label="FocusHero dashboard with yearly heatmaps for Coding, Reading and Running, shown on desktop and mobile"
    >
      <span className="plate-numeral" aria-hidden="true">
        02
      </span>
      <div className="plate-drift" data-drift aria-hidden="true">
        <div className="plate-window">
          <div className="plate-window-bar">
            <span className="plate-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="plate-url">focushero-omega.vercel.app</span>
            <span className="plate-live">
              <i />
              Live
            </span>
          </div>
          <div className="plate-window-screen">
            <img
              src="/projects/focushero-desktop.webp"
              alt=""
              loading="lazy"
              width={2160}
              height={1530}
            />
          </div>
        </div>
        <div className="plate-phone plate-phone--left">
          <img
            src="/projects/focushero-mobile.webp"
            alt=""
            loading="lazy"
            width={780}
            height={1688}
          />
        </div>
      </div>
      <p className="plate-caption" aria-hidden="true">
        <span>Fig. 02</span>
        <span>A year of focus, one square at a time</span>
      </p>
    </div>
  );
}

const LEDGER_ROWS = [
  { initial: 'R', name: 'Rohan', meta: 'Lent · today', amount: '+₹1,200', tone: 'plus' },
  { initial: 'P', name: 'Priya', meta: 'Repayment · yesterday', amount: '−₹500', tone: 'minus' },
  { initial: 'T', name: 'Trip crew', meta: 'Group split · 4 people', amount: '+₹750', tone: 'plus' },
] as const;

/**
 * Len-Den has no store listing screenshots yet, so this is an illustrative UI
 * preview built in HTML/CSS from the verified product details — labelled as
 * illustrative in both the caption and the accessible label.
 */
export function LenDenVisual() {
  return (
    <div
      className="plate plate--lenden"
      role="img"
      aria-label="Illustrative preview of the Len-Den Android app: a private on-device ledger showing balances, recent activity, groups and UPI receipt import"
    >
      <span className="plate-numeral" aria-hidden="true">
        03
      </span>
      <div className="plate-drift lenden-scene" data-drift aria-hidden="true">
        <div className="lenden-side">
          <div className="lenden-mark">
            <img src="/projects/lenden-logo.webp" alt="" width={72} height={72} loading="lazy" />
            <div>
              <p className="lenden-word">Len-Den</p>
              <p className="lenden-tag">Private money ledger</p>
            </div>
          </div>
          <ul className="lenden-points">
            <li>Loans, repayments &amp; group splits</li>
            <li>Whole paise, exact to the last rupee</li>
            <li>On-device SQLite · zero accounts</li>
          </ul>
          <p className="lenden-spec">v1.2.0 · Signed APK</p>
        </div>

        <div className="lenden-device">
          <div className="ld-status">
            <span>9:41</span>
            <span className="ld-status-icons">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="ld-appbar">
            <span className="ld-appmark">
              <img src="/projects/lenden-logo.webp" alt="" width={26} height={26} loading="lazy" />
            </span>
            <span className="ld-appname">
              <strong>Len-Den</strong>
              <small>private ledger</small>
            </span>
            <span className="ld-lock">on-device</span>
          </div>
          <div className="ld-balance">
            <span className="ld-balance-label">Overall balance</span>
            <p className="ld-balance-line">
              You’re owed <strong>₹2,450</strong>
            </p>
            <div className="ld-bar">
              <span />
            </div>
            <div className="ld-balance-foot">
              <span>Across 4 friends</span>
              <span>No cloud sync</span>
            </div>
          </div>
          <div className="ld-actions">
            <span className="ld-action ld-action--primary">+ Add entry</span>
            <span className="ld-action">UPI receipt</span>
          </div>
          <div className="ld-section">
            <span>Recent activity</span>
            <span>This week</span>
          </div>
          <ul className="ld-list">
            {LEDGER_ROWS.map((row) => (
              <li key={row.name}>
                <span className="ld-avatar">{row.initial}</span>
                <span className="ld-row-copy">
                  <strong>{row.name}</strong>
                  <small>{row.meta}</small>
                </span>
                <em className={row.tone === 'plus' ? 'ld-plus' : 'ld-minus'}>
                  {row.amount}
                </em>
              </li>
            ))}
          </ul>
          <div className="ld-tabs">
            <span className="ld-tab is-active">Home</span>
            <span className="ld-tab">Friends</span>
            <span className="ld-tab">History</span>
            <span className="ld-tab">Settings</span>
          </div>
        </div>
      </div>
      <p className="plate-caption" aria-hidden="true">
        <span>Fig. 03</span>
        <span>Illustrative UI preview · Len-Den v1.2.0</span>
      </p>
    </div>
  );
}
