import { createFileRoute } from "@tanstack/react-router";
import { Section, GlassCard, Reveal } from "@/components/site/Section";
import { Globe } from "@/components/site/Globe";
import { locations } from "@/data/site";

export const Route = createFileRoute("/locations")({
  head: () => ({
    meta: [
      { title: "Global Locations — VisiHost" },
      { name: "description", content: "9 global regions across India, Singapore, Japan, Australia, Germany, UK, France, USA and Canada — connected by a private 10 Gbps backbone." },
      { property: "og:title", content: "Global Locations — VisiHost" },
      { property: "og:url", content: "/locations" },
    ],
    links: [{ rel: "canonical", href: "/locations" }],
  }),
  component: LocationsPage,
});

function LocationsPage() {
  return (
    <Section eyebrow="Network" title="9 regions. One anycast edge." subtitle="Route users to their nearest datacenter automatically with our private 10 Gbps backbone.">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="mx-auto w-full max-w-[min(460px,90vw)] overflow-hidden flex justify-center">
          <Globe size={Math.min(460, 320)} />
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {locations.map((l, i) => (
            <Reveal key={l.code} delay={i * 0.04}>
              <GlassCard>
                <div className="flex items-center gap-3">
                  <span className="grid place-items-center w-10 h-10 rounded-lg text-sm font-mono font-semibold" style={{ background: "var(--grad-brand-soft)" }}>{l.code}</span>
                  <div>
                    <div className="font-semibold">{l.city}</div>
                    <div className="text-xs text-muted-foreground">{l.country}</div>
                  </div>
                  <span className="ml-auto text-xs text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> online
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-[11px] text-muted-foreground">
                  <div><div className="text-foreground font-mono">10G</div>Uplink</div>
                  <div><div className="text-foreground font-mono">EPYC</div>Compute</div>
                  <div><div className="text-foreground font-mono">NVMe</div>Storage</div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
