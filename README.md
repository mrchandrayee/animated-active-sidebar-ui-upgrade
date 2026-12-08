# Animated Active Sidebar UI Upgrade

Responsive, dependency-free HTML/CSS/JavaScript recreation of the uploaded 11.7-second video.

## Video-matched content
- Main heading: `ANIMATED ACTIVE SIDEBAR UI UPGRADE`
- Subtitle: `HTML | CSS | JS`
- Two side-by-side examples: `BASIC ACTIVE SIDEBAR` and `PREMIUM ACTIVE SIDEBAR`.
- App branding: code mark and `MyApp`.
- Navigation labels and icons: Dashboard, Analytics, Users, Payments, Downloads, Settings.
- Profile: `Alex Morgan` / `Administrator`.
- Premium-only Appearance controls with light and dark theme icons.
- Footer: `FOLLOW FOR MORE UI INSPIRATION`.
- HTML, CSS and JavaScript source-preview panels.

## Implemented interactions
- Click any item in either sidebar to change its active state.
- Premium active pill animates vertically with a gooey/stretch effect.
- Premium sidebar can switch between light and dark appearance.
- Both sidebar collapse controls work; the premium active indicator stays aligned.
- Responsive two-column layout adapts to narrow screens.
- Respects `prefers-reduced-motion`.

## Run locally
No npm install, build step or external library is required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Project structure
```text
animated-active-sidebar-ui-upgrade/
├── index.html
├── css/styles.css
├── js/app.js
└── README.md
```

## Source fidelity
The title, Basic/Premium section labels, six navigation names, MyApp branding, Alex Morgan profile, Administrator role, Appearance control and visible active-pill/dark-mode styling are read from the video. The code shown in the small source panels is partly legible; visible HTML/CSS/JS patterns were used as guidance, but every original line cannot be reliably transcribed from this resolution. This is a complete runnable reconstruction of the shown UI and behavior, not a byte-for-byte copy of the original source. Navigation is a front-end demo; no real application routes, authentication, or backend are connected.
