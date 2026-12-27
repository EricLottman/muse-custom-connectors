# DocuSign

Use envelopes and e-signature status from Muse.

- Category: Hosted API
- Transport: https://www.docusign.net/restapi/v2.1
- Auth: OAuth access token
- Maturity: Community recipe, unverified
- Risk: Account access; confirm before writes, sends, purchases or deletes.
- Source: https://developers.docusign.com/
- Found via: Found via Anil-matcha/awesome-muse-connectors, https://github.com/Anil-matcha/awesome-muse-connectors/tree/main/connectors/docusign, 2026-12-27

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named docusign for DocuSign. Source: https://developers.docusign.com/. It should let you use envelopes and e-signature status. Connect to https://demo.docusign.net/restapi/v2.1 using OAuth access token, entered only through Muse's secure flow, never pasted in chat, and sent only to that service. Verify read-only first with a harmless call (account/profile/list or a small search I name) and show me the result. After that, ask before any write, send, post, purchase, booking, delete or settings change, and confirm exact details first. If the API or terms have changed, say so plainly instead of guessing. Use the production host www.docusign.net and the account base URI returned by OAuth userinfo for real accounts; demo.docusign.net is only the test system.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
