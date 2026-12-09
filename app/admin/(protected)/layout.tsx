import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "../actions/auth";

// Admin pages are auth-gated and always fresh: block prerendering.
export const instant = false;

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/menu", label: "Menu" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/coupons", label: "Coupons" },
  { href: "/admin/settings", label: "Settings" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) redirect("/admin/login");

  // Authoritative role check — proxy.ts only checks cookie presence.
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userData.user.id)
    .single();

  if (profile?.role !== "admin") {
    await supabase.auth.signOut();
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-screen">
      <aside className="fixed top-0 left-0 flex h-full w-56 flex-col border-r border-white/10 bg-surface p-6">
        <div className="text-sm font-semibold tracking-[0.3em] text-gold">SPICE ADMIN</div>
        <nav className="mt-10 flex flex-col gap-1">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <form action={signOut} className="mt-auto">
          <button className="w-full rounded-lg border border-white/15 px-3 py-2 text-left text-sm text-muted transition hover:border-red hover:text-red">
            Logout
          </button>
        </form>
      </aside>
      <main className="ml-56 flex-1 px-10 py-10">{children}</main>
    </div>
  );
}
