Make the testimonials slider run continuously with a smooth infinite marquee. It should pause only while the user is holding the mouse button down (press & hold), and resume from the exact same position when released. No hover pause, no click toggle.

1) Core Behavior

Keep infinite auto-scrolling marquee (seamless loop, no jump).

Slider never pauses on hover.

Slider never pauses on single click.

Slider pauses ONLY on:

Desktop: mousedown (press and hold)

Mobile: touchstart (press and hold)

Slider resumes on:

Desktop: mouseup + mouseleave (if user drags خارج السلايدر وهو ضاغط)

Mobile: touchend + touchcancel

2) “Resume From Same Spot” Requirement

When the user holds, the animation must freeze in place (no reset).

When released, it continues from the exact same transform position.

Implementation must use:

CSS animation with animation-play-state: paused/running, OR

requestAnimationFrame-driven translateX (if needed for perfect control)

Absolutely no re-render reset or restarting animation from 0.

3) UX / Interaction Details

Cursor:

Default: cursor: grab

While holding: cursor: grabbing

Prevent text selection while holding (smooth UX):

user-select: none during hold

Optional (subtle) hint:

“Press & hold to pause” / “اضغط واستمر للإيقاف”

Should be minimal and not distract.

4) RTL / LTR Support

Slider direction should adapt to language:

Arabic (RTL): ensure cards/text align correctly and movement feels natural.

English (LTR): same.

Maintain correct spacing and typography for both.

5) Performance + Mobile

Keep smooth motion (60fps friendly).

Use transform: translate3d(...) for GPU acceleration.

Ensure touch events are handled without scrolling conflicts (use passive where safe).

6) Acceptance Criteria

✅ Slider moves continuously, infinite and seamless

✅ Does NOT pause on hover

✅ Pauses ONLY while holding mouse/touch

✅ Resumes from exact same position (no jump/reset)

✅ Works desktop + mobile

✅ RTL/LTR remains correct