# Finn Web

Standalone Next.js web project for Finn landing page and deep-link fallback routes.

## Requirements
- Node 20+
- npm 10+

## Setup
```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Store Link Constants
Store URLs are project constants in `store-links.ts`:
- `APP_STORE_URL`
- `PLAY_STORE_URL`

If these values are empty, store badges render in disabled state.

## Scripts
- `npm run dev`
- `npm run lint`
- `npm run build`
- `npm run start`

## Vercel
- Import this repository in Vercel.
- Set the production domain to `finnsocial.fun` and add `www.finnsocial.fun`.

## Deep Linking
The app serves:
- `/.well-known/apple-app-site-association`
- `/.well-known/assetlinks.json`
- `/post/[id]`
- `/community/[id]`

`proxy.ts` redirects `www.finnsocial.fun` to `finnsocial.fun` (except `/.well-known/*`).
