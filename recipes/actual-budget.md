# Actual Budget

Ask about spending, categories and budgets from your local-first Actual Budget.

- Category: Self-hosted
- Transport: Actual server API at https://<my-host> over your tailnet
- Auth: Server password or token through the secure flow
- Maturity: Community recipe, unverified
- Risk: Your full finances. Read-only answers first, never move money, confirm before editing transactions.
- Source: https://actualbudget.org/docs/api/
- Found via: Added 2026-12-26 from an open APIs and self-hosted shortlist

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named actual-budget for my Actual Budget server at https://<my-host> over my tailnet. Ask for my server password through Muse's secure flow, never in chat. Verify read-only first: list my accounts and this month's spending by category. Then answer budget and spending questions. Confirm before adding, editing or deleting any transaction, and treat balances as private.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
