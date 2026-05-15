import type { Metadata } from "next";
import Link from "next/link";
import { HeartHandshake, ShieldCheck, Sparkles, Users } from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn more about Quality Handyman Services, a trustworthy and detail-oriented local business serving Tampa Bay homeowners.",
};

const values = [
  {
    title: "Trustworthiness First",
    description: "John understands that being invited into someone's home is personal, so communication, honesty, and reliability come first.",
    icon: ShieldCheck,
  },
  {
    title: "Attention to Detail",
    description: "Whether it is a major repair or a small install, the goal is always to leave the job looking perfect.",
    icon: Sparkles,
  },
  {
    title: "Community-Focused Service",
    description: "This is local, relationship-driven work built around helping Tampa Bay families fix their homes fast.",
    icon: Users,
  },
  {
    title: "Practical Handyman Help",
    description: "John blends hard work with practical skills so clients get a great result every time.",
    icon: HeartHandshake,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About John"
        title="A local handyman business built on hard work, trust, and craftsmanship"
        description="Quality Handyman Services is designed for homeowners who want dependable help from someone who treats their home with respect."
        badges={["Reliable Service", "Professional Quality", "Tampa Bay, Florida"]}
      >
        <Link href="/contact" className="button-primary">
          Contact John
        </Link>
      </PageHero>

      <section className="section-space pt-0">
        <div className="shell grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <AnimatedSection>
            <div className="panel rounded-[34px] p-8 sm:p-10">
              <span className="eyebrow">John&apos;s Story</span>
              <h2 className="mt-6 text-4xl leading-tight sm:text-5xl">Solving home improvement challenges with quality craftsmanship</h2>
              <div className="mt-5 space-y-5 text-base leading-8 text-slate sm:text-lg">
                <p>
                  John built his business around something simple: homeowners deserve a handyman they can genuinely trust.
                  That means showing up on time, communicating clearly, noticing the details, and getting the job done right.
                </p>
                <p>
                  His work covers everything from drywall repairs to assembling furniture, and replacing old fixtures. No more
                  calling a dozen different contractors. With one contact, you get an experienced handyman who solves multiple needs safely and securely.
                </p>
                <p>
                  Rooted in Tampa Bay, Florida, John&apos;s approach is community-minded and professional. Clients choose
                  him because the service feels capable, rugged, and trustworthy from start to finish.
                </p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.08}>
            <div>
              {/* TODO: Replace with photo of John */}
              <ImagePlaceholder
                label="Replace with John's photo"
                hint="Professional portrait of a handyman with a tool belt or at work"
                className="min-h-[520px]"
              />
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="shell">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <AnimatedSection key={value.title} delay={index * 0.08}>
                  <article className="panel h-full rounded-[28px] p-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 shadow-soft">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 text-3xl leading-tight">{value.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-slate">{value.description}</p>
                  </article>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
