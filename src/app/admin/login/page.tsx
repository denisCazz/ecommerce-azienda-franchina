import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = {
  title: "Accesso admin",
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-deep px-5 py-16">
      <div className="w-full max-w-md border border-ivory/10 bg-[#0b1410] p-8">
        <p className="text-[10px] tracking-[0.32em] uppercase text-gold">
          Area riservata
        </p>
        <h1 className="font-serif mt-2 text-4xl text-ivory">Amministrazione</h1>
        <p className="mt-3 mb-8 text-sm text-ivory/60">
          Gestione catalogo, scorte e ordini Franchina Equine Nutrition.
        </p>
        <LoginForm />
      </div>
    </div>
  );
}
