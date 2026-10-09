import { createFileRoute } from "@tanstack/react-router";
import html from "@/content/about.html?raw";
import { StaticPage, staticHead } from "@/components/StaticPage";

export const Route = createFileRoute("/about")({
  head: () => staticHead("About Tranom | Tranom Technologies LLC", "Tranom is run by Tranom Technologies LLC in Spokane, WA. An independent, paid Roblox account recovery service, not affiliated with Roblox.", "/about"),
  component: () => <StaticPage html={html} />,
});
