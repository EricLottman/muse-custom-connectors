# Mealie

Your own recipe box: search recipes, plan meals, build shopping lists.

- Category: Self-hosted
- Transport: REST API at https://<my-host>/api on your own server over your tailnet
- Auth: API token through the secure flow
- Maturity: Community recipe, unverified
- Risk: Household recipes and lists. Scoped token, read-only first.
- Source: https://docs.mealie.io/documentation/getting-started/api-usage/
- Found via: Added 2026-12-26 from an open APIs and self-hosted shortlist

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named mealie for my Mealie server at https://<my-host> over my tailnet. I will create an API token in Mealie and enter it through Muse's secure flow, never in chat. Verify read-only first: list five recipes and my current meal plan. Then search recipes by ingredient, add meals to the plan and build shopping lists when I ask. Confirm before deleting recipes or lists.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
