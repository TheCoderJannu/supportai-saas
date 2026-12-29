import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { Logo } from "./Logo";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen md:grid md:grid-cols-[15rem_1fr]">
      <aside className="flex items-center gap-6 border-b border-line p-5 md:flex-col md:items-start md:border-r md:border-b-0">
        <Logo />
        <nav aria-label="Main">
          <NavLink to="/dashboard" className="block rounded-lg bg-panel px-3 py-2 text-sm">Overview</NavLink>
        </nav>
      </aside>
      <main className="p-6 md:p-10">{children}</main>
    </div>
  );
}
