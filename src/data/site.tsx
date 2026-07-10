import { Bot, Boxes, Music, Server, HardDrive, Globe2, Gamepad2, Database, Mic, Users, Layers } from "lucide-react";
import type { ReactNode } from "react";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  icon: ReactNode;
  from: string; // starting price
  cycle: string;
  features: string[];
  badge?: string;
  gradient: string;
};

export const products: Product[] = [
  {
    slug: "discord-bot",
    name: "Discord Bot Hosting",
    tagline: "24×7 uptime for your bot, from ₹49/mo",
    icon: <Bot className="w-5 h-5" />,
    from: "₹49",
    cycle: "/mo",
    features: ["Node.js, Python, Java", "Auto-restart & rollbacks", "Free custom domain", "Realtime logs"],
    badge: "Popular",
    gradient: "linear-gradient(135deg, oklch(0.72 0.19 220), oklch(0.68 0.22 295))",
  },
  {
    slug: "minecraft",
    name: "Minecraft Hosting",
    tagline: "Ryzen 9 powered, one-click modpacks",
    icon: <Boxes className="w-5 h-5" />,
    from: "₹149",
    cycle: "/mo",
    features: ["Ryzen 9 7950X3D", "NVMe Gen4 SSD", "Pterodactyl panel", "Auto backups"],
    gradient: "linear-gradient(135deg, oklch(0.78 0.17 165), oklch(0.72 0.19 220))",
  },
  {
    slug: "lavalink",
    name: "Lavalink Hosting",
    tagline: "Studio-grade audio nodes with SSL",
    icon: <Music className="w-5 h-5" />,
    from: "₹99",
    cycle: "/mo",
    features: ["Preloaded plugins", "Multi-region", "TLS by default", "Metrics dashboard"],
    gradient: "linear-gradient(135deg, oklch(0.7 0.2 320), oklch(0.68 0.22 295))",
  },
  {
    slug: "vps",
    name: "VPS Hosting",
    tagline: "KVM cloud VPS with NVMe & 10Gbps",
    icon: <Server className="w-5 h-5" />,
    from: "₹299",
    cycle: "/mo",
    features: ["Full root access", "Snapshots & backups", "IPv4 + IPv6", "Global regions"],
    badge: "Enterprise",
    gradient: "linear-gradient(135deg, oklch(0.72 0.19 220), oklch(0.78 0.17 165))",
  },
  {
    slug: "dedicated",
    name: "Dedicated Servers",
    tagline: "Bare-metal EPYC & Ryzen fleets",
    icon: <HardDrive className="w-5 h-5" />,
    from: "₹6,999",
    cycle: "/mo",
    features: ["AMD EPYC / Ryzen 9", "IPMI access", "10 Gbps uplink", "24×7 remote hands"],
    gradient: "linear-gradient(135deg, oklch(0.65 0.2 30), oklch(0.7 0.2 320))",
  },
  {
    slug: "shared",
    name: "Shared Hosting",
    tagline: "cPanel + LiteSpeed for blazing sites",
    icon: <Globe2 className="w-5 h-5" />,
    from: "₹79",
    cycle: "/mo",
    features: ["LiteSpeed + LSCache", "Free SSL", "Softaculous", "Daily backups"],
    gradient: "linear-gradient(135deg, oklch(0.78 0.17 165), oklch(0.85 0.15 100))",
  },
  {
    slug: "game",
    name: "Game Hosting",
    tagline: "CS2, Rust, Valheim & 60+ titles",
    icon: <Gamepad2 className="w-5 h-5" />,
    from: "₹199",
    cycle: "/mo",
    features: ["One-click installers", "DDoS protected", "Location switching", "Mod support"],
    gradient: "linear-gradient(135deg, oklch(0.7 0.2 30), oklch(0.72 0.19 220))",
  },
  {
    slug: "database",
    name: "Database Hosting",
    tagline: "Managed Postgres, MySQL & Redis",
    icon: <Database className="w-5 h-5" />,
    from: "₹499",
    cycle: "/mo",
    features: ["Point-in-time backup", "Read replicas", "Encryption at rest", "Metrics + alerts"],
    gradient: "linear-gradient(135deg, oklch(0.68 0.22 295), oklch(0.72 0.19 220))",
  },
  {
    slug: "voice",
    name: "Voice Hosting",
    tagline: "TeamSpeak & Mumble on premium routes",
    icon: <Mic className="w-5 h-5" />,
    from: "₹129",
    cycle: "/mo",
    features: ["Low latency", "Custom domain", "Instant setup", "Multi-region"],
    gradient: "linear-gradient(135deg, oklch(0.78 0.17 165), oklch(0.68 0.22 295))",
  },
  {
    slug: "reseller",
    name: "Reseller Hosting",
    tagline: "WHM + white-label branding",
    icon: <Users className="w-5 h-5" />,
    from: "₹599",
    cycle: "/mo",
    features: ["Unlimited accounts", "WHMCS ready", "White-label DNS", "Priority support"],
    gradient: "linear-gradient(135deg, oklch(0.72 0.19 220), oklch(0.7 0.2 320))",
  },
  {
    slug: "web",
    name: "Web Hosting",
    tagline: "Managed WordPress & static sites",
    icon: <Layers className="w-5 h-5" />,
    from: "₹99",
    cycle: "/mo",
    features: ["Edge CDN", "HTTP/3 + QUIC", "Free SSL", "One-click deploy"],
    gradient: "linear-gradient(135deg, oklch(0.85 0.15 100), oklch(0.78 0.17 165))",
  },
];

export const locations = [
  { code: "IN", city: "Mumbai", country: "India", lat: 19.076, lon: 72.877 },
  { code: "SG", city: "Singapore", country: "Singapore", lat: 1.352, lon: 103.82 },
  { code: "DE", city: "Frankfurt", country: "Germany", lat: 50.11, lon: 8.68 },
  { code: "US", city: "Ashburn", country: "United States", lat: 39.04, lon: -77.49 },
  { code: "CA", city: "Toronto", country: "Canada", lat: 43.65, lon: -79.38 },
  { code: "UK", city: "London", country: "United Kingdom", lat: 51.5, lon: -0.12 },
  { code: "FR", city: "Paris", country: "France", lat: 48.86, lon: 2.35 },
  { code: "JP", city: "Tokyo", country: "Japan", lat: 35.68, lon: 139.69 },
  { code: "AU", city: "Sydney", country: "Australia", lat: -33.86, lon: 151.21 },
];

export const faqs = [
  { q: "What is Discord Bot Hosting?", a: "Discord Bot Hosting runs your bot 24×7 on managed servers with auto-restart, log streaming, and secret storage — so you never have to keep your laptop on. VisiHost supports Node.js, Python, Java and Go with one-click deploys from Git." },
  { q: "What is Lavalink Hosting?", a: "Lavalink is a standalone audio-sending node used by Discord music bots. VisiHost provides preconfigured Lavalink nodes with TLS, plugin support and low-latency routes across 9 regions." },
  { q: "What is VPS Hosting?", a: "A Virtual Private Server gives you a dedicated slice of a physical server with full root access. VisiHost VPS uses KVM virtualization on AMD EPYC hosts with NVMe SSDs and 10 Gbps networking." },
  { q: "Why use NVMe SSDs?", a: "NVMe SSDs deliver up to 6× the IOPS of SATA drives, translating to faster boot times, lower query latency and snappier builds — critical for game servers, databases and CI workloads." },
  { q: "Why choose VisiHost?", a: "Enterprise-grade hardware, a 99.99% uptime SLA, 24×7 human support, transparent pricing and 9 global regions — starting at just ₹49/mo." },
  { q: "What is DDoS Protection?", a: "Distributed Denial-of-Service Protection filters malicious traffic upstream. Every VisiHost service ships with always-on Layer 3/4 DDoS mitigation up to 1 Tbps and optional Layer 7 rules." },
  { q: "How does instant deployment work?", a: "When you order a service, our automation provisions the container or VM, generates credentials, deploys your image or template and hands you access — typically under 30 seconds." },
];
