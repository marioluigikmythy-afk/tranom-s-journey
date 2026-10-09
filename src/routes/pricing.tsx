import { createFileRoute } from "@tanstack/react-router";
import html from "@/content/pricing.html?raw";
import { StaticPage, staticHead } from "@/components/StaticPage";

export const Route = createFileRoute("/pricing")({
  head: () => staticHead("Pricing | Tranom", "Standard case $49, Priority case $99. One-time price per case, no hidden fees, full refund if you cancel before work starts. Roblox Support itself is free.", "/pricing"),
  component: () => <StaticPage html={html} />,
});
