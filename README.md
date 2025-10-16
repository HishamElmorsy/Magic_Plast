# Magic Plast – Product Landing Page

Arabic one-page site for Magic Plast to present plastic cores/pipes with color and pose previews, smooth transitions, and easy navigation.

---

## Features

- Responsive layout using Bootstrap 5
- Product sections with anchors: `أقطار صغيرة` / `أقطار متوسطة` / `أقطار كبيرة`
- Navbar product selector synchronized with scroll (scrollspy) and smooth scrolling
- Color swatches per card: Black (صور `1*.png`) and Brown (صور `2*.png`)
- Smooth hover crossfade between two poses using stacked images and CSS opacity
- Stable layout: fixed image height, `object-fit: contain`
- Performance: lazy-loading and async image decoding
- Contact section with phone, WhatsApp, and email

---

## Tech Stack

- HTML5
- CSS3 + Bootstrap 5
- Vanilla JavaScript (no build tools)

---

## File Structure

```
Magic Plast/
├─ index.html
├─ style.css
├─ script.js
└─ Images/
   ├─ 1.png
   ├─ 1_2.png
   ├─ 2.png
   └─ 2_2.png
```

Images follow this naming:
- `1.png` and `2.png` are base poses (colors: black=1, brown=2)
- `1_2.png` and `2_2.png` are hover poses for the same colors

Place your product images in the `Images/` directory with the exact names above.

---

## Behavior Details

- Color swatches update both base and hover images to keep hover consistent with the selected color.
- Hover effect is pure CSS via `.img-stack` with two layered images (`.pose1`, `.pose2`) and opacity transitions.
- Navbar select reflects the section currently in view using `IntersectionObserver`.
- Mobile: selecting a section collapses the navbar automatically.

---

## Run Locally

1. Clone/download the folder.
2. Ensure the image files listed above exist in `Images/`.
3. Open `index.html` in any modern browser.

No server or build step required.

---

## Customization

- Update product titles and counts in `index.html` under the product sections.
- Adjust image height in `style.css` at `.product-card .card-img-top` and `.product-card .img-stack` (default: `240px`).
- Tweak transition timing in `style.css` (opacity `.6s ease-in-out`).
- Change brand color via CSS variable usage or `.nav-link:hover` and related rules.

---

## Contact

- الهاتف: `01154466588`
- واتساب: `01001135947` (wa.me/201001135947)
- البريد: `Walidsamy@hotmail.com`

© Magic Plast 2025