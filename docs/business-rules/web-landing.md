# Web Landing Business Rules

## BR-01: Public safety filter
- Landing data must include only public-safe content.
- Exclude moderated-out, globally banned, and community-banned content.

## BR-02: Approved posts only
- Featured posts must use approved content only.
- Pending/rejected posts must never appear to anonymous visitors.

## BR-03: Deterministic ranking
- Featured communities are ranked by engagement and recency signals.
- Featured posts are ranked by likes/comments and recency.

## BR-04: Contract-first data access
- Web landing reads through RPC contracts, not direct table coupling.
- Contract changes require migration updates in `~/Documents/hybrid/finn/supabase`.

## BR-05: Graceful degradation
- If env or RPC setup is missing, landing must still render and expose app store CTAs.

## BR-06: Deep-link continuity
- Every featured community/post card must resolve to existing web deep-link routes:
  - `/r/{communitySlug}` for communities (canonical)
  - `/post/{postSlug}` for posts
- Legacy `/community/{id}` links must permanently redirect to canonical `/r/{communitySlug}`.

## BR-07: Anonymous read, authenticated write
- Home feed content is publicly readable through anon-safe RPCs.
- Creating posts on web requires a valid authenticated session.
- Post inserts must use the authenticated user id and existing post policies.

## BR-08: Feed-first information hierarchy
- Landing opens directly on feed interactions (top bar + composer + post stream), not a large hero block.
- Sticky navigation elements must not obstruct primary content on desktop or mobile.

## BR-09: Responsive navigation continuity
- Desktop must expose top bar plus side rails.
- Mobile must expose bottom navigation with functional section anchors.

## BR-10: Theme consistency
- Landing must support both light and dark themes.
- Theme toggle state persists client-side; default behavior follows system preference.
- Both themes must consume Finn brand tokens, not hardcoded third-party palette values.

## BR-11: Search query filtering
- Toolbar search uses query param `q` and must be bookmark/share friendly.
- Search filtering is case-insensitive and matches across:
  - communities: title, slug, description, topic label
  - posts: content, community title/slug, user name
  - topics: label
- Search must not change backend RPC contracts; filtering is applied to fetched landing payload.

## BR-12: Follow-gated discussion publishing
- Only authenticated users can publish discussions from landing composer.
- Community dropdown for publish must contain only communities followed by current user (`public.subscriptions`).
- Publish insert must use selected followed community as `community_id`.
- Database insert policy must enforce follow membership to prevent bypass outside UI.
- If user has zero follows, composer must show top-trending community recommendations with one-click `Join`.

## BR-13: Feed sort modes
- Feed sort must support `hot`, `new`, and `top` modes.
- `hot` is default when `sort` query param is missing or invalid.
- Sort mode must be URL-driven and bookmark/share friendly through query param `sort`.
- Search query `q` and sort mode must compose together in landing URL state.
