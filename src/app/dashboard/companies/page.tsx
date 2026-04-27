"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { isAxiosError } from "axios";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  useCompanies,
  useCreateCompany,
  useDeleteCompany,
  useUpdateCompany,
} from "@/hooks/use-companies";
import { Company, CompanyPayload, CompanySize } from "@/types/companies";

type FormState = CompanyPayload & {
  revenueText: string;
};

const initialFormState: FormState = {
  name: "",
  industry: "",
  website: "",
  size: "small",
  revenue: undefined,
  revenueText: "",
  phone: "",
  notes: "",
};

const sizes: Array<CompanySize | "all"> = ["all", "solo", "small", "medium", "large", "enterprise"];

function getMutationErrorMessage(error: unknown): string | null {
  if (!error) return null;
  if (isAxiosError(error)) {
    const message = error.response?.data?.message;
    const issues = error.response?.data?.errors;
    if (Array.isArray(issues) && issues.length > 0) {
      const first = issues[0];
      const path = Array.isArray(first?.path) ? first.path.join(".") : "field";
      if (first?.message) return `${path}: ${first.message}`;
    }
    if (typeof message === "string") return message;
  }
  if (error instanceof Error) return error.message;
  return "Request failed. Please check your input.";
}

export default function CompaniesPage() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [size, setSize] = useState<CompanySize | "all">("all");
  const [industry, setIndustry] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editing, setEditing] = useState<Company | null>(null);
  const [form, setForm] = useState<FormState>(initialFormState);

  const listParams = useMemo(
    () => ({ page, limit: 10, size, industry, q: query }),
    [page, query, size, industry]
  );

  const { data, isLoading, error } = useCompanies(listParams);
  const createMutation = useCreateCompany();
  const updateMutation = useUpdateCompany();
  const deleteMutation = useDeleteCompany();
  const mutationError = getMutationErrorMessage(createMutation.error || updateMutation.error);

  function resetForm() {
    setForm(initialFormState);
    setEditing(null);
    setIsFormOpen(false);
  }

  function openCreateForm() {
    setForm(initialFormState);
    setEditing(null);
    setIsFormOpen(true);
  }

  function openEditForm(company: Company) {
    setEditing(company);
    setForm({
      name: company.name,
      industry: company.industry || "",
      website: company.website || "",
      size: company.size || "small",
      revenue: company.revenue,
      revenueText:
        typeof company.revenue === "number" ? String(company.revenue) : "",
      phone: company.phone || "",
      notes: company.notes || "",
    });
    setIsFormOpen(true);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const parsedRevenue = form.revenueText.trim()
      ? Number(form.revenueText)
      : undefined;

    const payload: CompanyPayload = {
      name: form.name.trim(),
      industry: form.industry?.trim() || undefined,
      website: form.website?.trim() || undefined,
      size: form.size,
      revenue:
        typeof parsedRevenue === "number" && !Number.isNaN(parsedRevenue)
          ? parsedRevenue
          : undefined,
      phone: form.phone?.trim() || undefined,
      notes: form.notes?.trim() || undefined,
    };

    if (editing) {
      await updateMutation.mutateAsync({ id: editing._id, payload });
    } else {
      await createMutation.mutateAsync(payload);
    }

    resetForm();
  }

  async function handleDelete(id: string) {
    const shouldDelete = window.confirm("Delete this company?");
    if (!shouldDelete) return;
    await deleteMutation.mutateAsync(id);
  }

  return (
    <main className="space-y-4">
      <Card>
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">Companies</h1>
            <p className="mt-1 text-sm text-slate-600">
              API-backed company records with search, filters, and CRUD.
            </p>
          </div>
          <Button onClick={openCreateForm}>New Company</Button>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_180px_180px]">
          <Input
            value={query}
            onChange={(e) => {
              setPage(1);
              setQuery(e.target.value);
            }}
            placeholder="Search name, industry, website, or phone"
          />
          <select
            className="h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"
            value={size}
            onChange={(e) => {
              setPage(1);
              setSize(e.target.value as CompanySize | "all");
            }}
          >
            {sizes.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "All sizes" : item}
              </option>
            ))}
          </select>
          <Input
            value={industry}
            onChange={(e) => {
              setPage(1);
              setIndustry(e.target.value);
            }}
            placeholder="Filter by industry"
          />
        </div>

        {isFormOpen && (
          <form onSubmit={onSubmit} className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h2 className="text-sm font-semibold text-slate-900">
              {editing ? "Edit Company" : "Create Company"}
            </h2>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <Input
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Company name"
                required
              />
              <Input
                value={form.industry}
                onChange={(e) => setForm((prev) => ({ ...prev, industry: e.target.value }))}
                placeholder="Industry"
              />
              <Input
                value={form.website}
                onChange={(e) => setForm((prev) => ({ ...prev, website: e.target.value }))}
                placeholder="Website URL"
              />
              <Input
                value={form.phone}
                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="Phone"
              />
              <select
                className="h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"
                value={form.size}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, size: e.target.value as CompanySize }))
                }
              >
                {sizes
                  .filter((item) => item !== "all")
                  .map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
              </select>
              <Input
                value={form.revenueText}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, revenueText: e.target.value }))
                }
                placeholder="Revenue (number)"
              />
            </div>
            <textarea
              className="mt-3 min-h-[90px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              value={form.notes}
              onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
              placeholder="Notes"
            />
            <div className="mt-3 flex gap-2">
              <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending}>
                {editing ? "Save Changes" : "Create Company"}
              </Button>
              <Button type="button" variant="ghost" onClick={resetForm}>
                Cancel
              </Button>
            </div>
            {mutationError && <p className="mt-2 text-sm text-red-600">{mutationError}</p>}
          </form>
        )}

        {isLoading && <p className="mt-4 text-sm text-slate-600">Loading companies...</p>}
        {error && <p className="mt-4 text-sm text-red-600">Failed to load companies.</p>}

        {!isLoading && !error && (
          <>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="px-2 py-2 font-medium">Name</th>
                    <th className="px-2 py-2 font-medium">Industry</th>
                    <th className="px-2 py-2 font-medium">Size</th>
                    <th className="px-2 py-2 font-medium">Revenue</th>
                    <th className="px-2 py-2 font-medium">Owner</th>
                    <th className="px-2 py-2 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data?.data.map((row) => (
                    <tr key={row._id} className="border-b border-slate-100 text-slate-800">
                      <td className="px-2 py-3 font-medium">
                        <Link href={`/dashboard/companies/${row._id}`} className="hover:underline">
                          {row.name}
                        </Link>
                      </td>
                      <td className="px-2 py-3">{row.industry || "-"}</td>
                      <td className="px-2 py-3 capitalize">{row.size || "-"}</td>
                      <td className="px-2 py-3">
                        {typeof row.revenue === "number"
                          ? `$${row.revenue.toLocaleString()}`
                          : "-"}
                      </td>
                      <td className="px-2 py-3">{row.owner?.name || "-"}</td>
                      <td className="px-2 py-3">
                        <div className="flex gap-2">
                          <button
                            className="text-xs font-semibold text-slate-700 underline"
                            onClick={() => openEditForm(row)}
                            type="button"
                          >
                            Edit
                          </button>
                          <button
                            className="text-xs font-semibold text-red-600 underline"
                            onClick={() => handleDelete(row._id)}
                            type="button"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {data && data.data.length === 0 && (
                    <tr>
                      <td className="px-2 py-5 text-sm text-slate-500" colSpan={6}>
                        No companies found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {data && data.pages > 1 && (
              <div className="mt-4 flex items-center justify-between">
                <p className="text-sm text-slate-600">
                  Page {data.page} of {data.pages} ({data.total} companies)
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                    disabled={page <= 1}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => setPage((prev) => Math.min(data.pages, prev + 1))}
                    disabled={page >= data.pages}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </Card>
    </main>
  );
}
