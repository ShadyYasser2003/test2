Title: Infinite Auto-Scrolling Testimonials (CMS-driven) + Pause on Hover

Request:
Please implement an infinite auto-scrolling testimonials section (marquee style) driven entirely from my CMS (dashboard).
The testimonials should continuously move from left to right (and reverse direction for RTL if needed), with no stop and no jump.

Behavior requirements:

The slider must move infinitely in a seamless loop (no visible reset).

Pause animation on hover (desktop) and on touch/drag (mobile).

Resume from the same position after hover/touch ends.

Speed should be configurable (e.g., slow/medium/fast).

If testimonials are fewer than the width, duplicate items automatically to fill the track.

Support both languages:

EN: LTR text + bullets and alignment correct

AR: RTL text + bullets aligned correctly (bullets should be attached to the text, not floating on the left)

Data (CMS fields):

name_ar / name_en

role_ar / role_en

company_ar / company_en (optional)

avatar_url (optional)

rating (1–5)

comment_ar / comment_en

featured (boolean)

order (number)

UI requirements:

Modern card design (rounded corners, soft shadow, subtle border glow on hover)

Stars rating visible

Quote icon watermark

Responsive grid within the moving track

No “Verified” label for now (since these are sample testimonials)

Performance:

Use CSS animation or requestAnimationFrame with transform for smooth 60fps

Avoid layout shifts