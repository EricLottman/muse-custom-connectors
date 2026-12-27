# LinkedIn

Use LinkedIn profile and posts via community connector from Muse.

- Category: Community package
- Transport: community connector from its GitHub repo
- Auth: LinkedIn sign-in per its docs
- Maturity: Community recipe, unverified
- Risk: Account access; confirm before writes, sends, purchases or deletes. Very high access: confirm before sending, posting or changing anything, and show what you are about to do.
- Source: https://github.com/gops22/muse-linkedin-connector
- Found via: Found via cszach/awesome-muse, https://github.com/cszach/awesome-muse#connectors-and-integrations, 2026-12-27

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named linkedin for LinkedIn. Source: https://github.com/gops22/muse-linkedin-connector. It should let you use LinkedIn profile and posts via community connector. Connect to community connector from its GitHub repo using LinkedIn sign-in per its docs, entered only through Muse's secure flow, never pasted in chat, and sent only to that service. Verify read-only first with a harmless call (account/profile/list or a small search I name) and show me the result. After that, ask before any write, send, post, purchase, booking, delete or settings change, and confirm exact details first. Very high access: confirm before sending, posting or changing anything, and show what you are about to do. If the API or terms have changed, say so plainly instead of guessing.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
