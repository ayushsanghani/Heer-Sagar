import { createFileRoute, Link } from "@tanstack/react-router";
import { Gem, Users, Cpu, Smile } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";
import { businessName } from "@/lib/site";
import machineImg from "@/assets/gallery-machine.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Heer Sagar Creation" },
      { name: "description", content: "Heer Sagar Creation specializes in computerized embroidery job work, delivering quality craftsmanship, timely delivery and customer satisfaction." },
      { property: "og:title", content: "About Heer Sagar Creation" },
      { property: "og:description", content: "Quality-focused computerized embroidery in Surat, Gujarat." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const values = [
  { icon: Gem, title: "Quality Work", desc: "Meticulous attention to detail in every stitch." },
  { icon: Users, title: "Experienced Team", desc: "Skilled professionals who understand embroidery." },
  { icon: Cpu, title: "Modern Machines", desc: "Latest computerized machines for precise results." },
  { icon: Smile, title: "Customer Satisfaction", desc: "Your happiness drives everything we do." },
];

function About() {
  return (
    <PageShell>
      <PageHero
        title="About Heer Sagar Creation"
        subtitle="Where craftsmanship meets technology in computerized embroidery."
      />
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
        <img
          src={machineImg}
          alt="Computerized embroidery machine at work"
          loading="lazy"
          width={800}
          height={800}
          className="rounded-3xl shadow-card"
        />
        <div>
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">Who We Are</span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Embroidery You Can Trust</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {businessName} specializes in computerized embroidery job work. We provide high-quality
            embroidery solutions for garments, uniforms, caps, logos, badges and custom designs. Our
            focus is quality craftsmanship, timely delivery and customer satisfaction.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex rounded-full bg-gradient-brand px-7 py-3 font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-105"
          >
            Work With Us
          </Link>
        </div>
      </section>

      <section className="bg-gradient-soft py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl bg-card p-7 text-center shadow-soft transition-all hover:-translate-y-1 hover:shadow-card">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground">
                  <v.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
