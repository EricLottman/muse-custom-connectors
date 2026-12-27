# Frigate

Check Frigate camera events, snapshots and detections: who was at the door, when the car left.

- Category: Self-hosted
- Transport: REST API at https://<my-host>/api on your own server over your tailnet
- Auth: Frigate login or reverse-proxy auth, through the secure flow
- Maturity: Community recipe, unverified
- Risk: Camera footage of your home. Tailnet-only, never port-forward, read-only first, no config or recording deletes.
- Source: https://docs.frigate.video/integrations/api/
- Found via: Added 2026-12-26 from an open APIs and self-hosted shortlist

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named frigate for my Frigate server at https://<my-host> over my tailnet. Ask for my Frigate credentials through Muse's secure flow, never in chat, and keep it tailnet-only. Verify read-only first: list cameras and show the latest events with labels and times. Then answer questions like who was at the door and fetch event snapshots when I ask. No config changes, no deleting recordings or events, and treat footage as private.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
