# Theme setup

This project uses CSS variables as design tokens. The fastest way to change art direction is to edit those tokens.

## Where to edit
- Colors, spacing, radius, motion: `src/styles/design-tokens.css`
- Background gradient + texture: `src/styles/globals.css`
- Fonts: `src/app/[locale]/layout.tsx`
  - If you change the CSS variable names, also update `tailwind.config.ts`.
- Assets: `public/images/profile.png` and `public/favicon-*.svg`
- Preset: `theme/noir-brut.css` (copy tokens + global styles)

## Tips
- Keep good contrast between `--bg` and `--text`.
- Use a distinct `--accent-a` for CTAs and small highlights.
- Adjust `--spacing-*` only if you want a looser or tighter layout.
