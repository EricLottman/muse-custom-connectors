# REST Countries

Country facts for travel: currency, language, calling code, timezones, borders.

- Category: Hosted API
- Transport: HTTPS API at https://restcountries.com/v3.1
- Auth: None
- Maturity: Community recipe, unverified
- Risk: Low. No sign-in.
- Source: https://restcountries.com/
- Found via: Added 2026-12-26 from an open APIs and self-hosted shortlist

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named rest-countries using https://restcountries.com/v3.1, no key needed. Verify by looking up a country I name: capital, currency, languages, calling code and timezones. Then answer travel fact questions and compare countries when I ask.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
