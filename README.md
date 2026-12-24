# Aayush Raj — Portfolio V14

A responsive, static developer portfolio built with HTML, CSS, and vanilla JavaScript.

## Run locally

Open `index.html` directly in Chrome, or start a local static server from this folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## V11 interactive project cards

- Hovering or keyboard-focusing a project card lifts it slightly, scales it gently, and adds a soft pink/blue pointer glow.
- Project artwork subtly zooms and the title picks up the pink accent.
- The lift has enough vertical breathing room so the card and its shadow are not clipped by the horizontal project scroller.
- Touch devices get a restrained pressed state; reduced-motion preferences are respected.

## V10 readable, compact project cards

- Project cards now use a fixed equal height: 540px on wide desktop, 555px at narrower desktop widths where technology tags wrap more, and 530px on mobile.
- The previously reduced project typography has been restored: titles 19–22px, lead text 15px, descriptions 13.5px, feature text 12.5px, technology tags 9.5px, and project links 12.5px.
- All five cards stay aligned in one horizontal row. Narrow layouts remain horizontally scrollable rather than breaking into uneven rows.
- The artwork frames, card widths, and card heights remain consistent across all five projects.
- The page retains the blush-pink, electric-blue, lavender, plum, and white palette, the single illustrated hero portrait, scroll reveals, active navigation, mobile menu, and reading-progress bar.
- The page respects `prefers-reduced-motion`.

## Project artwork

The five project previews are illustrative portfolio artwork, not screenshots captured from the actual applications. Replace them with real product screenshots later if preferred; keep the same filenames or update the corresponding `src` values in `index.html`.

## Before publishing

Review the live-project, repository, release, and contribution links, and confirm that the project descriptions and technology lists are accurate. Add a résumé PDF only if you want a résumé download link.

No GitHub repository has been modified and nothing has been deployed to Vercel as part of this package.


## V13 subject-specific project artwork motion

- CropCareAI: the two main leaves sway independently when the card is hovered or keyboard-focused.
- FocusHero: the clock hands rotate over the calendar illustration.
- Spring-assisted Elbow: the illustrated articulated robot arm swings at its elbow and flexes its gripper.
- Len-Den: the gold coin bounces subtly.
- Beyond the Rainbow: a soft highlight sweeps over the rainbow and the star twinkles.
- All artwork motion is hover/focus-triggered rather than continuously moving, and respects reduced-motion preferences.


### V14 interaction polish

- The FocusHero clock is repositioned to sit directly over the clock in its artwork.
- The Beyond the Rainbow highlight follows the rainbow arch more closely.
- The portrait uses a transparent eye-only closed-lid overlay for a quick blink every 15 seconds. The rest of the portrait does not change. The blink pauses when the tab is hidden and is disabled when reduced motion is enabled.
