import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CONTACT, SHIPPING_FEE, STORE_NAME } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";

const PAGES: Record<string, { title: string; description: string; body: string[] }> = {
  about: { title: "About GMG Store", description: "Learn about GMG Store Pakistan and shop smartphones and mobile accessories from trusted brands.", body: [`${STORE_NAME} sells smartphones and mobile accessories from trusted brands at competitive prices.`, "Browse, compare and order online, then track your order from your account."] },
  contact: { title: "Contact GMG Store", description: "Get in touch with GMG Store Pakistan for help with products, orders, payments or delivery.", body: [`Email: ${CONTACT.email}`, `Phone: ${CONTACT.phone}`, `Location: ${CONTACT.address}`] },
  "privacy-policy": { title: "Privacy Policy", description: "Read how GMG Store Pakistan handles account, contact and delivery information when you shop online.", body: ["We collect only the information needed to create your account and deliver your orders: your name, email, phone number and delivery address.", "We never sell your personal information. Passwords are handled by our authentication provider and are never visible to us or to store staff."] },
  terms: { title: "Terms & Conditions", description: "Review the terms for placing, paying for and receiving orders from GMG Store Pakistan.", body: ["By placing an order you agree to provide accurate delivery and contact details.", "Prices and availability can change. An order is confirmed only after our team reviews it. Payment is collected on delivery or by bank transfer."] },
  "shipping-policy": { title: "Shipping Policy", description: `See GMG Store Pakistan's delivery process and shipping fee of ${formatPrice(SHIPPING_FEE)} per order.`, body: [`Shipping is a flat ${formatPrice(SHIPPING_FEE)} per order.`, "We confirm your order first, then dispatch it. You can follow every status change from your account."] },
  "return-policy": { title: "Returns & Exchanges", description: "Check GMG Store Pakistan's return and exchange guidance for damaged or incorrectly described items.", body: ["If your device or accessory arrives damaged or not as described, contact us as soon as you receive it.", "Items must be unused and in original packaging to be eligible for return or exchange."] },
  faq: { title: "Frequently Asked Questions", description: "Find answers about payments, order tracking and cancellations when shopping at GMG Store Pakistan.", body: ["How can I pay? Cash on Delivery or Bank Transfer.", "How do I track my order? Log in and open your order from your account.", "Can I cancel an order? Contact us before it ships and we will help."] },
};

export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = PAGES[slug];
  if (!page) return { title: "Page not found", robots: { index: false, follow: true } };
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/info/${slug}` },
  };
}

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = PAGES[slug];
  if (!page) notFound();
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-extrabold tracking-tight">{page.title}</h1>
      <div className="mt-6 space-y-4 leading-relaxed text-muted">
        {page.body.map((t) => <p key={t}>{t}</p>)}
      </div>
    </main>
  );
}
