import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";
import galLogo from "@/assets/gallery-logo.jpg";
import galUniform from "@/assets/gallery-uniform.jpg";
import galCap from "@/assets/gallery-cap.jpg";
import galCustom from "@/assets/gallery-custom.jpg";
import galMachine from "@/assets/gallery-machine.jpg";
import galBadge from "@/assets/gallery-badge.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Heer Sagar Creation" },
      { name: "description", content: "Browse our embroidery work: logo embroidery, uniforms, caps, custom samples, badges and computerized machine work." },
      { property: "og:title", content: "Gallery — Heer Sagar Creation" },
      { property: "og:description", content: "A showcase of our computerized embroidery craftsmanship." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: Gallery,
});

const items = [
  { src: galLogo, title: "Logo Embroidery" },
  { src: galUniform, title: "Uniform Embroidery" },
  { src: galCap, title: "Cap Embroidery" },
  { src: galCustom, title: "Custom Embroidery Sample" },
  { src: galBadge, title: "School Badge Embroidery" },
  { src: galMachine, title: "Machine Work" },
];

function Gallery() {
  return (
    <PageShell>
      <PageHero
        title="Our Work Gallery"
        subtitle="A glimpse of the quality and detail we bring to every embroidery project."
      />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <figure
              key={item.title}
              className="group relative overflow-hidden rounded-2xl shadow-soft"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                width={800}
                height={800}
                className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-secondary/85 via-secondary/10 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-lg font-semibold text-white">{item.title}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
