# Open Library

Search books and authors, check editions and reading lists.

- Category: Hosted API
- Transport: HTTPS API at https://openlibrary.org
- Auth: None
- Maturity: Community recipe, unverified
- Risk: Low. No sign-in.
- Source: https://openlibrary.org/developers/api
- Found via: Added 2026-12-26 from an open APIs and self-hosted shortlist

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named open-library using https://openlibrary.org, no key needed. Verify by searching a book I name and showing author, first publish year and editions. Then answer book and author questions and help build reading lists. Say when data is missing instead of guessing.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
