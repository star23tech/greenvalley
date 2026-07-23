# Local Service Business React Starter

A reusable, content-light starter for contractors and local service businesses. It uses React, React Router, Vite, JavaScript, and standard CSS. All photography locations are neutral reusable placeholders; the project has no remote images, external fonts, UI kits, or animation libraries.

## Setup

```bash
npm install
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## GitHub Pages deployment

Push the `main` branch and choose **GitHub Actions** under repository **Settings → Pages → Build and deployment → Source**. The included workflow builds and publishes `dist`, including the generated `index.html`.

The build uses relative asset paths, so project sites (`owner.github.io/repository`), user/organization sites (`owner.github.io`), and custom domains work without editing the Vite config. Client-side routes use URL hashes (for example, `/#/services`) so refreshing a nested page never produces a GitHub Pages 404.

## Primary customization workflow

1. Update business-wide details in `src/config/siteConfig.js`: name, description, phone display/link, email, address, hours, service-area summary, social links, navigation, CTA labels, base URL, form message, and default SEO values. Repeated contact details throughout the UI come from this file.
2. Replace content in `src/data/`: `services.js` controls service cards and generated detail routes; `content.js` controls testimonials, FAQs, process steps, trust items, and service areas.
3. Replace lorem ipsum in page and section components under `src/pages/` and `src/components/sections/`.
4. Adjust the visual system in `src/styles/variables.css`. Start with `--color-primary`, `--color-primary-dark`, `--color-primary-light`, `--color-secondary`, `--color-accent`, `--color-background`, `--color-background-alt`, `--color-text`, `--color-muted`, and `--font-family`. Spacing, radii, shadows, typography, and layout limits are centralized there too.

## Logo replacement

Replace `public/logo-placeholder.svg` while retaining that path. The shared `src/components/ui/Logo.jsx` is used by both header and footer, so no other edit is required. To use a different filename, update the path once in `Logo.jsx`. Preserve explicit dimensions or a sensible aspect ratio to avoid layout shift.

## Font loading

The typography setup follows the referenced Yarran site: locally hosted WOFF2 files, `font-display: swap`, a metric-adjusted Arial fallback, and preloading only the critical face. Yarran uses Turns, but its redistribution license was not supplied, so no third-party binary is copied into this repository. Follow `public/fonts/README.md` after obtaining licensed Turns files. Until then, the metric-compatible fallback is used without a font network request.

## Image replacement

`src/components/ui/ImagePlaceholder.jsx` accepts `className`, `aspectRatio`, and accessible `label` properties. Replace an instance with a responsive image or picture element, retain its containing layout, provide meaningful alt text, set width/height, and use `loading="lazy"` for noncritical images.

Major replacement locations are the hero, differentiator, about/team section, service cards, project gallery, service-area/map section, interior service banners, and contact map. Search for `ImagePlaceholder` to find every location.

## Content and routing

- Add or remove services in `src/data/services.js`. Each `slug` automatically works at `/services/:slug` and supplies the cards, footer links, form options, related services, and service-detail SEO.
- Edit testimonials, FAQs, process steps, trust items, and service areas in `src/data/content.js`.
- Edit main and footer navigation in `src/config/siteConfig.js`.
- Route definitions are in `src/App.jsx`.

## SEO and structured data

The reusable `src/components/ui/SEO.jsx` updates titles, descriptions, canonical links, Open Graph, Twitter, robots, and JSON-LD on route changes. Replace `baseUrl`, defaults, and placeholder details in `siteConfig.js`. Review the generic LocalBusiness, Service, and breadcrumb schema before launch; only publish verified facts. Add FAQ schema only after the final FAQ content has been reviewed and is visibly present on the corresponding page.

`public/robots.txt` and `public/sitemap.xml` are placeholders. Replace `https://example.com`, include every final public route, and regenerate the sitemap when the real domain and service slugs are known.

## Contact form

The contact form performs native client-side required/email validation, prevents submission, sends and stores nothing, and displays a neutral integration notice. Connect it to a reviewed submission endpoint before launch and add appropriate error, success, spam-protection, privacy, and consent behavior.

## Production checklist

- [ ] Replace all lorem ipsum and functional placeholders
- [ ] Replace every image placeholder with optimized responsive images
- [ ] Replace the logo
- [ ] Add verified business information only
- [ ] Add and test a valid phone number and `tel:` link
- [ ] Connect and thoroughly test the contact form
- [ ] Review keyboard navigation, focus order, labels, headings, contrast, and screen-reader output
- [ ] Review titles, descriptions, social metadata, and page URLs
- [ ] Replace and validate all structured-data placeholders
- [ ] Add the real canonical domain
- [ ] Generate a complete valid sitemap
- [ ] Review `robots.txt`
- [ ] Add privacy-conscious analytics if needed
- [ ] Have the privacy policy reviewed by an appropriate professional
- [ ] Test every internal and external link
- [ ] Test responsive layouts and phone links on real mobile devices
- [ ] Run the production build
- [ ] Run accessibility and performance audits

## Project structure

```text
src/
  components/{cards,forms,layout,navigation,sections,ui}/
  config/siteConfig.js
  data/
  pages/
  styles/
public/
```
