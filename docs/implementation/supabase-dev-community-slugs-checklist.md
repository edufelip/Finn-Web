# Supabase Dev Rollout Checklist: Community/Post Slugs

Use this checklist in `~/Documents/hybrid/finn/supabase`.

## Scope
- Introduce stable slugs for communities and posts.
- Keep legacy numeric IDs valid.
- Roll out to **dev** only for now.

## Migration Tasks (Dev)
1. Add `slug` column to community and post entities.
2. Backfill existing rows with deterministic slug values.
3. Add unique indexes for slug columns.
4. Update/introduce RPC contracts consumed by web:
- `get_web_featured_communities(limit_count)` returns `slug`.
- `get_web_featured_posts(limit_count, offset_count)` returns `slug` and `community_slug`.
- `get_web_community_slug(community_id)` returns canonical community slug for legacy redirects.
5. Verify RLS allows anon-safe reads for returned slug fields.

## Contract Expectations from Web
- Community route token: `/r/{communitySlug}`
- Post route token: `/post/{postSlug}`
- Legacy community deep links: `/community/{id}` redirect to `/r/{slug-or-id}` on web.

## Dev-Only Push Reminder
1. Link/select the Supabase **dev** project.
2. Run migration push against **dev** only.
3. Validate web in dev/staging.
4. Do not promote to prod until explicit approval.
