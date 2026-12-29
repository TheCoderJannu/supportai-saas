import { Link } from "react-router-dom";

export function ButtonLink({ to, children }: { to: string; children: string }) {
  return (
    <Link to={to} className="inline-block rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-ink hover:brightness-110">
      {children}
    </Link>
  );
}
