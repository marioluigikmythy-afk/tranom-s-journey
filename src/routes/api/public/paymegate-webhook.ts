import { createFileRoute } from "@tanstack/react-router";

// PaymeGate's webhook signing method is unknown, so we never trust the body alone:
// we re-fetch the order from PaymeGate with our API key and only then mark it paid.
export const Route = createFileRoute("/api/public/paymegate-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const evt = (await request.json().catch(() => null)) as Record<string, any> | null;
        if (!evt || typeof evt.orderUUID !== "string" || !/^[0-9a-f-]{36}$/i.test(evt.orderUUID))
          return Response.json({ ok: false }, { status: 400 });

        const apiKey = process.env.PAYMEGATE_API_KEY;
        if (!apiKey) return Response.json({ ok: false }, { status: 500 });

        const res = await fetch(`https://api.paymegate.com/v1/orders/${evt.orderUUID}`, {
          headers: { "X-API-Key": apiKey },
        });
        if (!res.ok) {
          console.error("Could not verify PaymeGate order", evt.orderUUID, res.status);
          return Response.json({ ok: false }, { status: 502 });
        }
        const j = (await res.json()) as Record<string, any>;
        const o = j.data ?? j;
        const status = String(o.status ?? "").toUpperCase();
        const externalId = o.externalId ?? evt.externalId;
        if (typeof externalId !== "string") return Response.json({ ok: true });

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        await supabaseAdmin
          .from("payments")
          .update({
            status,
            order_uuid: evt.orderUUID,
            paid_at: status === "PAID" ? (o.paidAt ?? new Date().toISOString()) : null,
          })
          .eq("id", externalId);
        return Response.json({ ok: true });
      },
    },
  },
});
