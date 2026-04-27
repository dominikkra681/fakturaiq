# FakturaIQ — Analiza konkurencji

> Wersja: 1.0 | Ostatnia aktualizacja: Kwiecień 2026

---

## 1. Kluczowy wniosek

**FakturaIQ nie konkuruje z programami do fakturowania.** Działa jako warstwa analityczna *nad* nimi. Każdy użytkownik dowolnego programu poniżej jest naszym potencjalnym klientem. Poniższa analiza pokazuje, czego te programy NIE robią — i co stanowi naszą przestrzeń.

---

## 2. Matryca konkurencji — programy do fakturowania

| Cecha | inFakt | wFirma | iFirma | Fakturownia | Comarch ERP | FakturaIQ |
|---|---|---|---|---|---|---|
| **Core business** | Fakturowanie + księgowość | All-in-one (fakturowanie, księgowość, kadry, magazyn) | Fakturowanie + księgowość | Fakturowanie | ERP enterprise | Analityka nad KSeF |
| **Cena (fakturowanie)** | Od 4,99 zł/mies. (bez limitu FV) | Od 19 zł/mies. (10 FV) | Od 0 zł (3 FV/mies.) | Od 0 zł (3 FV/mies.) | Od 15 zł/mies. (20 FV chmura) | Od 0 zł (20 FV — alerty) |
| **Cena (pełna księgowość)** | 29,99–189 zł/mies. | 49–99 zł/mies. | 12,50–99 zł/mies. | 49–149 zł/mies. | 158–7 560 zł/rok | N/A (nie robimy księgowości) |
| **Integracja KSeF** | Tak (w cenie) | Tak (w cenie) | Tak (w cenie) | Tak (w cenie) | Tak (dodatkowy moduł) | Bezpośrednio z API KSeF |
| **Wystawianie faktur** | Tak | Tak | Tak | Tak | Tak | **NIE** |
| **Alerty o nowych fakturach** | Częściowe (powiadomienie w appce) | Częściowe | Nie | Nie | Nie | **TAK (email + push)** |
| **Weryfikacja Biała Lista** | Tak (przy wystawianiu) | Tak (przy wystawianiu) | Tak | Nie | Tak | **TAK (automatycznie, ciągłe)** |
| **Monitor terminów płatności** | Częściowe | Tak (windykacja) | Nie | Tak (przypomnienia) | Tak | **TAK + prognoza cash flow** |
| **Dashboard analityczny** | Podstawowy | Podstawowy | Podstawowy | Brak | Zaawansowany | **TAK (dedykowany)** |
| **Cash flow prognoza** | Nie | Nie | Nie | Nie | Nie | **TAK** |
| **Ranking kontrahentów** | Nie | Nie | Nie | Nie | Nie | **TAK** |
| **Detekcja anomalii** | Nie | Nie | Nie | Nie | Nie | **TAK** |
| **Cross-check JPK_VAT** | Nie | Generuje JPK | Generuje JPK | Nie | Generuje JPK | **TAK (porównanie z KSeF)** |
| **AI chatbot finansowy** | Nie | AI asystent (ogólny) | Nie | Nie | Nie | **TAK (faza 2)** |
| **Auto-kategoryzacja** | Nie | Nie | Nie | Nie | Nie | **TAK (faza 2)** |
| **Panel multi-klient (biura)** | Nie | Częściowe | Nie | Tak | Tak | **TAK (faza 2)** |
| **Docelowa grupa** | JDG, mikrofirmy | Małe/średnie firmy | JDG, e-commerce | Freelancerzy, mikrofirmy | Średnie/duże firmy | Wszyscy użytkownicy KSeF |
| **Aplikacja mobilna** | 4,7/5 (iOS) | Słaba (wrapper) | 4,5/5 | Brak natywnej | Betterfly 4,7/5 | PWA (faza 1) |

---

## 3. Co konkurencja robi dobrze (i czego NIE kopiujemy)

**inFakt:** Najlepsza UX na rynku (4,7/5 App Store), prosty onboarding, silna marka. Ale nie analizują danych z KSeF — skupiają się na wystawianiu faktur i księgowości.

**wFirma:** Najwięcej funkcji w jednym narzędziu (all-in-one). AI asystent do rozliczeń. Ale ich „analityka" to podstawowe wykresy sprzedaży — nie robią alertów ani prognoz cash flow z danych KSeF.

**Comarch ERP:** Najbardziej zaawansowany system, ale drogi i skomplikowany. Dla dużych firm. Nie jest naszą bezpośrednią konkurencją — nasi klienci to ci, którym Comarch jest za duży.

**Fakturownia/iFirma:** Proste narzędzia do fakturowania. Zero analityki. Nasi idealni potencjalni klienci — używają prostego programu i potrzebują warstwy inteligencji nad swoimi danymi.

---

## 4. Potencjalni konkurenci w niszy analitycznej

| Produkt | Status | Co robi | Nasza przewaga |
|---|---|---|---|
| **SaldeoSMART** | Aktywny | OCR faktur, automatyzacja dla biur rachunkowych | Nie łączy się bezpośrednio z KSeF API. Skupia się na digitalizacji, nie analityce. Komplementarny, nie konkurencyjny. |
| **Terminovo** | Aktywny | Fakturowanie + windykacja automatyczna | Skupia się na windykacji (dzwonią do dłużników). Nie robi analityki nad KSeF. Różna nisza. |
| **fillup / k24** | Aktywny | JPK + compliance dla biur rachunkowych | Najbliżej naszej niszy. Ale fokus na generowanie JPK, nie na alerty/analitykę/AI. |
| **Aplikacja Podatnika (MF)** | Aktywna | Darmowa appka MF do KSeF | Bardzo ograniczona — brak bazy klientów, brak automatyzacji, brak analityki. |
| **KSeFAPI.dev** | Aktywny | Uproszczone API do KSeF (JSON zamiast XML) | Middleware dla deweloperów, nie produkt dla end-usera. Moglibyśmy z nich korzystać. |
| **ksbot.pl / KSeFan** | Aktywne | Chatbot z wiedzą o KSeF | Informacyjny bot, nie narzędzie analityczne. |

---

## 5. Analiza SWOT FakturaIQ

### Silne strony (Strengths)
- Zero konfliktu z ekosystemem — komplementarny do każdego programu
- Bezpośredni dostęp do API KSeF (jedno źródło danych)
- Wymuszona baza 2,8 mln firm
- Niski koszt developmentu i utrzymania
- AI-native od początku (Claude API)
- Timing (kary od 2027 = naturalny driver)

### Słabe strony (Weaknesses)
- Solo dev — ograniczona prędkość development
- Brak marki i zaufania (nowy produkt)
- Zależność od API KSeF (awarie, zmiany)
- Brak doświadczenia w sprzedaży B2B (biura rachunkowe)

### Szanse (Opportunities)
- Nikt nie robi dedykowanej analityki nad KSeF
- Start sankcji od 2027 = wzrost popytu na compliance
- Partnerstwa z biurami rachunkowymi (dystrybucja B2B2C)
- Integracja z ekosystemami (inFakt API, wFirma API)
- Ekspansja na inne rynki EU (e-fakturowanie EU)

### Zagrożenia (Threats)
- Programy do faktur dodadzą analitykę (6–12 mies. opóźnienia)
- Duży gracz wchodzi w niszę (np. Comarch, ING)
- Zmiany regulacyjne (przesunięcie/złagodzenie kar)
- Problemy bezpieczeństwa danych (reputacyjne)

---

## 6. Pozycjonowanie — messaging

### Wobec użytkowników programów do faktur:
> „Dalej używaj [inFakt/wFirma/iFirma]. FakturaIQ dodaje inteligencję nad Twoimi danymi z KSeF — alerty, cash flow, ranking kontrahentów. Podłącz w 2 minuty."

### Wobec biur rachunkowych:
> „Jeden panel dla wszystkich klientów. Widzisz problemy zanim klient o nich zapyta. Automatyczne raporty miesięczne z flagami na ryzyko."

### Wobec „nietechnicznych" przedsiębiorców:
> „Nie musisz logować się do KSeF. FakturaIQ pilnuje Twoich faktur i krzyczy, gdy coś jest nie tak. Zero stresu, zero kar."
