const baseUrl =
  process.env.NEXT_PUBLIC_APP_URL || "https://shribalajitransport.in";

const privatePaths = [
  "/api/",
  "/dashboard",
  "/admin",
  "/accounts",
  "/settings",
  "/users",
  "/bookings",
  "/invoices",
  "/manifests",
  "/loading",
  "/rates",
  "/parties",
  "/customers",
  "/reports",
  "/trips",
  "/vehicles",
  "/branches",
  "/tracking-updates",
  "/pending-approval",
  "/logout",
];

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: privatePaths,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
