# ADR-0001: Supabase Ownership and Web Landing Data Contract

## Status
Accepted - 2026-02-19

## Context
Finn is split into two repositories:
- Mobile app: `../../hybrid/finn`
- Web landing: `../../web/finn`

The mobile repository already owns Supabase migrations, policies, seed scripts, and operational scripts.

## Decision
Use `../../hybrid/finn/supabase` as the single source of truth for:
- SQL migrations
- RLS policies
- RPC contracts for public landing data

The web repository consumes only public, anon-safe RPC endpoints. It does not own schema or policy migrations.

## Consequences
- All backend data model changes start in mobile migrations.
- Web can move fast on UI without duplicating backend logic.
- Cross-repo coordination is required for contract changes.

## Required RPCs
- `get_web_featured_communities(limit_count int)`
- `get_web_featured_posts(limit_count int, offset_count int)`
- Existing `get_popular_topics(limit_count int)`

## Security Boundary
- Web uses `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- Service role key must not be exposed to browser code.
- RPCs must enforce moderation/bans and only return public-safe fields.
