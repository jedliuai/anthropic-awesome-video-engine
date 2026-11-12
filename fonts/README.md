# Fonts

Shipped here (SIL Open Font License 1.1):

- `NotoSerifSC-VF.ttf`, `NotoSansSC-VF.ttf` — Noto Serif / Sans SC by Google

Optional, **not** shipped (Windows system fonts, not redistributable). Copy them here to get the
exact look of the original video; without them the engine falls back to Georgia / Consolas:

- `SitkaVF.ttf`, `SitkaVF-Italic.ttf` — Latin serif used for big headlines and numbers
- `CascadiaMono.ttf` — monospace labels

Any serif / mono font works: drop in files with the same names, or edit `loadFonts()` in `js/core.js`.
