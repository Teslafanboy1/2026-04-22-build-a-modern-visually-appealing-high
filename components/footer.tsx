import Link from "next/link";

import { Mail, MapPin, Phone } from "lucide-react";

import { companyInfo, navLinks } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-white/70 bg-white/70 py-12 backdrop-blur-sm">
      <div className="shell grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-700">{companyInfo.city}, Alabama</p>
          <h2 className="mt-4 text-3xl leading-tight">{companyInfo.name}</h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-slate">{companyInfo.tagline}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-ink">Quick Links</h3>
          <ul className="mt-4 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link className="text-sm text-slate transition hover:text-teal-700" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-ink">Contact</h3>
          <div className="mt-4 space-y-3 text-sm text-slate">
            <a className="flex items-center gap-3 transition hover:text-teal-700" href={companyInfo.phoneHref}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              {companyInfo.phoneDisplay}
            </a>
            <a className="flex items-center gap-3 transition hover:text-teal-700" href={companyInfo.emailHref}>
              <Mail className="h-4 w-4" aria-hidden="true" />
              {companyInfo.email}
            </a>
            <p className="flex items-center gap-3">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {companyInfo.serviceArea}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
