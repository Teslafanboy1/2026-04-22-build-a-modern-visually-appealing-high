import { AnimatedSection } from "@/components/animated-section";
import { ImagePlaceholder } from "@/components/image-placeholder";

type GalleryItem = {
  title: string;
  description: string;
  beforeLabel: string;
  afterLabel: string;
};

type GalleryGridProps = {
  items: GalleryItem[];
};

export function GalleryGrid({ items }: GalleryGridProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {items.map((item, index) => (
        <AnimatedSection key={item.title} delay={index * 0.08}>
          <article className="panel rounded-[30px] p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-3xl leading-tight">{item.title}</h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-slate">{item.description}</p>
              </div>
              <span className="rounded-full border border-teal-100 bg-teal-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
                Before & After
              </span>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div>
                {/* TODO: Replace with before image */}
                <ImagePlaceholder
                  label={item.beforeLabel}
                  hint="Use a real project photo showing the original condition."
                  className="min-h-[220px]"
                />
              </div>
              <div>
                {/* TODO: Replace with after image */}
                <ImagePlaceholder
                  label={item.afterLabel}
                  hint="Use the matching finished result photo from the same project."
                  className="min-h-[220px]"
                />
              </div>
            </div>
          </article>
        </AnimatedSection>
      ))}
    </div>
  );
}
