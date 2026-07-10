import { createFileRoute } from "@tanstack/react-router";
import { Section, GlassCard } from "@/components/site/Section";
import { Mail, MessageCircle, LifeBuoy, MapPin } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — VisiHost" },
      { name: "description", content: "Reach the VisiHost team via Discord, email or support tickets. 24×7 human support." },
      { property: "og:title", content: "Contact — VisiHost" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <Section eyebrow="Contact" title="Let's talk infrastructure" subtitle="Sales, support or partnership — we reply within an hour on business days.">
      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {[
            { i: <MessageCircle className="w-5 h-5" />, t: "Discord community", d: "The fastest way to reach our team.", a: "Join Discord", href: "https://discord.gg/visihost" },
            { i: <LifeBuoy className="w-5 h-5" />, t: "Support tickets", d: "Priority routing for existing customers.", a: "Open ticket", href: "https://billing.visihost.in/submitticket.php" },
            { i: <Mail className="w-5 h-5" />, t: "Email sales", d: "For enterprise, invoicing or custom SLAs.", a: "hello@visihost.in", href: "mailto:hello@visihost.in" },
            { i: <MapPin className="w-5 h-5" />, t: "Headquarters", d: "Mumbai, India · plus 9 global regions.", a: "", href: "" },
          ].map((b) => (
            <GlassCard key={b.t}>
              <div className="flex items-start gap-4">
                <div className="grid place-items-center w-10 h-10 rounded-xl text-brand shrink-0" style={{ background: "var(--grad-brand-soft)" }}>{b.i}</div>
                <div className="flex-1">
                  <h3 className="font-semibold">{b.t}</h3>
                  <p className="text-sm text-muted-foreground">{b.d}</p>
                  {b.a && (
                    <a href={b.href} target="_blank" rel="noreferrer" className="text-sm text-brand hover:underline mt-2 inline-block">{b.a} →</a>
                  )}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="lg:col-span-3 glass-strong p-6 md:p-8 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Full name" name="name" />
            <Field label="Work email" name="email" type="email" />
          </div>
          <Field label="Company" name="company" />
          <div>
            <label className="block text-xs text-muted-foreground mb-1.5">How can we help?</label>
            <textarea
              rows={5}
              required
              className="w-full glass px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-brand"
              placeholder="Tell us about your workload…"
            />
          </div>
          <button className="btn-primary w-full justify-center" disabled={sent}>
            {sent ? "Message sent — we'll be in touch" : "Send message"}
          </button>
          <p className="text-[11px] text-muted-foreground">By submitting, you agree to our privacy policy. We never share your info.</p>
        </form>
      </div>
    </Section>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label htmlFor={name} className="block text-xs text-muted-foreground mb-1.5">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        required
        className="w-full glass px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-brand"
      />
    </div>
  );
}
