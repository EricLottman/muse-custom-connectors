# Sapling

Score a draft for AI authorship before you send it, with an overall score and per-sentence scores from Sapling's detector API.

- Category: Hosted API
- Transport: REST API at https://api.sapling.ai
- Auth: API key as a Bearer token in the Authorization header, collected through the secure flow
- Maturity: Community recipe, unverified
- Risk: Scored text is sent to Sapling, so the connector always sends zero_retention: true. Short texts come back flagged low-confidence; treat scores as a hint, not a verdict. Free quota is 50,000 characters per day and 250,000 per month per Sapling's docs; beyond that, billing is per 1,000 characters.
- Source: https://sapling.ai/docs

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Build a custom connector named sapling for the Sapling AI-detector API at https://api.sapling.ai. Auth is my API key sent as a Bearer token in the Authorization header; ask me for it only through the secure credential flow, never in this chat, and only ever send it to api.sapling.ai. Wire one operation only: score a text for AI authorship via the detector endpoint, always sending zero_retention: true and asking for per-sentence scores. Return the overall score (0 means human, 1 means AI), the verdict, the AI fraction, and the per-sentence scores. Always show the response's low-confidence flag next to any score — Sapling flags short text as low confidence, and a low-confidence score must be reported as low confidence, not as a finding. Verify with one harmless call on a short sample sentence I give you before scoring anything real. The detector call is read-only and changes nothing at Sapling; Sapling's grammar, paraphrase, and other endpoints are out of scope unless I ask for them.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
