import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";

const SITE_URL = "https://gmg-communication.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = await createClient();
  const { data: products } = await supabase
    .from("products")
    .select("slug,updated_at,created_at")
    .eq("is_active", true)
    .order("updated_at", { ascending: false });

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/shop`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/brands`, changeFrequency: "weekly", priority: 0.7 },
    ...["about", "contact", "faq", "shipping-policy", "return-policy", "privacy-policy", "terms"].map((slug) => ({
      url: `${SITE_URL}/info/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    })),
  ];

  const productRoutes: MetadataRoute.Sitemap = (products ?? []).map((product) => ({
    url: `${SITE_URL}/product/${encodeURIComponent(product.slug)}`,
    lastModified: product.updated_at ?? product.created_at ?? undefined,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}
