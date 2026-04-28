# Filar — Instrukcja wdrożenia landing page

## 1. Wgraj pliki do projektu

Skopiuj zawartość tej paczki do swojego projektu na `C:\Users\Domin\Desktop\FakturaIQ\`.
Struktura plików, które dostajesz:

```
src/
├── app/
│   ├── layout.tsx              ← podmień istniejący
│   ├── page.tsx                ← podmień istniejący
│   ├── globals.css             ← podmień istniejący
│   └── api/
│       └── waitlist/
│           └── route.ts        ← nowy
├── components/
│   └── WaitlistForm.tsx        ← nowy
└── lib/
    └── supabase/
        └── server.ts           ← nowy

supabase/
└── 001_waitlist.sql            ← migracja do wklejenia w Supabase

.env.local.example              ← wzór do skopiowania jako .env.local
```

## 2. Zainstaluj zależności

W PowerShell, w folderze projektu:

```powershell
cd C:\Users\Domin\Desktop\FakturaIQ
npm install @supabase/supabase-js zod resend
```

## 3. Stwórz tabelę w Supabase

1. Otwórz projekt na https://supabase.com/dashboard
2. W lewym menu kliknij **SQL Editor**
3. Kliknij **New Query**
4. Wklej zawartość pliku `supabase/001_waitlist.sql`
5. Kliknij **Run** (lub Ctrl+Enter)

Powinieneś zobaczyć "Success. No rows returned." Tabela jest gotowa.

## 4. Pobierz klucze do `.env.local`

W folderze projektu skopiuj `.env.local.example` jako `.env.local`:

```powershell
copy .env.local.example .env.local
```

Następnie uzupełnij wartości:

**Supabase keys** — Dashboard → Settings → API:
- `NEXT_PUBLIC_SUPABASE_URL` — pole "Project URL"
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — pole "anon / public"
- `SUPABASE_SERVICE_ROLE_KEY` — pole "service_role" ⚠️ NIGDY nie udostępniaj publicznie!

**Resend key** — https://resend.com/api-keys → "Create API Key" → "Full access":
- `RESEND_API_KEY` — wartość zaczynająca się od `re_...`

## 5. Uruchom

```powershell
npm run dev
```

Otwórz http://localhost:3000 — powinieneś zobaczyć landing page Filar.

## 6. Testuj formularz

Wypełnij formularz waitlist. Sprawdź:
- Supabase Dashboard → Table Editor → waitlist → powinien być nowy wiersz
- Skrzynka mailowa (folder spam też!) → email "Jesteś na liście oczekujących Filar"

## ⚠️ Uwaga o emailu

Domyślnie Resend wysyła emaile z `noreply@filar.app`. Ta domena musi być zweryfikowana w Resend, **inaczej email się nie wyśle**.

Na razie (przed kupnem domeny) masz dwie opcje:

**Opcja A — Zostaw email wyłączony, działaj bez maila potwierdzającego**
W pliku `src/app/api/waitlist/route.ts` zakomentuj sekcję wysyłki emaila (linijki z `resend.emails.send`). Zapis do bazy nadal będzie działać.

**Opcja B — Użyj domeny testowej Resend**
W `route.ts` zmień `from: "Filar <noreply@filar.app>"` na `from: "Filar <onboarding@resend.dev>"`. To domyślna domena testowa Resend — działa od razu, ale emaile mogą lądować w spamie.

Po kupieniu filar.app i jej weryfikacji w Resend wracamy do `noreply@filar.app`.

## 7. Push na GitHub

```powershell
git add .
git commit -m "Add landing page + waitlist API"
git push
```

## Co dalej?

Następny krok według checklisty:
1. Dystrybucja landingu (LinkedIn, Facebook, Reddit) — Blok 0
2. Po 50+ zapisach: deploy na Vercel + zakup domeny filar.app
3. Blok 1: Auth, dashboard layout, schemat reszty bazy

Powodzenia 🏛️
