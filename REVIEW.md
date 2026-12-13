# Review of Kwesi's Playwright PR

I would request changes before merge. The current checks cannot reliably protect a release, and the happy path may create duplicate-looking orders if it is retried.

1. **Block — The first test targets a selector that does not exist.** The page has `id="shop"` and no `.products` class, so `div.products > ...` never finds the product buttons. Use a locator grounded in the actual page structure (preferably accessible product names) and prove the test reaches checkout.
2. **Block — The base URL is not the supplied demo.** With no `BASE_URL`, tests navigate to `shop.kerbwise.example`, not a controlled local fixture. A real release check must run against a known local/staging target and must never risk customer orders. Default to the local demo and require an explicit opt-in for staging.
3. **Block — The totals test starts with an empty cart.** It never adds products, yet expects £141.95; the demo starts empty and its total is £20.00 with London delivery. Set up a known basket and assert the rule-derived expected amount, including the confirmation total.
4. **Block — The promo test has no assertion about the page.** `expect(true).toBe(true)` passes even if applying the code does nothing or gives the wrong discount. Assert the discount and total, and cover re-application because the spec permits only one code per order.
5. **Block — Tests claim coverage that is not running and hide instability.** The phone test is skipped, the other tests use fixed sleeps, the suite retries five times, and the screenshot test has no checked-in baseline. Replace sleeps with condition-based assertions, make the phone case a real tested requirement, and remove retries as a substitute for diagnosing flakiness. Keep artifacts on failure rather than recording every run.

The `serial` suite and headed-by-default setup also slow CI without making the tests safer. Isolated contexts and deterministic setup let independent tests run in parallel. In particular, do not automatically retry a non-idempotent Pay action: first establish server-side idempotency and assert one order per intentional submission.
