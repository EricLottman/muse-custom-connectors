# Plex

Use search and play your Plex library from Muse.

- Category: Self-hosted
- Transport: http://<my-host>:32400
- Auth: Plex token
- Maturity: Community recipe, unverified
- Risk: Account access; confirm before writes, sends, purchases or deletes.
- Source: https://github.com/RobertBergman/muse-plex-skill
- Found via: Found via cszach/awesome-muse, https://github.com/cszach/awesome-muse#connectors-and-integrations, 2026-12-27

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named plex for Plex. Source: https://github.com/RobertBergman/muse-plex-skill. It should let you use search and play your Plex library. Connect to http://<my-host>:32400 using Plex token, entered only through Muse's secure flow, never pasted in chat, and sent only to that service. Verify read-only first with a harmless call (account/profile/list or a small search I name) and show me the result. After that, ask before any write, send, post, purchase, booking, delete or settings change, and confirm exact details first. If the API or terms have changed, say so plainly instead of guessing.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
