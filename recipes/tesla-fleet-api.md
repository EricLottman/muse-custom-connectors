# Tesla Fleet API

Use Tesla vehicle state, charging and commands from Muse.

- Category: Hosted API
- Transport: https://fleet-api.prd.na.vn.cloud.tesla.com
- Auth: OAuth access token
- Maturity: Community recipe, unverified
- Risk: Account access; confirm before writes, sends, purchases or deletes. Money is involved: confirm exact amounts and recipients before any charge, order, label, transfer or payout.
- Source: https://developer.tesla.com/docs/fleet-api
- Found via: Found via Anil-matcha/awesome-muse-connectors, https://github.com/Anil-matcha/awesome-muse-connectors/tree/main/connectors/tesla-fleet-api, 2026-12-27

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named tesla-fleet-api for Tesla Fleet API. Source: https://developer.tesla.com/docs/fleet-api. It should let you use Tesla vehicle state, charging and commands. Connect to https://fleet-api.prd.na.vn.cloud.tesla.com using OAuth access token, entered only through Muse's secure flow, never pasted in chat, and sent only to that service. Verify read-only first with a harmless call (account/profile/list or a small search I name) and show me the result. After that, ask before any write, send, post, purchase, booking, delete or settings change, and confirm exact details first. Money is involved: confirm exact amounts and recipients before any charge, order, label, transfer or payout. If the API or terms have changed, say so plainly instead of guessing.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
