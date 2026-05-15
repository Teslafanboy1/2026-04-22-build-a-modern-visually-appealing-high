type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-6 text-4xl leading-tight sm:text-5xl">{title}</h2>
      <p className="mt-4 text-base leading-8 text-slate sm:text-lg">{description}</p>
    </div>
  );
}
