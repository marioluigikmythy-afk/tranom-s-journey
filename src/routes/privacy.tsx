import { createFileRoute } from "@tanstack/react-router";
import html from "@/content/privacy.html?raw";
import { StaticPage, staticHead } from "@/components/StaticPage";

export const Route = createFileRoute("/privacy")({
  head: () =>
    staticHead(
      "Privacy Policy | Tranom",
      "How Tranom collects, uses and protects your information when you ask us for help recovering a Roblox account.",
      "/privacy",
    ),
  component: () => <StaticPage html={html} />,
});
