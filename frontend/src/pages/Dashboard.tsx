import { AppShell } from "../components/layout/AppShell";
import { Card } from "../components/ui/Card";
import { useApiHealth } from "../lib/useApiHealth";

const api = {
  checking: ["bg-muted", "Checking the API connection"],
  online: ["bg-emerald-400", "API connected"],
  offline: ["bg-rose-400", "API unreachable. Start the backend, then reload."],
};

export default function Dashboard() {
  const [dot, label] = api[useApiHealth()];

  return (
    <AppShell>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
        <p role="status" className="flex items-center gap-2 text-sm text-muted">
          <span className={`size-2 rounded-full ${dot}`} />
          {label}
        </p>
      </header>
      <div className="mt-8 rounded-xl border border-dashed border-line px-6 py-20 text-center">
        <h2 className="text-xl font-medium">No conversations yet</h2>
        <p className="mt-2 text-muted">Ticket storage and support channels haven’t been built.</p>
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card title="Knowledge base">Not set up. Help articles will be managed here.</Card>
        <Card title="Team">Not set up. Sign-in and roles come first.</Card>
      </div>
    </AppShell>
  );
}
