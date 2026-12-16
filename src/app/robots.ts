import type { MetadataRoute } from "next";

const SITE_URL = "https://gmg-communication.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/shop", "/product/", "/brands", "/info/"],
        disallow: [
          "/admin/",
          "/account/",
          "/cart/",
          "/checkout/",
          "/orders/",
          "/wishlist/",
          "/login",
          "/signup",
          "/forgot-password",
          "/reset-password",
          "/auth/",
          "/api/",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
