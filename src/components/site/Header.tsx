import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X, ExternalLink } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/hosting", label: "Hosting" },
  { to: "/pricing", label: "Pricing" },
  { to: "/locations", label: "Locations" },
  { to: "/infrastructure", label: "Infrastructure" },
  { to: "/features", label: "Features" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="container-x">
        <div
          className={`glass-strong flex items-center justify-between gap-4 px-4 py-2.5 transition-all duration-500 ${
            scrolled ? "shadow-[0_20px_60px_-20px_rgba(0,0,0,0.5)]" : ""
          }`}
        >
          <Link to="/" className="flex items-center gap-2.5 px-2 group">
            <LogoMark />
            <span className="font-display text-lg font-semibold tracking-tight">
              Visi<span className="text-gradient-brand">Host</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full transition-colors relative"
                activeProps={{ className: "px-3 py-2 text-sm text-foreground rounded-full bg-white/5" }}
                activeOptions={{ exact: true }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <a
              href="https://status.visihost.in"
              target="_blank"
              rel="noreferrer"
              className="hidden xl:inline-flex items-center gap-2 px-3 py-2 text-xs text-muted-foreground hover:text-foreground rounded-full transition-colors"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              Status
            </a>
            <a
              href="https://discord.gg/visihost"
              target="_blank"
              rel="noreferrer"
              className="btn-ghost text-sm hover:bg-white/10"
            >
              Discord
            </a>
            <a
              href="https://billing.visihost.in"
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-sm hover:[&]:-translate-y-0.5"
            >
              Billing <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-full hover:bg-white/10"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass-strong mt-2 p-4 lg:hidden"
            >
              <div className="grid grid-cols-2 gap-1">
                {nav.map((n) => (
                  <Link
                    key={n.to}
                    to={n.to}
                    onClick={() => setOpen(false)}
                    className="px-3 py-2.5 text-sm rounded-xl hover:bg-white/5"
                  >
                    {n.label}
                  </Link>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <a href="https://status.visihost.in" target="_blank" rel="noreferrer" className="btn-ghost text-sm justify-center">Status</a>
                <a href="https://billing.visihost.in" target="_blank" rel="noreferrer" className="btn-primary text-sm justify-center">Billing</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <div
      className="relative grid place-items-center rounded-xl"
      style={{ width: size, height: size, background: "var(--grad-brand)" }}
    >
      <svg viewBox="0 0 24 24" width={size * 0.62} height={size * 0.62} fill="none" stroke="currentColor" strokeWidth="2.4" className="text-background">
        <path d="M4 7 L12 20 L20 7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="5" r="1.4" fill="currentColor" />
      </svg>
      <div className="absolute inset-0 rounded-xl blur-md opacity-60 -z-10" style={{ background: "var(--grad-brand)" }} />
    </div>
  );
}
