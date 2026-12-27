# Pipedrive

Use deals, people, organizations and activities from Muse.

- Category: Hosted API
- Transport: https://api.pipedrive.com/api/v2
- Auth: API token
- Maturity: Community recipe, unverified
- Risk: Account access; confirm before writes, sends, purchases or deletes.
- Source: https://developers.pipedrive.com/docs/api/v1
- Found via: Found via Anil-matcha/awesome-muse-connectors, https://github.com/Anil-matcha/awesome-muse-connectors/tree/main/connectors/pipedrive, 2026-12-27

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named pipedrive for Pipedrive. Source: https://developers.pipedrive.com/docs/api/v1. It should let you use deals, people, organizations and activities. Connect to https://api.pipedrive.com/v1 using API token, entered only through Muse's secure flow, never pasted in chat, and sent only to that service. Verify read-only first with a harmless call (account/profile/list or a small search I name) and show me the result. After that, ask before any write, send, post, purchase, booking, delete or settings change, and confirm exact details first. If the API or terms have changed, say so plainly instead of guessing. Use API v2 (/api/v2/...) for deals, persons, organizations, activities, products, pipelines, stages and search: the v1 versions went out of support Aug 1, 2026. Leads, notes and users are still v1.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
