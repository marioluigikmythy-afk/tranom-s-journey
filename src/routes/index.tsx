import { createFileRoute } from "@tanstack/react-router";
import html from "@/content/index.html?raw";
import { StaticPage, staticHead } from "@/components/StaticPage";

export const Route = createFileRoute("/")({
  head: () =>
    staticHead(
      "Tranom | Roblox Account Recovery Service",
      "Locked out of your Roblox account? Tranom's AI-assisted recovery service builds your proof of ownership and support request, using official Roblox channels.",
      "/",
    ),
  component: () => <StaticPage html={html} />,
});
