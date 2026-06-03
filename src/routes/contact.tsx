import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, MessageCircle, Clock, Send } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";
import { contact } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Heer Sagar Creation" },
      { name: "description", content: "Contact Heer Sagar Creation in Surat, Gujarat. Call, WhatsApp or email us for computerized embroidery job work quotes." },
      { property: "og:title", content: "Contact Heer Sagar Creation" },
      { property: "og:description", content: "Get in touch for embroidery job work in Surat, Gujarat." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const details = [
  { icon: Phone, label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}`, external: false },
  { icon: MessageCircle, label: "WhatsApp", value: contact.whatsapp, href: `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`, external: true },
  { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}`, external: false },
  { icon: MapPin, label: "Address", value: contact.address, href: `https://maps.google.com/?q=${encodeURIComponent(contact.mapQuery)}`, external: true },
];

function Contact() {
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
      <PageHero
        title="Get In Touch"
        subtitle="Have a project in mind? We'd love to hear from you."
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2">
        {/* Info */}
        <div>
          <h2 className="text-2xl font-bold">Contact Information</h2>
          <ul className="mt-6 space-y-4">
            {details.map((d) => (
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

          <div className="mt-6 overflow-hidden rounded-xl border border-border shadow-soft transition-opacity hover:opacity-90">
            <a 
              href={`https://maps.google.com/?q=${encodeURIComponent(contact.mapQuery)}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block cursor-pointer"
            >
              <iframe
                title="Heer Sagar Creation location map"
                src={`https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`}
                className="pointer-events-none h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </a>
          </div>
        </div>

        {/* Form */}
        <div className="rounded-2xl border border-border bg-card p-7 shadow-card">
          <h2 className="text-2xl font-bold">Send Us a Message</h2>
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
      </section>
    </PageShell>
  );
}
