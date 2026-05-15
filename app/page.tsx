import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgeDollarSign,
  CheckCheck,
  Hammer,
  Home,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { HomeHero } from "@/components/home-hero";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { testimonials, whyChooseUs } from "@/lib/site-data";

import { hasSquareBookingConfig, resolveSquareBookingUrl } from "@/lib/square-booking";
import { SquareBookingCard } from "@/components/square-booking-card";

export const metadata: Metadata = {
  title: "Handyman Services in Tampa Bay Florida",
  description:
    "Quality Handyman Services offers dependable handyman repairs, drywall patching, and fixture installations for homeowners in Tampa Bay Florida.",
};

const servicePreview = [
  {
    title: "Drywall & Painting",
    description: "Expert drywall patching, texturing, and interior painting that makes your walls look brand new.",
    href: "/services#drywall",
    icon: <Sparkles className="h-6 w-6" aria-hidden="true" />,
  },
  {
    title: "General Repairs",
    description: "Minor repairs, punch-list tasks, and practical maintenance help from one trusted local handyman.",
    href: "/services#handyman",
    icon: <CheckCheck className="h-6 w-6" aria-hidden="true" />,
  },
  {
    title: "Fixture Installations",
    description: "Safe, secure, and level installations for ceiling fans, TVs, lighting, and heavy art.",
    href: "/services#fixtures",
    icon: <Wrench className="h-6 w-6" aria-hidden="true" />,
  },
];

const whyChooseIcons = [Home, BadgeDollarSign, ShieldCheck, Hammer];

export default async function HomePage() {
  const squareBooking = await resolveSquareBookingUrl();
  const squareBookingUrl = squareBooking.bookingUrl;
  const squareBookingConfigured = Boolean(squareBookingUrl) || hasSquareBookingConfig();
  const squareBookingHref = squareBookingUrl || "/contact#contact-form";

  return (
    <>
      <HomeHero />

      <section id="services" className="section-space">
        <div className="shell">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Services Preview"
              title="One trusted professional for all your household fixes"
              description="John combines expert craftsmanship with reliable service so homeowners can get their repair list checked off with just one call."
            />
          </AnimatedSection>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {servicePreview.map((service, index) => (
              <AnimatedSection key={service.title} delay={index * 0.08}>
                <ServiceCard {...service} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section id="why-us" className="section-space">
        <div className="shell">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Premium service rooted in trust, follow-through, and care"
              description="This brand is designed to make homeowners feel comfortable from the first click through the final walkthrough."
              align="center"
            />
          </AnimatedSection>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {whyChooseUs.map((item, index) => {
              const Icon = whyChooseIcons[index];

              return (
                <AnimatedSection key={item.title} delay={index * 0.08}>
                  <article className="panel h-full rounded-[28px] p-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 shadow-soft">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-3xl leading-tight">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate">{item.description}</p>
                  </article>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      <section id="reviews" className="section-space">
        <div className="shell">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Reviews"
              title="What clients already trust John to handle"
              description="Real feedback helps new visitors feel confident that our service is honest, capable, and worth booking."
            />
          </AnimatedSection>
          <AnimatedSection className="mt-10" delay={0.1}>
            <TestimonialCarousel testimonials={testimonials} />
          </AnimatedSection>
        </div>
      </section>

      <section id="book-appointment" className="section-space pt-0">
        <div className="shell">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Book Online"
              title="Schedule your appointment instantly"
              description="Select a service, pick a time, and secure your spot on John's calendar directly from this page."
            />
          </AnimatedSection>
          <AnimatedSection className="mt-10" delay={0.1}>
            <div className="mx-auto max-w-4xl">
              <SquareBookingCard href={squareBookingHref} isConfigured={squareBookingConfigured} />
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section id="contact-cta" className="section-space pt-0">
        <div className="shell">
          <AnimatedSection>
            <div className="panel relative overflow-hidden rounded-[34px] bg-gradient-to-br from-ink via-teal-800 to-sky-800 p-8 text-white shadow-lift sm:p-10 lg:p-14">
              <div className="absolute inset-0 subtle-grid opacity-20" />
              <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/85">
                    Locally Trusted in Tampa Bay
                  </span>
                  <h2 className="mt-6 text-4xl leading-tight text-white sm:text-5xl">
                    Ready to tackle that repair list?
                  </h2>
                  <p className="mt-4 text-base leading-8 text-white/75 sm:text-lg">
                    Book an honest, detailed handyman for the work that keeps your home functional and well cared for.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a href="#book-appointment" className="button-primary bg-white text-ink hover:bg-teal-50 hover:text-ink">
                    Book Now
                  </a>
                  <Link href="/services" className="button-secondary border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white">
                    Explore Services
                  </Link>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
