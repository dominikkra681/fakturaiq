# FakturaIQ — Specyfikacja techniczna

> Wersja: 1.0 | Ostatnia aktualizacja: Kwiecień 2026  
> Stos: Next.js 14 + TypeScript + Supabase + Vercel

---

## 1. Architektura systemu

```
┌─────────────────┐      ┌──────────────┐      ┌─────────────┐
│   Przeglądarka   │◄────►│   Vercel      │◄────►│  Supabase   │
│   (React/Next)   │      │  (Next.js)    │      │ (PostgreSQL)│
└─────────────────┘      └──────┬───────┘      └─────────────┘
                                │
                    ┌───────────┼───────────┐
                    ▼           ▼           ▼
              ┌──────────┐ ┌────────┐ ┌─────────┐
              │ KSeF API │ │ Biała  │ │ Resend  │
              │  2.0     │ │ Lista  │ │ (email) │
              └──────────┘ └────────┘ └─────────┘
```

**Zasada:** Monorepo, minimum serwisów, zero self-hosted infra.

---

## 2. Struktura projektu (monorepo)

```
fakturaiq/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/             # Strony logowania/rejestracji
│   │   │   ├── login/page.tsx
│   │   │   ├── register/page.tsx
│   │   │   └── layout.tsx
│   │   ├── (dashboard)/        # Strony za auth
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── alerts/page.tsx
│   │   │   ├── invoices/page.tsx
│   │   │   ├── contractors/page.tsx
│   │   │   ├── reports/page.tsx
│   │   │   ├── settings/page.tsx
│   │   │   └── layout.tsx      # Sidebar + navbar
│   │   ├── api/                # API Routes (backend)
│   │   │   ├── ksef/
│   │   │   │   ├── sync/route.ts       # Cron: synchronizacja faktur
│   │   │   │   ├── connect/route.ts    # Onboarding: podłącz firmę
│   │   │   │   └── status/route.ts     # Health check KSeF
│   │   │   ├── alerts/
│   │   │   │   ├── route.ts            # CRUD alertów
│   │   │   │   └── digest/route.ts     # Raport tygodniowy
│   │   │   ├── invoices/
│   │   │   │   ├── route.ts            # Lista faktur
│   │   │   │   └── [id]/route.ts       # Szczegóły faktury
│   │   │   ├── contractors/
│   │   │   │   └── verify/route.ts     # Weryfikacja Biała Lista
│   │   │   ├── webhooks/
│   │   │   │   └── stripe/route.ts     # Stripe webhooks
│   │   │   └── cron/
│   │   │       ├── sync-invoices/route.ts   # Cron: co 15 min
│   │   │       └── weekly-digest/route.ts   # Cron: co poniedziałek
│   │   ├── layout.tsx
│   │   └── page.tsx            # Landing page
│   ├── components/
│   │   ├── ui/                 # Shared UI components
│   │   ├── dashboard/          # Dashboard-specific
│   │   ├── charts/             # Recharts wrappers
│   │   └── onboarding/         # Onboarding flow
│   ├── lib/
│   │   ├── ksef/               # Moduł KSeF
│   │   │   ├── client.ts       # KSeF API client
│   │   │   ├── parser.ts       # XML FA(3) → obiekt JS
│   │   │   ├── crypto.ts       # AES-256 + RSA-OAEP
│   │   │   └── types.ts        # Typy TypeScript dla FA(3)
│   │   ├── biala-lista/
│   │   │   └── client.ts       # API Biała Lista VAT
│   │   ├── alerts/
│   │   │   ├── engine.ts       # Silnik reguł alertów
│   │   │   └── rules.ts        # Definicje reguł
│   │   ├── supabase/
│   │   │   ├── client.ts       # Supabase client (browser)
│   │   │   ├── server.ts       # Supabase client (server)
│   │   │   └── middleware.ts   # Auth middleware
│   │   ├── stripe/
│   │   │   └── client.ts       # Stripe config
│   │   ├── resend/
│   │   │   └── client.ts       # Resend email client
│   │   └── utils/
│   │       ├── dates.ts
│   │       ├── money.ts
│   │       └── crypto.ts       # Szyfrowanie tokenów w DB
│   ├── hooks/                  # React hooks
│   └── types/                  # Globalne typy TS
├── supabase/
│   ├── migrations/             # SQL migracje
│   └── seed.sql                # Dane testowe
├── emails/                     # React Email templates
│   ├── alert-new-invoice.tsx
│   ├── alert-overdue.tsx
│   └── weekly-digest.tsx
├── public/
├── .env.local                  # Zmienne środowiskowe (NIGDY w repo)
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── vercel.json                 # Cron jobs config
```

---

## 3. Schema bazy danych (Supabase / PostgreSQL)

### Tabele główne

```sql
-- ═══ USERS ═══
-- Supabase Auth zarządza auth.users automatycznie.
-- Ta tabela rozszerza profil użytkownika.

CREATE TABLE public.profiles (
    id              UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email           TEXT NOT NULL,
    full_name       TEXT,
    plan            TEXT NOT NULL DEFAULT 'free' CHECK (plan IN ('free', 'straznik', 'analityk', 'doradca', 'biuro_start', 'biuro_pro')),
    stripe_customer_id TEXT,
    stripe_subscription_id TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ═══ COMPANIES ═══
-- Firma podłączona do KSeF. User może mieć wiele firm (biura rachunkowe).

CREATE TABLE public.companies (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    nip             VARCHAR(10) NOT NULL,
    name            TEXT NOT NULL,
    ksef_token_enc  TEXT,           -- Zaszyfrowany token KSeF (AES-256)
    ksef_token_iv   TEXT,           -- IV do deszyfrowania
    ksef_env        TEXT NOT NULL DEFAULT 'test' CHECK (ksef_env IN ('test', 'demo', 'prod')),
    is_active       BOOLEAN NOT NULL DEFAULT true,
    last_sync_at    TIMESTAMPTZ,
    invoice_count   INTEGER NOT NULL DEFAULT 0,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    
    UNIQUE(user_id, nip)
);

-- ═══ INVOICES ═══
-- Sparsowane faktury z KSeF. Denormalizowane dla szybkiego query.

CREATE TABLE public.invoices (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id      UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    ksef_number     TEXT NOT NULL,              -- Numer nadany przez KSeF
    invoice_number  TEXT NOT NULL,              -- P_2 — numer faktury
    type            TEXT NOT NULL CHECK (type IN ('sales', 'purchase')),
    invoice_type    TEXT NOT NULL DEFAULT 'VAT' CHECK (invoice_type IN ('VAT', 'KOR', 'ZAL', 'ROZ', 'UPR')),
    
    -- Kontrahent
    contractor_nip  VARCHAR(10),
    contractor_name TEXT,
    
    -- Kwoty
    amount_net      NUMERIC(15,2) NOT NULL,
    amount_vat      NUMERIC(15,2) NOT NULL DEFAULT 0,
    amount_gross    NUMERIC(15,2) NOT NULL,
    currency        VARCHAR(3) NOT NULL DEFAULT 'PLN',
    
    -- Daty
    issue_date      DATE NOT NULL,              -- P_1
    sale_date       DATE,                       -- P_6
    ksef_date       TIMESTAMPTZ NOT NULL,       -- Data wpisu do KSeF
    due_date        DATE,                       -- Termin płatności
    
    -- Status
    is_paid         BOOLEAN DEFAULT false,
    is_overdue      BOOLEAN GENERATED ALWAYS AS (
        due_date IS NOT NULL AND due_date < CURRENT_DATE AND is_paid = false
    ) STORED,
    
    -- Kategoryzacja (AI, faza 2)
    category        TEXT,                       -- np. 'paliwo', 'materiały', 'usługi'
    
    -- Surowe dane
    xml_hash        VARCHAR(64) NOT NULL,       -- SHA-256 XML (detekcja duplikatów)
    raw_items       JSONB,                      -- Sparsowane pozycje FaWiersz
    
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    
    UNIQUE(company_id, ksef_number)
);

CREATE INDEX idx_invoices_company_date ON public.invoices(company_id, issue_date DESC);
CREATE INDEX idx_invoices_company_type ON public.invoices(company_id, type);
CREATE INDEX idx_invoices_contractor ON public.invoices(contractor_nip);
CREATE INDEX idx_invoices_overdue ON public.invoices(company_id) WHERE is_overdue = true;

-- ═══ ALERTS ═══

CREATE TABLE public.alerts (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id      UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    invoice_id      UUID REFERENCES public.invoices(id) ON DELETE SET NULL,
    
    type            TEXT NOT NULL CHECK (type IN (
        'new_invoice',          -- Nowa faktura zakupowa
        'vat_status_warning',   -- Kontrahent nie na Białej Liście
        'overdue_payment',      -- Przeterminowana płatność
        'correction_received',  -- Otrzymano korektę
        'date_mismatch',        -- Rozbieżność dat
        'amount_anomaly',       -- Nietypowa kwota
        'new_contractor'        -- Nowy kontrahent
    )),
    severity        TEXT NOT NULL DEFAULT 'info' CHECK (severity IN ('info', 'warning', 'critical')),
    title           TEXT NOT NULL,
    message         TEXT NOT NULL,
    
    is_read         BOOLEAN NOT NULL DEFAULT false,
    is_emailed      BOOLEAN NOT NULL DEFAULT false,
    
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_alerts_company_unread ON public.alerts(company_id, created_at DESC) WHERE is_read = false;

-- ═══ CONTRACTORS ═══
-- Cache weryfikacji kontrahentów (Biała Lista).

CREATE TABLE public.contractors (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id      UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    nip             VARCHAR(10) NOT NULL,
    name            TEXT,
    
    vat_status      TEXT,          -- 'Czynny', 'Zwolniony', 'Niezarejestrowany'
    vat_checked_at  TIMESTAMPTZ,
    bank_accounts   JSONB,        -- Lista rachunków z Białej Listy
    
    invoice_count   INTEGER NOT NULL DEFAULT 0,
    total_amount    NUMERIC(15,2) NOT NULL DEFAULT 0,
    first_seen_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_invoice_at TIMESTAMPTZ,
    
    UNIQUE(company_id, nip)
);

-- ═══ SYNC LOG ═══

CREATE TABLE public.sync_log (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id      UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    started_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    finished_at     TIMESTAMPTZ,
    status          TEXT NOT NULL DEFAULT 'running' CHECK (status IN ('running', 'success', 'error')),
    invoices_found  INTEGER DEFAULT 0,
    invoices_new    INTEGER DEFAULT 0,
    error_message   TEXT
);

-- ═══ WAITLIST (Blok 0) ═══

CREATE TABLE public.waitlist (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email           TEXT NOT NULL UNIQUE,
    nip             VARCHAR(10),
    company_name    TEXT,
    invoices_per_month TEXT,       -- '1-10', '11-50', '51-200', '200+'
    source          TEXT,          -- 'linkedin', 'facebook', 'reddit', 'organic'
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### Row Level Security (RLS)

```sql
-- Każdy user widzi TYLKO swoje dane
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contractors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sync_log ENABLE ROW LEVEL SECURITY;

-- Przykład policy dla companies
CREATE POLICY "Users see own companies" ON public.companies
    FOR ALL USING (user_id = auth.uid());

-- Przykład policy dla invoices (przez companies)
CREATE POLICY "Users see own invoices" ON public.invoices
    FOR ALL USING (
        company_id IN (SELECT id FROM public.companies WHERE user_id = auth.uid())
    );

-- Analogiczne policy dla alerts, contractors, sync_log
```

---

## 4. API Routes (Next.js)

### Endpointy publiczne (bez auth)

| Metoda | Path | Opis |
|---|---|---|
| POST | `/api/waitlist` | Zapis na waitlist |
| POST | `/api/webhooks/stripe` | Stripe webhook |

### Endpointy chronione (wymagają auth)

| Metoda | Path | Opis | Blok |
|---|---|---|---|
| POST | `/api/ksef/connect` | Podłącz firmę do KSeF (token) | 2 |
| GET | `/api/ksef/status` | Status połączenia z KSeF | 2 |
| POST | `/api/ksef/sync` | Ręczna synchronizacja | 2 |
| GET | `/api/invoices` | Lista faktur (paginacja, filtry) | 3 |
| GET | `/api/invoices/[id]` | Szczegóły faktury | 3 |
| GET | `/api/invoices/stats` | Statystyki (cash flow, trendy) | 4 |
| GET | `/api/alerts` | Lista alertów | 3 |
| PATCH | `/api/alerts/[id]` | Oznacz jako przeczytany | 3 |
| GET | `/api/contractors` | Lista kontrahentów | 3 |
| POST | `/api/contractors/verify` | Weryfikacja Biała Lista | 3 |
| GET | `/api/reports/weekly` | Raport tygodniowy (preview) | 3 |
| GET | `/api/reports/cashflow` | Prognoza cash flow | 4 |
| POST | `/api/billing/create-checkout` | Stripe checkout | 5 |
| POST | `/api/billing/portal` | Stripe billing portal | 5 |

### Cron jobs (Vercel Cron)

```json
// vercel.json
{
  "crons": [
    {
      "path": "/api/cron/sync-invoices",
      "schedule": "*/15 * * * *"
    },
    {
      "path": "/api/cron/weekly-digest",
      "schedule": "0 8 * * 1"
    }
  ]
}
```

---

## 5. Flow danych — synchronizacja faktur

```
Cron (co 15 min)
    │
    ▼
Pobierz listę aktywnych firm z DB
    │
    ▼
Dla każdej firmy:
    │
    ├── 1. Odszyfruj token KSeF
    ├── 2. Uwierzytelnij się w API KSeF (JWT)
    ├── 3. POST /invoices/query/metadata (od last_sync_at)
    ├── 4. Dla każdej nowej faktury:
    │       ├── GET /invoices/ksef/{nr} → XML
    │       ├── Parsuj XML FA(3) → obiekt JS
    │       ├── Zapisz do tabeli invoices
    │       ├── Aktualizuj/utwórz contractor
    │       └── Uruchom silnik alertów:
    │           ├── Reguła: nowa faktura → alert (info)
    │           ├── Reguła: kontrahent nieznany → sprawdź Białą Listę
    │           ├── Reguła: termin płatności < 3 dni → alert (warning)
    │           ├── Reguła: korekta → alert (warning)
    │           └── Reguła: rozbieżność dat → alert (warning)
    ├── 5. Wyślij emaile alertów (Resend) jeśli severity >= warning
    ├── 6. Aktualizuj last_sync_at na firmie
    └── 7. Zapisz sync_log
```

---

## 6. Zmienne środowiskowe

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# Szyfrowanie tokenów KSeF w DB
ENCRYPTION_KEY=<32-byte-hex-key>

# KSeF API
KSEF_API_BASE_URL=https://api-test.ksef.mf.gov.pl/api/v2

# Email
RESEND_API_KEY=re_xxx

# Stripe
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx

# App
NEXT_PUBLIC_APP_URL=https://fakturaiq.pl
CRON_SECRET=<random-secret>
```

---

## 7. Zależności (package.json — kluczowe)

```json
{
  "dependencies": {
    "next": "^14",
    "@supabase/supabase-js": "^2",
    "@supabase/ssr": "^0.5",
    "fast-xml-parser": "^4",
    "recharts": "^2",
    "resend": "^3",
    "stripe": "^15",
    "@react-email/components": "^0.0.15",
    "zod": "^3",
    "date-fns": "^3",
    "lucide-react": "^0.383"
  },
  "devDependencies": {
    "typescript": "^5",
    "tailwindcss": "^3",
    "@types/node": "^20",
    "@types/react": "^18"
  }
}
```

---

## 8. Bezpieczeństwo — checklist

- [ ] RLS na WSZYSTKICH tabelach (Supabase)
- [ ] Szyfrowanie tokenów KSeF w DB (AES-256, klucz w env)
- [ ] HTTPS everywhere (Vercel domyślnie)
- [ ] Rate limiting na API routes (middleware)
- [ ] Input validation (Zod) na wszystkich endpointach
- [ ] CSRF protection (Next.js domyślnie)
- [ ] Cron jobs zabezpieczone CRON_SECRET
- [ ] Brak tokenów/kluczy w logach
- [ ] Hosting w EU (Supabase region: eu-central-1)
- [ ] Polityka prywatności + regulamin (RODO)
