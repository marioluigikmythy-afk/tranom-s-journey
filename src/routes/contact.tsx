import { createFileRoute } from "@tanstack/react-router";
import html from "@/content/contact.html?raw";
import { StaticPage, staticHead } from "@/components/StaticPage";

export const Route = createFileRoute("/contact")({
  head: () => staticHead("Contact | Tranom", "Email support@tranom.com. We reply within one business day. Tranom Technologies LLC, 524 W Riverside Ave, Suite N, Spokane, WA 99201.", "/contact"),
  component: () => <StaticPage html={html} />,
});
