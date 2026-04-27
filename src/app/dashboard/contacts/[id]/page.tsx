"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { useContact } from "@/hooks/use-contacts";

export default function ContactDetailPage() {
  const params = useParams<{ id: string }>();
  const id = typeof params?.id === "string" ? params.id : undefined;

  const { data: contact, isLoading, error } = useContact(id);

  if (isLoading) {
    return (
      <main>
        <Card>
          <p className="text-sm text-slate-600">Loading contact...</p>
        </Card>
      </main>
    );
  }

  if (error || !contact) {
    return (
      <main>
        <Card>
          <p className="text-sm text-red-600">Unable to load contact details.</p>
          <Link href="/dashboard/contacts" className="mt-3 inline-block text-sm font-semibold text-slate-900 underline">
            Back to contacts
          </Link>
        </Card>
      </main>
    );
  }

  return (
    <main className="space-y-4">
      <Card>
        <h1 className="text-2xl font-semibold text-slate-900">
          {contact.firstName} {contact.lastName}
        </h1>
        <p className="mt-1 text-sm text-slate-600">{contact.email}</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">Phone</p>
            <p className="text-sm text-slate-800">{contact.phone || "-"}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">Status</p>
            <p className="text-sm text-slate-800">{contact.status}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">Owner</p>
            <p className="text-sm text-slate-800">{contact.owner?.name || "-"}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">Company</p>
            <p className="text-sm text-slate-800">{contact.company?.name || "-"}</p>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-slate-900">Notes</h2>
        <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{contact.notes || "No notes yet."}</p>
      </Card>

      <Link href="/dashboard/contacts" className="inline-block text-sm font-semibold text-slate-900 underline">
        Back to contacts
      </Link>
    </main>
  );
}
