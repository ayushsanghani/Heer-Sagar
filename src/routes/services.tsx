import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BadgeCheck, Shirt, Shield, HardHat, GraduationCap, PenTool, Sparkles, ArrowRight,
} from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Heer Sagar Creation" },
      { name: "description", content: "Logo, t-shirt, uniform, cap, school badge, name and custom design embroidery services with computerized precision." },
      { property: "og:title", content: "Embroidery Services — Heer Sagar Creation" },
      { property: "og:description", content: "Computerized embroidery services for every requirement." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

const services = [
  { icon: BadgeCheck, title: "Logo Embroidery", desc: "Sharp, brand-accurate logo embroidery for apparel and accessories." },
  { icon: Shirt, title: "T-Shirt Embroidery", desc: "Premium stitched designs on t-shirts and casual wear." },
  { icon: Shield, title: "Uniform Embroidery", desc: "Professional embroidery for corporate and industrial uniforms." },
  { icon: HardHat, title: "Cap Embroidery", desc: "Crisp embroidery for caps, hats and headwear." },
  { icon: GraduationCap, title: "School Badge Embroidery", desc: "Neat, durable school badges and emblems." },
  { icon: PenTool, title: "Name Embroidery", desc: "Personalized name embroidery in any font or style." },
  { icon: Sparkles, title: "Custom Design Embroidery", desc: "Bespoke artwork digitized and stitched to perfection." },
];

function Services() {
  return (
    <PageShell>
      <PageHero
        title="Our Embroidery Services"
        subtitle="From single logos to bulk uniform orders, we deliver precision computerized embroidery for every need."
      />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="group rounded-2xl border border-border bg-card p-7 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-card"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground transition-transform group-hover:scale-110">
                <s.icon className="h-7 w-7" />
              </div>
              <h2 className="mt-5 text-xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-muted-foreground">{s.desc}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-8 py-3 font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-105"
          >
            Request a Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
