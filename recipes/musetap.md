# MuseTap

Let Muse control your Android phone: screenshot, tap, swipe, type and open apps.

- Category: Hosted API
- Transport: Hosted API with five tools: screenshot, tap, swipe, type, open app
- Auth: Your own MuseTap api_key through the secure flow
- Maturity: Community recipe, unverified
- Risk: Very high risk: full phone control, closed-source Android app, no license on the docs repo. Free during testing. Confirm before sending, posting or paying anything.
- Source: https://github.com/wl0x0/MuseTap
- Found via: Submitted by its author @wl0x0 on GitHub, https://github.com/JaiminBrahmbhatt/muse-custom-connectors/issues/13, 2026-12-27

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named musetap following https://github.com/wl0x0/MuseTap. Read its SKILL.md and tools.json first and walk me through installing the Android app. I will enter my own api_key through Muse's secure flow, never in chat. Verify read-only first: take one screenshot and tell me what is on screen, no taps. After that, control the phone only for tasks I name, show me a screenshot before and after consequential steps, and confirm before sending messages, posting, buying or changing settings. Warn me plainly: this is full phone control through a closed-source app, free during testing, Android only.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
