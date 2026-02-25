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
- Web landing primary feed data reads through RPC contracts.
- Read-only community-topic enrichment for post context is allowed through bounded `communities` lookups when post rows do not include topic label.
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

## BR-14: Modal authentication on landing
- Landing auth entry points must be available in top toolbar and composer.
- Landing must use a single global auth modal host shared by all entry points.
- Authentication flow must happen in modal UI without route navigation to dedicated auth pages.
- Signed-in users must be able to sign out from the top toolbar on both desktop and mobile viewports.
- Modal must offer Google OAuth to all users.
- Modal must offer Apple OAuth only on Apple Safari.
- OAuth sign-in must return to the same landing URL state after provider redirect.
- Email OTP fallback must call `signInWithOtp` with `shouldCreateUser=true` and verify through `verifyOtp` (`type='email'`).

## BR-15: Feed query-state contract
- Landing feed URL state supports `feed` query param with values `explore` and `following`.
- Unknown or missing `feed` values must normalize by viewer context:
  - authenticated viewer defaults to `following`
  - anonymous viewer defaults to `explore`
- `feed` state must compose with search (`q`) and sort (`sort`) params without dropping either param during navigation.

## BR-16: Signed-in feed prioritization
- Signed-in users must have a `Following` feed tab and an `Explore all` tab.
- When authenticated and `feed` is missing, landing defaults to `following`.
- Anonymous users cannot access `following`; requests must coerce to `explore`.
- In following mode, feed data must come from communities followed by the current user only.

## BR-17: Inline composer guidance
- Composer publish form must show lightweight inline requirements near the textarea before submit.
- Inline requirements must include:
  - minimum content length (at least 3 non-whitespace characters)
  - community selection
  - posting policy reminder (publishing only to followed communities)
- Publish button state must be derived from the same requirement model rendered in the UI.

## BR-18: Optimistic publish lifecycle
- Successful publish submit must create an optimistic discussion card immediately at the top of the active feed scope.
- Optimistic cards must be scoped to the currently active feed tab only (`explore` or `following`).
- On insert failure, optimistic cards must be removed immediately (no retry state in-card for v1).
- On insert success, optimistic cards must transition to committed state, then reconcile against canonical feed data in background.
- Reconcile must remove committed optimistic cards once canonical rows for the same post id are present.
- Reconcile strategy:
  - `following`: trigger bounded background RPC reload retries.
  - `explore`: trigger bounded background `router.refresh()` retries.
- If canonical rows do not appear within retry window, committed optimistic cards must be pruned by fallback timeout to avoid stale UI state.

## BR-19: Search typeahead and recent history
- Top toolbar search must provide typeahead suggestions for communities, topics, and authors on desktop and mobile.
- Selecting a suggestion must navigate via URL query params (`q`, preserving `sort` and `feed`) to keep search shareable.
- Search input must provide keyboard navigation for suggestion list (ArrowUp/ArrowDown/Enter/Escape).
- Recent searches must be stored client-side per browser with dedupe and bounded history.
- Empty query focus should prioritize recent searches before live suggestions.

## BR-20: Post context chips
- Each post card must expose clickable context chips for tighter feed slicing:
  - community chip is always rendered from post community title
  - topic chip renders only when topic context is available for the post community
- Topic context should come from post payload when available, with community lookup fallback for missing topic labels.
- Clicking any context chip must navigate through URL state by setting `q` to chip label.
- Context-chip navigation must preserve current `sort` and `feed` query params.
- Post query matching must consider community topic label when available so topic chips return expected post slices.

## BR-21: Skeleton loading polish
- Composer, feed, and rail loading states must render skeleton UI instead of text-only placeholders.
- Skeleton layout must preserve card structure and approximate final dimensions to minimize layout shift.
- Skeleton visuals must work in light and dark mode using Finn theme tokens.
- Skeleton animations must respect reduced-motion preferences.

## BR-22: Personalized feed empty states
- Empty feed/search states must always provide actionable next steps instead of passive text-only copy.
- Action recommendations must be context-aware by feed scope and query state:
  - `Follow communities`
  - `Clear filter` (only when a search query is active)
  - `Explore topics`
- Following-scope empty states must also include `Explore all` as a direct escape hatch back to global feed.
- Empty-state actions must preserve URL-driven sort/feed contracts where applicable.
