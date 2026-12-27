# Nextcloud

Search and read files, calendar and contacts on your own Nextcloud.

- Category: Self-hosted
- Transport: WebDAV/CalDAV/CardDAV and OCS API at https://<my-host> over your tailnet
- Auth: App password through the secure flow
- Maturity: Community recipe, unverified
- Risk: Your files and contacts. Use an app password, not your main password, tailnet or HTTPS only, confirm before deletes.
- Source: https://docs.nextcloud.com/server/latest/developer_manual/
- Found via: Added 2026-12-26 from an open APIs and self-hosted shortlist

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named nextcloud for my Nextcloud at https://<my-host>. I will create an app password in Nextcloud Settings, Security, and enter it through Muse's secure flow, never in chat. Verify read-only first: list my top-level folders and show my next calendar events. Then search and read files, calendar and contacts when I ask. Confirm before uploading, moving, sharing or deleting anything, and never share a public link unless I ask.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
