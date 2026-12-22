import { AdminShell } from "@/components/admin/AdminShell";
import { requirePage } from "@/lib/admin-guard";

export default async function AdminConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ruolo = await requirePage();
  return <AdminShell ruolo={ruolo}>{children}</AdminShell>;
}
