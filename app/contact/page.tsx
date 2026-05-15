import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { SquareBookingCard } from "@/components/square-booking-card";
import { companyInfo } from "@/lib/site-data";
import { hasSquareBookingConfig, resolveSquareBookingUrl } from "@/lib/square-booking";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Quality Handyman Services for dependable handyman repairs, drywall patching, and fixture installations in Tampa Bay Florida.",
};

export default async function ContactPage() {
  const squareBooking = await resolveSquareBookingUrl();
  const squareBookingUrl = squareBooking.bookingUrl;
  const squareBookingConfigured = Boolean(squareBookingUrl) || hasSquareBookingConfig();
  const squareBookingHref = squareBookingUrl || "#contact-form";

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Reach out for a free quote and a home care plan that fits"
        description="Tell John what you need, where you are in Tampa Bay, and how you would like to be contacted. This page is built to make booking feel quick and easy."
        badges={["Free Quotes", "Tampa Bay, Florida", "Quality Repairs"]}
      />

      <section className="section-space pt-0">
        <div className="shell grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <AnimatedSection>
            <div className="space-y-6">
              <SquareBookingCard href={squareBookingHref} isConfigured={squareBookingConfigured} />

              <div className="panel rounded-[30px] p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-700">Service Area</p>
                <h2 className="mt-3 text-3xl leading-tight">Serving {companyInfo.serviceArea}</h2>
                <p className="mt-4 text-sm leading-7 text-slate">
                  Dependable handyman support for homeowners in Tampa Bay who want trustworthy, high-quality service.
                </p>
              </div>

              <div className="panel rounded-[30px] p-6 sm:p-8">
                <div className="space-y-4 text-sm text-slate">
                  <a href={companyInfo.phoneHref} className="flex items-center gap-3 transition hover:text-teal-700">
                    <Phone className="h-4 w-4 text-teal-700" aria-hidden="true" />
                    {companyInfo.phoneDisplay}
                  </a>
                  <a href={companyInfo.emailHref} className="flex items-center gap-3 transition hover:text-teal-700">
                    <Mail className="h-4 w-4 text-teal-700" aria-hidden="true" />
                    {companyInfo.email}
                  </a>
                  <p className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-teal-700" aria-hidden="true" />
                    {companyInfo.serviceArea}
                  </p>
                </div>
              </div>

              <div className="panel overflow-hidden rounded-[30px] p-2">
                <iframe
                  title="Map of Tampa Bay Florida"
                  src="https://www.google.com/maps?q=Tampa%20Bay%2C%20Florida&output=embed"
                  className="h-[320px] w-full rounded-[24px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.08}>
            <ContactForm />
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
