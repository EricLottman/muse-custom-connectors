# S3 Blob Store

Use encrypted blob storage on your own S3 from Muse.

- Category: Community package
- Transport: Lambda Function URL in front of S3
- Auth: Per its setup docs
- Maturity: Community recipe, unverified
- Risk: Account access; confirm before writes, sends, purchases or deletes.
- Source: https://github.com/cmeans/s3-blob-store
- Found via: Found via cszach/awesome-muse, https://github.com/cszach/awesome-muse#connectors-and-integrations, 2026-12-27

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named s3-blob-store for S3 Blob Store. Source: https://github.com/cmeans/s3-blob-store. It should let you use encrypted blob storage on your own S3. Connect to Lambda Function URL in front of S3 using per its setup docs, entered only through Muse's secure flow, never pasted in chat, and sent only to that service. Verify read-only first with a harmless call (account/profile/list or a small search I name) and show me the result. After that, ask before any write, send, post, purchase, booking, delete or settings change, and confirm exact details first. If the API or terms have changed, say so plainly instead of guessing.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
