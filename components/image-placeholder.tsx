import { ImageIcon } from "lucide-react";

type ImagePlaceholderProps = {
  label: string;
  hint: string;
  className?: string;
};

export function ImagePlaceholder({ label, hint, className = "" }: ImagePlaceholderProps) {
  return (
    <div
      className={`relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-[28px] border border-dashed border-teal-200 bg-gradient-to-br from-teal-50 via-white to-sky-50 p-8 text-center shadow-soft ${className}`}
    >
      <div className="absolute inset-0 subtle-grid opacity-40" />
      <div className="relative z-10 max-w-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/90 text-teal-700 shadow-soft">
          <ImageIcon className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mt-4 text-lg font-semibold text-ink">{label}</p>
        <p className="mt-2 text-sm leading-7 text-slate">{hint}</p>
      </div>
    </div>
  );
}
