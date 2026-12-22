import { Check, Download, Languages, Lock, ShieldCheck, Sparkles } from 'lucide-react';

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

export function CropCareVisual() {
  return (
    <div
      className="stage stage--cropcare"
      role="img"
      aria-label="CropCareAI analyze page shown in a desktop browser and a phone"
    >
      <div className="stage-grid" aria-hidden="true" />
      <div className="stage-orb stage-orb--one" aria-hidden="true" />
      <div className="stage-orb stage-orb--two" aria-hidden="true" />

      <div className="browser browser--cropcare" aria-hidden="true">
        <div className="browser-bar">
          <div className="browser-dots">
            <i />
            <i />
            <i />
          </div>
          <div className="browser-url">
            <Lock size={10} />
            <span>cropcare-ai-topaz.vercel.app</span>
          </div>
          <span className="browser-live">
            <i />
            live
          </span>
        </div>
        <div className="browser-screen">
          <img
            src="/projects/cropcare-desktop.webp"
            alt="CropCareAI analyze page: Diagnose Your Plant with a photo upload form"
            loading="lazy"
          />
        </div>
      </div>

      <div className="phone phone--cropcare" aria-hidden="true">
        <span className="phone-island" />
        <img
          src="/projects/cropcare-mobile.webp"
          alt="CropCareAI mobile analyze page with plant photo upload"
          loading="lazy"
        />
      </div>

      <div className="float-chip float-chip--cropcare" aria-hidden="true">
        <span className="chip-symbol">
          <Languages size={15} />
        </span>
        <span>
          <strong>7 languages</strong>
          <small>English + 6 Indian</small>
        </span>
      </div>

      <div className="float-pill float-pill--cropcare" aria-hidden="true">
        <Sparkles size={13} />
        <span>Gemini Vision</span>
      </div>
    </div>
  );
}

export function FocusHeroVisual() {
  return (
    <div
      className="stage stage--focushero"
      role="img"
      aria-label="FocusHero dashboard with Coding, Reading and Running heatmaps on desktop and phone"
    >
      <div className="stage-grid stage-grid--dark" aria-hidden="true" />
      <div className="stage-orb stage-orb--focus-a" aria-hidden="true" />
      <div className="stage-orb stage-orb--focus-b" aria-hidden="true" />

      <div className="browser browser--focushero" aria-hidden="true">
        <div className="browser-bar browser-bar--dark">
          <div className="browser-dots">
            <i />
            <i />
            <i />
          </div>
          <div className="browser-url">
            <Lock size={10} />
            <span>focushero-omega.vercel.app</span>
          </div>
          <span className="browser-live">
            <i />
            live
          </span>
        </div>
        <div className="browser-screen">
          <img
            src="/projects/focushero-desktop.webp"
            alt="FocusHero dashboard with yearly heatmaps for Coding, Reading and Running"
            loading="lazy"
          />
        </div>
      </div>

      <div className="phone phone--focushero" aria-hidden="true">
        <span className="phone-island" />
        <img
          src="/projects/focushero-mobile.webp"
          alt="FocusHero mobile dashboard"
          loading="lazy"
        />
      </div>

      <div className="float-chip float-chip--focushero" aria-hidden="true">
        <span className="chip-symbol chip-symbol--mint">
          <Check size={15} strokeWidth={2.6} />
        </span>
        <span>
          <strong>54 tests passing</strong>
          <small>6 Vitest suites</small>
        </span>
      </div>

      <div className="float-pill float-pill--focushero" aria-hidden="true">
        <ShieldCheck size={13} />
        <span>Local-first · PWA + APK</span>
      </div>
    </div>
  );
}

export function LenDenVisual() {
  return (
    <div
      className="stage stage--lenden"
      role="img"
      aria-label="Illustrative preview of the Len-Den Android app showing a private ledger, balance, friends and UPI receipt features"
    >
      <div className="stage-grid stage-grid--dark" aria-hidden="true" />
      <div className="stage-orb stage-orb--lenden-a" aria-hidden="true" />
      <div className="stage-orb stage-orb--lenden-b" aria-hidden="true" />

      <div className="lenden-phone" aria-hidden="true">
        <div className="lenden-status">
          <span>9:41</span>
          <span className="lenden-status-icons">
            <i />
            <i />
            <i />
          </span>
        </div>

        <div className="lenden-head">
          <span className="lenden-logo-tile">
            <img src="/projects/lenden-logo.webp" alt="" loading="lazy" />
          </span>
          <span className="lenden-brand">
            <strong>Len-Den</strong>
            <small>private ledger</small>
          </span>
          <span className="lenden-lock">
            <Lock size={10} />
            on-device
          </span>
        </div>

        <div className="lenden-balance">
          <span className="lenden-balance-label">Overall balance</span>
          <div className="lenden-balance-amount">
            You&apos;re owed <strong>₹2,450</strong>
          </div>
          <div className="lenden-balance-bar">
            <span />
          </div>
          <div className="lenden-balance-foot">
            <span>Across 4 friends</span>
            <span>No cloud sync</span>
          </div>
        </div>

        <div className="lenden-actions">
          <span className="lenden-action lenden-action--primary">+ Add entry</span>
          <span className="lenden-action">UPI receipt</span>
        </div>

        <div className="lenden-section-label">
          <span>Recent activity</span>
          <span>This week</span>
        </div>

        <div className="lenden-list">
          <div className="lenden-row">
            <span className="lenden-avatar lenden-avatar--one">R</span>
            <span className="lenden-row-copy">
              <strong>Rohan</strong>
              <small>Lent · today</small>
            </span>
            <em className="lenden-plus">+₹1,200</em>
          </div>
          <div className="lenden-row">
            <span className="lenden-avatar lenden-avatar--two">P</span>
            <span className="lenden-row-copy">
              <strong>Priya</strong>
              <small>Repayment · yesterday</small>
            </span>
            <em className="lenden-minus">−₹500</em>
          </div>
          <div className="lenden-row">
            <span className="lenden-avatar lenden-avatar--three">T</span>
            <span className="lenden-row-copy">
              <strong>Trip crew</strong>
              <small>Group split · 4 people</small>
            </span>
            <em className="lenden-plus">+₹750</em>
          </div>
        </div>

        <div className="lenden-tabs">
          <span className="lenden-tab lenden-tab--active">Home</span>
          <span className="lenden-tab">Friends</span>
          <span className="lenden-tab">History</span>
          <span className="lenden-tab">Settings</span>
        </div>
      </div>

      <div className="float-chip float-chip--lenden float-chip--lenden-top" aria-hidden="true">
        <span className="chip-symbol chip-symbol--teal">
          <Check size={15} strokeWidth={2.6} />
        </span>
        <span>
          <strong>UPI receipt parsed</strong>
          <small>Amount · Ref · Date</small>
        </span>
      </div>

      <div className="float-chip float-chip--lenden float-chip--lenden-bottom" aria-hidden="true">
        <span className="chip-symbol chip-symbol--amber">
          <Download size={15} />
        </span>
        <span>
          <strong>Signed APK · v1.2.0</strong>
          <small>112 MB · universal</small>
        </span>
      </div>

      <div className="float-pill float-pill--lenden" aria-hidden="true">
        <ShieldCheck size={13} />
        <span>SQLite · zero cloud</span>
      </div>
    </div>
  );
}
