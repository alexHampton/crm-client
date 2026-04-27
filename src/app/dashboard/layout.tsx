import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-4 p-4 md:grid-cols-[240px_1fr]">
        <aside className="rounded-xl bg-slate-900 p-4 text-slate-100">
          <h2 className="text-lg font-semibold">CRM Control</h2>
          <p className="mt-1 text-xs text-slate-300">{session.user.name}</p>

          <nav className="mt-6 space-y-1 text-sm">
            <Link className="block rounded-md px-3 py-2 hover:bg-slate-800" href="/dashboard">
              Overview
            </Link>
            <Link className="block rounded-md px-3 py-2 hover:bg-slate-800" href="/dashboard/contacts">
              Contacts
            </Link>
            <Link className="block rounded-md px-3 py-2 hover:bg-slate-800" href="/dashboard/companies">
              Companies
            </Link>
            <Link className="block rounded-md px-3 py-2 hover:bg-slate-800" href="/dashboard/deals">
              Deals
            </Link>
          </nav>

          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/login" });
            }}
            className="mt-8"
          >
            <button className="w-full rounded-md bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-900" type="submit">
              Sign out
            </button>
          </form>
        </aside>

        <section>{children}</section>
      </div>
    </div>
  );
}
