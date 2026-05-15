import type { Metadata } from "next";
import Link from "next/link";

import { AnimatedSection } from "@/components/animated-section";
import { GalleryGrid } from "@/components/gallery-grid";
import { PageHero } from "@/components/page-hero";
import { galleryItems } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View before and after examples for drywall patching, fixture installs, and plumbing repairs from Quality Handyman Services in Tampa Bay, Florida.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Before & After"
        title="Visual proof of thoughtful, detail-driven work"
        description="This gallery is ready for real project photos that help future customers quickly see the quality and care behind John's services."
        badges={["Drywall", "Painting", "Repairs"]}
      >
        <Link href="/contact" className="button-primary">
          Ask About Your Project
        </Link>
      </PageHero>

      <section className="section-space pt-0">
        <div className="shell">
          <AnimatedSection className="mb-10">
            <div className="max-w-3xl">
              <p className="text-base leading-8 text-slate sm:text-lg">
                Swap in real client-approved photos to make this page even more persuasive. The layout is already designed
                to highlight transformations clearly on both desktop and mobile.
              </p>
            </div>
          </AnimatedSection>
          <GalleryGrid items={galleryItems} />
        </div>
      </section>
    </>
  );
}
