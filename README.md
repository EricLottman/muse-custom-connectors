# Muse Custom Connectors

Installable community recipes for [Muse](https://muse.ai) custom connectors.

Meta's approved connectors live in Muse under Settings, then Connectors, and businesses can submit a connector for the directory at [platform.muse.ai](https://platform.muse.ai/). Custom connectors are different: your Muse builds one in chat for a service with an API or MCP server, and keeps the credential in its secure store. There is no official catalog of those recipes. This repository is that catalog.

Every entry is built around one idea: **copy a setup prompt, paste it to your Muse, enter your credential in the secure form it shows, and it builds and verifies the connector.** No keys in chat, no keys in this repo, ever.

This is an independent community project. It is not affiliated with, endorsed by, or operated by Meta. Custom connectors are not reviewed by Meta; review each recipe and its source before installing.

## Start here

1. Browse the [website](https://muse-custom-connectors.vercel.app) or the catalog table below.
2. Open the recipe and copy its setup prompt.
3. Paste it into Muse, filling in any `<...>` values (your hostname, your user ID).
4. Enter the credential only in Muse's secure form.
5. Let Muse verify read-only first. Only then ask it to change anything.

## Not sure what to connect?

Send this master prompt to your Muse, or copy it from the [website](https://muse-custom-connectors.vercel.app/). It scans the official and community lists and suggests what fits you, based on your chat history and preferences.

```text
Help me decide which connectors to add. Fetch both lists from the Muse connectors directory: community connectors at https://muse-custom-connectors.vercel.app/catalog.json and official connectors at https://muse-custom-connectors.vercel.app/official.json. Then, using what you already know about me from our chat history, my preferences, goals, and the accounts and devices I already use, and skipping anything I already have connected, suggest the 10 connectors that would be most useful to me. For each one give: name, official or community, one line on why it fits me specifically (name the habit, app, device or goal it matches, not generic benefits), what I need to set it up, its permission scope (read-only, read-write, or I decide), and setup effort (quick, medium, or involved). Rank by usefulness to me, not popularity. Flag anything that needs a paid account, a home server, or sensitive access like passwords, cameras, finances or health. Do not connect anything yet. End by asking which ones I want, and when I pick, walk me through setup one at a time, credentials only through Muse's secure flow, never in chat. If you do not know enough about me to personalize this, ask me up to 5 quick questions first instead of guessing.
```

## Request a connector

Want a recipe that is not here? [Open a connector request](https://github.com/JaiminBrahmbhatt/muse-custom-connectors/issues/new?template=connector-request.yml). The form asks for the app, what you would use it for, and any API or MCP link you know. To vote for someone else's request, thumbs-up it in the [open requests list](https://github.com/JaiminBrahmbhatt/muse-custom-connectors/issues?q=is%3Aissue+is%3Aopen+label%3Aenhancement). Most-wanted first.

## Catalog

| Connector | Category | Auth | Maturity |
| --- | --- | --- | --- |
| [Actual Budget](recipes/actual-budget.md) | Self-hosted | Server password or token through the secure flow | Community recipe, unverified |
| [Amap (Gaode Maps)](recipes/amap.md) | Community package | API key as the key query parameter | Community, live-tested by author |
| [Arcade](recipes/arcade.md) | Hosted MCP | OAuth sign-in | Official vendor guide |
| [Audiobookshelf](recipes/audiobookshelf.md) | Self-hosted | API token through the secure flow | Community recipe, unverified |
| [Baby Papago (Taiwan)](recipes/baby-papago.md) | Hosted MCP | None | Community recipe, unverified |
| [Blotato](recipes/blotato.md) | Hosted MCP | API key in blotato-api-key header | Official vendor guide |
| [Blender (MCP for Blender)](recipes/blender.md) | Community package | None, private tailnet only | Community recipe, unverified |
| [China Shopping](recipes/muse-china-shopping.md) | Community package | API key header | Community, live-tested |
| [Cloudflare Workers AI](recipes/cloudflare-workers-ai.md) | Hosted API | Scoped API token as a Bearer token | Community recipe, unverified |
| [Composio Connect](recipes/composio.md) | Hosted MCP | API key header | Official vendor guide |
| [Context7](recipes/context7.md) | Hosted MCP | None needed at low limits | Community recipe, unverified |
| [DeepWiki](recipes/deepwiki.md) | Hosted MCP | None | Community recipe, unverified |
| [Desktop Commander Remote](recipes/desktop-commander-remote.md) | Hosted MCP | OAuth sign-in | Community recipe, unverified |
| [FODMAP Checker](recipes/fodmap-checker.md) | Community package | None, public data | Community recipe, unverified |
| [Frankfurter Exchange Rates](recipes/frankfurter.md) | Hosted API | None | Community recipe, unverified |
| [Free Recipes (TheMealDB)](recipes/themealdb.md) | Hosted API | None, public test key | Community recipe, unverified |
| [Frigate](recipes/frigate.md) | Self-hosted | Frigate login or reverse-proxy auth, through the secure flow | Community recipe, unverified |
| [Garmin](recipes/garmin.md) | Self-hosted | OAuth sign-in on your own server | Official project guide |
| [Gemini API](recipes/gemini.md) | Hosted API | API key as a Bearer token | Community recipe, unverified |
| [Govee Lights](recipes/govee.md) | Hosted API | API key from the Govee Home app | Community recipe, unverified |
| [Google Maps](recipes/google-maps.md) | Hosted MCP | API key in X-Goog-Api-Key header | Community recipe, unverified |
| [Groq](recipes/groq.md) | Hosted API | API key as a Bearer token | Community recipe, unverified |
| [Home Assistant](recipes/home-assistant.md) | Self-hosted | OAuth | Community recipe, unverified |
| [Immich](recipes/immich.md) | Self-hosted | Scoped API key | Community recipe, unverified |
| [Jellyfin](recipes/jellyfin.md) | Self-hosted | API key | Community recipe, unverified |
| [macro102 textbook](recipes/macro102.md) | Hosted MCP | None | Academic project |
| [Magnify](recipes/magnify.md) | Hosted MCP | OAuth sign-in | Community recipe, unverified |
| [Mealie](recipes/mealie.md) | Self-hosted | API token through the secure flow | Community recipe, unverified |
| [MuseTap](recipes/musetap.md) | Hosted API | Your own MuseTap api_key through the secure flow | Community recipe, unverified |
| [n8n](recipes/n8n.md) | Self-hosted | OAuth / token | Community recipe, unverified |
| [Navidrome](recipes/navidrome.md) | Self-hosted | Username and password or token auth through the secure flow | Community recipe, unverified |
| [Nextcloud](recipes/nextcloud.md) | Self-hosted | App password through the secure flow | Community recipe, unverified |
| [NVIDIA NIM](recipes/nvidia-nim.md) | Hosted API | API key as a Bearer token | Community recipe, unverified |
| [OBS Studio](recipes/obs-studio.md) | Self-hosted | WebSocket password | Community recipe, unverified |
| [Obsidian](recipes/obsidian.md) | Self-hosted | Plugin API key as a Bearer token | Community recipe, unverified |
| [Open Food Facts](recipes/open-food-facts.md) | Hosted API | None | Community recipe, unverified |
| [Open Library](recipes/open-library.md) | Hosted API | None | Community recipe, unverified |
| [Open-Meteo](recipes/open-meteo.md) | Hosted API | None | Community recipe, unverified |
| [OpenLore](recipes/openlore.md) | Self-hosted | Bearer token / OAuth | Official project guide |
| [OpenRouter](recipes/openrouter.md) | Hosted API | API key as Bearer header | Community recipe, unverified |
| [Paperless-ngx](recipes/paperless-ngx.md) | Self-hosted | Token | Community recipe, unverified |
| [Parallel Search](recipes/parallel.md) | Hosted MCP | None for search and fetch | Official vendor guide |
| [PhotoPrism](recipes/photoprism.md) | Self-hosted | App password as a Bearer token | Community recipe, unverified |
| [Pi Muse Connector](recipes/pi-muse-connector.md) | Community package | Provider key | Community, link only, high risk |
| [Polar](recipes/polar.md) | Hosted API | Organization token as Bearer header | Community recipe, unverified |
| [Ravelry (Crochet & Knitting Patterns)](recipes/ravelry.md) | Hosted API | Read-only developer credentials | Community recipe, unverified |
| [Resend](recipes/resend.md) | Hosted API | API key as Bearer header | Community recipe, unverified |
| [REST Countries](recipes/rest-countries.md) | Hosted API | None | Community recipe, unverified |
| [Roblox](recipes/roblox.md) | Hosted API | None | Community recipe, unverified |
| [RSS Reader](recipes/rss-reader.md) | Community package | None, public feeds | Community recipe, unverified |
| [Seerr](recipes/seerr/README.md) | Self-hosted | API key + limited user header | Verified |
| [Size Fit Profile](recipes/size-fit.md) | Community package | None | Community recipe, unverified |
| [Splitwise](recipes/splitwise.md) | Community package | API key as Bearer token | Community package, code reviewed |
| [Tapo (TP-Link)](recipes/tapo.md) | Self-hosted | TP-Link account, local network | Community recipe, unverified |
| [TickTick](recipes/ticktick.md) | Hosted MCP | OAuth sign-in | Community recipe, unverified |
| [Uptime Kuma](recipes/uptime-kuma.md) | Self-hosted | None for public status pages, or login through the secure flow | Community recipe, unverified |
| [Vaultwarden](recipes/vaultwarden.md) | Self-hosted | Vault credentials through the secure flow | Community recipe, unverified |
| [Vinted](recipes/vinted.md) | Community package | None for watching public listings; your own Vinted account for buying | Community recipe, unverified |
| [Wati](recipes/wati.md) | Hosted MCP | OAuth | Official vendor guide |
| [Wikidata](recipes/wikidata.md) | Hosted API | None | Community recipe, unverified |
| [YouTube comments](recipes/youtube.md) | Self-hosted | Bearer token you create | Community recipe, unverified |

Machine-readable catalog: [`catalog.json`](catalog.json). The website at [muse-custom-connectors.vercel.app](https://muse-custom-connectors.vercel.app) renders it with search and Open in Muse / copy-prompt buttons; source lives in [`site/`](site/page.mjs) and is made of [Astryx](https://astryx.atmeta.com/) components, with plain-language copy and logos in [`connectors.json`](site/connectors.json). `python3 scripts/build.py` renders it to ready-made HTML in `docs/`, which Vercel and GitHub Pages serve, so visitors never download React. The site's own theme is [`theme.js`](site/theme.js); the other themes in the menu come from Astryx.

## Self-hosted pattern

Seerr, Home Assistant, Immich, Paperless-ngx, Jellyfin, n8n, and OpenLore share one setup shape. See [guides/self-hosted.md](guides/self-hosted.md): an HTTPS hostname Muse can reach (Tailscale Serve on a MagicDNS name works well), a scoped credential for a dedicated Muse user, and a read-only verification call before any write. Muse only injects a saved key into HTTPS requests to a registered hostname, never to an IP address or plain HTTP.

## Maturity labels

- **Verified**: installed and live-tested end to end by a contributor, with the verification described in the recipe.
- **Official vendor/project guide**: the service itself publishes Muse setup instructions.
- **Community, live-tested**: a community package whose author reports live verification.
- **Community package, code reviewed**: community code read at the pinned commit, not yet live-tested.
- **Community recipe, unverified**: derived from official API/MCP docs, not yet live-tested. Pull requests that verify one are very welcome.
- **Link only**: listed for awareness with a risk note; no setup prompt is copied.

## Related projects

- [awesome-muse-connectors](https://github.com/Anil-matcha/awesome-muse-connectors): a broad catalog of community connector skills and Meta-named integrations. This repo is narrower: installable recipes with copy-paste setup prompts and honest maturity labels.
- [Muse Platform](https://platform.muse.ai/): the official route for a business to submit its own connector for Meta review and directory listing.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Short version: source-backed capability, exact auth and host boundaries, a setup prompt, read-only verification, write-approval guidance, a risk note, and an honest maturity label. No credentials, hostnames, or personal data in any file.

## License

MIT. Individual recipes link to their sources; third-party services, data, and trademarks belong to their owners.
