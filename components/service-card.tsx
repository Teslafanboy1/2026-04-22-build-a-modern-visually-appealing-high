import Link from "next/link";
import type { ReactNode } from "react";

import { ArrowRight } from "lucide-react";

type ServiceCardProps = {
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
};

export function ServiceCard({ title, description, href, icon }: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="group panel block h-full rounded-[28px] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 shadow-soft">
        {icon}
      </div>
      <h3 className="mt-5 text-3xl leading-tight">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate">{description}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink">
        Explore service
        <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}
