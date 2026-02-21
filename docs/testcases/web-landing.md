# Web Landing Test Cases

## Setup
- Ensure `.env.local` has:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Run:
  - `npm run lint`
  - `npm run build`
  - `npm run dev`

## TC-01: Landing renders with live data
1. Open `/`.
2. Verify sections: hero, topics, featured communities, featured posts.
3. Expected: no runtime crash, cards are populated.

## TC-02: Missing env vars enters setup mode
1. Remove Supabase vars from `.env.local`.
2. Open `/`.
3. Expected: setup notice appears, page still renders.

## TC-03: Deep-link navigation works
1. Click a community card.
2. Verify canonical route `/r/{communitySlug}` opens.
3. Click a post card.
4. Verify route `/post/{postSlug}` opens.

## TC-06: Legacy community route redirects
1. Open `/community/{id}` directly.
2. Verify permanent redirect to canonical `/r/{communitySlug}`.
3. Expected: destination page renders without crash.

## TC-07: Anonymous users cannot publish
1. Open `/` in a browser without active session.
2. Locate composer card.
3. Expected: sign-in prompt is shown and publish form is not available.

## TC-08: Authenticated users can publish
1. Sign in through composer magic link flow.
2. Select a community and enter valid content (>= 3 chars).
3. Submit form.
4. Expected: insert succeeds and feed refreshes without runtime errors.

## TC-04: Responsive layout
1. Test at 375px, 768px, 1280px widths.
2. Expected: no overlap/cut-off; cards wrap correctly.

## TC-05: Hydration safety
1. Load `/` in dev mode.
2. Expected: no app-introduced hydration mismatch warnings.
3. Note: extension-injected body attributes are tolerated via `suppressHydrationWarning`.
