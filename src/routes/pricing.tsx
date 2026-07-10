import { createFileRoute } from "@tanstack/react-router";
import { Section, GlassCard } from "@/components/site/Section";
import { ProductCard } from "@/components/site/ProductCard";
import { products } from "@/data/site";
import { motion } from "framer-motion";
import { useState } from "react";
import { ExternalLink, Info } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — VisiHost" },
      { name: "description", content: "Transparent pricing for VisiHost cloud services. Plans sync from billing.visihost.in; every order redirects to secure checkout." },
      { property: "og:title", content: "Pricing — VisiHost" },
      { property: "og:description", content: "Simple, transparent pricing across every VisiHost service." },
      { property: "og:url", content: "/pricing" },
    ],
    links: [{ rel: "canonical", href: "/pricing" }],
  }),
  component: PricingPage,
});

function PricingPage() {
  const [cycle, setCycle] = useState<"monthly" | "annual">("monthly");

  return (
    <>
      <Section
        eyebrow="Pricing"
        title="Straightforward, honest pricing"
        subtitle="Live plans sync from billing.visihost.in. Pick a service, click Order, and complete checkout in seconds."
      >
        <div className="flex items-center justify-center mb-10">
          <div className="glass p-1 inline-flex rounded-full text-sm">
            {(["monthly", "annual"] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCycle(c)}
                className={`px-5 py-2 rounded-full transition-colors ${
                  cycle === c ? "bg-white/10 text-foreground" : "text-muted-foreground"
                }`}
              >
                {c === "monthly" ? "Monthly" : "Annual · save 20%"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard
              key={p.slug}
              product={{
                ...p,
                from: cycle === "annual" ? adjustAnnual(p.from) : p.from,
                cycle: cycle === "annual" ? "/mo billed yearly" : "/mo",
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14"
        >
          <GlassCard className="flex flex-col md:flex-row items-start md:items-center gap-4 justify-between">
            <div className="flex items-start gap-3">
              <div className="grid place-items-center w-9 h-9 rounded-lg" style={{ background: "var(--grad-brand-soft)" }}>
                <Info className="w-4 h-4 text-brand" />
              </div>
              <div>
                <h3 className="font-semibold">Live plans and configuration</h3>
                <p className="text-sm text-muted-foreground max-w-xl">
                  Detailed specs, add-ons and per-location pricing live on our billing portal. Every "Order now" button routes you to secure checkout on billing.visihost.in.
                </p>
              </div>
            </div>
            <a href="https://billing.visihost.in" target="_blank" rel="noreferrer" className="btn-primary text-sm">
              Open Billing <ExternalLink className="w-4 h-4" />
            </a>
          </GlassCard>
        </motion.div>
      </Section>
    </>
  );
}

function adjustAnnual(price: string): string {
  const num = Number(price.replace(/[^\d.]/g, ""));
  if (!num) return price;
  return "₹" + Math.round(num * 0.8).toLocaleString("en-IN");
}
