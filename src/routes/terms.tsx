import { createFileRoute } from "@tanstack/react-router";
import html from "@/content/terms.html?raw";
import { StaticPage, staticHead } from "@/components/StaticPage";

export const Route = createFileRoute("/terms")({
  head: () =>
    staticHead(
      "Terms and Conditions | Tranom",
      "The terms that apply when you use Tranom's Roblox account recovery service, including fees, refunds and acceptable use.",
      "/terms",
    ),
  component: () => <StaticPage html={html} />,
});
