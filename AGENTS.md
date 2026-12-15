# Eventide

A small events discovery app: a clean event grid with search, category and city
filters, sorting, and an event detail page.

## Stack

- Vite + React (JavaScript, no TypeScript)
- React Router (`/` grid, `/events/:slug` detail)
- Plain CSS in `src/styles.css` (design tokens at the top)
- Sample data lives in `src/data/events.js`; poster images in `public/posters/`

## Run it

```bash
docker compose -f docker-compose.base44.yml up -d --build
```

The dev server runs inside the `web` service on port 3000, with the repo bind
mounted and `npm install` run at container start. Open http://localhost:3000/.

There is no backend, database or secret: the app is fully client-side.

## Sandbox specifics

`vite.config.js` appends `.${BASE44_SANDBOX_HOST_DOMAIN}` to
`server.allowedHosts` **only** when `BASE44_PREVIEW_MODE === "1"`, because the
preview proxy forwards requests with the sandbox host name (which changes when
the environment is recreated). With the flag unset, Vite's default allowlist
applies unchanged. Vite also reads the platform-provided
`__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS`.

## Verify a change

- Frontend edits hot-reload in the preview.
- Check the grid (`/`), the filters (category chips, city select, search, sort —
  all reflected in the URL query string), and an event detail page
  (`/events/neon-nights-festival`).
