import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin } from "lucide-react";
import { businessName, tagline, logoUrl, navLinks, contact } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <div className="inline-flex rounded-lg bg-white/95 p-3">
            <img src={logoUrl} alt={`${businessName} logo`} className="h-14 w-auto" width={200} height={130} />
          </div>
          <p className="mt-4 max-w-xs text-sm text-secondary-foreground/80">{tagline}. Trusted computerized embroidery job work in Surat.</p>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-secondary-foreground">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-secondary-foreground/80 transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-secondary-foreground">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-secondary-foreground/80">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-primary">{contact.phone}</a></li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> <a href={`mailto:${contact.email}`} className="transition-colors hover:text-primary">{contact.email}</a></li>
            <li className="flex items-start gap-2"><MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" /> <span className="max-w-[200px]"><a href={`https://maps.google.com/?q=${encodeURIComponent(contact.mapQuery)}`} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">{contact.address}</a></span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-secondary-foreground/70">
        Copyright © {new Date().getFullYear()} {businessName}. All rights reserved.
      </div>
    </footer>
  );
}
