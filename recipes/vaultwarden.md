# Vaultwarden

Look up logins in your self-hosted Vaultwarden vault, read-only.

- Category: Self-hosted
- Transport: Bitwarden-compatible API at https://<my-host> over your tailnet
- Auth: Vault credentials through the secure flow
- Maturity: Community recipe, unverified
- Risk: Very sensitive: your passwords. Read-only lookups only, never print full passwords unless asked, never edit or delete items.
- Source: https://github.com/dani-garcia/vaultwarden
- Found via: Added 2026-12-26 from an open APIs and self-hosted shortlist

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named vaultwarden for my Vaultwarden server at https://<my-host> over my tailnet. Ask for my vault credentials through Muse's secure flow, never in chat, and keep everything tailnet-only. Verify read-only first: count my items and list folder names without showing secrets. Then look up a login only when I name the site, show the username, and reveal the password only if I explicitly ask in that moment. Never create, edit, share or delete vault items, and never export the vault.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
