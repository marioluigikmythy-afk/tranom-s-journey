import { createFileRoute } from "@tanstack/react-router";

const SITUATIONS = ["hacked", "password", "username", "twostep", "banned", "other"];
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

export const Route = createFileRoute("/api/public/recovery-request")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let form: FormData;
        try {
          form = await request.formData();
        } catch {
          return json({ error: "Invalid form" }, 400);
        }
        const get = (k: string) => String(form.get(k) ?? "").trim();
        // Honeypot: bots fill this hidden field; pretend success.
        if (get("_gotcha")) return json({ ok: true });

        const situation = get("situation");
        const name = get("name");
        const email = get("email");
        const roblox_username = get("roblox_username");
        const details = get("details");

        if (
          !SITUATIONS.includes(situation) ||
          name.length < 2 || name.length > 80 ||
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120 ||
          (!roblox_username && situation !== "username") || roblox_username.length > 20 ||
          details.length < 20 || details.length > 2000 ||
          get("consent") !== "yes"
        ) {
          return json({ error: "Please check the form and try again." }, 400);
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { error } = await supabaseAdmin
          .from("recovery_requests")
          .insert({ situation, name, email, roblox_username, details });
        if (error) {
          console.error("recovery insert failed", error);
          return json({ error: "Could not save your request." }, 500);
        }
        return json({ ok: true });
      },
    },
  },
});
