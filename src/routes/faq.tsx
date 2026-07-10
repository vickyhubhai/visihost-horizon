import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { faqs } from "@/data/site";
import { useState } from "react";
import { Search } from "lucide-react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — VisiHost" },
      { name: "description", content: "Answers about Discord bot, Minecraft, Lavalink, VPS and dedicated hosting on VisiHost." },
      { property: "og:title", content: "FAQ — VisiHost" },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  const [q, setQ] = useState("");
  const filtered = faqs.filter((f) =>
    (f.q + " " + f.a).toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <Section eyebrow="FAQ" title="Answers, not runarounds" subtitle="Straightforward answers to what teams ask most. Still stuck? Ping us on Discord.">
      <div className="max-w-3xl mx-auto">
        <div className="glass flex items-center gap-2 px-4 py-2 mb-6">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search questions…"
            aria-label="Search FAQs"
            className="flex-1 bg-transparent py-1.5 text-sm focus:outline-none placeholder:text-muted-foreground/60"
          />
        </div>
        <div className="space-y-3">
          {filtered.map((f) => (
            <details key={f.q} className="glass p-5 group open:ring-1 open:ring-white/15">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4">
                <span className="font-medium">{f.q}</span>
                <span className="text-brand transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
            </details>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-sm text-muted-foreground py-8">No matches. Try a different keyword.</p>
          )}
        </div>
      </div>
    </Section>
  );
}
