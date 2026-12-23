# TaroFlip MCP Server — minimal v1

A free three-card tarot reading, callable by any MCP client (ChatGPT, Claude, …).

- **Live endpoint:** `https://taroflip-mcp.colorbyte.workers.dev/mcp`
- **Transport:** Streamable HTTP (stateless, plain JSON responses)
- **Tool:** `draw_three_cards` — draws Past / Present / Future from a full 78-card deck (upright ~70% / reversed ~30%), with a short interpretation per card, a synthesis, and a link to the free reading and optional deep report on https://taroflip.com.
- **Auth:** none in v1 (public). No payment inside the tool.
- **Usage counter:** `GET https://taroflip-mcp.colorbyte.workers.dev/stats` → `{"draw_three_cards": N, ...}` (KV-backed, one key per call; counts converge within ~1 minute — KV list reads are eventually consistent, so treat the number as a lower bound that catches up, not a realtime exact figure).
- **Stack:** Cloudflare Worker (TypeScript) + `@modelcontextprotocol/sdk` 1.32 + Cloudflare KV (`TAROFLIP_MCP_CALLS`). Free tier only, no custom domain.

## Files

- `src/index.ts` — Worker entrypoint + MCP server (one tool) + `/` info + `/stats`
- `src/deck.ts` — all 78 cards with original upright/reversed meanings + draw logic
- `wrangler.toml` — Worker + KV binding

## Local check

```bash
npm install
npx tsc --noEmit
npx wrangler deploy   # needs CLOUDFLARE_API_TOKEN env var
```

## Verify live (curl)

```bash
# initialize
curl -s -X POST https://taroflip-mcp.colorbyte.workers.dev/mcp \
  -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"curl-test","version":"1.0"}}}'

# list tools
curl -s -X POST https://taroflip-mcp.colorbyte.workers.dev/mcp \
  -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}'

# draw three cards
curl -s -X POST https://taroflip-mcp.colorbyte.workers.dev/mcp \
  -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"draw_three_cards","arguments":{"question":"Should I change careers?"}}}'
```

## Install instructions (for directory listings)

### Claude (claude.ai / Claude Desktop)

- **Connector directory:** search for "TaroFlip" and add it, or
- **Custom connector (remote MCP):** add a connector with server URL `https://taroflip-mcp.colorbyte.workers.dev/mcp` (Streamable HTTP, no auth). Then ask Claude, e.g. "Give me a three-card tarot reading about my career."

### ChatGPT

- **Plugins directory:** search for "TaroFlip" and install the plugin, then @-mention it in a chat, or
- **Custom MCP server:** Plugins → + → Add custom MCP server → name `TaroFlip`, connection `https://taroflip-mcp.colorbyte.workers.dev/mcp`. (Custom servers need a Business/Enterprise/Edu workspace for full support; Pro supports read/fetch.)

## Listing materials (draft — submissions need the user)

- **Short description:** Free three-card tarot readings (Past / Present / Future) inside your AI chat. Ask a question, draw three cards, get a short interpretation — free reading and optional deep report on taroflip.com.
- **Long description:** TaroFlip brings a classic three-card tarot spread to ChatGPT and Claude. One tool, `draw_three_cards`, draws from a full 78-card deck and returns Past, Present and Future positions with concise interpretations and a synthesis. Free, no sign-up. A deeper AI report is available on the website.
- **Tags:** tarot, tarot-reading, divination, spirituality, fortune-telling, ai-chat
- **Category:** Lifestyle / Entertainment
- **Homepage:** https://taroflip.com
- **MCP endpoint:** https://taroflip-mcp.colorbyte.workers.dev/mcp
- **Icon:** taroflip.com logo (reuse the site's existing mark)
- **Pricing:** free tool; optional deep report on the website (no in-chat purchase)

## What still needs the user (not done by this build)

1. **ChatGPT Plugins directory submission** — needs the user's OpenAI account + review submission (Apps SDK plugin review).
2. **Claude connector directory listing** — needs the user's Anthropic account / connector submission.
3. **MCP directories** (mcp.so, PulseMCP, Smithery, etc.) — free listings, but each needs an account / GitHub submit; pick 2–3.
4. **One-month verdict** — watch `GET /stats` (and directory install counts if shown) for installs/calls; if flat after ~1 month, retire it.

## Notes / known quirks

- KV counters: a naive read-modify-write counter on KV is unreliable (observed live: the count went backwards) because KV is eventually consistent across edges. v1 therefore writes one key per call (`call:<ISO timestamp>-<random>`, 90-day TTL) and counts keys via `list()`. The count is a lower bound that converges within ~1 minute.
- `wrangler kv key list` via the API lags behind the Worker's own `list()` for Worker-written keys (observed: API list showed empty while `/stats` counted 4). Use `/stats` as the source of truth, not the wrangler CLI list.
- The old `draw_three_cards` single-key counter was deleted after the fix.
