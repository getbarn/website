# Barn website

The landing page for [Barn](https://github.com/getbarn/barn). It's a static [Astro](https://astro.build) site with plain CSS and a few small scripts.

## Run it

You need Node 22.23.4 or newer.

```sh
npm install
npm run dev        # http://localhost:4321, reloads as you edit
npm run check      # type check
npm run build      # builds to dist/, then checks the copy
npm run preview    # serves dist/
```

`npm run build` fails if a page names a particular AI agent product. CI runs the type check, the build and that check on every push and pull request.

## Where things are

- `DESIGN.md`: the design rules. Read it before you change the page.
- `src/pages/`: the landing page and the 404 page.
- `src/components/`: one file per section, with its CSS.
- `src/scripts/branch-map.ts`: plays the branch map.
- `src/styles/global.css`: colours, type and shared styles.
- `src/data/site.ts`: the repo links, install command, title and description.

## The domain

The site URL is the `site` value in `astro.config.mjs`, and nowhere else. The canonical link and the share image's address come from it. It is `https://getbarn.dev` for now, which isn't confirmed.

## Share image

`public/og.png` is a 1200 by 630 screenshot of `scripts/og.html`. If you change that file, take the screenshot again:

```sh
chromium --headless --allow-file-access-from-files --window-size=1200,630 --screenshot=public/og.png scripts/og.html
```

## Licences

The code is under the [Apache License 2.0](LICENSE). The fonts, Overpass and Geist Mono, are under the SIL Open Font License 1.1. Their licences are in `public/licenses/`, so the site serves them too.
