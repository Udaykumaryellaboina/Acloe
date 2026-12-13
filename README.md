# Acloe

## Kerbwise checkout QA

This repository contains the QA hand-in for the supplied checkout demo. The demo is intentionally unchanged: the reports document defects that are still reproducible, while three automated BDD scenarios cover reliable customer journeys and core order rules. Scenarios are written in Gherkin and use `Background`, `Given`, `When`, `Then`, and `And`; `playwright-bdd` generates Playwright tests from the feature file and step definitions.

## Run the checks

Requirements: Node.js and npm.

```powershell
npm ci
npx playwright install chromium
npm test
```

`npm test` generates tests from `features/checkout.feature`, then runs them in Playwright. Playwright starts a small local-only server for `shop-demo.html`; no production site, payment provider, or customer data is used. Each scenario gets an isolated browser context. To watch the tests:

```powershell
npm run test:headed
```

## Contents

- [`reports/`](reports/) — one reproduction report for each support ticket.
- [`features/checkout.feature`](features/checkout.feature) — readable checkout scenarios and shared Background.
- [`steps/checkout.steps.ts`](steps/checkout.steps.ts) — Given/When/Then implementations using Playwright.
- [`TEST-PLAN.md`](TEST-PLAN.md) — priorities, exclusions, and next coverage.
- [`DECISIONS.md`](DECISIONS.md) — assumptions, scope choices, and questions for the team.
- [`REVIEW.md`](REVIEW.md) — review of Kwesi's proposed tests.
- [`REPLY.md`](REPLY.md) — recommendation to Hannah.

The green automated suite is not evidence that the eight reported defects are fixed. See the reports and release recommendation before enabling this checkout for more shops.
