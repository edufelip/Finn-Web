# Web Landing Test Cases

## Setup
- Ensure `.env.local` has:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Run:
  - `npm run lint`
  - `npm run test`
  - `npm run build`
  - `npm run dev`

## TC-01: Landing renders with live data
1. Open `/`.
2. Verify sections: sticky top bar, composer, featured posts, community rail (desktop), insights rail (desktop).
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
3. Expected: `Log in to start discussion` CTA is shown and publish form is not available.

## TC-08: Authenticated users can publish
1. Sign in through landing OTP modal flow.
2. Verify community dropdown contains only communities the user follows.
3. Select a followed community and enter valid content (>= 3 chars).
4. Submit form.
5. Expected: a new optimistic card appears immediately at top of current feed scope.
6. Expected: card status transitions from `Publishing...` to `Synced` when insert succeeds.
7. Expected: no full feed refresh is required to see the newly published discussion.

## TC-04: Responsive layout
1. Test at 375px, 768px, 1280px widths.
2. Expected: no overlap/cut-off; cards wrap correctly.
3. At 375px, verify bottom navigation is visible and does not block interactive controls.

## TC-09: Mobile bottom navigation anchors
1. Open `/` at 375px width.
2. Tap `Topics`, `Pulse`, and `App` in bottom navigation.
3. Expected: viewport jumps to `#topics`, `#pulse`, and `#downloads` sections.
4. Tap center `+` action.
5. Expected: viewport jumps to `#composer`.

## TC-10: Dark mode toggle and persistence
1. Open `/` and click the top-bar color mode toggle.
2. Expected: colors switch between light and dark with readable contrast.
3. Refresh the page.
4. Expected: previously selected mode is preserved.
5. Clear `finn:theme-mode` local storage key and reload.
6. Expected: mode follows system preference.
7. Set an explicit mode with the toggle, then change OS theme preference.
8. Expected: explicit app selection remains unchanged until user toggles again.

## TC-11: Toolbar search filters landing content
1. Open `/`.
2. Enter a query in top toolbar search and submit.
3. Expected: URL includes `?q=<query>`.
4. Expected: search summary card appears and shows matched counts for posts/communities/topics.
5. Expected: feed cards and side rails reflect filtered datasets.

## TC-12: Search clear and empty state
1. Open `/` with `?q=<query-that-has-no-post-match>`.
2. Expected: posts section shows “No posts match” empty state.
3. Click `Clear` in toolbar or summary card.
4. Expected: URL returns to `/` and full landing dataset is restored.

## TC-13: Store badges are clickable
1. Open `/` and scroll to the `Join the conversation from anywhere.` card.
2. Click both store badges.
3. Expected: each badge opens a valid external URL in a new tab.
4. Expected: no disabled badge rendering on landing.

## TC-14: Authenticated user without follows cannot publish
1. Sign in with a user that has zero `public.subscriptions` rows.
2. Open `/` and scroll to composer.
3. Expected: composer shows top-trending community recommendations with `Join` action.
4. Click `Join` on one recommendation.
5. Expected: user is subscribed, publish form appears, and selected community equals joined community.

## TC-15: Policy blocks posting to non-followed community
1. Sign in with a valid user.
2. Attempt insert into `public.posts` using a community not present in user subscriptions (via SQL editor or API call).
3. Expected: insert is rejected by `posts_insert_own` policy.

## TC-16: Feed sort modes are functional
1. Open `/` and note the first 3 posts in default mode.
2. Click `New`.
3. Expected: URL includes `?sort=new` (or `?q=<query>&sort=new` when searching) and feed order updates by recency.
4. Click `Top`.
5. Expected: URL includes `sort=top` and feed order updates by engagement.
6. Click `Hot`.
7. Expected: feed order updates to hot ranking and URL removes `sort` when no other query params exist.

## TC-17: Modal auth entry points from toolbar and composer
1. Open `/` while signed out.
2. Click `Log in` in top toolbar.
3. Expected: modal opens without route navigation.
4. Expected: `Continue with Google` is visible.
5. Sign out and click `Log in to start discussion` from composer.
6. Expected: same modal appears from composer entry point.
7. Verify only one modal instance opens (no duplicated overlays/handlers).

## TC-18: Modal auth methods by platform
1. Open modal on Android/Windows device.
2. Expected: Google + email OTP are visible; Apple button is hidden.
3. Open modal on iOS/macOS Safari.
4. Expected: Google + Apple + email OTP are visible.
5. Open modal on iOS/macOS non-Safari browser.
6. Expected: Apple button is hidden.
7. Trigger Google OAuth and complete login.
8. Expected: callback returns to landing URL and signed-in UI is shown.
9. Trigger email OTP fallback and complete verification.
10. Expected: session is created and composer unlocks.

## TC-19: Signed-in toolbar controls on mobile
1. Sign in on `/`.
2. Switch to 375px viewport width.
3. Expected: top toolbar shows `Sign out` control on mobile.
4. Click `Sign out`.
5. Expected: session ends and `Log in` trigger returns.

## TC-20: Feed query-state composes with search and sort
1. Open `/?feed=following`.
2. Submit a toolbar search query.
3. Expected: URL keeps `feed=following` and adds/updates `q`.
4. Click `Top` in sort tabs.
5. Expected: URL keeps `feed=following` and includes `sort=top`.
6. Click `Clear` in search summary/toolbar.
7. Expected: `q` is removed and `feed=following` remains.

## TC-21: Signed-in users default to Following tab
1. Sign in and open `/` without `feed` query param.
2. Expected: landing updates to `feed=following` and shows `Following` as active tab.
3. Expected: only followed-community posts are displayed.

## TC-22: Feed scope tabs for signed-in users
1. While signed in, verify both `Following` and `Explore all` tabs are visible.
2. Click `Explore all`.
3. Expected: URL includes `feed=explore` and feed switches to global posts.
4. Click `Following`.
5. Expected: URL includes `feed=following` and feed switches back.

## TC-23: Anonymous user cannot stay on Following scope
1. While signed out, open `/?feed=following`.
2. Expected: landing coerces to `feed=explore` and no following-only data is requested.

## TC-24: Composer inline requirements are visible and live
1. Sign in and open `/`.
2. Scroll to composer publish form (must have at least one followed community).
3. Expected: inline requirement list is visible near textarea and includes:
   - minimum 3 characters
   - community selected
   - posting policy reminder
4. Clear discussion text.
5. Expected: minimum length requirement shows incomplete state and publish button is disabled.
6. Enter at least 3 non-whitespace characters.
7. Expected: minimum length requirement turns complete.
8. Change community selection.
9. Expected: community + posting policy requirements remain complete only for valid followed community options.
10. Expected: publish button is enabled only when all requirement items are complete.

## TC-25: Optimistic publish is scoped to active tab
1. Sign in and switch to `Following`.
2. Publish a valid discussion.
3. Expected: optimistic card appears only in `Following`.
4. Switch to `Explore all`.
5. Expected: optimistic card does not appear there unless/until canonical explore data includes it.
6. Repeat while starting in `Explore all`.
7. Expected: optimistic card appears only in `Explore all`.

## TC-26: Optimistic publish failure rollback
1. Sign in and prepare a valid discussion in composer.
2. Simulate insert failure (offline mode, blocked policy, or server-side forced error).
3. Submit form.
4. Expected: optimistic card appears briefly, then disappears immediately on failure.
5. Expected: composer shows error message and user can retry without page refresh.

## TC-27: Optimistic reconcile fallback prune
1. Sign in and publish a valid discussion.
2. Simulate canonical feed not returning the new post id during retries (e.g., temporary RPC lag/filter mismatch).
3. Wait for reconcile fallback timeout window.
4. Expected: committed optimistic card is removed automatically to prevent stale feed state.

## TC-28: Search typeahead suggestions and URL navigation
1. Open `/` on desktop viewport (`md` and above), then repeat on mobile viewport (`375px`).
2. Focus top toolbar search input and type `lea`.
3. Expected: suggestion list opens with matching communities/topics/authors.
4. Press ArrowDown and Enter on one suggestion.
5. Expected: URL updates with `?q=<selected>` and preserves existing `sort`/`feed` params.
6. Expected: feed rerenders according to selected query.

## TC-29: Recent searches lifecycle
1. Submit at least 2 different toolbar searches.
2. Clear input and focus search field.
3. Expected: recent searches appear in suggestion popover.
4. Click `Clear` in recents popover header.
5. Expected: recent list is removed for this browser session storage key and no recents are shown.

## TC-30: Search keyboard accessibility
1. Focus toolbar search input.
2. Type query that yields multiple suggestions.
3. Expected: ArrowDown/ArrowUp cycles active option.
4. Press Escape.
5. Expected: suggestion popover closes.
6. Press Enter with an active suggestion.
7. Expected: selected suggestion runs URL-based search.

## TC-31: Post context chips narrow feed slices
1. Open `/` and locate any feed post card.
2. Expected: each post shows a clickable community chip.
3. If topic context exists, expected: topic chip also appears (prefixed with `#`).
4. Click community chip while current URL includes `sort` and/or `feed`.
5. Expected: landing navigates to `?q=<community>&...` while preserving existing `sort` and `feed`.
6. Click topic chip (when present).
7. Expected: landing navigates to `?q=<topic>&...` while preserving existing `sort` and `feed`.
8. Expected: feed rerenders with tighter post slice for selected chip context.

## TC-32: Topic chip query matches posts
1. Open `/` with posts that have known community topics.
2. Click a topic chip on a post card.
3. Expected: at least the source post (or equivalent topic-matching posts) remains in feed results.
4. Expected: no fallback/no-op navigation; URL query `q` reflects the clicked topic label.
5. Expected: topic chip still appears for posts whose community is not present in the featured-community side rail (lookup fallback path).

## TC-33: Composer loading uses skeletons
1. Open `/` and force delayed auth/community fetch (slow network).
2. Expected: composer loading state shows skeleton placeholders, not text-only loading copy.
3. Expected: skeleton transitions to real composer controls once data resolves.

## TC-34: Following feed loading uses skeletons
1. Sign in and switch to `Following`.
2. Simulate slow following-feed fetch.
3. Expected: feed column shows post-card skeleton list instead of text-only loading message.
4. Expected: resolved posts replace skeletons with no major layout jump.

## TC-35: Route loading covers rail/composer/feed
1. Navigate between landing states that trigger server render (`q`, `sort`, `feed` changes).
2. Expected: route-level loading UI shows skeletons for composer, feed, and rail.
3. Expected: skeletons respect light/dark mode and remain subtle under reduced-motion preferences.

## TC-36: Personalized empty-state actions in Following
1. Sign in and open `/?feed=following&q=<query-with-no-following-results>`.
2. Expected: feed empty card shows contextual actions including:
   - `Follow communities`
   - `Clear filter`
   - `Explore topics`
   - `Explore all`
3. Click `Clear filter`.
4. Expected: query is removed while remaining in `feed=following`.
5. Click `Explore all`.
6. Expected: URL switches to `feed=explore`.

## TC-37: Personalized empty-state actions in Explore search
1. Open `/?q=<query-with-no-results>` in explore scope (anonymous or authenticated).
2. Expected: empty card shows:
   - `Follow communities`
   - `Clear filter`
   - `Explore topics`
3. Click `Follow communities`.
4. Expected: navigation targets composer anchor (`#composer`) with feed context preserved.
5. Click `Explore topics`.
6. Expected: navigation targets topics anchor (`#topics`) with feed context preserved.

## TC-05: Hydration safety
1. Load `/` in dev mode.
2. Expected: no app-introduced hydration mismatch warnings.
3. Note: extension-injected body attributes are tolerated via `suppressHydrationWarning`.
