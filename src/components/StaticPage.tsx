import { useEffect } from "react";

// Renders a page imported from the original static Tranom site and runs its script.
export function StaticPage({ html }: { html: string }) {
  useEffect(() => {
    const s = document.createElement("script");
    s.src = "/assets/js/main.js";
    document.body.appendChild(s);
    return () => {
      s.remove();
    };
  }, [html]);
  return <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function staticHead(title: string, description: string, path: string) {
  const img = "https://tranom.com/assets/img/og-image.jpg";
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "theme-color", content: "#f5f5f5" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `https://tranom.com${path}` },
      { property: "og:image", content: img },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: img },
    ],
    links: [
      { rel: "stylesheet", href: "/assets/css/styles.css" },
      { rel: "icon", href: "/assets/img/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/assets/img/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  };
}
