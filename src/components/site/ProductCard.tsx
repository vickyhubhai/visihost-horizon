import { motion } from "framer-motion";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import type { Product } from "@/data/site";

export function ProductCard({ product, featured = false }: { product: Product; featured?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
      className={`glass p-6 relative overflow-hidden group ${featured ? "ring-1 ring-white/20" : ""}`}
    >
      <div
        className="absolute -top-24 -right-24 w-56 h-56 rounded-full blur-3xl opacity-40 group-hover:opacity-70 transition-opacity"
        style={{ background: product.gradient }}
      />
      <div className="relative">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="grid place-items-center w-10 h-10 rounded-xl" style={{ background: product.gradient }}>
              <span className="text-background">{product.icon}</span>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold">{product.name}</h3>
              <p className="text-xs text-muted-foreground">{product.tagline}</p>
            </div>
          </div>
          {product.badge && (
            <span className="text-[10px] uppercase tracking-widest glass px-2 py-1">
              {product.badge}
            </span>
          )}
        </div>

        <div className="mt-6 flex items-baseline gap-1">
          <span className="text-xs text-muted-foreground">from</span>
          <span className="text-3xl font-display font-semibold text-gradient-brand">{product.from}</span>
          <span className="text-sm text-muted-foreground">{product.cycle}</span>
        </div>

        <ul className="mt-4 space-y-2">
          {product.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="w-4 h-4 text-brand shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center gap-2">
          <a
            href="https://billing.visihost.in"
            target="_blank"
            rel="noreferrer"
            className="btn-primary text-sm flex-1 justify-center group/btn"
          >
            Order now
            <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5" />
          </a>
          <a
            href="https://billing.visihost.in"
            target="_blank"
            rel="noreferrer"
            aria-label="Learn more"
            className="btn-ghost text-sm"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
