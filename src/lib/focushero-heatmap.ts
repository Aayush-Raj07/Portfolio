/**
 * Browser copy of the heatmap threshold logic from FocusHero
 * (src/lib/heatmap.ts, MIT). Pure functions, no storage or framework code.
 */

export const LEVEL_THRESHOLDS = {
  low: 25,
  medium: 50,
  high: 75,
} as const;

export type HeatmapLevel = 0 | 1 | 2 | 3 | 4;

export function completionPercent(
  loggedSeconds: number,
  targetMinutes: number | null | undefined,
): number | null {
  if (targetMinutes == null || targetMinutes <= 0) return null;
  return (loggedSeconds / (targetMinutes * 60)) * 100;
}

/**
 * Heatmap intensity is based on this activity's own target, never a global
 * minute scale. 75% of the target already fills the square, and level 4 stays
 * capped visually if the user overshoots. A targetless activity shows level 1
 * for any positive time and never divides by zero.
 */
export function completionLevel(
  loggedSeconds: number,
  targetMinutes: number | null | undefined,
): HeatmapLevel {
  if (!(loggedSeconds > 0)) return 0;
  if (targetMinutes == null || targetMinutes <= 0) return 1;
  const percent = (loggedSeconds / (targetMinutes * 60)) * 100;
  if (percent < LEVEL_THRESHOLDS.low) return 1;
  if (percent < LEVEL_THRESHOLDS.medium) return 2;
  if (percent < LEVEL_THRESHOLDS.high) return 3;
  return 4;
}
