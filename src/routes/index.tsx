import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award, Cpu, Truck, Palette, Boxes, CheckCircle2, ArrowRight,
  BadgeCheck, Shirt, Shield, HardHat, GraduationCap, PenTool, Sparkles,
  Phone, Mail, MapPin, MessageCircle, Clock, Send
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { businessName, tagline, logoUrl, contact } from "@/lib/site";

// Hero image
import heroImg from "@/assets/hero-embroidery.jpg";

// Gallery images
import galLogo from "@/assets/gallery-logo.jpg";
import galUniform from "@/assets/gallery-uniform.jpg";
import galCap from "@/assets/gallery-cap.jpg";
import galCustom from "@/assets/gallery-custom.jpg";
import galMachine from "@/assets/gallery-machine.jpg";
import galBadge from "@/assets/gallery-badge.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Heer Sagar Creation — High Quality Embroidery Services" },
      { name: "description", content: "Trusted computerized embroidery job work in Surat for logos, uniforms, caps, badges and custom designs. Fast delivery and bulk order support." },
      { property: "og:title", content: "Heer Sagar Creation — Embroidery Services" },
      { property: "og:description", content: "Trusted computerized embroidery job work in Surat, Gujarat." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Heer Sagar Creation",
        description: "Computerized embroidery job work",
        address: { "@type": "PostalAddress", addressLocality: "Surat", addressRegion: "Gujarat", addressCountry: "IN" },
        telephone: "+91 87582 25161",
      }),
    }],
  }),
  component: Home,
});

const whyChoose = [
  { icon: Award, title: "High Quality Work", desc: "Precise, durable stitching with premium threads on every order." },
  { icon: Cpu, title: "Latest Computerized Machines", desc: "Modern multi-head machines for flawless, consistent results." },
  { icon: Truck, title: "Fast Delivery", desc: "Reliable turnaround times that keep your deadlines on track." },
  { icon: Palette, title: "Custom Designs", desc: "Bring any artwork to life with expert digitizing and design." },
  { icon: Boxes, title: "Bulk Order Support", desc: "Scalable production for large volume and corporate orders." },
];

const services = [
  { icon: BadgeCheck, title: "Logo Embroidery", desc: "Sharp, brand-accurate logo embroidery for apparel and accessories." },
  { icon: Shirt, title: "T-Shirt Embroidery", desc: "Premium stitched designs on t-shirts and casual wear." },
  { icon: Shield, title: "Uniform Embroidery", desc: "Professional embroidery for corporate and industrial uniforms." },
  { icon: HardHat, title: "Cap Embroidery", desc: "Crisp embroidery for caps, hats and headwear." },
  { icon: GraduationCap, title: "School Badge Embroidery", desc: "Neat, durable school badges and emblems." },
  { icon: PenTool, title: "Name Embroidery", desc: "Personalized name embroidery in any font or style." },
  { icon: Sparkles, title: "Custom Design Embroidery", desc: "Bespoke artwork digitized and stitched to perfection." },
];

const galleryItems = [
  { src: galLogo, title: "Logo Embroidery" },
  { src: galUniform, title: "Uniform Embroidery" },
  { src: galCap, title: "Cap Embroidery" },
  { src: galCustom, title: "Custom Embroidery Sample" },
  { src: galBadge, title: "School Badge Embroidery" },
  { src: galMachine, title: "Machine Work" },
];

const contactDetails = [
  { icon: Phone, label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}`, external: false },
  { icon: MessageCircle, label: "WhatsApp", value: contact.whatsapp, href: `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`, external: true },
  { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}`, external: false },
  { icon: MapPin, label: "Address", value: contact.address, href: `https://maps.google.com/?q=${encodeURIComponent(contact.mapQuery)}`, external: true },
];

function Home() {
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "96c511f1-4777-4e67-8e9f-484dc5ad60d9");
    formData.append("subject", "New Inquiry from Heer Sagar Creation Website");

    try {
      const response = await fetch(atob("aHR0cHM6Ly9hcGkud2ViM2Zvcm1zLmNvbS9zdWJtaXQ="), {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setSent(true);
      } else {
        setError(data.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageShell>
      {/* 1. Hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImg}
          alt="Computerized embroidery machine stitching a colorful design"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 -z-10 bg-secondary/80" />
        <div className="mx-auto flex max-w-7xl flex-col items-center px-6 py-24 text-center sm:py-32">
          <div className="animate-fade-up rounded-2xl bg-white/95 p-4 shadow-card">
            <img src={logoUrl} alt={`${businessName} logo`} className="h-20 w-auto sm:h-24" width={300} height={195} />
          </div>
          <h1 className="animate-fade-up mt-8 text-4xl font-bold text-white drop-shadow sm:text-6xl">
            {businessName}
          </h1>
          <p className="animate-fade-up mt-4 max-w-2xl text-lg text-white/90 sm:text-xl">{tagline}</p>
          <div className="animate-fade-up mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-7 py-3 font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-105"
            >
              View Services <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full border-2 border-white/80 bg-white/10 px-7 py-3 font-semibold text-white backdrop-blur transition-colors hover:bg-white hover:text-secondary"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Welcome & Why Choose Us */}
      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-primary">Welcome</span>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">A Trusted Embroidery Service Provider</h2>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          At {businessName}, we specialize in computerized embroidery job work that blends craftsmanship
          with cutting-edge technology. From corporate logos to school badges, uniforms and intricate custom
          designs, we deliver clean, durable and beautiful embroidery — on time, every time.
        </p>
      </section>

      <section className="bg-gradient-soft py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Why Choose Us</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Crafted to Impress</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((f) => (
              <div
                key={f.title}
                className="group rounded-2xl bg-card p-7 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground transition-transform group-hover:scale-110">
                  <f.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-xl font-semibold">{f.title}</h3>
                <p className="mt-2 text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section id="services" className="mx-auto max-w-7xl px-6 py-24 scroll-mt-16">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">Our Expertise</span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Embroidery Services</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            From single logos to bulk uniform orders, we deliver precision computerized embroidery for every need.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((s) => (
            <article
              key={s.title}
              className="group rounded-2xl border border-border bg-card p-7 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-card"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground transition-transform group-hover:scale-110">
                <s.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-muted-foreground">{s.desc}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link
            to="/services"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-7 py-3 font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-105"
          >
            View All Services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 4. Gallery */}
      <section id="gallery" className="bg-gradient-soft py-24 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Our Work</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Project Gallery</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              A glimpse of the quality and detail we bring to every embroidery project.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.slice(0, 3).map((item) => (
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
          <div className="mt-10 flex justify-center">
            <Link
              to="/gallery"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-7 py-3 font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-105"
            >
              View All Photos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Contact Form */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-24 scroll-mt-16">
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">Get in Touch</span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Contact Us</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Have a project in mind? We'd love to hear from you.
          </p>
        </div>
        
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Info */}
          <div>
            <h3 className="text-2xl font-bold">Contact Information</h3>
            <ul className="mt-6 space-y-4">
              {contactDetails.map((d) => (
                <li key={d.label} className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 shadow-soft">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-brand text-primary-foreground">
                    <d.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{d.label}</p>
                    {d.href ? (
                      <a href={d.href} target={d.external ? "_blank" : undefined} rel={d.external ? "noopener noreferrer" : undefined} className="font-semibold transition-colors hover:text-primary">{d.value}</a>
                    ) : (
                      <p className="font-semibold">{d.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-xl border border-border bg-card p-5 shadow-soft">
              <div className="flex items-center gap-2 font-semibold">
                <Clock className="h-5 w-5 text-primary" /> Working Hours
              </div>
              <p className="mt-3 text-muted-foreground">Monday – Saturday: 9:00 AM to 7:00 PM</p>
              <p className="text-muted-foreground">Sunday: Closed</p>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-border bg-card p-7 shadow-card">
            <h3 className="text-2xl font-bold">Send Us a Message</h3>
            {sent ? (
              <div className="mt-8 rounded-xl bg-gradient-soft p-8 text-center">
                <p className="text-lg font-semibold text-primary">Thank you!</p>
                <p className="mt-2 text-muted-foreground">Your message has been received. We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-6 space-y-4">
                {[
                  { id: "name", label: "Full Name", type: "text", placeholder: "Your name" },
                  { id: "email", label: "Email", type: "email", placeholder: "you@example.com" },
                  { id: "phone", label: "Phone", type: "tel", placeholder: "+91 ..." },
                ].map((f) => (
                  <div key={f.id}>
                    <label htmlFor={f.id} className="mb-1 block text-sm font-medium">{f.label}</label>
                    <input
                      id={f.id}
                      name={f.id}
                      type={f.type}
                      required
                      placeholder={f.placeholder}
                      className="w-full rounded-lg border border-input bg-background px-4 py-2.5 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/30"
                    />
                  </div>
                ))}
                <div>
                  <label htmlFor="message" className="mb-1 block text-sm font-medium">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell us about your embroidery requirement..."
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/30"
                  />
                </div>
                {error && <p className="text-sm font-medium text-destructive">{error}</p>}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-brand px-7 py-3 font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100"
                >
                  {isSubmitting ? "Sending..." : "Send Message"} {!isSubmitting && <Send className="h-4 w-4" />}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
