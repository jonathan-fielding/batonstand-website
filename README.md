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

The workflow sets `NEXT_PUBLIC_BASE_PATH` from GitHub Pages, so the site works at
`https://<owner>.github.io/batonstand-website/` and, if you add a custom domain, at its root.

## Content

- `src/app/page.tsx`: every section of the page
- `src/assets/`: screenshots (WebP) and the app icon
- `src/lib/links.ts`: download and GitHub links. Download points at the latest release.
