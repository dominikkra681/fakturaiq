"use client";

import { useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

export function WaitlistForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("submitting");
    setErrorMsg("");

    const formData = new FormData(e.currentTarget);
    const payload = {
      email: formData.get("email") as string,
      nip: (formData.get("nip") as string) || null,
      invoices_per_month: formData.get("invoices_per_month") as string,
      source: "landing",
    };

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Coś poszło nie tak. Spróbuj ponownie.");
      }

      setState("success");
    } catch (err) {
      setState("error");
      setErrorMsg(err instanceof Error ? err.message : "Nieznany błąd.");
    }
  }

  if (state === "success") {
    return (
      <div className="border border-[color:var(--color-amber)] bg-[color:var(--color-ink)] p-8">
        <div className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[color:var(--color-amber)] mb-3">
          ✓ Zapisano
        </div>
        <h3 className="font-[family-name:var(--font-display)] text-3xl mb-3">
          Jesteś na liście.
        </h3>
        <p className="text-[color:var(--color-paper-soft)] leading-relaxed">
          Wysłaliśmy Ci email z potwierdzeniem. Damy znać, gdy beta będzie gotowa — z dostępem przed innymi i z 30% zniżką.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <Field
          label="Email"
          name="email"
          type="email"
          required
          placeholder="ty@firma.pl"
        />
        <Field
          label="NIP firmy (opcjonalnie)"
          name="nip"
          type="text"
          pattern="[0-9]{10}"
          placeholder="1234567890"
        />
      </div>

      <div>
        <label className="block text-xs uppercase tracking-wider text-[color:var(--color-paper-muted)] font-[family-name:var(--font-mono)] mb-3">
          Ile wystawiasz faktur miesięcznie?
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {["1–10", "11–50", "51–200", "200+"].map((opt) => (
            <label
              key={opt}
              className="flex items-center justify-center p-3 border border-[color:var(--color-ink-line)] cursor-pointer hover:border-[color:var(--color-amber)] transition-colors has-[:checked]:bg-[color:var(--color-amber)] has-[:checked]:text-[color:var(--color-ink)] has-[:checked]:border-[color:var(--color-amber)]"
            >
              <input
                type="radio"
                name="invoices_per_month"
                value={opt}
                required
                className="sr-only"
              />
              <span className="font-[family-name:var(--font-mono)] text-sm">{opt}</span>
            </label>
          ))}
        </div>
      </div>

      {state === "error" && (
        <div className="p-4 border border-[color:var(--color-signal-bad)] bg-[color:var(--color-ink)] text-sm text-[color:var(--color-signal-bad)]">
          {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={state === "submitting"}
        className="group inline-flex items-center gap-3 px-7 py-4 bg-[color:var(--color-paper)] text-[color:var(--color-ink)] font-medium rounded-sm hover:bg-[color:var(--color-amber-bright)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {state === "submitting" ? "Zapisywanie..." : "Zapisz mnie na listę"}
        {state !== "submitting" && (
          <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 16 16" fill="none">
            <path d="M1 8h14m0 0L9 2m6 6l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
          </svg>
        )}
      </button>

      <p className="text-xs text-[color:var(--color-paper-muted)]">
        Zapisując się akceptujesz przetwarzanie danych w celu kontaktu i wczesnego dostępu do produktu. Bez spamu, bez sprzedaży danych.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  required,
  placeholder,
  pattern,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
  placeholder?: string;
  pattern?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-xs uppercase tracking-wider text-[color:var(--color-paper-muted)] font-[family-name:var(--font-mono)] mb-2"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        pattern={pattern}
        className="w-full bg-[color:var(--color-ink)] border border-[color:var(--color-ink-line)] px-4 py-3 text-[color:var(--color-paper)] placeholder:text-[color:var(--color-paper-muted)] focus:border-[color:var(--color-amber)] focus:outline-none transition-colors font-[family-name:var(--font-mono)] text-sm"
      />
    </div>
  );
}
