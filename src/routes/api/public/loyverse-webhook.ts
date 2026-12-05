import { createFileRoute } from "@tanstack/react-router";

async function hmacBase64(secret: string, body: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(body));
  return btoa(String.fromCharCode(...new Uint8Array(sig)));
}

// Loyverse calls this when counter stock changes. Callers must present LOYVERSE_WEBHOOK_SECRET
// (as ?key=…, or a matching HMAC signature header). The payload is only a signal: stock is re-read from Loyverse.
export const Route = createFileRoute("/api/public/loyverse-webhook")({ staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = process.env["LOYVERSE_WEBHOOK_SECRET"];
        if (!secret) return new Response("not configured", { status: 503 });
        const body = await request.text();
        const key = new URL(request.url).searchParams.get("key");
        const sig = request.headers.get("x-loyverse-signature");
        const ok = key === secret || (!!sig && sig === (await hmacBase64(secret, body)));
        if (!ok) return new Response("unauthorized", { status: 401 });
        try {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { pullStock } = await import("@/lib/loyverse.server");
          await pullStock(supabaseAdmin);
          return new Response("ok");
        } catch (e) {
          console.error("Loyverse sync failed", e);
          return new Response("sync failed", { status: 500 });
        }
      },
    },
  },
});
