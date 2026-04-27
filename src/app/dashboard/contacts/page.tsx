"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  useContacts,
  useCreateContact,
  useDeleteContact,
  useUpdateContact,
} from "@/hooks/use-contacts";
import { Contact, ContactPayload, ContactStatus } from "@/types/contacts";

type FormState = ContactPayload;

const initialFormState: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  status: "lead",
  linkedIn: "",
  notes: "",
};

const statuses: Array<ContactStatus | "all"> = [
  "all",
  "lead",
  "prospect",
  "customer",
  "churned",
  "partner",
];

export default function ContactsPage() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<ContactStatus | "all">("all");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editing, setEditing] = useState<Contact | null>(null);
  const [form, setForm] = useState<FormState>(initialFormState);

  const listParams = useMemo(
    () => ({ page, limit: 10, status, q: query }),
    [page, query, status]
  );

  const { data, isLoading, error } = useContacts(listParams);
  const createMutation = useCreateContact();
  const updateMutation = useUpdateContact();
  const deleteMutation = useDeleteContact();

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

  function openEditForm(contact: Contact) {
    setEditing(contact);
    setForm({
      firstName: contact.firstName,
      lastName: contact.lastName,
      email: contact.email,
      phone: contact.phone || "",
      status: contact.status,
      linkedIn: contact.linkedIn || "",
      notes: contact.notes || "",
    });
    setIsFormOpen(true);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const payload: ContactPayload = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      phone: form.phone?.trim() || undefined,
      status: form.status,
      linkedIn: form.linkedIn?.trim() || undefined,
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
    const shouldDelete = window.confirm("Delete this contact?");
    if (!shouldDelete) return;
    await deleteMutation.mutateAsync(id);
  }

  return (
    <main className="space-y-4">
      <Card>
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">Contacts</h1>
            <p className="mt-1 text-sm text-slate-600">
              API-backed contacts list with filters, search, and CRUD.
            </p>
          </div>
          <Button onClick={openCreateForm}>New Contact</Button>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_180px]">
          <Input
            value={query}
            onChange={(e) => {
              setPage(1);
              setQuery(e.target.value);
            }}
            placeholder="Search name, email, or phone"
          />
          <select
            className="h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"
            value={status}
            onChange={(e) => {
              setPage(1);
              setStatus(e.target.value as ContactStatus | "all");
            }}
          >
            {statuses.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "All statuses" : item}
              </option>
            ))}
          </select>
        </div>

        {isFormOpen && (
          <form onSubmit={onSubmit} className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h2 className="text-sm font-semibold text-slate-900">
              {editing ? "Edit Contact" : "Create Contact"}
            </h2>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <Input
                value={form.firstName}
                onChange={(e) => setForm((prev) => ({ ...prev, firstName: e.target.value }))}
                placeholder="First name"
                required
              />
              <Input
                value={form.lastName}
                onChange={(e) => setForm((prev) => ({ ...prev, lastName: e.target.value }))}
                placeholder="Last name"
                required
              />
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="Email"
                required
              />
              <Input
                value={form.phone}
                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="Phone"
              />
              <select
                className="h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"
                value={form.status}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, status: e.target.value as ContactStatus }))
                }
              >
                {statuses
                  .filter((item) => item !== "all")
                  .map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
              </select>
              <Input
                value={form.linkedIn}
                onChange={(e) => setForm((prev) => ({ ...prev, linkedIn: e.target.value }))}
                placeholder="LinkedIn URL"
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
                {editing ? "Save Changes" : "Create Contact"}
              </Button>
              <Button type="button" variant="ghost" onClick={resetForm}>
                Cancel
              </Button>
            </div>
          </form>
        )}

        {isLoading && <p className="mt-4 text-sm text-slate-600">Loading contacts...</p>}
        {error && <p className="mt-4 text-sm text-red-600">Failed to load contacts.</p>}

        {!isLoading && !error && (
          <>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[740px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="px-2 py-2 font-medium">Name</th>
                    <th className="px-2 py-2 font-medium">Email</th>
                    <th className="px-2 py-2 font-medium">Company</th>
                    <th className="px-2 py-2 font-medium">Status</th>
                    <th className="px-2 py-2 font-medium">Owner</th>
                    <th className="px-2 py-2 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data?.data.map((row) => (
                    <tr key={row._id} className="border-b border-slate-100 text-slate-800">
                      <td className="px-2 py-3 font-medium">
                        <Link href={`/dashboard/contacts/${row._id}`} className="hover:underline">
                          {row.firstName} {row.lastName}
                        </Link>
                      </td>
                      <td className="px-2 py-3">{row.email}</td>
                      <td className="px-2 py-3">{row.company?.name || "-"}</td>
                      <td className="px-2 py-3 capitalize">{row.status}</td>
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
                        No contacts found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {data && data.pages > 1 && (
              <div className="mt-4 flex items-center justify-between">
                <p className="text-sm text-slate-600">
                  Page {data.page} of {data.pages} ({data.total} contacts)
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
