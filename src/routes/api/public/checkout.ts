import { createFileRoute } from "@tanstack/react-router";

const PLANS: Record<string, string> = { standard: "49.00", priority: "99.00" };

export const Route = createFileRoute("/api/public/checkout")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: Record<string, unknown>;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Invalid request" }, { status: 400 });
        }
        const plan = String(body.plan ?? "");
        const email = String(body.email ?? "").trim();
        const fullName = String(body.fullName ?? "").trim();
        const amount = PLANS[plan];
        if (!amount) return Response.json({ error: "Unknown plan" }, { status: 400 });
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200)
          return Response.json({ error: "Please enter a valid email" }, { status: 400 });
        if (fullName.length < 2 || fullName.length > 80)
          return Response.json({ error: "Please enter your name" }, { status: 400 });

        const apiKey = process.env.PAYMEGATE_API_KEY;
        if (!apiKey) return Response.json({ error: "Payments are not set up yet" }, { status: 500 });

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data: row, error } = await supabaseAdmin
          .from("payments")
          .insert({ plan, amount, email, full_name: fullName })
          .select("id")
          .single();
        if (error || !row) return Response.json({ error: "Could not start payment" }, { status: 500 });

        const res = await fetch("https://api.paymegate.com/v1/orders", {
          method: "POST",
          headers: { "X-API-Key": apiKey, "Content-Type": "application/json" },
          body: JSON.stringify({
            externalId: row.id,
            amount,
            currency: "USD",
            paymentMethodsKeys: ["*"],
            backUrl: `https://tranom.com/pricing?paid=1`,
            customer: { email, fullName },
            metadata: { plan },
          }),
        });
        const order = (await res.json().catch(() => ({}))) as Record<string, any>;
        if (!res.ok) {
          console.error("PaymeGate order failed", res.status, order);
          return Response.json({ error: "Payment provider error" }, { status: 502 });
        }
        const o = order.data ?? order;
        const url = o.checkoutUrl ?? o.paymentUrl ?? o.url ?? o.payUrl ?? o.link;
        await supabaseAdmin
          .from("payments")
          .update({ order_uuid: o.uuid ?? o.orderUUID ?? o.id ?? null })
          .eq("id", row.id);
        if (!url) {
          console.error("PaymeGate response had no checkout link", order);
          return Response.json({ error: "Payment provider error" }, { status: 502 });
        }
        return Response.json({ url });
      },
    },
  },
});
