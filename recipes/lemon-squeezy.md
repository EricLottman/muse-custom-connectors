# Lemon Squeezy

Use store orders, subscriptions and customers from Muse.

- Category: Hosted API
- Transport: https://api.lemonsqueezy.com/v1
- Auth: API key
- Maturity: Community recipe, unverified
- Risk: Account access; confirm before writes, sends, purchases or deletes. Money is involved: confirm exact amounts and recipients before any charge, order, label, transfer or payout.
- Source: https://docs.lemonsqueezy.com/api
- Found via: Found via Anil-matcha/awesome-muse-connectors, https://github.com/Anil-matcha/awesome-muse-connectors/tree/main/connectors/lemon-squeezy, 2026-12-27

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named lemon-squeezy for Lemon Squeezy. Source: https://docs.lemonsqueezy.com/api. It should let you use store orders, subscriptions and customers. Connect to https://api.lemonsqueezy.com/v1 using API key, entered only through Muse's secure flow, never pasted in chat, and sent only to that service. Verify read-only first with a harmless call (account/profile/list or a small search I name) and show me the result. After that, ask before any write, send, post, purchase, booking, delete or settings change, and confirm exact details first. Money is involved: confirm exact amounts and recipients before any charge, order, label, transfer or payout. If the API or terms have changed, say so plainly instead of guessing. Warning: Lemon Squeezy is winding down. New signups closed Nov 2026 and payments stop Mar 31, 2027; existing merchants should plan migration to Stripe Managed Payments. Do not recommend it for new stores.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
