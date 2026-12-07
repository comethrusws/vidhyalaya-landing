# Vidhyalaya EMIS — Landing Site

Marketing site for **Vidhyalaya EMIS**, Nepal's school management software (EMIS/SMIS) by [Stratigo Collectives Pvt. Ltd.](https://stratigo.com.np)

**Live:** https://vidhyalayaemis.app

## Stack

- [Next.js 15](https://nextjs.org/) (App Router) + React 19
- Tailwind CSS 3 + a custom paper/ink design system in `app/globals.css`
- TypeScript, static output (no backend — the contact form posts to Formspree)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build (static)
npm run start    # serve the production build
npm run lint
```

## Project structure

```
app/
  layout.tsx        # root layout, fonts, metadata
  page.tsx          # homepage: section order, JSON-LD (SoftwareApplication, LocalBusiness, FAQPage)
  globals.css       # design system + all section styles
  sitemap.ts / robots.ts / opengraph-image.tsx
components/
  Header.tsx        # sticky nav (client)
  Hero.tsx          # hero with stats
  sections.tsx      # Product, FreePackage (pricing hook), Modules, StudentCard, Fees,
                    # Records, Benefits, TechStack, AppShowcase, Audiences, Compliance,
                    # Faq, Contact
  AppMock.tsx       # fake product UI used in browser frames
  Art.tsx / Icons.tsx / Logo.tsx / ContactForm.tsx / Footer.tsx
lib/
  site.ts           # single source of truth: copy, contact details, nav, FAQ, module list
public/
  badges/ brand/ card/
```

## Editing content

Almost all copy lives in **`lib/site.ts`** — contact details, nav, stats, module list,
free-package items, ID-card features, tech stack and FAQ. Edit there rather than in
components. Placeholder phone numbers and addresses still need to be replaced with the
real ones.

## Deploy

Any Node host or static host that supports Next.js works:

```bash
npm run build && npm run start   # Node server
# or `next export`-style static hosting via your platform's adapter
```

Pushes to `main` are the source of truth for the live site; this `deploy-upd` branch
carries deploy-related updates.

## License / ownership

© Stratigo Collectives Pvt. Ltd. All rights reserved.
