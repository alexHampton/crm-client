import { Card } from "@/components/ui/card";

const metrics = [
  { label: "Pipeline Value", value: "$1.24M", delta: "+8.2%" },
  { label: "Active Deals", value: "184", delta: "+11" },
  { label: "Close Rate", value: "31%", delta: "+2.1%" },
  { label: "Tasks Due Today", value: "27", delta: "-4" },
];

export default function DashboardHomePage() {
  return (
    <main className="space-y-4">
      <header className="rounded-xl bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Revenue Command Center</h1>
        <p className="mt-1 text-sm text-slate-600">
          Real-time pipeline, activity load, and team performance snapshots.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((item) => (
          <Card key={item.label}>
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">{item.value}</p>
            <p className="mt-1 text-xs text-emerald-700">{item.delta} last 30 days</p>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="text-lg font-semibold text-slate-900">Deal Funnel</h2>
          <div className="mt-4 grid grid-cols-6 gap-2 text-xs">
            {[
              ["Prospect", 52],
              ["Qualified", 41],
              ["Proposal", 36],
              ["Negotiation", 25],
              ["Won", 19],
              ["Lost", 11],
            ].map(([name, count]) => (
              <div key={String(name)} className="rounded-md bg-slate-50 p-2 text-center">
                <p className="font-medium text-slate-700">{name}</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">{String(count)}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-slate-900">Today</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            <li>9:00 AM - Discovery call with Northwind</li>
            <li>11:30 AM - Proposal review for Acme Ltd</li>
            <li>2:15 PM - Follow-up email batch</li>
            <li>4:00 PM - Pipeline standup</li>
          </ul>
        </Card>
      </section>
    </main>
  );
}
