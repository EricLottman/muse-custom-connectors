# Open-Meteo

Free weather forecasts, air quality and historical weather, no API key.

- Category: Hosted API
- Transport: HTTPS API at https://api.open-meteo.com/v1
- Auth: None
- Maturity: Community recipe, unverified
- Risk: Low. No sign-in; your location questions go to Open-Meteo.
- Source: https://open-meteo.com/en/docs
- Found via: Added 2026-12-26 from an open APIs and self-hosted shortlist

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named open-meteo using the free Open-Meteo API at https://api.open-meteo.com/v1, no key needed. Verify by fetching today's forecast for a city I name: high, low, rain chance and wind. Then answer weather, air quality (air-quality-api.open-meteo.com) and historical weather questions. Say the timezone you used and never invent numbers the API did not return.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
