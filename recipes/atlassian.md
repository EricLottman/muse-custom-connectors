# Atlassian (Jira + Confluence)

Use Jira issues and Confluence pages from chat from Muse.

- Category: Community package
- Transport: Atlassian Cloud REST APIs
- Auth: Atlassian API token
- Maturity: Community recipe, unverified
- Risk: Account access; confirm before writes, sends, purchases or deletes.
- Source: https://github.com/RobertDeRose/muse-atlassian-skill
- Found via: Found via cszach/awesome-muse, https://github.com/cszach/awesome-muse#connectors-and-integrations, 2026-12-27

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named atlassian for Atlassian (Jira + Confluence). Source: https://github.com/RobertDeRose/muse-atlassian-skill. It should let you use Jira issues and Confluence pages from chat. Connect to Atlassian Cloud REST APIs using Atlassian API token, entered only through Muse's secure flow, never pasted in chat, and sent only to that service. Verify read-only first with a harmless call (account/profile/list or a small search I name) and show me the result. After that, ask before any write, send, post, purchase, booking, delete or settings change, and confirm exact details first. If the API or terms have changed, say so plainly instead of guessing.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
