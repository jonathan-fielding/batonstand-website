# Contributing

Thanks for helping. This is the website for [Batonstand](https://github.com/jonathan-fielding/batonstand);
the app has its own [contributing guide](https://github.com/jonathan-fielding/batonstand/blob/main/CONTRIBUTING.md),
and this one follows the same rules where they apply. Like the app, the site is privacy-first: no
analytics, no trackers, and no scripts or fonts loaded from other sites (fonts are bundled at
build time). A change that adds one needs a good reason and a discussion first.

## Set up

See the [README](README.md): Node from `.nvmrc`, then `npm install` and `npm run dev`.

## Making a change

1. Branch from `main` and keep the change to one thing.
2. Run `npm run lint` and `npm run build` before you push. CI runs both on every pull request.
3. Open a pull request against `main`. It's merged by squashing, so its **title** becomes the
   commit message.

### Commit messages and pull request titles

Use [Conventional Commits](https://www.conventionalcommits.org/): `type(scope): subject`, in
lower case (names keep their capitals) and the imperative, such as
`docs(walkthrough): show the review step`. The types in use are `feat`, `fix`, `docs`, `test`,
`ci`, `build`, `refactor`, `perf` and `chore`. A pull request title is at most 100 characters; a
check on every pull request enforces the form and the length.

There are no changesets here: the site isn't versioned, and every merge to `main` is deployed.

## Content

- Say what Batonstand does for the person using it, in plain words, and only describe what has
  been released. A feature still on a branch of the app waits until it ships.
- Screenshots are WebP, in `src/assets/`. Take them from a released build, and check them for
  anything private (names, paths, repositories) first.
- Links to the app's repository and releases live in `src/lib/links.ts`.

## Code style

TypeScript is strict (`npm run lint` type-checks). Styling is Tailwind CSS. The site is a static
export, so nothing can rely on a server at request time.

## Reporting a problem

Open an issue here for something wrong with the website, and say what you did, what you expected
and what happened. Bugs and ideas about the app itself belong in the
[app's issues](https://github.com/jonathan-fielding/batonstand/issues).

For a security problem, don't open a public issue: use GitHub's private vulnerability report on
this repository's Security tab.
