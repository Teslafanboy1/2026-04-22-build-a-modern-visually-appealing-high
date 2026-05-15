"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { useRef } from "react";

import { ImagePlaceholder } from "@/components/image-placeholder";
import { companyInfo, trustBadges } from "@/lib/site-data";

export function HomeHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const shouldReduceMotion = useReducedMotion();
  const contentY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 48]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 78]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden px-0 pb-14 pt-32 sm:pb-20 sm:pt-36">
      <div className="absolute inset-x-0 top-0 -z-10 h-full bg-hero-glow" />
      <div className="absolute left-[-8rem] top-10 -z-10 h-72 w-72 rounded-full bg-teal-200/35 blur-3xl" />
      <div className="absolute right-[-6rem] top-24 -z-10 h-64 w-64 rounded-full bg-sky-200/45 blur-3xl" />

      <div className="shell grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <motion.div style={{ y: contentY }} className="relative">
          <span className="eyebrow">Premium Handyman Services in Tampa Bay</span>
          <h1 className="mt-6 max-w-4xl text-5xl leading-none sm:text-6xl xl:text-7xl">
            Reliable Handyman Services You Can Trust
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate sm:text-lg">
            John brings dependable, high-quality handyman service to homes across Tampa Bay with drywall repairs,
            fixture installations, and practical maintenance help that feels friendly, professional, and easy to book.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#book-appointment" className="button-primary">
              Book an Appointment
            </a>
            <Link href="/services" className="button-secondary">
              View Services
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#services" className="button-secondary">
              Explore Services
            </a>
            <a href="#why-us" className="button-secondary">
              Why Choose Us
            </a>
            <a href="#reviews" className="button-secondary">
              Read Reviews
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {trustBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-white/80 bg-white/82 px-4 py-2 text-sm font-medium text-ink shadow-soft backdrop-blur"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="panel rounded-[24px] p-4">
              <Sparkles className="h-5 w-5 text-teal-700" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-ink">Drywall Patching & Painting</p>
            </div>
            <div className="panel rounded-[24px] p-4">
              <CheckCircle2 className="h-5 w-5 text-teal-700" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-ink">General Maintenance & Fixes</p>
            </div>
            <div className="panel rounded-[24px] p-4">
              <Wrench className="h-5 w-5 text-teal-700" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-ink">Hardware & Fixture Installations</p>
            </div>
          </div>
        </motion.div>

        <motion.div style={{ y: visualY }} className="relative lg:pl-6">
          <div className="panel relative overflow-hidden rounded-[34px] p-5 sm:p-6">
            <div className="absolute inset-0 subtle-grid opacity-40" />
            <div className="relative z-10">
              {/* TODO: Replace with handyman hero image */}
              <ImagePlaceholder
                label="Replace with hero image"
                hint="Handyman at work, tool belt, or finished project photo"
                className="min-h-[420px]"
              />
            </div>
          </div>

          <motion.div
            className="panel absolute -left-2 top-10 hidden max-w-[220px] rounded-[24px] p-4 shadow-lift md:block"
            animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">Trusted Care</p>
                <p className="mt-1 text-sm font-semibold text-ink">Respectful service in your home</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="panel absolute -bottom-5 right-2 hidden max-w-[250px] rounded-[24px] p-4 shadow-lift md:block"
            animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">Custom Quotes</p>
            <p className="mt-2 text-lg font-semibold text-ink">Quality repairs and reliable service</p>
            <a
              href={companyInfo.phoneHref}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-teal-700"
            >
              Call John
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
