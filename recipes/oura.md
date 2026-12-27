# Oura Ring

Use sleep, readiness, activity and heart rate from Muse.

- Category: Hosted API
- Transport: https://api.ouraring.com/v2
- Auth: OAuth: register your own app at cloud.ouraring.com/oauth/applications, client ID and secret through the secure flow
- Maturity: Community recipe, unverified
- Risk: Read-only public/account data; respect rate limits.
- Source: https://cloud.ouraring.com/docs/
- Found via: Found via Anil-matcha/awesome-muse-connectors, https://github.com/Anil-matcha/awesome-muse-connectors/tree/main/connectors/oura, 2026-12-27

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named oura for Oura Ring. Source: https://cloud.ouraring.com/docs/. It should let you use sleep, readiness, activity and heart rate. Connect to https://api.ouraring.com/v2 using personal access token / OAuth, entered only through Muse's secure flow, never pasted in chat, and sent only to that service. Verify read-only first with a harmless call (account/profile/list or a small search I name) and show me the result. After that, ask before any write, send, post, purchase, booking, delete or settings change, and confirm exact details first. If the API or terms have changed, say so plainly instead of guessing. Oura retired personal access tokens in Dec 2025, so new setups must register a free OAuth application at cloud.ouraring.com/oauth/applications and enter the client ID and secret through Muse's secure flow, never in chat.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
