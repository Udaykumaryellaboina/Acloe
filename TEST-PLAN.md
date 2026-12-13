# Test plan

## What I tested first and why

I started with a clean browser context and the ordinary purchase path: add known products, calculate the displayed amount, enter customer details, pay, and compare the confirmation. It is the highest-value flow and catches a disagreement between what a customer agrees to and what the order records. I then checked one valid promotion, the stock cap, and the £50 minimum because they are explicit business rules that can change what a customer pays or whether the shop can fulfil the order. The three release checks are executable Gherkin scenarios using a shared `Background` and `Given`/`When`/`Then` steps; `playwright-bdd` generates native Playwright tests. They use a local copy of the demo, isolated browser contexts, explicit assertions, and no fixed sleeps or production URL.

I manually reproduced each support report and wrote the steps and actual outcome in `reports/`. Reproductions use a desktop browser for functional issues and a 320 CSS-pixel viewport for the narrow-screen report. I left `shop-demo.html` unchanged: this hand-in is a QA assessment, not an unreviewed checkout implementation.

## What I did not test

The demo explicitly simulates payment and has no real bank, courier, backend, or multi-user inventory. I did not claim to verify a real charge, refund, customer notification, server-side stock reservation, or network retry behavior. The local demo cannot establish whether production has protections absent here. I did not run load, cross-browser, full accessibility, security penetration, or real-device testing. The three release checks cover representative healthy flows, not every reported defect; known failures still need fixes and targeted regression tests before rollout.

## With more time or a real phone

First, pair with Tom to clarify payment state transitions, idempotency, accepted UK mobile formats, free-delivery threshold wording, and whether promotion codes may be re-applied. Add regression tests for declined and duplicate submissions, valid `+44` input, Manchester fee recalculation, repeated-code rejection, and penny-exact confirmation totals once expected behavior is agreed and implemented. Then test at 320px and 200% text/zoom on iOS Safari and Android Chrome, including keyboard and screen-reader use, slow/throttled connections, interrupted requests, and browser refresh/back behavior. Finally, test inventory and duplicate payment behavior against a safe staging backend using test payment credentials and observable order records.
