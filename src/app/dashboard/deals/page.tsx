import { Card } from "@/components/ui/card";

const stages = [
  { title: "Prospect", deals: ["Acme Expansion", "Bravo Wholesale"] },
  { title: "Qualified", deals: ["Nimbus Annual", "Argon Pilot"] },
  { title: "Proposal", deals: ["Lumen Enterprise"] },
  { title: "Negotiation", deals: ["Northwind Retainer", "Orbit Migration"] },
];

export default function DealsPage() {
  return (
    <main>
      <Card>
        <h1 className="text-xl font-semibold text-slate-900">Deals Pipeline</h1>
        <p className="mt-1 text-sm text-slate-600">Kanban shell. Drag-and-drop wiring comes in the next step.</p>

        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {stages.map((stage) => (
            <section key={stage.title} className="rounded-lg bg-slate-50 p-3">
              <h2 className="text-sm font-semibold text-slate-700">{stage.title}</h2>
              <div className="mt-3 space-y-2">
                {stage.deals.map((deal) => (
                  <article key={deal} className="rounded-md border border-slate-200 bg-white p-2 text-sm text-slate-800">
                    {deal}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Card>
    </main>
  );
}
