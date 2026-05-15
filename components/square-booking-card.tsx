import { ArrowUpRight, CalendarCheck, CreditCard, ShieldCheck } from "lucide-react";

type SquareBookingCardProps = {
  href: string;
  isConfigured: boolean;
};

const squareBookingBenefits = [
  {
    label: "Live appointment times",
    Icon: CalendarCheck,
  },
  {
    label: "Deposit-ready checkout",
    Icon: CreditCard,
  },
  {
    label: "No-show protection",
    Icon: ShieldCheck,
  },
];

export function SquareBookingCard({ href, isConfigured }: SquareBookingCardProps) {
  if (isConfigured && href.startsWith("http")) {
    return (
      <div className="panel overflow-hidden rounded-[30px] bg-white h-[650px] shadow-sm">
        <iframe
          src={href}
          className="h-full w-full border-0"
          title="Square Appointment Booking"
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
      </div>
    );
  }

  return (
    <div className="panel overflow-hidden rounded-[30px] bg-ink text-white">
      <div className="p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-100">Square Appointments</p>
        <h2 className="mt-3 text-3xl leading-tight text-white">Book a time with secure Square scheduling</h2>
        <p className="mt-4 text-sm leading-7 text-white/75">
          Choose an available time and complete any deposit or card-on-file step inside Square before the appointment is
          confirmed.
        </p>

        <div className="mt-6 grid gap-3">
          {squareBookingBenefits.map(({ label, Icon }) => (
            <div key={label} className="flex items-center gap-3 border-t border-white/10 pt-3 text-sm text-white/90">
              <Icon className="h-4 w-4 text-teal-200" aria-hidden="true" />
              {label}
            </div>
          ))}
        </div>

        <a
          href={href}
          target={isConfigured ? "_blank" : undefined}
          rel={isConfigured ? "noreferrer" : undefined}
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition duration-300 hover:-translate-y-0.5 hover:bg-teal-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-200 sm:w-auto"
        >
          {isConfigured ? "Book with Square" : "Request a Quote"}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
