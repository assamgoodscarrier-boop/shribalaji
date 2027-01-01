const baseUrl =
  process.env.NEXT_PUBLIC_APP_URL || "https://shribalajitransport.in";

export default function sitemap() {
  const lastModified = new Date();
  const routes = [
    "",
    "/about",
    "/services",
    "/coverage",
    "/network",
    "/fleet",
    "/how-it-works",
    "/faq",
    "/terms",
    "/privacy",
    "/contact",
    "/track",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
