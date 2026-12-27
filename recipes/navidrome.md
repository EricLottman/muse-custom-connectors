# Navidrome

Search and browse your own music library through the Subsonic API.

- Category: Self-hosted
- Transport: Subsonic API at https://<my-host>/rest on your own server over your tailnet
- Auth: Username and password or token auth through the secure flow
- Maturity: Community recipe, unverified
- Risk: Listening history. Read-only browsing first.
- Source: https://www.navidrome.org/docs/usage/integration/
- Found via: Added 2026-12-26 from an open APIs and self-hosted shortlist

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named navidrome for my Navidrome server at https://<my-host> over my tailnet, using its Subsonic API. Ask for my username and password through Muse's secure flow, never in chat. Verify read-only first: list my recently added albums and search for an artist I name. Then browse artists, albums and playlists when I ask. No deleting or editing playlists until I ask.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
