# FakturaIQ — Checklist zadań per blok

> Wersja: 1.0 | Ostatnia aktualizacja: Kwiecień 2026  
> Odhaczaj w miarę postępów: `- [ ]` → `- [x]`

---

## Blok 0 — Walidacja (Tydzień 1)

**Cel:** 50+ zapisów na waitlist = zielone światło do budowy.

### Przygotowanie
- [ ] Kupić domenę (fakturaiq.pl lub alternatywa)
- [ ] Założyć konto GitHub (lub użyć istniejące)
- [ ] Założyć konto Vercel (login przez GitHub)
- [ ] Założyć konto Supabase (free tier)
- [ ] Założyć konto Resend (free tier, do potwierdzenia emaili)

### Development (Claude generuje, Dominik deployuje)
- [ ] Zainicjować projekt Next.js (`npx create-next-app@latest fakturaiq --typescript --tailwind`)
- [ ] Stworzyć landing page — sekcje: hero, problem, rozwiązanie, funkcje (3 warstwy), cennik, FAQ
- [ ] Stworzyć formularz waitlist (email, NIP opcjonalny, ile faktur/mies.)
- [ ] Stworzyć tabelę `waitlist` w Supabase
- [ ] Podłączyć formularz do Supabase (insert row)
- [ ] Dodać email potwierdzający zapis (Resend)
- [ ] Skonfigurować domenę na Vercel
- [ ] Deploy na produkcję

### Dystrybucja (Dominik)
- [ ] Post na LinkedIn (profil osobisty + grupy przedsiębiorców)
- [ ] Post na grupach Facebook (JDG, KSeF, księgowość, freelancerzy)
- [ ] Post na Reddit (r/Polska, r/programowanie)
- [ ] Post na Wykop / X (Twitter)
- [ ] Wysłać link do 10–15 znajomych przedsiębiorców z prośbą o feedback
- [ ] Rozważyć 5 rozmów telefonicznych z potencjalnymi klientami

### Ewaluacja (koniec tygodnia 1)
- [ ] Sprawdzić liczbę zapisów na waitlist
- [ ] **GO/NO-GO:** ≥50 zapisów → Blok 1. 20–49 → Zmienić messaging i spróbować ponownie. <20 → Pivot produkt.
- [ ] Zapisać wnioski z feedbacku

---

## Blok 1 — Fundament aplikacji (Tydzień 2–3)

**Cel:** Działający szkielet z auth, layoutem i bazą danych.

### Setup projektu
- [ ] Zainstalować zależności: `@supabase/supabase-js`, `@supabase/ssr`, `zod`, `lucide-react`, `date-fns`
- [ ] Skonfigurować zmienne środowiskowe (`.env.local`)
- [ ] Skonfigurować Supabase client (browser + server)
- [ ] Stworzyć middleware Next.js (auth check)

### Baza danych
- [ ] Stworzyć migrację: tabela `profiles`
- [ ] Stworzyć migrację: tabela `companies`
- [ ] Stworzyć migrację: tabela `invoices`
- [ ] Stworzyć migrację: tabela `alerts`
- [ ] Stworzyć migrację: tabela `contractors`
- [ ] Stworzyć migrację: tabela `sync_log`
- [ ] Włączyć RLS na wszystkich tabelach
- [ ] Stworzyć RLS policies (users see own data only)
- [ ] Przetestować RLS — upewnić się, że user A nie widzi danych user B

### Auth (Supabase Auth)
- [ ] Strona rejestracji (`/register`)
- [ ] Strona logowania (`/login`)
- [ ] Magic link login (opcjonalnie)
- [ ] Strona resetu hasła
- [ ] Auth callback route
- [ ] Middleware: redirect do `/login` jeśli brak sesji
- [ ] Middleware: redirect do `/dashboard` jeśli jest sesja

### Layout dashboardu
- [ ] Sidebar (nawigacja: Dashboard, Alerty, Faktury, Kontrahenci, Ustawienia)
- [ ] Top navbar (nazwa firmy, avatar, logout)
- [ ] Layout responsywny (sidebar → hamburger na mobile)
- [ ] Placeholder strony: Dashboard, Alerty, Faktury, Kontrahenci, Raporty, Ustawienia
- [ ] Strona ustawień konta (email, hasło, plan)
- [ ] Dark mode toggle (opcjonalnie)

### Onboarding
- [ ] Flow: po rejestracji → „Podłącz swoją firmę do KSeF" (krok 1 z 3)
- [ ] Krok 1: Wpisz NIP firmy
- [ ] Krok 2: Instrukcja jak wygenerować token KSeF (screenshots/video)
- [ ] Krok 3: Wklej token → zapisz do DB (zaszyfrowany)
- [ ] Stan „firma podłączona" vs „oczekuje na podłączenie"

### Deploy
- [ ] Push to main → auto-deploy Vercel
- [ ] Przetestować cały flow: rejestracja → login → dashboard → ustawienia
- [ ] Przetestować na mobile

---

## Blok 2 — Integracja KSeF (Tydzień 4–5)

**Cel:** Połączenie z API KSeF, pobieranie i parsowanie faktur. NAJTRUDNIEJSZY BLOK.

### Przygotowanie
- [ ] Przeczytać dokumentację KSeF API 2.0 (patrz: `02_KSeF_API_Sciaga.md`)
- [ ] Uzyskać dostęp do środowiska testowego (NIP testowy lub własna DG)
- [ ] Przetestować ręcznie endpointy w Swagger UI
- [ ] Zdecydować: własny klient HTTP vs biblioteka `@ksef/client` (npm)

### KSeF API Client (`lib/ksef/client.ts`)
- [ ] Implementacja: `getPublicKeyCertificates()` — pobranie kluczy publicznych
- [ ] Implementacja: `authenticateWithToken(nip, token)` — auth flow
- [ ] Implementacja: `redeemTokens(authToken)` — wymiana na JWT
- [ ] Implementacja: `refreshAccessToken(refreshToken)` — odświeżanie JWT
- [ ] Implementacja: `queryInvoiceMetadata(criteria)` — wyszukiwanie faktur
- [ ] Implementacja: `downloadInvoice(ksefNumber)` — pobranie XML
- [ ] Implementacja: `openSession(accessToken, formCode)` — otwarcie sesji
- [ ] Implementacja: `closeSession(referenceNumber)` — zamknięcie sesji
- [ ] Obsługa błędów: timeout, rate limit (retry z backoff), awaria KSeF
- [ ] Logowanie wszystkich requestów/response (debug)

### Crypto (`lib/ksef/crypto.ts`)
- [ ] Generowanie klucza AES-256 + IV
- [ ] Szyfrowanie klucza AES algorytmem RSA-OAEP (SHA-256/MGF1)
- [ ] Szyfrowanie/deszyfrowanie tokenów KSeF w DB (AES-256)

### Parser XML (`lib/ksef/parser.ts`)
- [ ] Instalacja: `fast-xml-parser`
- [ ] Parsowanie pól FA(3): Naglowek, Podmiot1, Podmiot2, Fa, FaWiersz, Platnosc
- [ ] Mapowanie na typ TypeScript `ParsedInvoice`
- [ ] Obsługa korekt (RodzajFaktury: KOR)
- [ ] Obsługa faktur zaliczkowych (ZAL)
- [ ] Obliczanie SHA-256 hash XML (detekcja duplikatów)
- [ ] Testy jednostkowe: parsowanie 5+ przykładowych XMLi

### Synchronizacja (cron)
- [ ] API route: `/api/cron/sync-invoices`
- [ ] Zabezpieczenie: sprawdzenie `CRON_SECRET` w nagłówku
- [ ] Logika: pobierz aktywne firmy → dla każdej → odszyfruj token → auth → query → parse → save
- [ ] Deduplikacja: sprawdź `xml_hash` przed insertem
- [ ] Aktualizuj `companies.last_sync_at` i `companies.invoice_count`
- [ ] Zapisz `sync_log` (success/error)
- [ ] Konfiguracja Vercel Cron (`vercel.json`)
- [ ] Test: uruchom sync ręcznie, sprawdź czy faktury pojawiają się w DB

### Testy integracyjne
- [ ] Połączenie z środowiskiem testowym KSeF
- [ ] Wystawienie testowej faktury przez Swagger → sprawdzenie czy sync ją pobierze
- [ ] Test z 10+ fakturami (paginacja)
- [ ] Test obsługi błędów (nieprawidłowy token, timeout)

---

## Blok 3 — Silnik alertów / MVP (Tydzień 5–6)

**Cel:** Pierwsze wartościowe funkcje. Po tym bloku = działające MVP.

### Silnik reguł (`lib/alerts/engine.ts`)
- [ ] Interfejs reguły: `{ name, check(invoice, context) → Alert | null }`
- [ ] Reguła: `new_invoice` — nowa faktura zakupowa → alert info
- [ ] Reguła: `vat_status_warning` — kontrahent nie na Białej Liście → alert critical
- [ ] Reguła: `overdue_payment` — termin płatności minął → alert warning
- [ ] Reguła: `correction_received` — RodzajFaktury = KOR → alert warning
- [ ] Reguła: `date_mismatch` — |issue_date - ksef_date| > 1 dzień → alert warning
- [ ] Reguła: `new_contractor` — pierwszy raz widzimy ten NIP → alert info
- [ ] Podłączenie silnika do sync pipeline (po parsowaniu każdej faktury)

### Biała Lista VAT (`lib/biala-lista/client.ts`)
- [ ] Klient: `GET https://wl-api.mf.gov.pl/api/search/nip/{nip}?date={date}`
- [ ] Parsowanie odpowiedzi: statusVat, name, accountNumbers
- [ ] Cache: zapisuj wynik w tabeli `contractors` (nie sprawdzaj tego samego NIP częściej niż raz dziennie)
- [ ] Rate limiting: max 10 req / 10 sek (throttle)
- [ ] Obsługa błędów: API niedostępne → skip, próbuj przy następnym sync

### Email (Resend)
- [ ] Template: alert natychmiastowy (severity >= warning)
- [ ] Template: raport tygodniowy (digest — poniedziałek 8:00)
- [ ] API route: `/api/cron/weekly-digest`
- [ ] Konfiguracja Resend: domena, SPF/DKIM
- [ ] Test: wysłanie testowego alertu na własny email

### UI — strona alertów
- [ ] Lista alertów: ikona severity, tytuł, data, przycisk „przeczytane"
- [ ] Filtrowanie: wszystkie / nieprzeczytane / po typie / po severity
- [ ] Badge na sidebarze: liczba nieprzeczytanych alertów
- [ ] Kliknięcie alertu → przejście do faktury (jeśli powiązany)

### UI — lista faktur
- [ ] Tabela: numer, kontrahent, kwota, data, typ, status (zapłacona/niezapłacona/przeterminowana)
- [ ] Filtry: typ (sprzedaż/zakup), data od–do, kwota, kontrahent
- [ ] Wyszukiwarka (po numerze, nazwie kontrahenta)
- [ ] Szczegóły faktury: pełne dane z XML, lista pozycji (FaWiersz)
- [ ] Paginacja (50 per strona)

### Beta launch
- [ ] Zaproszenie 50–100 osób z waitlist (email z Resend)
- [ ] Instrukcja onboardingu (jak podłączyć KSeF)
- [ ] Zbieranie feedbacku (formularz Google Forms lub Typeform)
- [ ] **GO/NO-GO:** ≥30 aktywnych po 2 tygodniach → Blok 4. <10 → Pivot UX.

---

## Blok 4 — Dashboard analityczny (Tydzień 7–9)

**Cel:** Wizualizacja danych, cash flow, wartość „wow".

### Dashboard — strona główna
- [ ] Karta: przychody bieżący miesiąc (suma faktur sprzedaż)
- [ ] Karta: koszty bieżący miesiąc (suma faktur zakup)
- [ ] Karta: saldo (przychody - koszty)
- [ ] Karta: liczba niezapłaconych faktur + łączna kwota
- [ ] Wykres: przychody vs koszty (ostatnie 6 miesięcy, Recharts BarChart)
- [ ] Lista: 5 ostatnich alertów (quick view)
- [ ] Lista: 5 najbliższych terminów płatności

### Cash flow prognoza
- [ ] Zebranie faktur z terminami płatności (niezapłacone)
- [ ] Wykres: oczekiwane wpływy vs wydatki (30/60/90 dni, Recharts AreaChart)
- [ ] Tabela: „Do zapłacenia w tym tygodniu" / „Do otrzymania w tym tygodniu"

### Ranking kontrahentów
- [ ] Top 10 klientów (po sumie przychodów)
- [ ] Top 10 dostawców (po sumie kosztów)
- [ ] Kontrahenci „problematyczni" (najczęściej przeterminowani)
- [ ] Nowi kontrahenci (ostatnie 30 dni)
- [ ] Wykres: rozkład przychodów per kontrahent (Recharts PieChart)

### Trendy i anomalie
- [ ] Wykres: miesięczne przychody/koszty (12 miesięcy, LineChart)
- [ ] Alert: „Twoje koszty w tym miesiącu wzrosły o X% vs średnia"
- [ ] Alert: „Nowy kontrahent X wystawił Ci fakturę na Y zł"

### Eksport
- [ ] Eksport listy faktur do CSV
- [ ] Eksport listy faktur do XLSX (opcjonalnie)
- [ ] Raport miesięczny: PDF lub email z podsumowaniem

---

## Blok 5 — Monetyzacja (Tydzień 9–10)

**Cel:** Pierwsze przychody.

### Stripe
- [ ] Założyć konto Stripe (wymaga DG)
- [ ] Stworzyć produkty w Stripe: Free, Strażnik (39 zł), Analityk (99 zł), Doradca (249 zł)
- [ ] Stworzyć produkty B2B: Biuro Start (199 zł), Biuro Pro (449 zł)
- [ ] Zaimplementować Stripe Checkout (redirect do Stripe)
- [ ] Zaimplementować Stripe Billing Portal (zarządzanie subskrypcją)
- [ ] Webhook: `/api/webhooks/stripe` — obsługa eventów (subscription created/updated/deleted)
- [ ] Aktualizacja `profiles.plan` na podstawie webhooków

### Paywall
- [ ] Middleware: sprawdzenie planu usera przed dostępem do funkcji
- [ ] Free: alerty o nowych fakturach + Biała Lista (limit 20 faktur/mies.)
- [ ] Strażnik: pełne alerty + monitoring terminów + raport tygodniowy
- [ ] Analityk: dashboard + cash flow + trendy + eksport
- [ ] Doradca: (przygotować placeholder — faza 2)
- [ ] UI: komunikat „Upgrade do planu Analityk, aby zobaczyć cash flow"
- [ ] Strona cennikowa z porównaniem planów

### Trial
- [ ] 14-dniowy trial planu Strażnik (bez karty)
- [ ] Email przypomnienie: 3 dni do końca trial, 1 dzień, koniec
- [ ] Po trial: downgrade do Free (soft landing)

### Legal
- [ ] Regulamin serwisu
- [ ] Polityka prywatności (RODO)
- [ ] Informacja o przetwarzaniu danych z KSeF
- [ ] Checkbox zgody przy rejestracji

### Launch
- [ ] Email do waitlist: „FakturaIQ jest gotowe — zaloguj się i przetestuj"
- [ ] Post launch na LinkedIn/Facebook/Reddit
- [ ] **MILESTONE:** Pierwszy płacący klient 🎉

---

## Post-launch — Faza 2 (backlog)

### Warstwa AI (Doradca)
- [ ] Integracja Claude API
- [ ] Chatbot: pytania o finanse w naturalnym języku
- [ ] Auto-kategoryzacja wydatków (AI czyta pozycje z faktur)
- [ ] Generowanie raportów AI (podsumowanie miesiąca z insights)
- [ ] Prognozy podatkowe (zbliżanie do progów VAT/ryczałt)

### Panel biur rachunkowych
- [ ] Multi-tenant: jedno konto → wiele firm
- [ ] Dashboard per klient z alertami
- [ ] Masowy cross-check dokumentów
- [ ] Automatyczne raporty miesięczne per klient
- [ ] Oddzielny cennik B2B

### Cross-check JPK_VAT
- [ ] Upload pliku JPK_VAT (XML)
- [ ] Porównanie z danymi z KSeF
- [ ] Raport rozbieżności

### Inne
- [ ] Aplikacja mobilna (natywna lub ulepszone PWA)
- [ ] Integracje z programami do faktur (inFakt API, wFirma API)
- [ ] Webhook notifications (Slack, Teams)
- [ ] Program referencyjny (polecaj i zarabiaj)
- [ ] Obsługa wielu walut (faktury WDT/eksport)
