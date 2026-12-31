# CodeOren

CodeOren’s creative technology studio website. Built with the Next.js App Router, TypeScript, Three.js, and self-hosted Instrument Serif, Manrope and IBM Plex Mono fonts.

## Run locally

Use Node.js 24 LTS and npm. On Windows, extract the ZIP and double-click START.cmd. The first run needs an internet connection to install dependencies. Alternatively, run the commands below.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `npm run build` and `npm start` to preview the production build.

## Configure the site

Copy `.env.example` to `.env.local` and restart the development server or rebuild the production preview after updating it.

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Canonical origin used by metadata and the XML sitemap. Set to the final HTTPS domain. |
| `SITE_INDEXABLE` | Defaults to false for private review. Enable only after publishing is approved. Search engine directives are not access control. |
| `LEAD_WEBHOOK_URL` | Server-only HTTPS destination that accepts JSON for contact, demo and planner submissions. A 2xx response acknowledges receipt. |
| `LEAD_WEBHOOK_TOKEN` | Optional bearer token expected by your endpoint. |
| `TRUSTED_CLIENT_IP_HEADER` | Set to a header overwritten by the hosting proxy with the client address. Leave unset if you do not control proxy behavior. |
| `PUBLIC_CONTACT_EMAIL` | Optional approved contact email. |
| `PUBLIC_WHATSAPP_NUMBER` | Optional international phone number with digits only. |
| `PUBLIC_INSTAGRAM_URL`, `PUBLIC_LINKEDIN_URL` | Optional verified profile URLs. |

The production Node runtime is required for lead submissions. The receiving service should accept the validated enquiry fields in `lib/enquiry.ts`, queue or route the lead, and return 2xx only after intake. Redirects are rejected. Verify delivery with a test enquiry in your staging environment. The browser offers a plain-text download when delivery is unconfigured or an attempted delivery fails. The fallback keeps the brief on the visitor’s device.

Server safeguards include a bounded JSON body, same-origin checks, schema validation, a honeypot, and a per-process request limiter. Configure rate limiting at the hosting edge for a multi-instance deployment. If your host forwards the public site origin through a proxy, preserve the public Host header for the same-origin check.

## Content and assets

- `lib/content.ts` contains brand copy, services, process, FAQ and portfolio entries.
- `app/about`, `app/founder`, `app/privacy` and `app/terms` contain their editorial page copy.
- `public/icon.svg` and `public/mark-mono.svg` contain the symbol variants. `components/brand.tsx` defines the responsive wordmark.
- `public/art` contains optimized concept artwork. See [asset notes](ASSETS.md) for generation prompts.
- Work entries identify team experience through Codenia Technologies. Product mockups and imagery are original concepts using public case study context.
- The Founder page uses the supplied portrait at `public/art/khushboo-mishra.webp`. Approved project screenshots can be added when available.

## Verify

```sh
npm run lint
npm run typecheck
npm run build
npm run test
```

Run the production preview before executing Playwright. Use `TEST_BASE_URL` to override its address. The browser checks use local Chrome on Windows when available. Otherwise install Playwright Chromium with `npx playwright install chromium`. The forms tests expect the downloadable review configuration with no delivery webhook.

Run npm run test:webhook for the local HTTPS fixture check. It uses OpenSSL to create a temporary certificate and verifies intake and rate limiting without sending a real enquiry. Run npm run performance against the running preview to reproduce the mobile and desktop Lighthouse reports.

Screenshots, browser results and Lighthouse captures are generated under `artifacts/`. Lighthouse results are controlled local measurements and real-user Core Web Vitals require production traffic.

## Deployment

1. Deploy to a Node-compatible Next.js host. Use a private preview or require authentication during review.
2. Configure the environment variables for staging. Verify a complete lead delivery and the approved social links.
3. Review the privacy and terms copy against the organization’s actual enquiry handling, hosting and retention practices. If optional tracking or embeds are added later, evaluate whether consent controls are required.
4. Set the approved public URL and metadata, then enable indexing when publication is approved. Deploy the existing build configuration using `npm run build` and `npm start` or the provider’s Next.js adapter.


