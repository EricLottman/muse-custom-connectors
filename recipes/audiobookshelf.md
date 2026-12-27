# Audiobookshelf

Browse your audiobooks and podcasts, check listening progress.

- Category: Self-hosted
- Transport: REST API at https://<my-host>/api on your own server over your tailnet
- Auth: API token through the secure flow
- Maturity: Community recipe, unverified
- Risk: Listening history. Read-only first, confirm before marking finished or deleting.
- Source: https://api.audiobookshelf.org/
- Found via: Added 2026-12-26 from an open APIs and self-hosted shortlist

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named audiobookshelf for my server at https://<my-host> over my tailnet. I will create an API token in Audiobookshelf settings and enter it through Muse's secure flow, never in chat. Verify read-only first: list my libraries and what I listened to recently. Then search titles and report progress when I ask. Confirm before marking anything finished or deleting items.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
