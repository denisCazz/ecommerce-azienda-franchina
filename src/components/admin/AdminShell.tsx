"use client";

import Link from "next/link";
import type { Ruolo } from "@/lib/admin-auth";
import { usePathname, useRouter } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "Dashboard", soloAdmin: true },
  { href: "/admin/prodotti", label: "Prodotti", soloAdmin: true },
  { href: "/admin/ordini", label: "Ordini", soloAdmin: false },
];

export function AdminShell({ ruolo, children }: { ruolo: Ruolo; children: React.ReactNode }) {
  const links = LINKS.filter((link) => ruolo === "admin" || !link.soloAdmin);
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#0b1410] text-ivory">
      <aside className="fixed inset-y-0 left-0 hidden w-60 border-r border-ivory/10 bg-deep md:flex md:flex-col">
        <div className="border-b border-ivory/10 px-5 py-6">
          <p className="text-[10px] tracking-[0.32em] uppercase text-gold">
            Backoffice
          </p>
          <p className="font-serif mt-1 text-2xl">Franchina</p>
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-3">
          {links.map((link) => {
            const active =
              link.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2.5 text-[12px] tracking-[0.16em] uppercase ${
                  active
                    ? "bg-ivory/10 text-gold"
                    : "text-ivory/70 hover:bg-ivory/5 hover:text-ivory"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="space-y-2 border-t border-ivory/10 p-4">
          <Link
            href="/"
            className="block text-xs text-ivory/50 hover:text-ivory"
          >
            ← Vedi il negozio
          </Link>
          <button
            type="button"
            onClick={logout}
            className="text-xs text-ivory/50 hover:text-gold"
          >
            Esci
          </button>
        </div>
      </aside>

      <div className="md:pl-60">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-ivory/10 bg-[#0b1410]/90 px-5 py-4 backdrop-blur md:px-8">
          <nav className="flex gap-4 md:hidden">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[11px] uppercase tracking-widest text-ivory/70"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="hidden text-sm text-ivory/50 md:block">
            Società Agricola Franchina · Carmagnola
          </p>
          <div className="flex items-center gap-4 text-xs">
            <span className="text-gold">admin</span>
            <button type="button" onClick={logout} className="text-ivory/50 md:hidden">
              Esci
            </button>
          </div>
        </header>
        <div className="px-5 py-8 md:px-8">{children}</div>
      </div>
    </div>
  );
}
