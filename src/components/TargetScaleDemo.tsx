import { useId, useState, type CSSProperties } from 'react';
import {
  completionLevel,
  completionPercent,
  type HeatmapLevel,
} from '../lib/focushero-heatmap';

/** Alpha ramp from FocusHero's src/components/Heatmap.tsx. */
const LEVEL_ALPHA: Record<HeatmapLevel, number> = { 0: 0, 1: 0.22, 2: 0.46, 3: 0.74, 4: 1 };
const ACCENT: [number, number, number] = [143, 220, 176];

function levelColor(level: HeatmapLevel): string {
  if (level === 0) return '#414249';
  const [red, green, blue] = ACCENT;
  return `rgba(${red}, ${green}, ${blue}, ${LEVEL_ALPHA[level]})`;
}

const PRESETS = [
  { label: 'Running · 30 min', logged: 30, target: 30 },
  { label: 'Reading · 20 min', logged: 10, target: 20 },
  { label: 'Coding · 3 h', logged: 150, target: 180 },
] as const;

const LEGEND: { level: HeatmapLevel; label: string }[] = [
  { level: 0, label: 'zero' },
  { level: 1, label: '<25%' },
  { level: 2, label: '25–49%' },
  { level: 3, label: '50–74%' },
  { level: 4, label: '75%+' },
];

/**
 * Browser recreation of FocusHero's heatmap intensity rule: one cell, one
 * activity, its own daily target. Move the sliders and watch the level change.
 */
export function TargetScaleDemo() {
  const [logged, setLogged] = useState(40);
  const [target, setTarget] = useState(60);
  const loggedId = useId();
  const targetId = useId();

  const targetMinutes = target > 0 ? target : null;
  const loggedSeconds = logged * 60;
  const level = completionLevel(loggedSeconds, targetMinutes);
  const percent = completionPercent(loggedSeconds, targetMinutes);
  const percentRounded = percent === null ? null : Math.round(percent);
  const percentLabel = percentRounded === null ? '—' : `${percentRounded}%`;

  let statusText: string;
  if (logged === 0) {
    statusText = 'Nothing logged yet: level 0 of 4.';
  } else if (targetMinutes === null) {
    statusText = `${logged} minutes logged with no daily target: level 1 of 4, and no percentage to divide by.`;
  } else if ((percent ?? 0) > 100) {
    statusText = `${logged} of ${target} minutes is ${percentRounded}% of the target: level 4 of 4. The cell stays full — the percentage keeps the overshoot honest.`;
  } else {
    statusText = `${logged} of ${target} minutes is ${percentRounded}% of the target: level ${level} of 4.`;
  }

  const cellStyle: CSSProperties = { backgroundColor: levelColor(level) };
  const activePreset = PRESETS.find((preset) => preset.logged === logged && preset.target === target);

  return (
    <div className="demo demo--target">
      <div className="target-top">
        <div className="target-viz" aria-hidden="true">
          <div className={`target-cell ${level > 0 ? 'is-filled' : ''}`} style={cellStyle} data-level={level}>
            <span className="target-cell-grid" />
          </div>
          <div className="target-readout">
            <span className="target-kicker">Day cell</span>
            <span className="target-level">
              Level {level}
              <small> / 4</small>
            </span>
            <span className="target-percent">
              {percentLabel} <small>of target</small>
            </span>
          </div>
        </div>

        <div className="target-ruler" aria-hidden="true">
          {LEGEND.map((item) => (
            <div
              className={`target-step ${level === item.level ? 'is-active' : ''}`}
              key={item.level}
            >
              <span className="target-swatch" style={{ backgroundColor: levelColor(item.level) }} />
              <small>{item.label}</small>
            </div>
          ))}
        </div>
      </div>

      <p className="demo-status" role="status" aria-live="polite">
        {statusText}
      </p>

      <div className="target-controls">
        <div className="target-control">
          <label htmlFor={loggedId}>
            Time logged
            <strong>{logged} min</strong>
          </label>
          <input
            id={loggedId}
            type="range"
            min={0}
            max={240}
            step={1}
            value={logged}
            onChange={(event) => setLogged(Number(event.target.value))}
            aria-valuetext={`${logged} minutes`}
          />
        </div>

        <div className="target-control">
          <label htmlFor={targetId}>
            Daily target
            <strong>{target === 0 ? 'No target' : `${target} min`}</strong>
          </label>
          <input
            id={targetId}
            type="range"
            min={0}
            max={180}
            step={5}
            value={target}
            onChange={(event) => setTarget(Number(event.target.value))}
            aria-valuetext={target === 0 ? 'No daily target' : `${target} minutes`}
          />
        </div>
      </div>

      <div className="target-presets" role="group" aria-label="Example presets">
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            className={`chip-btn ${activePreset?.label === preset.label ? 'is-active' : ''}`}
            aria-pressed={activePreset?.label === preset.label}
            onClick={() => {
              setLogged(preset.logged);
              setTarget(preset.target);
            }}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <p className="demo-footnote">
        Pure ports of <code>completionLevel()</code> and <code>completionPercent()</code> from
        FocusHero’s <code>src/lib/heatmap.ts</code>. Cells use the same 0.22 → 1.0 alpha ramp and
        the same 25 / 50 / 75 thresholds as the heatmap.
      </p>
    </div>
  );
}
