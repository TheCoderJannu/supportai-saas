import { Logo } from "../components/layout/Logo";
import { ButtonLink } from "../components/ui/ButtonLink";
import { Card } from "../components/ui/Card";

const plans = [
  ["Shared inbox", "Every customer conversation in one queue, with a clear owner."],
  ["Knowledge base", "Answers your team writes once and reuses."],
  ["Assisted replies", "AI drafts that a person reviews before anything is sent."],
];

export default function Landing() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      <header className="flex items-center justify-between py-6">
        <Logo />
        <ButtonLink to="/dashboard">Open dashboard</ButtonLink>
      </header>
      <main>
        <section className="py-24 md:py-36">
          <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            Customer support your whole team can follow
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            SupportAI is in early development. We’re building one calm place to read, answer and learn from customer questions.
          </p>
        </section>
        <section className="border-t border-line py-16">
          <h2 className="text-2xl font-bold">What’s planned</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {plans.map(([title, text]) => <Card key={title} title={title}>{text}</Card>)}
          </div>
        </section>
      </main>
      <footer className="border-t border-line py-8 text-sm text-muted">SupportAI, in development</footer>
    </div>
  );
}
