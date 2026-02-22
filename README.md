# Finn Web

Standalone Next.js web project for Finn content landing page and deep-link fallback routes.

## Requirements
- Node 20+
- npm 10+

## Setup
```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Supabase Environment
Copy `.env.example` to `.env.local` and set:
- `NEXT_PUBLIC_SUPABASE_URL` (from mobile repo `EXPO_PUBLIC_SUPABASE_URL`)
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (from mobile repo `EXPO_PUBLIC_SUPABASE_ANON_KEY`)

Supabase schema/migrations remain owned by `../../hybrid/finn/supabase`.

## Store Link Constants
Store URLs are project constants in `store-links.ts`:
- `APP_STORE_URL`
- `PLAY_STORE_URL`

Current overrides point to direct App Store and Google Play listings.
If overrides are cleared, fallback search URLs keep badges clickable.

## Scripts
- `npm run dev`
- `npm run lint`
- `npm run build`
- `npm run start`

## Landing Data Contract
The landing page reads public data through RPC endpoints:
- `get_web_featured_communities(limit_count)`
- `get_web_featured_posts(limit_count, offset_count)`
- `get_popular_topics(limit_count)`

Anonymous users can read the feed. Creating posts from the web home feed requires authentication.

See `docs/architecture/adr-0001-supabase-source-of-truth.md` for ownership details.

## Vercel
- Import this repository in Vercel.
- Set the production domain to `finnsocial.fun` and add `www.finnsocial.fun`.

## Deep Linking
The app serves:
- `/.well-known/apple-app-site-association`
- `/.well-known/assetlinks.json`
- `/post/[id-or-slug-token]`
- `/r/[slug]` (canonical community route)
- `/community/[id]`

Notes:
- Community cards resolve to `/r/[slug]`.
- Legacy `/community/[id]` routes are kept and permanently redirect to canonical `/r/[communitySlug]`.

`proxy.ts` redirects `www.finnsocial.fun` to `finnsocial.fun` (except `/.well-known/*`).
