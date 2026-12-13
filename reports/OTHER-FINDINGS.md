# Additional findings beyond the tickets

Ranked by customer and business impact. These are observations in the supplied demo, not assertions about unprovided production services.

## 1. Quantity edits accept invalid values and bypass stock — S1, P0

**Reproduce:** Add one hamper, edit its quantity input to `99`, `0`, `-1`, or `1.5`, then commit the edit by pressing Enter or changing focus. The input has no `min`/`max` constraint and `setQty` stores `Number(value)` without validation.

**Actual / risk:** Quantity may exceed the listed stock, be fractional, or be negative. A negative line can reduce the subtotal and may produce a negative total; oversized quantities can oversell. The add button's stock check does not protect this edit path.

**Expected / next step:** Validate an integer quantity from 1 through current stock at the authoritative order boundary, reject invalid values visibly, and test keyboard edits as well as button additions. Treat server-side validation as essential in production.

## 2. Checkout controls have no persistent visible labels or announced errors — S2, P1

**Reproduce:** Inspect the name, phone, promo and region controls with a screen reader or accessibility tree. The text inputs rely on placeholders; the error region has no live announcement or association to the invalid control.

**Actual / risk:** Placeholder text is not a robust replacement for a persistent label, and a customer relying on assistive technology may not be told which field needs correction or that validation occurred.

**Expected / next step:** Add programmatic labels, connect validation text using `aria-describedby`, and announce errors/status changes. Validate keyboard focus visibility and screen-reader behavior on actual mobile assistive technology.

## 3. Region fee is captured at initialization and depends on prior UI state — S2, P1

This overlaps T-103 but is also a state-integrity issue: `feeShown` is mutable state that can outlive the selected region and is only reset when no promo codes are present. Repeated rendering or applying a promo can therefore make delivery depend on interaction order. Derive the fee from the selected region on every calculation and test region changes both before and after applying a code.

## Not classified as confirmed defects

- The demo's payment is explicitly simulated, and inventory is an in-memory array. I cannot infer real authorization, persistence, or concurrent-stock behavior from this page.
- `checkout-spec.md` says free delivery “over £300,” while the implementation uses `subtotal >= 300` and checks before discount. Exact boundary and discount basis need a product decision; I recorded this as an open question rather than declaring one interpretation correct.
