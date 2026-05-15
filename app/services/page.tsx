import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageSquareQuote } from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { PageHero } from "@/components/page-hero";
import { serviceGroups } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore drywall repair, fixture installation, and general handyman services in Tampa Bay FL from Quality Handyman Services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Beautifully maintained homes start with dependable help"
        description="John offers flexible home support built around the real-life needs of Tampa Bay homeowners, focusing on practical and fast repair work."
        badges={["Drywall & Painting", "General Repairs", "Fixture Installs"]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="button-primary">
            Get a Custom Quote
          </Link>
          <a href="#service-list" className="button-secondary">
            Browse Services
          </a>
        </div>
      </PageHero>

      <section id="service-list" className="section-space pt-0">
        <div className="shell space-y-8">
          {serviceGroups.map((service, index) => (
            <AnimatedSection key={service.id} delay={index * 0.06}>
              <article
                id={service.id}
                className="panel grid gap-8 rounded-[34px] p-6 sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:p-10"
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <span className="eyebrow">{service.kicker}</span>
                  <h2 className="mt-6 text-4xl leading-tight sm:text-5xl">{service.title}</h2>
                  <p className="mt-4 text-base leading-8 text-slate sm:text-lg">{service.description}</p>

                  <ul className="mt-6 grid gap-3 text-sm leading-7 text-slate sm:grid-cols-2">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="rounded-2xl border border-sand bg-ivory px-4 py-3">
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-col gap-4 rounded-[24px] bg-teal-50/70 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-700">Pricing Note</p>
                      <p className="mt-2 text-sm font-medium text-ink">Contact for custom quotes</p>
                    </div>
                    <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-teal-700">
                      Ask about this service
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  {/* TODO: Replace with relevant service photo */}
                  <ImagePlaceholder label={service.imageLabel} hint={service.imageHint} className="min-h-[360px]" />
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="shell">
          <AnimatedSection>
            <div className="panel flex flex-col gap-6 rounded-[30px] p-8 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">Need help deciding?</p>
                <h2 className="mt-3 text-3xl leading-tight">Tell John what your home needs and get a tailored recommendation.</h2>
              </div>
              <Link href="/contact" className="button-primary">
                <MessageSquareQuote className="mr-2 h-4 w-4" aria-hidden="true" />
                Request a Free Quote
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
