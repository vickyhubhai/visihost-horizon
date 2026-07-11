import { Link } from "@tanstack/react-router";
import { LogoMark } from "./Header";
import { Github, Twitter, MessageCircle } from "lucide-react";

const cols = [
  {
    title: "Products",
    links: [
      { label: "Discord Bot Hosting", to: "/hosting" },
      { label: "Minecraft Hosting", to: "/hosting" },
      { label: "Lavalink Hosting", to: "/hosting" },
      { label: "VPS Hosting", to: "/hosting" },
      { label: "Dedicated Servers", to: "/hosting" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Infrastructure", to: "/infrastructure" },
      { label: "Locations", to: "/locations" },
      { label: "Features", to: "/features" },
      { label: "Testimonials", to: "/testimonials" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

const external = [
  { label: "Billing", href: "https://billing.visihost.in" },
  { label: "Support", href: "https://billing.visihost.in/submitticket.php" },
  { label: "Knowledgebase", href: "https://billing.visihost.in/knowledgebase" },
  { label: "Status", href: "https://status.visihost.in" },
  { label: "Discord", href: "https://discord.gg/visihost" },
];

const legal = [
  { label: "Terms", href: "https://billing.visihost.in/terms" },
  { label: "Privacy", href: "https://billing.visihost.in/privacy" },
  { label: "Refund Policy", href: "https://billing.visihost.in/refund" },
];

export function Footer() {
  return (
    <footer className="relative mt-24 md:mt-32 pt-16 md:pt-24 pb-10 overflow-hidden">
      <div className="aurora-bg opacity-40" />
      <div className="container-x relative">
        <div className="glass-strong p-6 sm:p-8 md:p-12 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4 min-w-0">
            <div className="flex items-center gap-2.5">
              <LogoMark />
              <span className="font-display text-xl font-semibold truncate">
                Visi<span className="text-gradient-brand">Host</span>
              </span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground max-w-sm">
              Enterprise cloud infrastructure engineered for modern developers, studios, and communities. Deploy in seconds across a global network.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 flex flex-col sm:flex-row glass p-1.5 gap-1.5 w-full max-w-sm"
            >
              <input
                type="email"
                required
                placeholder="you@company.com"
                aria-label="Email address"
                className="flex-1 min-w-0 bg-transparent px-3 py-2 text-sm focus:outline-none placeholder:text-muted-foreground/60"
              />
              <button className="btn-primary text-xs shrink-0 whitespace-nowrap">Subscribe</button>
            </form>

            <div className="mt-6 flex items-center gap-2 flex-wrap">
              <a aria-label="Discord" href="https://discord.gg/visihost" target="_blank" rel="noreferrer" className="glass p-2.5 hover:bg-white/10 transition-colors"><MessageCircle className="w-4 h-4" /></a>
              <a aria-label="Twitter" href="https://twitter.com/visihost" target="_blank" rel="noreferrer" className="glass p-2.5 hover:bg-white/10 transition-colors"><Twitter className="w-4 h-4" /></a>
              <a aria-label="GitHub" href="https://github.com/visihost" target="_blank" rel="noreferrer" className="glass p-2.5 hover:bg-white/10 transition-colors"><Github className="w-4 h-4" /></a>
            </div>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 min-w-0">
            {cols.map((c) => (
              <div key={c.title} className="min-w-0">
                <h4 className="text-sm font-semibold text-foreground mb-4">{c.title}</h4>
                <ul className="space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="text-sm text-muted-foreground hover:text-foreground transition-colors break-words">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="min-w-0">
              <h4 className="text-sm font-semibold text-foreground mb-4">Resources</h4>
              <ul className="space-y-2.5">
                {external.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} target="_blank" rel="noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors break-words">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0">
              <h4 className="text-sm font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2.5">
                {legal.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} target="_blank" rel="noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors break-words">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground text-center md:text-left">
          <p>© {new Date().getFullYear()} VisiHost. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            All systems operational
          </p>
        </div>
      </div>
    </footer>
  );
}
