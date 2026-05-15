import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  badges?: string[];
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, description, badges = [], children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden px-0 pb-14 pt-32 sm:pb-16 sm:pt-36">
      <div className="absolute inset-x-0 top-0 -z-10 h-full bg-hero-glow" />
      <div className="absolute left-0 top-24 -z-10 h-64 w-64 rounded-full bg-teal-200/30 blur-3xl" />
      <div className="absolute right-0 top-16 -z-10 h-56 w-56 rounded-full bg-sky-200/35 blur-3xl" />
      <div className="shell">
        <div className="panel subtle-grid overflow-hidden rounded-[34px] p-8 sm:p-10 lg:p-14">
          <div className="max-w-3xl">
            <span className="eyebrow">{eyebrow}</span>
            <h1 className="mt-6 text-5xl leading-none sm:text-6xl lg:text-7xl">{title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate sm:text-lg">{description}</p>
            {badges.length > 0 ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-teal-100 bg-white/90 px-4 py-2 text-sm font-medium text-ink shadow-soft"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            ) : null}
            {children ? <div className="mt-8">{children}</div> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
