import { createFileRoute, Link } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { Section, Reveal, GlassCard } from "@/components/site/Section";
import { ProductCard } from "@/components/site/ProductCard";
import { products, faqs, locations } from "@/data/site";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, Shield, Zap, HardDrive, Globe2, Clock, Sparkles, LifeBuoy } from "lucide-react";
import { Globe } from "@/components/site/Globe";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VisiHost — Enterprise Cloud Infrastructure for Modern Developers" },
      { name: "description", content: "Deploy Discord bots, Minecraft, Lavalink, VPS and dedicated servers on VisiHost's global 10 Gbps network. 99.99% uptime, AMD EPYC, NVMe SSDs, DDoS protection." },
      { property: "og:title", content: "VisiHost — Enterprise Cloud Infrastructure" },
      { property: "og:description", content: "Cinematic cloud hosting with 99.99% uptime, EPYC hardware and 9 global regions." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "VisiHost",
        url: "/",
        potentialAction: {
          "@type": "SearchAction",
          target: "/pricing?query={q}",
          "query-input": "required name=q",
        },
      }),
    }],
  }),
  component: Home,
});

const trust = [
  { icon: <Clock className="w-5 h-5" />, k: "99.99%", v: "Uptime SLA" },
  { icon: <Cpu className="w-5 h-5" />, k: "AMD EPYC", v: "Enterprise CPUs" },
  { icon: <HardDrive className="w-5 h-5" />, k: "NVMe Gen4", v: "Sub-ms storage" },
  { icon: <Zap className="w-5 h-5" />, k: "10 Gbps", v: "Global network" },
  { icon: <Shield className="w-5 h-5" />, k: "1 Tbps", v: "DDoS mitigation" },
  { icon: <Globe2 className="w-5 h-5" />, k: "9 regions", v: "Anycast edge" },
  { icon: <Sparkles className="w-5 h-5" />, k: "<30s", v: "Instant deploy" },
  { icon: <LifeBuoy className="w-5 h-5" />, k: "24×7", v: "Human support" },
];

function Home() {
  return (
    <>
      <Hero />

      <Section eyebrow="Products" title="Every workload. One platform." subtitle="From Discord bots to bare-metal dedicated fleets — pick your service, deploy in seconds, scale without friction.">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
        <div className="mt-10 text-center">
          <Link to="/hosting" className="btn-ghost hover:bg-white/10">Explore all services <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </Section>

      <Section eyebrow="Trust" title="Enterprise foundations, human touch" subtitle="The same hardware, networks and processes powering the world's most demanding studios and communities.">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {trust.map((t) => (
            <Reveal key={t.v}>
              <GlassCard>
                <div className="grid place-items-center w-11 h-11 rounded-xl mb-4" style={{ background: "var(--grad-brand-soft)" }}>
                  <span className="text-brand">{t.icon}</span>
                </div>
                <div className="font-display text-xl font-semibold">{t.k}</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{t.v}</div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section eyebrow="Global network" title="Deploy closer to your users" subtitle="Nine strategically placed regions with private backbone links for consistent <30ms latency.">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="mx-auto"><Globe size={420} /></div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {locations.map((l) => (
              <div key={l.code} className="glass px-4 py-3 flex items-center gap-3">
                <span className="grid place-items-center w-8 h-8 rounded-lg text-xs font-mono font-semibold" style={{ background: "var(--grad-brand-soft)" }}>{l.code}</span>
                <div>
                  <div className="text-sm font-semibold">{l.city}</div>
                  <div className="text-[11px] text-muted-foreground">{l.country}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section eyebrow="Answers" title="Frequently asked questions">
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.slice(0, 4).map((f) => (
            <details key={f.q} className="glass p-5 group open:ring-1 open:ring-white/15">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4">
                <span className="font-medium">{f.q}</span>
                <span className="text-brand transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
          <div className="text-center pt-4">
            <Link to="/faq" className="btn-ghost hover:bg-white/10">All questions <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </Section>

      <Section>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-strong relative overflow-hidden p-10 md:p-16 text-center"
        >
          <div className="aurora-bg animate-aurora" />
          <div className="relative">
            <h3 className="text-3xl md:text-5xl font-display font-semibold text-gradient">Ready to ship faster?</h3>
            <p className="mt-4 max-w-xl mx-auto text-muted-foreground">Spin up your first service on VisiHost in under 30 seconds — cancel anytime.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="https://billing.visihost.in" target="_blank" rel="noreferrer" className="btn-primary">Get started <ArrowRight className="w-4 h-4" /></a>
              <Link to="/contact" className="btn-ghost hover:bg-white/10">Talk to sales</Link>
            </div>
          </div>
        </motion.div>
      </Section>
    </>
  );
}
