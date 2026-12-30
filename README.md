# Batonstand website

The marketing site for [Batonstand](https://github.com/jonathan-fielding/batonstand), built with
Next.js (static export) and Tailwind CSS, and published to GitHub Pages.

```sh
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
npm run lint    # typecheck
```

## Deploying

`.github/workflows/deploy.yml` builds the site on every push to `main` and deploys it to GitHub
Pages (pull requests are built but not deployed). In the repository's **Settings → Pages**, the
source must be **GitHub Actions**.

The site is served from the root of the custom domain, https://www.batonstand.dev, so it is built
without a base path. The domain is set in **Settings → Pages → Custom domain**.

## Content

- `src/app/page.tsx`: every section of the page
- `src/assets/`: screenshots (WebP) and the app icon
- `src/lib/links.ts`: download and GitHub links. Download points at the latest release.
- `src/app/docs/`: the docs at `/docs`, one MDX page per folder (`page.mdx`). Add a page to
  `src/lib/docs-nav.ts` too: the sidebar and the previous and next links follow its order.
  `<Lead>`, `<Callout>`, `<Cards>` and `<Card>` can be used in any page without importing; how
  Markdown is drawn is in `src/components/docs/mdx.tsx`.
