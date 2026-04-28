-- ═══════════════════════════════════════════════════════════
-- FILAR — Migracja 001: tabela waitlist
-- Wklej do Supabase SQL Editor i uruchom.
-- ═══════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS public.waitlist (
    id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email              TEXT NOT NULL UNIQUE,
    nip                VARCHAR(10),
    company_name       TEXT,
    invoices_per_month TEXT CHECK (invoices_per_month IN ('1–10', '11–50', '51–200', '200+')),
    source             TEXT,
    created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index dla szybkich query po dacie
CREATE INDEX IF NOT EXISTS idx_waitlist_created_at ON public.waitlist (created_at DESC);

-- ═══ ROW LEVEL SECURITY ═══
-- Włączone, ale brak policy dla anonimów = nikt nie może czytać.
-- API route używa service_role key, który omija RLS — może zapisywać.
ALTER TABLE public.waitlist ENABLE ROW LEVEL SECURITY;

-- Brak policy = brak dostępu dla anon i authenticated.
-- Tylko service_role (używany w API route) ma pełen dostęp.

-- ═══ KOMENTARZE ═══
COMMENT ON TABLE public.waitlist IS 'Lista oczekujących na wczesny dostęp do Filar.';
COMMENT ON COLUMN public.waitlist.source IS 'Skąd przyszedł zapis: landing, linkedin, facebook, reddit, organic.';
