import { motion, useAnimation } from "framer-motion";
import { useEffect, useState } from "react";
import { LogoMark } from "./Header";

const messages = [
  "Warming up global edge…",
  "Provisioning NVMe volumes…",
  "Routing 10 Gbps mesh…",
  "Arming DDoS shields…",
  "Deploying VisiHost.",
];

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [msgIdx, setMsgIdx] = useState(0);
  const controls = useAnimation();

  useEffect(() => {
    const start = performance.now();
    const duration = 1400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setPct(Math.round(p * 100));
      setMsgIdx(Math.min(messages.length - 1, Math.floor(p * messages.length)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        controls.start({ opacity: 0, transition: { duration: 0.4, ease: [0.2, 0.7, 0.2, 1] } }).then(onDone);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [controls, onDone]);

  return (
    <motion.div
      animate={controls}
      className="fixed inset-0 z-[100] grid place-items-center bg-background overflow-hidden"
    >
      <div className="aurora-bg animate-aurora" />
      <div className="absolute inset-0 grid-bg opacity-30" />
      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 14 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white/60 will-change-transform"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 71) % 100}%`,
            }}
            animate={{ opacity: [0.1, 1, 0.1], scale: [1, 1.6, 1] }}
            transition={{ duration: 2 + (i % 5) * 0.3, repeat: Infinity, delay: i * 0.1 }}
          />
        ))}
      </div>

      <div className="relative flex flex-col items-center gap-6 px-6 text-center">
        <motion.div
          initial={{ scale: 0.6, opacity: 0, rotate: -12 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
          className="relative"
        >
          <LogoMark size={64} />
          <motion.div
            className="absolute inset-0 rounded-2xl"
            style={{ boxShadow: "0 0 80px 20px oklch(0.72 0.19 220 / 0.5)" }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl md:text-4xl font-display font-semibold tracking-tight"
        >
          Visi<span className="text-gradient-brand">Host</span>
        </motion.h1>

        <div className="glass w-[min(420px,88vw)] p-4">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
            <span>{messages[msgIdx]}</span>
            <span className="font-mono">{pct}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "var(--grad-brand)" }}
              animate={{ width: `${pct}%` }}
              transition={{ ease: "linear", duration: 0.1 }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
