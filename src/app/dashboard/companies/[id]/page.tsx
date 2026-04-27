"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { useCompany } from "@/hooks/use-companies";

export default function CompanyDetailPage() {
  const params = useParams<{ id: string }>();
  const id = typeof params?.id === "string" ? params.id : undefined;

  const { data: company, isLoading, error } = useCompany(id);

  if (isLoading) {
    return (
      <main>
        <Card>
          <p className="text-sm text-slate-600">Loading company...</p>
        </Card>
      </main>
    );
  }

  if (error || !company) {
    return (
      <main>
        <Card>
          <p className="text-sm text-red-600">Unable to load company details.</p>
          <Link href="/dashboard/companies" className="mt-3 inline-block text-sm font-semibold text-slate-900 underline">
            Back to companies
          </Link>
        </Card>
      </main>
    );
  }

  return (
    <main className="space-y-4">
      <Card>
        <h1 className="text-2xl font-semibold text-slate-900">{company.name}</h1>
        <p className="mt-1 text-sm text-slate-600">{company.industry || "No industry set"}</p>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">Website</p>
            <p className="text-sm text-slate-800">{company.website || "-"}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">Phone</p>
            <p className="text-sm text-slate-800">{company.phone || "-"}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">Size</p>
            <p className="text-sm text-slate-800">{company.size || "-"}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">Revenue</p>
            <p className="text-sm text-slate-800">
              {typeof company.revenue === "number" ? `$${company.revenue.toLocaleString()}` : "-"}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">Owner</p>
            <p className="text-sm text-slate-800">{company.owner?.name || "-"}</p>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-slate-900">Notes</h2>
        <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{company.notes || "No notes yet."}</p>
      </Card>

      <Link href="/dashboard/companies" className="inline-block text-sm font-semibold text-slate-900 underline">
        Back to companies
      </Link>
    </main>
  );
}
