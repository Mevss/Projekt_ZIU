
## Notatka UX

Krotki dokument o tym, dla kogo jest aplikacja i dlaczego podjete zostaly
najwazniejsze decyzje projektowe.

### Grupa docelowa

Aplikacja jest dla osob, ktore chca w prosty sposob spisac i ogarnac swoje
codzienne zadania bez uczenia sie skomplikowanego narzedzia. Glownie studenci i
osoby pracujace, ktore korzystaja z telefonu w biegu, a z komputera przy biurku.
Nie potrzebuja zaawansowanych funkcji (projekty, podzadania, wspolpraca) - chca
szybko dodac zadanie, oznaczyc je jako zrobione i miec porzadek.

### Persona

Marta, 22 lata, studentka. Dojezdza na uczelnie komunikacja miejska i wiekszosc
rzeczy zapisuje na telefonie. Czesto cos jej umyka, bo notuje w roznych miejscach
(kartki, czat, glowa). Chce jednego prostego miejsca na liste rzeczy do zrobienia,
ktore dziala tak samo na telefonie i na laptopie. Ceni czytelnosc i to, zeby
najwazniejszy przycisk byl od razu widoczny. Nie lubi formularzy, ktore krzycza
bledami bez wyjasnienia.

### Kluczowe decyzje UI/UX i ich uzasadnienie

- Mobile first. Persona uzywa glownie telefonu, wiec uklad projektowany jest
  najpierw na waski ekran (jedna kolumna, nawigacja w gornym pasku jako ikonki),
  a dopiero potem rozszerzany na desktop (dwie kolumny, staly boczny pasek).
- Duzy przycisk dodawania (FAB) zawsze w tym samym rogu. Najczestsza akcja jest
  caly czas pod reka i nie trzeba jej szukac.
- Podsumowanie na gorze (wszystkie / aktywne / ukonczone). Uzytkownik od razu
  widzi stan swoich zadan, bez liczenia.
- Kolorowy pasek priorytetu na karcie. Priorytet jest czytelny jednym rzutem oka,
  nie trzeba wczytywac sie w tekst.
- Cala karta jest klikalna. Latwiej trafic palcem na telefonie niz w maly tekst.
- Konkretne komunikaty bledow po polsku ("Tytul jest wymagany", "Hasla nie sa
  takie same"), a nie techniczne kody. Uzytkownik wie, co poprawic.
- Widoczne stany: ladowanie (kolko), blad sieci (czerwony komunikat z przyciskiem
  "Sprobuj ponownie"), pusta lista (podpowiedz). Uzytkownik nigdy nie patrzy na
  pusty, niezrozumialy ekran.
- Tryb jasny i ciemny zapamietywany w przegladarce. Dopasowanie do preferencji i
  warunkow (np. ciemny wieczorem).

### Odniesienie do heurystyk Nielsena

- Widocznosc statusu systemu: stany loading / success / error, licznik aktywnych
  zadan, komunikat "Zapisywanie..." na przycisku.
- Zgodnosc ze swiatem rzeczywistym: jezyk polski, naturalne nazwy ("Termin",
  "Priorytet", "Wysoki / Sredni / Niski").
- Kontrola i swoboda uzytkownika: przyciski Anuluj, powrot do listy, mozliwosc
  wylogowania.
- Spojnosc i standardy: te same komponenty i te same tokeny kolorow na kazdym
  ekranie; jeden formularz do dodawania i edycji.
- Zapobieganie bledom: walidacja blokuje wyslanie pustego tytulu albo niezgodnych
  hasel, zanim cokolwiek sie wydarzy.
- Rozpoznawanie zamiast przypominania: ikony, etykiety pol i badge priorytetu - nic
  nie trzeba pamietac.
- Estetyka i minimalizm: prosty, czytelny uklad bez zbednych elementow.
- Pomoc w naprawie bledow: komunikaty mowia wprost, co poprawic, a przy bledzie
  sieci jest przycisk ponownej proby.

### Zasady projektowania zorientowanego na uzytkownika (UCD)

- Punktem wyjscia byly potrzeby uzytkownika (persona), a nie technologia.
- Dostepnosc traktowana powaznie (WCAG AA): semantyczny HTML, aria-label, kontrast,
  nawigacja klawiatura, widoczny focus - aplikacja dziala tez dla osob
  korzystajacych z czytnika ekranu lub samej klawiatury.
- Iteracyjnosc: uklad byl poprawiany na podstawie testow na realnych rozmiarach
  ekranu (telefon ok. 390px i desktop) oraz wlasnych obserwacji (np. centrowanie
  tresci, klikalna cala karta, czytelny przycisk na niebieskim tle).
