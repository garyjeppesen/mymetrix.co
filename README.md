# mymetrix.co

The MyMetrix LLC website: fractional CFO/CTO services, app development, and the apps MyMetrix publishes.

- Built with Astro 5 (static, one HTML file per page). Content lives in `src/data/site.ts`.
- `npm install`, `npm run dev` to work on it, `npm run build` to build into `dist/`.
- Hosted on GitHub Pages: every push to `main` builds and deploys (`.github/workflows/deploy.yml`).
- Logo and brand files: `brand/` (see `brand/README.md`, including how to change the tagline).
- Domain: `public/CNAME` (mymetrix.co). DNS is at GoDaddy: apex A records to GitHub Pages
  (185.199.108–111.153); `www` should be a CNAME to `garyjeppesen.github.io`.
- Contact form posts to Formspark (`SITE.formAction`); messages also show up in Ops Hub.
- SEO: per-page title/description/canonical, Open Graph, JSON-LD (ProfessionalService, Service,
  SoftwareApplication, Person, BreadcrumbList), `sitemap-index.xml`, `robots.txt`. Old `.html` URLs redirect.
