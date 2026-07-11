import { motion, useMotionValue, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, Cpu, Server, Zap, Shield, Globe as GlobeIcon, Terminal } from "lucide-react";
import { useEffect } from "react";

export function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tx = useTransform(mx, (v) => v * 12);
  const ty = useTransform(my, (v) => v * 12);
  const tx2 = useTransform(mx, (v) => v * -18);
  const ty2 = useTransform(my, (v) => v * -18);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      mx.set(nx);
      my.set(ny);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <section className="relative pt-40 md:pt-48 pb-20 overflow-hidden">
      <div className="aurora-bg animate-aurora" />
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white/40 will-change-transform"
            style={{ left: `${(i * 53) % 100}%`, top: `${(i * 29) % 100}%` }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 6 + (i % 4), repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>

      <div className="container-x relative">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-2 glass px-3 py-1.5 text-xs"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span className="text-muted-foreground">All systems operational · 99.99% uptime</span>
            </motion.div>

            <h1 className="mt-6 text-4xl sm:text-5xl md:text-7xl font-display font-semibold tracking-tight leading-[1.02]">
              <StaggerText text="Enterprise cloud" />
              <br />
              <span className="text-gradient-brand"><StaggerText text="for modern devs." delay={0.35} /></span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-6 max-w-xl text-base md:text-lg text-muted-foreground"
            >
              Deploy Discord bots, Minecraft realms, Lavalink nodes, VPS and dedicated servers on a
              global 10 Gbps network with AMD EPYC power, NVMe SSDs and always-on DDoS protection.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a href="https://billing.visihost.in" target="_blank" rel="noreferrer" className="btn-primary group">
                Deploy in 30 seconds
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href="/pricing" className="btn-ghost hover:bg-white/10">See pricing</a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {[
                { k: "99.99%", v: "Uptime SLA" },
                { k: "9", v: "Global regions" },
                { k: "<30s", v: "Deploy time" },
                { k: "24×7", v: "Human support" },
              ].map((s) => (
                <div key={s.v} className="glass px-4 py-3">
                  <div className="text-lg md:text-xl font-display font-semibold text-gradient-brand">{s.k}</div>
                  <div className="text-[11px] uppercase tracking-widest text-muted-foreground">{s.v}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right visual */}
          <div className="lg:col-span-5 relative min-h-[380px] hidden lg:block">
            <motion.div
              style={{ x: tx, y: ty }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.9 }}
              className="glass-strong relative mx-auto w-full max-w-[420px] p-5"
            >
              <div className="flex items-center gap-2 text-xs text-muted-foreground border-b border-white/10 pb-3">
                <Terminal className="w-3.5 h-3.5" />
                <span className="font-mono">visihost — deploy</span>
                <span className="ml-auto flex gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-400/60" />
                  <span className="w-2 h-2 rounded-full bg-yellow-400/60" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400/60" />
                </span>
              </div>
              <pre className="mt-4 font-mono text-[11.5px] leading-relaxed text-muted-foreground whitespace-pre-wrap">
<span className="text-brand">$</span> visi deploy discord-bot
<span className="text-emerald-400">✓</span> Building container … 4.1s
<span className="text-emerald-400">✓</span> Pushing to bom1 · sin1 · fra1
<span className="text-emerald-400">✓</span> Health checks passed
<span className="text-emerald-400">✓</span> Live at bot.visi.app · 14ms
              </pre>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[
                  { i: <Cpu className="w-3.5 h-3.5" />, l: "CPU", v: "22%" },
                  { i: <Zap className="w-3.5 h-3.5" />, l: "I/O", v: "1.2G" },
                  { i: <Shield className="w-3.5 h-3.5" />, l: "DDoS", v: "OK" },
                ].map((m) => (
                  <div key={m.l} className="rounded-lg bg-white/5 p-2">
                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground">{m.i}{m.l}</div>
                    <div className="mt-1 text-xs font-mono">{m.v}</div>
                  </div>
                ))}
              </div>
              <Sparkline />
            </motion.div>

            <motion.div
              style={{ x: tx2, y: ty2 }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="glass absolute -top-3 -right-3 px-3 py-2 text-xs flex items-center gap-2"
            >
              <GlobeIcon className="w-3.5 h-3.5 text-brand" />
              <span className="text-muted-foreground">Anycast</span>
              <span className="font-mono text-foreground">14ms</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="glass absolute -bottom-4 -left-4 px-3 py-2 text-xs flex items-center gap-2"
            >
              <Server className="w-3.5 h-3.5 text-brand" />
              <span className="text-muted-foreground">9 regions</span>
              <span className="font-mono text-emerald-400">online</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StaggerText({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="inline-block">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: delay + i * 0.025, duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
          className="inline-block"
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </span>
  );
}

function Sparkline() {
  const pts = [10, 14, 8, 18, 12, 24, 16, 28, 20, 32, 22, 36];
  const max = Math.max(...pts);
  const w = 240, h = 44;
  const d = pts.map((p, i) => {
    const x = (i / (pts.length - 1)) * w;
    const y = h - (p / max) * h;
    return `${i === 0 ? "M" : "L"} ${x} ${y}`;
  }).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-3 w-full h-11">
      <defs>
        <linearGradient id="spark" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.72 0.19 220)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="oklch(0.72 0.19 220)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} L ${w} ${h} L 0 ${h} Z`} fill="url(#spark)" />
      <path d={d} stroke="oklch(0.72 0.19 220)" strokeWidth="1.5" fill="none" />
    </svg>
  );
}
