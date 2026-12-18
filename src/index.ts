// TaroFlip MCP server — minimal v1.
// One tool: draw_three_cards (free Past / Present / Future spread).
// Stateless Streamable HTTP transport, so any MCP client (ChatGPT, Claude)
// can call it over plain HTTPS with no session state.
// No auth in v1; no payment inside the tool — the paid deep report is a link only.

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";
import { drawThree, type DrawnCard, type Spread } from "./deck.js";

interface Env {
  TAROFLIP_MCP_CALLS?: KVNamespace;
}

const SITE_URL = "https://taroflip.com";

function formatCard(label: string, card: DrawnCard): string {
  return `${label} — ${card.name} (${card.orientation})\n${card.meaning}`;
}

function synthesize(spread: Spread): string {
  const { past, present, future } = spread;
  return (
    `The story moves from ${past.name} (${past.orientation.toLowerCase()}) in your past, ` +
    `through ${present.name} (${present.orientation.toLowerCase()}) in the present, ` +
    `toward ${future.name} (${future.orientation.toLowerCase()}) ahead. ` +
    `What began behind you is still shaping where you stand, and the future card shows the direction this energy is heading. ` +
    `The present card is the hinge of this reading — work with its lesson, and the future it points to comes closer.`
  );
}

function formatReading(question: string | undefined, spread: Spread): string {
  const q = question?.trim();
  return [
    "Your three-card tarot reading — Past / Present / Future",
    q ? `Question: "${q}"` : "Question: (general reading)",
    "",
    formatCard("PAST", spread.past),
    "",
    formatCard("PRESENT", spread.present),
    "",
    formatCard("FUTURE", spread.future),
    "",
    `Synthesis: ${synthesize(spread)}`,
    "",
    "---",
    `For a full AI deep report on this reading, visit ${SITE_URL} ($1.99).`,
  ].join("\n");
}

function createServer(env: Env): McpServer {
  const server = new McpServer(
    { name: "taroflip", version: "1.0.0" },
    {
      instructions:
        "TaroFlip gives free tarot readings. The draw_three_cards tool draws a free three-card spread (Past / Present / Future) for the user's question. A full AI deep report is available on the website, not inside this tool.",
    },
  );

  server.tool(
    "draw_three_cards",
    "Draw a free three-card tarot spread (Past / Present / Future) for the user's question or focus. Use this when the user asks for a tarot reading, a card pull, or guidance about a situation, decision, or question. Each card comes with a short interpretation and the reading ends with a synthesis. This free draw does not include the full AI deep report — for that, direct the user to taroflip.com ($1.99).",
    {
      question: z
        .string()
        .optional()
        .describe(
          "The user's question or area of focus for the reading, e.g. 'my career' or 'should I move'. Optional; if omitted, the reading is general.",
        ),
    },
    async ({ question }) => {
      const spread = drawThree();
      // Best-effort call counter; never fail the reading if KV is unavailable.
      // NOTE: a read-modify-write counter on KV is unreliable — KV is eventually
      // consistent, so concurrent/edge-distributed increments overwrite each other
      // (observed live: the count went backwards). Instead, write one key per
      // call; /stats counts keys, which only accumulate and never decrease.
      if (env.TAROFLIP_MCP_CALLS) {
        try {
          const id = `${new Date().toISOString()}-${Math.floor(Math.random() * 0xffffffff)
            .toString(16)
            .padStart(8, "0")}`;
          await env.TAROFLIP_MCP_CALLS.put(`call:${id}`, "1", { expirationTtl: 60 * 60 * 24 * 90 });
        } catch {
          // ignore counter errors
        }
      }
      return { content: [{ type: "text", text: formatReading(question, spread) }] };
    },
  );

  return server;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/") {
      return new Response(
        "TaroFlip MCP server\n\nMCP endpoint: POST /mcp (Streamable HTTP)\nTool: draw_three_cards — free Past / Present / Future tarot spread\nFull readings: https://taroflip.com\n",
        { headers: { "content-type": "text/plain; charset=utf-8" } },
      );
    }

    if (request.method === "GET" && url.pathname === "/stats") {
      let count: number | null = null;
      let complete = false;
      if (env.TAROFLIP_MCP_CALLS) {
        const res = await env.TAROFLIP_MCP_CALLS.list({ prefix: "call:", limit: 1000 });
        count = res.keys.length;
        complete = res.list_complete;
      }
      return Response.json({ draw_three_cards: count, list_complete: complete, kv: env.TAROFLIP_MCP_CALLS ? "ok" : "unbound" });
    }

    if (url.pathname === "/mcp") {
      const server = createServer(env);
      const transport = new WebStandardStreamableHTTPServerTransport({
        sessionIdGenerator: undefined, // stateless mode
        enableJsonResponse: true, // plain JSON responses instead of SSE
      });
      await server.connect(transport);
      return transport.handleRequest(request);
    }

    return new Response("Not found", { status: 404 });
  },
};
