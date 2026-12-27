# Uptime Kuma

Check whether your sites and services are up, and recent downtime.

- Category: Self-hosted
- Transport: Status page JSON and API at https://<my-host> over your tailnet
- Auth: None for public status pages, or login through the secure flow
- Maturity: Community recipe, unverified
- Risk: Low. Status data only; keep admin login tailnet-only.
- Source: https://github.com/louislam/uptime-kuma
- Found via: Added 2026-12-26 from an open APIs and self-hosted shortlist

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named uptime-kuma for my Uptime Kuma at https://<my-host> over my tailnet. Prefer a public status page slug I give you so no login is needed; if login is required, ask through Muse's secure flow, never in chat. Verify read-only: list my monitors and which are up or down right now. Then report downtime and response times when I ask. No adding, pausing or deleting monitors until I ask.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
