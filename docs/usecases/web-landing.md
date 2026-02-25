# Web Landing Use Cases

## UC-01: Anonymous visitor views featured communities
- Actor: anonymous visitor
- Trigger: open `/`
- Precondition: Supabase anon key configured
- Main flow:
1. Web calls `get_web_featured_communities(limit_count)`.
2. UI renders community cards with title, description, counts, and topic.
3. User can click to canonical `/r/{communitySlug}` deep-link fallback page.

## UC-02: Anonymous visitor views featured posts
- Actor: anonymous visitor
- Trigger: open `/`
- Main flow:
1. Web calls `get_web_featured_posts(limit_count, offset_count)`.
2. UI renders post excerpt, author, community, likes, and comments.
3. User can switch feed order using `Hot`, `New`, and `Top`.
4. Landing updates URL sort state with `?sort=<mode>` (except default `hot`) and rerenders ordered posts.
5. User can click to `/post/{postSlug}` deep-link fallback page.

## UC-05: Legacy community links remain valid
- Actor: anonymous visitor
- Trigger: open `/community/{id}` from historical links
- Expected behavior:
1. Route permanently redirects to canonical `/r/{communitySlug}` when available.
2. User still lands on a valid deep-link fallback page.

## UC-06: Anonymous visitor sees social feed shell
- Actor: anonymous visitor
- Trigger: open `/`
- Main flow:
1. User sees feed-first layout with sticky top bar, community rail, feed column, and insights rail.
2. User can read post cards and community/topic context.
3. Composer remains visible but requires authentication for write actions.

## UC-08: Mobile visitor navigates feed shell
- Actor: anonymous visitor
- Trigger: open `/` on small viewport
- Main flow:
1. User sees feed-first layout with mobile bottom navigation.
2. User can jump to key sections (`#topics`, `#composer`, `#pulse`, `#downloads`).
3. Feed content remains readable with no blocked controls.

## UC-09: Visitor switches color mode
- Actor: anonymous or authenticated visitor
- Trigger: press color mode toggle in top bar
- Main flow:
1. User toggles between light and dark mode.
2. Selected mode persists for subsequent visits in local storage.
3. If no explicit selection exists, landing follows system theme preference.

## UC-10: Visitor searches from top toolbar
- Actor: anonymous or authenticated visitor
- Trigger: submit query in top toolbar search input
- Main flow:
1. User types a search query and submits.
2. Landing reloads with `?q=<query>` and filters communities, posts, and topics.
3. Search summary appears with matched counts and clear action.
4. If no posts match, feed shows an empty-state message for posts.

## UC-17: Visitor uses search typeahead and recent history
- Actor: anonymous or authenticated visitor
- Trigger: focus top toolbar search input (desktop or mobile) and type
- Main flow:
1. Visitor focuses the search input and sees recent searches when query is empty.
2. Visitor types at least one character and sees ranked suggestions for communities, topics, and authors.
3. Visitor navigates suggestions via keyboard arrows or pointer.
4. Visitor selects a suggestion (Enter/click).
5. Landing navigates using URL-based search (`q`) while preserving active `sort` and `feed`.
6. Selected/entered query is saved to recent searches in browser storage.

## UC-18: Visitor narrows feed through post context chips
- Actor: anonymous or authenticated visitor
- Trigger: click community/topic chip on a post card
- Main flow:
1. Visitor sees context chips on each post card:
   - community chip (always)
   - topic chip (when topic context is available)
2. Visitor clicks one chip.
3. Landing navigates with URL-based search (`q`) set to the chip label while preserving active `sort` and `feed`.
4. Feed rerenders with tighter results scoped by selected community/topic context.

## UC-19: Visitor sees intentional loading states
- Actor: anonymous or authenticated visitor
- Trigger: landing load/refresh or authenticated feed/composer async fetch
- Main flow:
1. Visitor encounters loading state for composer, feed, or rail content.
2. UI renders structured skeleton placeholders matching final card layouts.
3. Content resolves and replaces skeletons without abrupt layout jumps.

## UC-20: Visitor receives guided next actions on empty feed states
- Actor: anonymous or authenticated visitor
- Trigger: feed slice or search result resolves with zero posts
- Main flow:
1. Visitor reaches an empty feed/search state.
2. Landing renders contextual recommendation actions, not passive copy only.
3. Visitor can take immediate next steps through CTA actions:
   - `Follow communities`
   - `Clear filter` (when query exists)
   - `Explore topics`
   - `Explore all` (for following-scope empty states)
4. CTA navigation preserves URL-driven sort/feed behavior while guiding toward non-empty slices.

## UC-13: Visitor keeps feed scope while navigating query/sort
- Actor: anonymous or authenticated visitor
- Trigger: open `/` with an explicit `feed` query param and interact with search/sort controls
- Main flow:
1. User opens landing with `feed=<scope>`.
2. User submits search or changes sort mode.
3. Landing keeps the same `feed` scope in URL while updating `q` and/or `sort`.
4. User can clear search without dropping the current `feed` scope.

## UC-14: Signed-in visitor opens following-first feed
- Actor: authenticated visitor
- Trigger: open `/` without explicit `feed` query
- Main flow:
1. Landing resolves authenticated session.
2. Feed defaults to `Following`.
3. Posts load from followed communities only.
4. User can switch to `Explore all` and return to `Following` via scope tabs.

## UC-12: Visitor signs in from modal on landing
- Actor: anonymous visitor
- Trigger: click `Log in` from top toolbar or composer
- Main flow:
1. User opens modal on landing (no route navigation).
2. User chooses one auth method: Google OAuth (`Continue with Google`), Apple OAuth on Apple Safari (`Continue with Apple`), or email OTP fallback.
3. For OAuth methods, web calls `supabase.auth.signInWithOAuth` and returns to the same landing URL.
4. For OTP fallback, web calls `supabase.auth.signInWithOtp` (`shouldCreateUser=true`) then `supabase.auth.verifyOtp` (`type='email'`).
5. Session is established in-place and composer unlocks after return/verification.

## UC-07: Authenticated user creates a post from web
- Actor: authenticated user
- Trigger: submit composer form on `/`
- Main flow:
1. User signs in via landing modal auth flow.
2. Web loads communities the user follows from `public.subscriptions`.
3. User selects one followed community in the dropdown and writes discussion content.
4. Web inserts a new row in `public.posts` with authenticated `user_id` and selected `community_id`.
5. Feed immediately shows an optimistic card at top in the currently active feed scope.
6. On successful insert, optimistic card transitions to committed state and background reconcile starts.
7. Reconcile removes the optimistic card after canonical feed data includes the persisted post id.
8. If canonical data does not include persisted post within retry window, fallback prune removes stale optimistic card.

## UC-11: Authenticated user has no followed communities
- Actor: authenticated user
- Trigger: open composer on `/` with zero rows in `public.subscriptions` for current user
- Main flow:
1. User is authenticated and opens the composer.
2. Web resolves an empty followed-community list and shows top-trending recommendations.
3. User taps `Join` on one recommended community.
4. Web inserts `public.subscriptions` and reloads followed communities.
5. Composer transitions to publish form with selected joined community.

## UC-15: Authenticated user validates publish requirements inline
- Actor: authenticated user
- Trigger: type in composer textarea and/or change community selection
- Main flow:
1. User sees inline requirement hints near textarea before submitting.
2. Requirement statuses update live as content and selected community change.
3. Publish button enables only when all requirements are met:
   - minimum 3 characters
   - community selected
   - posting policy requirement satisfied (followed community target)

## UC-16: Optimistic publish fails
- Actor: authenticated user
- Trigger: submit composer form but insert fails
- Main flow:
1. User submits a valid discussion.
2. Feed inserts an optimistic card at top immediately.
3. Insert request fails (network/policy/server error).
4. Optimistic card is removed immediately.
5. Composer surfaces failure state message and keeps user input for correction/resubmit.

## UC-03: Missing or misconfigured env
- Actor: maintainer
- Trigger: deploy or run app without Supabase env vars
- Expected behavior:
1. Landing does not crash.
2. UI shows setup-mode notice.
3. Maintainer adds `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## UC-04: RPC returns empty dataset
- Actor: anonymous visitor
- Trigger: open `/` when no public content is available
- Expected behavior:
1. Landing loads successfully.
2. Empty-state note is shown.
3. Store CTAs remain accessible.
