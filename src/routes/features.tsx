import { createFileRoute } from "@tanstack/react-router";
import { Section, GlassCard, Reveal } from "@/components/site/Section";
import { Shield, Zap, Boxes, GitBranch, Terminal, Lock, LineChart, Bell, Cloud, Layers, Rocket, Users2 } from "lucide-react";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Features — VisiHost" },
      { name: "description", content: "Instant deploys, auto-scaling, DDoS protection, one-click backups, private networking, real-time metrics and more." },
      { property: "og:title", content: "Features — VisiHost" },
      { property: "og:url", content: "/features" },
    ],
    links: [{ rel: "canonical", href: "/features" }],
  }),
  component: FeaturesPage,
});

const features = [
  { icon: <Rocket />, t: "Instant deploys", d: "New services boot in under 30 seconds — from bots to bare-metal." },
  { icon: <Shield />, t: "DDoS protection", d: "1 Tbps mitigation at L3/L4, optional L7 WAF." },
  { icon: <Zap />, t: "10 Gbps network", d: "Private backbone with anycast routing across 9 regions." },
  { icon: <Boxes />, t: "One-click templates", d: "Discord bots, Minecraft, Lavalink, WordPress and 60+ games." },
  { icon: <GitBranch />, t: "Git auto-deploy", d: "Push to main, we build and roll out with zero downtime." },
  { icon: <Terminal />, t: "SSH & console", d: "Full root, IPMI, web console and API access." },
  { icon: <Lock />, t: "Secrets manager", d: "Encrypted at rest, injected only at runtime." },
  { icon: <LineChart />, t: "Real-time metrics", d: "CPU, RAM, I/O, network — 1s resolution, 30 day retention." },
  { icon: <Bell />, t: "Smart alerts", d: "Discord, Slack, email or webhook — never miss an incident." },
  { icon: <Cloud />, t: "Snapshots & backups", d: "Point-in-time restore up to 30 days back." },
  { icon: <Layers />, t: "Private networking", d: "Zero-cost VPC between your VisiHost services." },
  { icon: <Users2 />, t: "Team access", d: "SSO, roles and audit logs for every action." },
];

function FeaturesPage() {
  return (
    <Section eyebrow="Features" title="Everything you need. Nothing you don't." subtitle="A batteries-included platform so your team ships faster and sleeps better.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((f, i) => (
          <Reveal key={f.t} delay={i * 0.03}>
            <GlassCard>
              <div className="grid place-items-center w-10 h-10 rounded-xl text-brand mb-4" style={{ background: "var(--grad-brand-soft)" }}>
                {f.icon}
              </div>
              <h3 className="font-semibold">{f.t}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.d}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
