# Contributing

Everyone on campus will use this map, so check your change the way a fresher who has never been to the campus would.

## Setup

You need Node.js 22.18 or newer (24 recommended).

```sh
npm install
npm run dev
```

Before pushing, run:

```sh
npm run check-data
npm test
npm run typecheck
```

## Adding or fixing a place

1. Read [data/README.md](data/README.md), especially where data may and may not come from.
2. Add one line to `data/places.geojson`. Copy an existing line and change it.
3. Run `npm run fix-data`, then `npm run check-data`.
4. Open the map with `npm run dev` and check that your dot sits on the right building.

If the place is wrong or missing on OpenStreetMap itself, you're welcome to fix it there too, and link your OpenStreetMap changeset in the pull request.

## Picking an issue

Comment on an open issue to ask for it, and wait to be assigned before starting. If the issue asks for a proposal, post your plan as a comment first and wait for a maintainer to agree.

## Pull requests

- One issue per pull request, from a branch in your fork. The pull request must close that issue (`Closes #12`), and you must be assigned to it.
- The title says what the pull request does, e.g. "Add the Electrical Engineering department". It becomes the commit message when merged, so leave out issue numbers and prefixes like `feat:`.
- If it isn't finished yet, open it as a draft. You still get a preview link.
- Add or update tests in `test/` if you change how the data is checked or how something is computed.

Every pull request needs a screenshot of your change on the map (before and after, if you changed something that was already there). Add a screen recording if it involves clicking, dragging or animation.

A bot comments a preview link on your pull request a few minutes after you open it. It's the map built from your branch, so check that your change shows up there, ideally on your phone too.

You can use AI tools, but say which ones in the pull request, and be ready to explain your code. An AI tool can't tell you where the library's entrance is: for data, trust only OpenStreetMap and your own eyes.
