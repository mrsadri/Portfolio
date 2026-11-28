# Masih Sadri – Portfolio

Live: https://mrsadri.github.io/Portfolio/ · German: https://mrsadri.github.io/Portfolio/de/

Built with [Astro](https://astro.build), deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Work on it

```bash
npm install
npm run dev          # http://localhost:4321/Portfolio/ – shows yellow TODO placeholders
npm run build        # builds dist/, prints the CV PDF from /cv.html, lists missing placeholders
npm run check:todos  # every TODO(masih) in the source
```

## Where things live

| What | Where |
|---|---|
| Case-study numbers, recaps, 60-second summaries | `src/data/caseStudies.ts` (one source for every number) |
| Resume facts (web resume **and** the PDF CV) | `src/data/resume.ts`; the PDF is printed by `scripts/build-cv-pdf.mjs` after every build (needs Chrome; set `CHROME_PATH` if it isn't found) |
| Home page text (EN + DE) | `src/data/home.ts` |
| Testimonials | `src/data/testimonials.ts` |
| Contact, LinkedIn, legal details | `src/site.ts` |
| Header/footer/menu text (EN + DE) and which pages have a German version | `src/i18n.ts` |
| Pages | `src/pages/` (`de/` for German) |
| Images | `src/assets/images/` (optimised automatically); `public/` for files served as-is (CV PDF, OG image, favicons) |
| Plans and reviews | `docs/` (kept local, not committed: the repo is public) |
