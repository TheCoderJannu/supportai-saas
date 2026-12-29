import type { ReactNode } from "react";

export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-line bg-panel p-6">
      <h2 className="font-medium">{title}</h2>
      <div className="mt-2 text-sm leading-6 text-muted">{children}</div>
    </section>
  );
}
