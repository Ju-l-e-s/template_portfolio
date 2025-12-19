# Portfolio template kit

This folder is a drop-in kit to turn this project into a reusable portfolio template.
Goal: edit content + choose an art direction, without touching core layout/scroll logic.

## Run locally
1) cd template
2) npm install
3) npm run dev

## Quick start
1) Update content (centralized)
- Edit `messages/en.json` and `messages/fr.json`
- Edit `src/content/site.ts` (name, profile image, socials, email base64, terminal strings)
- Edit `src/content/portfolio.ts` (project links + illustration key)
- Update `public/robots.txt` and `public/sitemap.xml` with your domain
Note: `content` keeps the original starter files if you want to reset.

2) Pick a direction artistique
- Edit `src/styles/design-tokens.css` (colors, spacing, radius, motion)
- Edit `src/styles/globals.css` (background gradient + noise texture)
- Edit `src/app/[locale]/layout.tsx` (fonts)
- Replace `public/images/profile.png` and `public/favicon-*.svg`
- Optional preset: copy from `theme/noir-brut.css`

3) Keep snap scroll (TikTok feel)
- Keep `SnapScrollRoot` in `src/app/[locale]/page.tsx`
- Each section should be a `<section>` with:
  - `h-[100svh] md:h-[100dvh]`
  - `snap-start snap-always`
  - `scroll-mt-24` if header is fixed

## Add a new section (simple)
1) Create `src/components/sections/NewSection.tsx`
   - Start from `sections/SectionTemplate.tsx`
2) Add text keys in `messages/en.json` and `messages/fr.json`
3) Add `<NewSection />` inside `SnapScrollRoot` in `src/app/[locale]/page.tsx`
4) Add a nav item in `src/config/site.ts` with `href: "#new-section"`
5) Add the nav label in `messages/*` under `nav`

## Content map
- `messages/*.json`: metadata + all text for hero/about/services/projects/contact + nav labels
- `src/content/portfolio.ts`: project links + illustration key
- `src/content/site.ts`: identity, social links, email base64, terminal outputs
- `public/images/profile.png`: profile image used in Hero + ProfileCard

## Email protection (current + stronger options)
Current:
- `src/content/site.ts` stores the email as base64 and decodes it only on click.
- This reduces simple scrapers but the email is still in client JS.

Stronger server side options:
- Add a contact form and send mail from an API route (ex: `src/app/api/contact/route.ts`)
- Validate input, add rate limit, honeypot or Turnstile/Recaptcha
- Send with a provider (Resend, Postmark, SendGrid)
- Log submissions and alert on abuse

## Add more languages
- Create `messages/<locale>.json`
- Add the locale in `generateStaticParams` in `src/app/[locale]/layout.tsx`
