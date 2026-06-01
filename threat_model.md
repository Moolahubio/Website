# Threat Model

## Project Overview

MoolaHub is a pnpm-monorepo application with a public marketing site (`artifacts/moolahub`) and a small Express API (`artifacts/api-server`) backed by PostgreSQL via Drizzle. The current production feature set is a public landing page and a public waitlist signup flow that stores email addresses and sends thank-you emails through Resend. A separate mockup sandbox (`artifacts/mockup-sandbox`) exists for design/development work and is out of production scope unless explicit production reachability is introduced.

## Assets

- **Waitlist email addresses** — personally identifiable contact data stored in Postgres. Disclosure enables targeted spam, profiling, and unwanted contact.
- **Outbound email capability** — the Resend integration can send email on behalf of the application. Abuse can damage sender reputation and consume paid service limits.
- **Application secrets** — `DATABASE_URL` and optionally `RESEND_API_KEY` grant access to core infrastructure.
- **Service availability** — the public waitlist endpoint must remain available and should not be easy to abuse for spam, scraping, or resource exhaustion.

## Trust Boundaries

- **Browser to API** — all data submitted from the public landing page to `/api/waitlist` is untrusted and must be validated server-side.
- **API to PostgreSQL** — the API inserts user-submitted email addresses into the database; query construction and response behavior must not leak or corrupt data.
- **API to Resend / Replit Connectors** — the server sends email using privileged credentials or a privileged connector; public callers must not be able to abuse this boundary beyond intended product behavior.
- **Production vs dev-only artifacts** — `artifacts/mockup-sandbox` is a design-only artifact served separately at `/__mockup` and should be ignored for production findings unless deployment scope changes.

## Scan Anchors

- Production entry points: `artifacts/api-server/src/index.ts`, `artifacts/api-server/src/app.ts`, `artifacts/moolahub/src/main.tsx`.
- Highest-risk production code: `artifacts/api-server/src/routes/waitlist.ts`, `artifacts/api-server/src/lib/resend.ts`, `artifacts/api-server/src/middlewares/rateLimit.ts`, `lib/db/src/**`, `lib/api-spec/openapi.yaml`.
- Public surfaces: static site at `/`, unauthenticated API routes under `/api`, currently `/api/healthz` and `/api/waitlist`.
- Dev-only area normally out of scope: `artifacts/mockup-sandbox/**` (`kind = "design"`, `previewPath = "/__mockup"`).

## Threat Categories

### Tampering

Public callers control the request body sent to `/api/waitlist`. The server must reject malformed input, normalize stored email addresses consistently, and ensure untrusted input cannot change database behavior or email-delivery behavior beyond the intended signup action. All database access must remain parameterized.

### Information Disclosure

The application stores email addresses and exposes a public signup endpoint. API responses, error handling, and logs must not reveal whether a third party's email is already present in the waitlist unless that disclosure is an intentional and acceptable product decision. Secrets and infrastructure details must never appear in client code, logs, or error responses.

### Denial of Service

The public waitlist endpoint can trigger database writes and outbound email. The service must bound request rates and avoid letting unauthenticated attackers cheaply consume email-sending quota, database capacity, or application resources. External email calls should fail safely without crashing the API.
Rate-limiting and abuse controls must be keyed on stable server-derived identifiers rather than attacker-controlled request headers alone.

### Elevation of Privilege

The current production surface has no end-user roles or authenticated admin functions, so classic privilege escalation is limited. The main guarantee here is that no injection flaw, unsafe dynamic behavior, or server-side request path allows a public user to gain code execution, arbitrary data access, or unintended control over infrastructure.
