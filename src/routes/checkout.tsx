import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { staticHead } from "@/components/StaticPage";

export const Route = createFileRoute("/checkout")({
  validateSearch: (s: Record<string, unknown>) => ({
    plan: s.plan === "priority" ? "priority" : "standard",
  }),
  head: () =>
    staticHead("Checkout | Tranom", "Pay for your Tranom Standard or Priority recovery case.", "/checkout"),
  component: Checkout,
});

function Checkout() {
  const { plan } = Route.useSearch();
  const price = plan === "priority" ? "$99" : "$49";
  const label = plan === "priority" ? "Priority case" : "Standard case";
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    const f = new FormData(e.currentTarget);
    const res = await fetch("/api/public/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan, fullName: f.get("fullName"), email: f.get("email") }),
    });
    const j = await res.json().catch(() => ({}));
    if (j.url) window.location.href = j.url;
    else {
      setErr(j.error ?? "Something went wrong. Please email support@tranom.com.");
      setBusy(false);
    }
  }

  return (
    <div className="page">
      <main id="main" className="pricing">
        <header className="page-head">
          <p className="eyebrow">Checkout</p>
          <h1>
            {label}: {price}
          </h1>
          <p className="page-head__lead">One-time payment. Full refund if you cancel before work starts.</p>
        </header>
        <form onSubmit={submit} style={{ maxWidth: 420, margin: "0 auto", display: "grid", gap: 12 }}>
          <label>
            Your name
            <input name="fullName" required minLength={2} maxLength={80} style={{ display: "block", width: "100%", padding: 10 }} />
          </label>
          <label>
            Email
            <input name="email" type="email" required maxLength={200} style={{ display: "block", width: "100%", padding: 10 }} />
          </label>
          {err && <p role="alert">{err}</p>}
          <button className="btn btn--navy" type="submit" disabled={busy}>
            {busy ? "Opening payment…" : `Pay ${price}`}
          </button>
          <Link to="/pricing">← Back to pricing</Link>
        </form>
      </main>
    </div>
  );
}
