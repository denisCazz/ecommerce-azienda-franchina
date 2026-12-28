"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [codice, setCodice] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const data = new FormData(e.currentTarget);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: data.get("username"),
        password: data.get("password"),
        codice: data.get("codice"),
      }),
    });
    setLoading(false);
    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as {
        error?: string;
        codice?: boolean;
      } | null;
      if (payload?.codice) setCodice(true);
      setError(payload?.error ?? "Accesso non riuscito");
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block text-sm text-ivory/80">
        Utente
        <input
          name="username"
          autoComplete="username"
          className="mt-1 w-full border border-ivory/15 bg-deep px-3 py-3 text-ivory outline-none focus:border-gold"
        />
      </label>
      <label className="block text-sm text-ivory/80">
        Password
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          className="mt-1 w-full border border-ivory/15 bg-deep px-3 py-3 text-ivory outline-none focus:border-gold"
        />
      </label>
      {codice && (
        <label className="block text-sm text-ivory/80">
          Codice a 6 cifre dal telefono
          <input
            name="codice"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={7}
            autoFocus
            required
            className="mt-1 w-full border border-ivory/15 bg-deep px-3 py-3 text-ivory outline-none focus:border-gold"
          />
        </label>
      )}
      {error && <p className="text-sm text-red-300">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-wheat py-3.5 text-[11px] tracking-[0.22em] uppercase text-deep hover:bg-gold disabled:opacity-60"
      >
        {loading ? "Accesso…" : "Entra"}
      </button>
    </form>
  );
}
