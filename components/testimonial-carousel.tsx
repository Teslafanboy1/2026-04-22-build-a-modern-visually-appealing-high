"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { useEffect, useState } from "react";

type Testimonial = {
  quote: string;
  author: string;
};

type TestimonialCarouselProps = {
  testimonials: Testimonial[];
};

export function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 6500);

    return () => window.clearInterval(intervalId);
  }, [testimonials.length]);

  const current = testimonials[activeIndex];

  return (
    <div className="panel overflow-hidden rounded-[34px] p-8 sm:p-10" aria-label="Customer reviews" role="region">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 shadow-soft">
            <Quote className="h-6 w-6" aria-hidden="true" />
          </div>
          <AnimatePresence mode="wait">
            <motion.figure
              key={current.author}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="mt-6"
            >
              <blockquote className="text-2xl leading-relaxed text-ink sm:text-3xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-sm font-semibold uppercase tracking-[0.25em] text-teal-700">
                {current.author}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setActiveIndex((currentIndex) => (currentIndex - 1 + testimonials.length) % testimonials.length)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-sand bg-white text-ink transition duration-300 hover:border-teal-300 hover:bg-teal-50"
            aria-label="Show previous review"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-2">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.author}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === activeIndex ? "w-8 bg-teal-600" : "w-2.5 bg-teal-200"
                }`}
                aria-label={`Show review ${index + 1}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setActiveIndex((currentIndex) => (currentIndex + 1) % testimonials.length)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-sand bg-white text-ink transition duration-300 hover:border-teal-300 hover:bg-teal-50"
            aria-label="Show next review"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
