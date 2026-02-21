# Repository Guidelines

## Project Structure & Module Organization
- `app/` contains Next.js App Router entry points (`layout.tsx`, `page.tsx`) and route segments.
- `app/components/` holds reusable UI components.
- Deep-link fallback routes live in `app/post/[id]/page.tsx` and `app/community/[id]/page.tsx`.
- Core config/constants live at the repo root (`next.config.ts`, `proxy.ts`, `brand.ts`, `store-links.ts`).
- Static files are in `public/`, including app-link files in `public/.well-known/`.
- Pertinent Supabase migration files are under `~/Documents/hybrid/finn/supabase`.

## Build, Test, and Development Commands
- `npm ci`: install dependencies from `package-lock.json` (Node 20+, npm 10+).
- `npm run dev`: start local development at `http://localhost:3000`.
- `npm run lint`: run ESLint using Next.js core-web-vitals + TypeScript rules.
- `npm run build`: produce a production build and surface type/route issues.
- `npm run start`: run the production server after building.

## Coding Style & Naming Conventions
- Use TypeScript in strict mode; prefer explicit types for props and route params.
- Follow existing formatting: 2-space indentation, semicolons, and single quotes.
- Use PascalCase for components/types (`LinkFallback`, `RouteParams`).
- Use UPPER_SNAKE_CASE for exported constants (`APP_STORE_URL`) and camelCase for local variables.
- Keep route folders lowercase and use the App Router pattern `app/<segment>/page.tsx`.

## Testing Guidelines
- No dedicated automated test framework is configured yet.
- Required pre-PR checks: `npm run lint` and `npm run build`.
- Treat every change as test-oriented work: add/update validation steps and keep behavior verifiable.
- For linking/routing updates, manually verify `/post/<id>`, `/community/<id>`, `/.well-known/apple-app-site-association`, and `/.well-known/assetlinks.json`.

## Engineering Principles
- Always prioritize code quality and maintainability in implementation and review.
- Always evaluate React rerendering and runtime performance; avoid unnecessary renders.
- Always prefer testing-friendly, decoupled design.
- Apply Clean Architecture principles and keep solutions DRY and YAGNI.
- Avoid oversized files; split complex screens/logic into smaller focused components, hooks, or utilities.

## Documentation Policy
- Use `docs/` as the home for project documentation.
- Document use cases, test cases, business rules, and other project context.
- Update documentation whenever code or behavior changes; updates are required for features, fixes, and refactors.

## Commit & Pull Request Guidelines
- Follow Conventional Commits (current history uses `feat:`), e.g. `fix(proxy): keep well-known paths unredirected`.
- Keep commits focused; separate behavior changes from refactors.
- PRs should include a summary, linked issue (when available), UI screenshots, and validation steps.

## Security & Configuration Tips
- Do not commit secrets; keep environment-specific values out of source.
- Update `store-links.ts` and `.well-known` files carefully, since incorrect IDs or fingerprints break universal/app links.
