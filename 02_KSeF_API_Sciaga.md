# KSeF API 2.0 — Ściąga techniczna

> Wersja: 1.0 | Ostatnia aktualizacja: Kwiecień 2026  
> Źródło: Dokumentacja MF + OpenAPI spec + CIRFMF/ksef-docs (GitHub)

---

## Środowiska

| Środowisko | Base URL | Uwagi |
|---|---|---|
| **Testowe (TE)** | `https://api-test.ksef.mf.gov.pl/api/v2` | Anonimizowane dane, faktury bez skutków prawnych. Nie wymaga certyfikatu kwalifikowanego. |
| **Przedprodukcyjne (Demo)** | `https://api-demo.ksef.mf.gov.pl/api/v2` | Faktyczne dane uwierzytelniające (Profil Zaufany). Brak skutków prawnych. |
| **Produkcyjne (PRD)** | `https://api.ksef.mf.gov.pl/api/v2` | Faktury wywierają skutki prawne. Wymaga prawdziwych uprawnień. |

**Dokumentacja interaktywna (Swagger):** https://api-test.ksef.mf.gov.pl/docs/v2/index.html  
**OpenAPI JSON spec:** https://api-test.ksef.mf.gov.pl/docs/v2/openapi.json  
**GitHub (oficjalne docs MF):** https://github.com/CIRFMF/ksef-docs

---

## Kategorie endpointów

API dzieli się na 6 głównych kategorii:

| Kategoria | Prefix | Opis |
|---|---|---|
| Autoryzacja | `/auth/` | Uwierzytelnianie, tokeny JWT, sesje auth |
| Sesje | `/sessions/` | Sesje interaktywne i wsadowe, status, UPO |
| Faktury | `/invoices/` | Pobieranie, wyszukiwanie, eksport faktur |
| Uprawnienia | `/permissions/` | Nadawanie/odbieranie uprawnień |
| Certyfikaty | `/certificates/` | Certyfikaty KSeF, CSR |
| Bezpieczeństwo | `/security/` | Klucze publiczne KSeF |
| Dane testowe | `/testdata/` | Tylko środowisko testowe — tworzenie podmiotów |

---

## Flow uwierzytelniania (Token KSeF)

Dla FakturaIQ używamy **tokena KSeF** (nie podpisu kwalifikowanego):

```
1. Użytkownik generuje token w Module Certyfikatów i Uprawnień KSeF
   (logowanie przez Profil Zaufany / podpis kwalifikowany)

2. POST /api/v2/auth/token/init
   Body: { identifier: { type: "nip", value: "1234567890" }, token: "<zaszyfrowany_token>" }
   → Otrzymujemy: authenticationToken + referenceNumber

3. GET /api/v2/auth/token/{referenceNumber}/status
   → Czekamy na status: COMPLETED

4. POST /api/v2/auth/token/redeem
   Body: { authenticationToken: "<token_z_kroku_2>" }
   → Otrzymujemy: accessToken (JWT) + refreshToken

5. POST /api/v2/auth/token/refresh
   Body: { refreshToken: "<refresh_token>" }
   → Nowy accessToken (gdy poprzedni wygaśnie)
```

**Nagłówek autoryzacyjny:** `Authorization: Bearer <accessToken>`

**Szyfrowanie tokena:** Token KSeF szyfrowany RSA-OAEP (SHA-256/MGF1-SHA256) kluczem publicznym z `GET /api/v2/security/public-key-certificates`.

---

## Endpointy kluczowe dla FakturaIQ

### Pobieranie faktur (to nasz core!)

FakturaIQ **nie wysyła** faktur — tylko je **czyta**. Kluczowe endpointy:

| Endpoint | Metoda | Opis |
|---|---|---|
| `/invoices/query/metadata` | POST | Wyszukiwanie faktur po kryteriach (daty, typ, NIP). Zwraca metadane. |
| `/invoices/ksef/{ksefNumber}` | GET | Pobranie pojedynczej faktury (XML) po numerze KSeF. |
| `/invoices/exports` | POST | Inicjacja asynchronicznego eksportu faktur (bulk). |
| `/invoices/exports/{referenceNumber}/status` | GET | Status eksportu. |
| `/invoices/exports/{referenceNumber}/download` | GET | Pobranie wyeksportowanych faktur (ZIP z XMLami). |

### Wyszukiwanie faktur — request body

```json
POST /api/v2/invoices/query/metadata

{
  "queryCriteria": {
    "role": "buyer",           // "buyer" = faktury zakupowe, "seller" = sprzedażowe
    "dateType": "issue_date",  // lub "ksef_receive_date"
    "dateFrom": "2026-04-01T00:00:00Z",
    "dateTo": "2026-04-24T23:59:59Z",
    "amountType": "brutto",
    "amountFrom": 0,
    "amountTo": 999999999
  },
  "pageOffset": 0,
  "pageSize": 100
}
```

### Inne przydatne endpointy

| Endpoint | Metoda | Opis |
|---|---|---|
| `/health` | GET | Sprawdzenie dostępności API (health check). |
| `/security/public-key-certificates` | GET | Pobranie kluczy publicznych KSeF (do szyfrowania). |
| `/sessions` | GET | Lista sesji. |
| `/sessions/{ref}` | GET | Status konkretnej sesji. |
| `/tokens` | GET/POST/DELETE | CRUD tokenów autoryzacyjnych. |
| `/permissions/query/persons/grants` | POST | Lista uprawnień nadanych osobom. |

---

## Struktura faktury — FA(3)

**Obowiązuje od 1 lutego 2026.** Każda faktura to XML zgodny z XSD `Schemat_FA(3)_v1-0E.xsd`.

### Kluczowe elementy XML

```xml
<Faktura xmlns="http://crd.gov.pl/wzor/2023/06/29/12648/">
  <Naglowek>
    <KodFormularza kodSystemowy="FA (3)" wersjaSchemy="1-0E">FA</KodFormularza>
    <WariantFormularza>3</WariantFormularza>
    <DataWytworzeniaFa>2026-04-24T10:00:00Z</DataWytworzeniaFa>
    <SystemInfo>NazwaSystemu v1.0</SystemInfo>
  </Naglowek>

  <Podmiot1>  <!-- Sprzedawca -->
    <DaneIdentyfikacyjne>
      <NIP>1234567890</NIP>
      <Nazwa>Firma Sprzedawcy Sp. z o.o.</Nazwa>
    </DaneIdentyfikacyjne>
    <Adres>
      <KodKraju>PL</KodKraju>
      <AdresL1>ul. Przykładowa 1, 00-001 Warszawa</AdresL1>
    </Adres>
  </Podmiot1>

  <Podmiot2>  <!-- Nabywca -->
    <DaneIdentyfikacyjne>
      <NIP>0987654321</NIP>
      <Nazwa>Firma Nabywcy</Nazwa>
    </DaneIdentyfikacyjne>
  </Podmiot2>

  <Fa>
    <KodWaluty>PLN</KodWaluty>
    <P_1>2026-04-24</P_1>        <!-- Data wystawienia -->
    <P_1M>Warszawa</P_1M>        <!-- Miejsce wystawienia -->
    <P_2>FV/2026/04/001</P_2>    <!-- Numer faktury -->
    <P_6>2026-04-24</P_6>        <!-- Data sprzedaży -->
    <P_13_1>1000.00</P_13_1>     <!-- Netto razem (stawka 23%) -->
    <P_14_1>230.00</P_14_1>      <!-- VAT razem (stawka 23%) -->
    <P_15>1230.00</P_15>         <!-- Brutto razem -->
    <Adnotacje>
      <P_16>2</P_16>  <!-- 1=metoda kasowa, 2=nie -->
      <P_17>2</P_17>  <!-- 1=samofakturowanie, 2=nie -->
      <P_18>2</P_18>  <!-- 1=odwrotne obciążenie, 2=nie -->
      <P_18A>2</P_18A>
      <Zwolnienie><P_19N>1</P_19N></Zwolnienie>
    </Adnotacje>
    <RodzajFaktury>VAT</RodzajFaktury>

    <FaWiersz>
      <NrWierszaFa>1</NrWierszaFa>
      <P_7>Usługa programistyczna</P_7>    <!-- Nazwa towaru/usługi -->
      <P_8A>szt.</P_8A>                     <!-- Jednostka -->
      <P_8B>1</P_8B>                        <!-- Ilość -->
      <P_9A>1000.00</P_9A>                  <!-- Cena jednostkowa netto -->
      <P_11>1000.00</P_11>                  <!-- Wartość netto -->
      <P_12>23</P_12>                       <!-- Stawka VAT -->
    </FaWiersz>

    <Platnosc>
      <TerminPlatnosci>
        <Termin>2026-05-08</Termin>          <!-- Termin płatności -->
      </TerminPlatnosci>
      <FormaPlatnosci>6</FormaPlatnosci>     <!-- 6=przelew -->
      <RachunekBankowy>
        <NrRB>PL12345678901234567890123456</NrRB>
      </RachunekBankowy>
    </Platnosc>
  </Fa>
</Faktura>
```

### Pola krytyczne dla FakturaIQ

| Pole XML | Opis | Użycie w FakturaIQ |
|---|---|---|
| `Podmiot1/NIP` | NIP sprzedawcy | Identyfikacja kontrahenta → weryfikacja Biała Lista |
| `Podmiot2/NIP` | NIP nabywcy | Identyfikacja naszego usera |
| `P_1` | Data wystawienia | Porównanie z datą wpisu do KSeF |
| `P_2` | Numer faktury | Detekcja duplikatów |
| `P_15` | Kwota brutto | Dashboard, cash flow |
| `P_7` (FaWiersz) | Nazwa pozycji | AI auto-kategoryzacja |
| `TerminPlatnosci` | Termin płatności | Alert o przeterminowanych |
| `RodzajFaktury` | VAT / KOR / ZAL | Detekcja korekt |
| `KodWaluty` | Waluta | Przeliczanie na PLN |

---

## Szyfrowanie (wymagane w API 2.0)

Nawet do odczytu faktur potrzebujemy sesji, a sesja wymaga szyfrowania:

1. `GET /api/v2/security/public-key-certificates` → klucz publiczny KSeF (filtr: `usage = SymmetricKeyEncryption`)
2. Generujemy klucz AES-256 + IV (losowy)
3. Szyfrujemy klucz AES algorytmem RSA-OAEP (SHA-256/MGF1-SHA256) kluczem publicznym KSeF
4. Przekazujemy zaszyfrowany klucz przy otwieraniu sesji

---

## Limity API

| Parametr | Wartość |
|---|---|
| Max faktur w sesji | 10 000 |
| Max rozmiar faktury (bez załączników) | 1 MB |
| Max rozmiar faktury (z załącznikami) | 3 MB |
| Rate limiting | Różne per środowisko, per endpoint. Nagłówki `X-RateLimit-*`. |
| Kodowanie | UTF-8 (bez BOM!) |
| Detekcja duplikatów | NIP sprzedawcy + RodzajFaktury + P_2, unikalność 10 lat |

---

## Kody błędów (najczęstsze)

| Kod | Opis |
|---|---|
| 1001 | Nie można pobrać challenge uwierzytelniania |
| 1002 | Nieprawidłowa długość IV |
| 1003 | Nieprawidłowa długość klucza symetrycznego |
| 1004 | Nie można pobrać klucza publicznego KSeF |
| 1005 | Nieprawidłowe kodowanie Base64 |
| 25010 | Nieprawidłowy typ lub długość klucza w CSR |
| 440 | Sesja anulowana (timeout / brak faktur) |

---

## Biblioteki i SDK

| Język | Źródło | Uwagi |
|---|---|---|
| **TypeScript** | `@ksef/client` (npm) — github.com/lkow/ksef-client-ts | Nieoficjalne, ale kompletne. Node 20+, ESM only. **Rekomendowane dla FakturaIQ.** |
| **Python** | `ksef2` — github.com/artpods56/ksef2 | Sync + async, pełne pokrycie API 2.0 |
| C# (.NET) | Oficjalne MF — github.com/CIRFMF/ksef-client-csharp | NuGet |
| Java | Oficjalne MF — github.com/CIRFMF/ksef-client-java | Maven Central |
| PHP | n1ebieski/ksef-php-client | Packagist |

---

## API Biała Lista VAT (do weryfikacji kontrahentów)

Bezpłatne API Ministerstwa Finansów:

```
GET https://wl-api.mf.gov.pl/api/search/nip/{nip}?date={YYYY-MM-DD}
```

Odpowiedź zawiera m.in.:
- `result.subject.statusVat` → "Czynny" / "Zwolniony" / null (niezarejestrowany)
- `result.subject.name` → nazwa podmiotu
- `result.subject.accountNumbers` → lista rachunków bankowych (Biała Lista)

**Limit:** 10 zapytań / 10 sekund (publiczne, bez autoryzacji).

---

## Linki referencyjne

- Wsparcie dla integratorów MF: https://ksef.podatki.gov.pl/ksef-na-okres-obligatoryjny/wsparcie-dla-integratorow/
- Struktura FA(3): https://ksef.podatki.gov.pl/ksef-na-okres-obligatoryjny/struktura-logiczna-fa-3
- Changelog API: https://github.com/CIRFMF/ksef-docs/blob/main/api-changelog.md
- Formularz kontaktowy MF: https://ksef.podatki.gov.pl/formularz/
- Chatbot KSeFan (AI MF): dostępny na stronie ksef.podatki.gov.pl
