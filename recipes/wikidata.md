# Wikidata

Structured facts lookup from Wikidata and Wikipedia.

- Category: Hosted API
- Transport: HTTPS APIs at https://www.wikidata.org and https://en.wikipedia.org
- Auth: None
- Maturity: Community recipe, unverified
- Risk: Low. No sign-in; cite the entity you used.
- Source: https://www.wikidata.org/wiki/Wikidata:Data_access
- Found via: Added 2026-12-26 from an open APIs and self-hosted shortlist

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named wikidata using the Wikidata and Wikipedia APIs, no key needed. Verify by looking up an entity I name and showing its key facts with the Wikidata ID. Then answer factual questions from structured data, prefer Wikidata values over memory, and say when a fact is missing or disputed.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
