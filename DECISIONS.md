# Decisions and open questions

## Assumptions

- I treated checkout-spec.md v3 as the expected behavior and support tickets as customer observations, not proof of live payment outcomes.
- Severity describes customer/business impact; priority describes how soon the team should act. `S1` is critical integrity or trust risk, `S2` materially wrong/blocked checkout, `S3` workaround or limited impact, and `S4` cosmetic. `P0` means stop rollout until fixed, `P1` before broad launch, `P2` next planned release, and `P3` backlog.
- A “UK mobile number” may include international `+44` notation because a customer reports using it on the site before. Hannah/Tom should confirm normalization and validation rules before that exact example is treated as the final acceptance rule.
- The static demo is a simulation. Findings describe its behavior; they do not prove that the absent production payment or inventory services have the same defect.

## What I chose to leave out

- I did not patch the checkout or redesign its payment flow. The source is the exercise's release candidate and there is no product owner available to approve behavior changes; changing it would hide rather than report the evidence.
- I did not add tests that intentionally fail against known defects to the default release command. The three checks are passing baselines for a healthy journey and explicit spec rules. The open defects are documented separately and must be fixed with focused regression checks before release approval.
- I did not characterize the customer's “weird name” as a cross-customer exploit. The demo renders the entered name as HTML, but has no shared order view; the report records the observed markup interpretation and asks for safe text rendering.
- I did not claim the client-side stock reset, simulated payment, or lack of a bank decline response mirrors production. Those require staging evidence.

## Questions

- **Hannah:** Is Friday's advert reversible or can rollout be held to a small, monitored pilot while the payment and total issues are corrected?
- **Tom:** What is the authoritative payment lifecycle and idempotency key? Which UK mobile formats should be accepted? Should the £300 free-delivery rule mean strictly over £300 or £300 and above, and is the threshold before or after discounts? How should a promo re-application behave?
- **Dele:** Can support identify affected order IDs and confirm actual bank authorization/capture status for reports of duplicates or declined payments? What phone/device sizes and assistive settings are most common among complainants?
