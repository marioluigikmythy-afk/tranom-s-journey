import { createFileRoute } from "@tanstack/react-router";
import html from "@/content/t1.html?raw";
import { StaticPage, staticHead } from "@/components/StaticPage";

export const Route = createFileRoute("/t1")({
  head: () =>
    staticHead(
      "Meet T1 | Tranom",
      "T1 is Tranom's own case agent. Every day, T1 and our team check in with Roblox until your case is verified and complete.",
      "/t1",
    ),
  component: () => <StaticPage html={html} />,
});
