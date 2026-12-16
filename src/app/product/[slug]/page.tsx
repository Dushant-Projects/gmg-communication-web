import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { one, primaryImage, sortImages } from "@/features/catalog/queries";
import { ProductInteractive } from "@/features/catalog/components/product-interactive";
import { ProductTabs } from "@/features/catalog/components/product-tabs";
import { BrandMarquee } from "@/components/brand-marquee";

type Props = { params: Promise<{ slug: string }> };
const SITE_URL = "https://gmg-communication.vercel.app";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: p } = await supabase
    .from("products")
    .select("name,description,product_images(url,is_primary,sort_order)")
    .eq("slug", slug).eq("is_active", true).maybeSingle();

  if (!p) return { title: "Product not found", robots: { index: false, follow: true } };
  const title = `${p.name} Price in Pakistan | Buy Online`;
  const description = (p.description?.trim() || `Explore ${p.name} at GMG Store Pakistan. Check product details, price and availability and order online.`).replace(/\s+/g, " ").slice(0, 160);
  const img = primaryImage(p.product_images);
  const url = `/product/${encodeURIComponent(slug)}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      images: img ? [{ url: img, alt: p.name }] : [],
    },
    twitter: { card: "summary_large_image", title, description, images: img ? [img] : [] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: p } = await supabase
    .from("products")
    .select("*, brands(name,slug), categories(name,slug), product_images(id,url,is_primary,sort_order,color), product_variants(id,color,storage,ram,price,sale_price,stock,is_active)")
    .eq("slug", slug).eq("is_active", true).maybeSingle();

  if (!p) notFound();

  const [{ data: reviews }, { data: allBrands }] = await Promise.all([
    supabase
      .from("reviews").select("id,rating,comment,created_at")
      .eq("product_id", p.id).eq("status", "approved")
      .order("created_at", { ascending: false }).limit(20),
    supabase
      .from("brands").select("name,slug,logo_url")
      .eq("is_active", true).order("name"),
  ]);
  const brandList = (allBrands ?? []) as { name: string; slug: string; logo_url: string | null }[];

  const brand = one<any>(p.brands);
  const category = one<any>(p.categories);
  const images = sortImages(p.product_images);
  const variants = (p.product_variants ?? []).map((v: any) => ({
    ...v, price: Number(v.price), sale_price: v.sale_price != null ? Number(v.sale_price) : null,
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    image: images.map((i: any) => i.url),
    description: p.description ?? undefined,
    brand: brand ? { "@type": "Brand", name: brand.name } : undefined,
    sku: p.sku ?? undefined,
    url: `${SITE_URL}/product/${encodeURIComponent(slug)}`,
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/product/${encodeURIComponent(slug)}`,
      priceCurrency: "PKR",
      price: Number(p.sale_price ?? p.price),
      availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
    ...(Number(p.rating_count) > 0 && Number(p.rating_avg) > 0 ? {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: Number(p.rating_avg),
        reviewCount: Number(p.rating_count),
        bestRating: 5,
        worstRating: 1,
      },
    } : {}),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${SITE_URL}/shop` },
      ...(category ? [{ "@type": "ListItem", position: 3, name: category.name, item: `${SITE_URL}/shop?category=${encodeURIComponent(category.slug)}` }] : []),
      { "@type": "ListItem", position: category ? 4 : 3, name: p.name, item: `${SITE_URL}/product/${encodeURIComponent(slug)}` },
    ],
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }} />

      <nav className="mb-6 text-sm text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-ink">Home</Link> / <Link href="/shop" className="hover:text-ink">Shop</Link>
        {category && <> / <Link href={`/shop?category=${category.slug}`} className="hover:text-ink">{category.name}</Link></>}
        <> / <span aria-current="page">{p.name}</span></>
      </nav>

      <ProductInteractive
        product={{ id: p.id, price: Number(p.price), salePrice: p.sale_price != null ? Number(p.sale_price) : null, saleEndsAt: p.sale_ends_at ?? null, stock: p.stock, lowStock: p.low_stock_threshold }}
        variants={variants}
        images={images.map((img: any) => ({ url: img.url, color: img.color ?? null }))}
        videoUrl={p.video_url ?? null}
        brandName={brand?.name ?? null}
        brandSlug={brand?.slug ?? null}
        name={p.name}
        model={p.model}
        rating={Number(p.rating_avg)}
        ratingCount={p.rating_count}
      />

      {brandList.length > 0 && (
        <section className="mt-10" aria-label="Brands">
          <p className="mb-1 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
            Top brands
          </p>
          <BrandMarquee brands={brandList} variant="pill" activeSlug={brand?.slug ?? null} />
        </section>
      )}

      <div className="mt-14">
        <ProductTabs
          description={p.description} specs={p.specifications ?? {}}
          reviews={reviews ?? []} rating={Number(p.rating_avg)} ratingCount={p.rating_count}
        />
      </div>
    </main>
  );
}
