import type { ReactNode } from "react";

type PageHeadingProps = {
  title: string;
  description?: string;
  icon: ReactNode;
};

export default function PageHeading({ title, description, icon }: PageHeadingProps) {
  return (
    <header className="mb-8 border-border/70 border-b pb-6">
      <div className="flex items-center gap-3">
        <span
          className="grid size-10 shrink-0 translate-y-px place-items-center rounded-xl bg-primary-soft text-primary"
          aria-hidden="true"
        >
          {icon}
        </span>
        <h1 className="font-semibold text-3xl text-foreground leading-none tracking-tight">{title}</h1>
      </div>
      {description && <p className="mt-3 max-w-2xl text-foreground-muted text-sm leading-relaxed">{description}</p>}
    </header>
  );
}
