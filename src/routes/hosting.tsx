import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { ProductCard } from "@/components/site/ProductCard";
import { products } from "@/data/site";

export const Route = createFileRoute("/hosting")({
  head: () => ({
    meta: [
      { title: "Hosting Services — VisiHost" },
      { name: "description", content: "Discord bot, Minecraft, Lavalink, VPS, dedicated, game, database, voice, reseller and web hosting on a global 10 Gbps network." },
      { property: "og:title", content: "Hosting Services — VisiHost" },
      { property: "og:description", content: "Every workload. One premium cloud platform." },
      { property: "og:url", content: "/hosting" },
    ],
    links: [{ rel: "canonical", href: "/hosting" }],
  }),
  component: HostingPage,
});

function HostingPage() {
  return (
    <>
      <Section
        eyebrow="Services"
        title="Hosting built for every stack"
        subtitle="From your first Discord bot to a global multi-region deployment — VisiHost meets you at every scale."
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </Section>
    </>
  );
}
