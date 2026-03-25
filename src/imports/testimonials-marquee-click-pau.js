Upgrade the testimonials slider to a smooth infinite marquee with a slightly faster speed, and pause/resume only on user click (not on hover).

1) Animation Behavior

Keep infinite auto-scrolling marquee (seamless loop, no jump).

Increase speed slightly (small increment, not dramatic).

Example: change duration from 45s → 38s (or similar small adjustment).

Remove pause-on-hover completely.

Hover should not affect animation at all.

2) Pause / Resume Interaction (Click Only)

Add a click/tap toggle:

Click anywhere on the slider (or on any card) → pause

Click again → resume

Must work on:

Desktop (mouse click)

Mobile (tap)

3) UX Details

When paused:

Show a subtle indicator (e.g. small badge “Paused” / “متوقف” or a pause icon).

Cursor changes to pointer to indicate it’s interactive.

When running:

Optional subtle hint “Click to pause” / “اضغط للإيقاف” (small, not noisy).

4) RTL / LTR Support

Respect language direction:

Arabic: motion direction should feel natural for RTL (choose consistent direction).

English: opposite direction (or keep same direction but maintain alignment and readability).

Keep text alignment and bullet formatting correct for both.

5) Implementation Notes (Tech)

Use CSS marquee animation (transform translateX) with duplicated track for seamless loop.

Replace hover pause logic with a state-driven pause:

Toggle a isPaused state.

When paused: apply animation-play-state: paused;

When running: animation-play-state: running;

Ensure clicks do not break links inside cards (if cards contain links, pause on click of empty area OR allow click to pause but still allow navigation with a dedicated button).

6) Acceptance Criteria

✅ Speed is slightly faster than current

✅ Never pauses on hover

✅ Pauses/resumes only on click/tap

✅ Infinite loop is seamless (no jump)

✅ Works on mobile + desktop

✅ RTL/LTR layout stays correct