# Elai.io

Use AI avatar videos from text from Muse.

- Category: Hosted API
- Transport: https://apis.elai.io/api/v1
- Auth: API key
- Maturity: Community recipe, unverified
- Risk: Account access; confirm before writes, sends, purchases or deletes.
- Source: https://elai.io/
- Found via: Found via Anil-matcha/awesome-muse-connectors, https://github.com/Anil-matcha/awesome-muse-connectors/tree/main/connectors/elai, 2026-12-27

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named elai for Elai.io. Source: https://elai.io/. It should let you use AI avatar videos from text. Connect to https://apis.elai.io/api/v1 using API key, entered only through Muse's secure flow, never pasted in chat, and sent only to that service. Verify read-only first with a harmless call (account/profile/list or a small search I name) and show me the result. After that, ask before any write, send, post, purchase, booking, delete or settings change, and confirm exact details first. If the API or terms have changed, say so plainly instead of guessing.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
