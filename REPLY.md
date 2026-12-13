Subject: Friday checkout rollout

Hi Hannah,

I would not enable this for every shop on Friday. The demo reproduces duplicate submissions, a declined payment shown as paid, incorrect delivery pricing, and a one-penny confirmation mismatch; it also rejects a reported `+44` number and overflows on a small screen. I have not verified whether production shares these behaviors or checked any real charges.

Before expanding, confirm payment status and duplicate protection with Tom, correct the amount shown/recorded, and run regression checks on those fixes plus mobile checkout. Dele should reconcile the eight reports against the payment provider and order records, then contact affected customers with their verified status and arrange any necessary correction or refund—do not promise either until confirmed. I recommend delaying the broad launch and giving the agency a revised date after staging checks pass.

Thanks
