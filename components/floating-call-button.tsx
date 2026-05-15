import { PhoneCall } from "lucide-react";

import { companyInfo } from "@/lib/site-data";

export function FloatingCallButton() {
  return (
    <a
      href={companyInfo.phoneHref}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-lift transition duration-300 hover:-translate-y-0.5 hover:bg-teal-700"
      aria-label={`Call ${companyInfo.name}`}
    >
      <PhoneCall className="h-4 w-4" aria-hidden="true" />
      Call John
    </a>
  );
}
