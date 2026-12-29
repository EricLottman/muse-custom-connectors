# Webull

Read-only view of your Webull accounts — balances, positions, and open and historical orders — through Webull's official OpenAPI, using a locally signed key pair. No order placement, replacement, or cancellation code exists in this connector at all.

- Category: Hosted API
- Transport: REST API at https://api.webull.com
- Auth: App Key + App Secret pair (HMAC-SHA256 request signing). This is the one recipe here whose credential cannot go through Muse's secure connection flow; the pair lives in a permission-restricted local key file instead — the setup prompt carries the full rules.
- Maturity: Community recipe, unverified
- Risk: This connector touches a brokerage account. It is read-only by construction (a hardcoded GET allowlist of five account endpoints, and no order code), but its credential is a deliberate exception to the secure-form rule: the pair lives in a local key file (mode 600). If you are not comfortable with that, do not use this recipe. Leave two-factor authentication off the Webull OpenAPI application unless the helper is extended for access tokens, or live calls will fail.
- Source: https://developer.webull.com/apis/docs/

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Build a read-only custom connector named webull for Webull's official OpenAPI at https://api.webull.com, following the credential note in this recipe: the App Key and App Secret live in <your-home>/.webull/credentials (mode 600, directory mode 700), which the helper reads at call time. Do not ask me to paste either half in chat, and never put either half in a doc, a command argument, an environment variable, or a log. The helper signs every request exactly per Webull's Signature documentation: sort the query parameters and the signing headers (x-app-key, x-signature-algorithm, x-signature-version, x-signature-nonce, x-timestamp, host) by name and join them as name=value pairs with &; append the uppercase SHA256 hex of the body when a body exists; prepend the path; URL-encode the whole string; sign with HMAC-SHA256 using the App Secret plus a trailing & as the key; base64 the digest into the x-signature header. The x-version: v3 header goes on every request but is not signed. Before any live call, verify the signing code against the worked example on Webull's Signature page — it must reproduce the published expected signature byte for byte. Wire only these GET reads, behind a hardcoded allowlist: account list, account balance, account positions, open orders, and historical orders. Include no order placement, replacement, or cancellation code of any kind. Keep redirects disabled on authenticated requests. Verify live with the account-list read only, and report what came back. If a call returns 401 or a signature-invalid error, check the credentials file for stray spaces in the App Secret and confirm the system clock is current UTC before changing anything.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
