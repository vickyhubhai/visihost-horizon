import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { motion } from "framer-motion";
import { Star, BadgeCheck } from "lucide-react";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials — VisiHost" },
      { name: "description", content: "Real teams, studios and communities running on VisiHost cloud infrastructure." },
      { property: "og:title", content: "Testimonials — VisiHost" },
      { property: "og:url", content: "/testimonials" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: TestimonialsPage,
});

const testimonials = [
  { n: "Aarav Mehta", r: "Bot Developer", c: "Moved 4 Discord bots off my Raspberry Pi to VisiHost. Uptime went from 92% to 100% and support answers on Discord in minutes.", a: "AM" },
  { n: "Sophia Lang", r: "Studio Lead, PixelForge", c: "Our Minecraft network went from constant lag to buttery-smooth on the Ryzen 9 nodes. Player count doubled in a month.", a: "SL" },
  { n: "Rohan Iyer", r: "SRE, FinTechCo", c: "Cheaper than AWS, faster than DO, and their team actually reads Discord tickets. Rare combo.", a: "RI" },
  { n: "Marta Novak", r: "Community Manager", c: "Lavalink hosting on VisiHost is a set-and-forget experience. Music bot latency dropped from 400ms to 60ms.", a: "MN" },
  { n: "Kenji Tanaka", r: "Indie Dev", c: "One-click deploys and honest INR pricing. Feels like the hosting company was actually built by devs.", a: "KT" },
  { n: "Elena Rossi", r: "CTO, Nordic Labs", c: "We consolidated three hosting vendors into VisiHost. Ops burden halved, latency down 40%.", a: "ER" },
  { n: "Priya Sharma", r: "Founder, GameGuild", c: "The support team once helped me debug a plugin at 3AM. That's when I knew we'd stay.", a: "PS" },
  { n: "Lucas Weber", r: "Twitch Streamer", c: "Rust server ran flawlessly through a 500-player event. Zero DDoS drops. Impressed.", a: "LW" },
];

function TestimonialsPage() {
  return (
    <Section eyebrow="Loved by builders" title="Trusted by developers, studios and communities" subtitle="Real teams shipping real workloads on VisiHost.">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.figure
            key={t.n}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.04 }}
            className="glass p-6 flex flex-col"
          >
            <div className="flex gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <blockquote className="mt-4 text-sm leading-relaxed">"{t.c}"</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="grid place-items-center w-10 h-10 rounded-full font-semibold text-sm text-background" style={{ background: "var(--grad-brand)" }}>{t.a}</span>
              <div>
                <div className="flex items-center gap-1 text-sm font-semibold">{t.n} <BadgeCheck className="w-3.5 h-3.5 text-brand" /></div>
                <div className="text-xs text-muted-foreground">{t.r}</div>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}
