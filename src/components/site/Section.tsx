import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Section({
  eyebrow,
  title,
  subtitle,
  children,
  id,
  align = "center",
}: {
  eyebrow?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  id?: string;
  align?: "center" | "left";
}) {
  return (
    <section id={id} className="relative py-24 md:py-32">
      <div className="container-x relative">
        {(eyebrow || title || subtitle) && (
          <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""} mb-14`}>
            {eyebrow && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 glass px-3 py-1.5 text-xs uppercase tracking-widest text-muted-foreground"
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--grad-brand)" }} />
                {eyebrow}
              </motion.div>
            )}
            {title && (
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
                className="mt-4 text-3xl md:text-5xl font-display font-semibold tracking-tight text-gradient"
              >
                {title}
              </motion.h2>
            )}
            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="mt-4 text-base md:text-lg text-muted-foreground"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function GlassCard({
  className = "",
  children,
  hover = true,
}: { className?: string; children: ReactNode; hover?: boolean }) {
  return (
    <div
      className={`glass p-6 relative overflow-hidden group ${
        hover ? "transition-all duration-500 hover:-translate-y-1 hover:border-white/20" : ""
      } ${className}`}
    >
      <div className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: "linear-gradient(135deg, oklch(0.72 0.19 220 / 0.15), transparent 40%, oklch(0.68 0.22 295 / 0.15))" }} />
      <div className="relative">{children}</div>
    </div>
  );
}
