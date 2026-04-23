import { ReactNode } from "react";

export function Section({
  eyebrow,
  title,
  children
}: {
  eyebrow?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-white/10 px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {eyebrow ? (
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-trust">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="mt-4 max-w-4xl text-3xl font-semibold tracking-tight text-ivory md:text-5xl">
          {title}
        </h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
