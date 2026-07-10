import { createFileRoute } from "@tanstack/react-router";
import { Section, GlassCard, Reveal } from "@/components/site/Section";
import { Cpu, HardDrive, Network, Shield, Snowflake, Zap, Server, Database } from "lucide-react";

export const Route = createFileRoute("/infrastructure")({
  head: () => ({
    meta: [
      { title: "Infrastructure — VisiHost" },
      { name: "description", content: "AMD EPYC and Ryzen 9 compute, Gen4 NVMe storage, 10 Gbps networking, 1 Tbps DDoS mitigation across 9 global regions." },
      { property: "og:title", content: "Infrastructure — VisiHost" },
      { property: "og:url", content: "/infrastructure" },
    ],
    links: [{ rel: "canonical", href: "/infrastructure" }],
  }),
  component: InfraPage,
});

const stack = [
  { icon: <Cpu />, t: "AMD EPYC 9004 & Ryzen 9 7950X3D", d: "Zen 4/5 cores with 3D V-Cache — the fastest per-core performance for games, databases and build farms." },
  { icon: <HardDrive />, t: "Enterprise Gen4 NVMe", d: "Datacenter-grade Micron & Samsung drives with power-loss protection, RAID10 and hourly snapshots." },
  { icon: <Network />, t: "10 Gbps Anycast Backbone", d: "Direct peering with Cloudflare, Google, and Tata Communications — average <30ms to major hubs." },
  { icon: <Shield />, t: "1 Tbps DDoS Mitigation", d: "Always-on Layer 3/4 filtering with optional Layer 7 WAF and rate-limiting rules." },
  { icon: <Snowflake />, t: "Redundant Cooling & Power", d: "N+1 UPS, dual power feeds and Tier III certified facilities with 99.99% design uptime." },
  { icon: <Zap />, t: "Instant Deploy Automation", d: "Custom orchestrator provisions VMs, containers and game servers in under 30 seconds." },
  { icon: <Server />, t: "Managed Kubernetes Fabric", d: "Enterprise workloads run on our internal K8s clusters with auto-healing and blue-green rollouts." },
  { icon: <Database />, t: "Managed Databases", d: "Postgres, MySQL, MongoDB and Redis with point-in-time backups, replicas and TLS by default." },
];

function InfraPage() {
  return (
    <Section
      eyebrow="Infrastructure"
      title="Built on the same stack as hyperscalers"
      subtitle="Purpose-built hardware, private networks and automated operations engineered for uncompromising performance."
    >
      <div className="grid md:grid-cols-2 gap-6">
        {stack.map((s, i) => (
          <Reveal key={s.t} delay={i * 0.04}>
            <GlassCard>
              <div className="flex items-start gap-4">
                <div className="grid place-items-center w-11 h-11 rounded-xl text-brand shrink-0" style={{ background: "var(--grad-brand-soft)" }}>
                  {s.icon}
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold">{s.t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
