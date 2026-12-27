# Govee Lights

Control Govee lights and devices: power, brightness, color, color temperature and scenes. Set a light to a color as a status signal, like amber when Muse is waiting on you.

- Category: Hosted API
- Transport: HTTPS API at https://openapi.api.govee.com/router/api/v1
- Auth: API key in Govee-API-Key header, applied for in the Govee Home app
- Maturity: Community recipe, unverified
- Risk: Physical-world writes. The key controls every device on the account, and generating a new key invalidates the old one. Control only devices you name, respect rate limits, no strobing or rapid color cycling.
- Source: https://developer.govee.com/reference/control-you-devices
- Found via: Suggested in community feedback on the catalog, 2026-12-26

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named govee for the Govee Platform API at https://openapi.api.govee.com/router/api/v1. I will apply for an API key in the Govee Home app (Profile, Settings, Apply for API Key) and enter it through Muse's secure flow, never in chat. Send the key only as the Govee-API-Key header to openapi.api.govee.com. First verify read-only: GET /user/devices and list my devices with their capabilities, then check the state of one light I name. After that, control only devices I name: power, brightness, RGB color (packed 0xRRGGBB), color temperature and scenes through POST /device/control, using only capabilities each device advertises. A use I like: set a named light to a specific color as a status signal, for example amber when you are waiting for my reply and green when a task finishes. Respect rate limits (about 2 control requests per second per device), never strobe or cycle colors rapidly, and confirm before changing lights in rooms other people are using. Note that generating a new Govee API key invalidates the previous one.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
