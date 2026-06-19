# Zadania To-Do / Task Manager

Prosta aplikacja webowa do zarzadzania zadaniami (lista rzeczy do zrobienia).
Pozwala dodawac, edytowac, oznaczac jako ukonczone i usuwac zadania. Aplikacja
jest tylko frontendowa - dane obsluguje mock REST (MSW) dzialajacy w przegladarce,
przez prawdziwe zapytania fetch (GET, POST, PUT, DELETE).

Projekt zaliczeniowy z przedmiotu Zaawansowane Interfejsy Uzytkownika.

## Demo

Link do dzialajacej aplikacji: (do uzupelnienia po wdrozeniu na Vercel)

## Funkcje

- Lista zadan z filtrami (wszystkie / aktywne / ukonczone) i wyszukiwarka
- Dodawanie i edycja zadania przez formularz z walidacja
- Oznaczanie zadania jako ukonczone (checkbox)
- Szczegoly zadania na osobnym ekranie
- Rejestracja i profil (walidacja formularza, bez prawdziwego serwera)
- Tryb jasny i ciemny (zapamietywany)
- Dziala na telefonie i na komputerze (responsive, mobile first)
- Obsluga stanow: ladowanie, sukces, blad
- Powiadomienia (toasty): zielone o sukcesie, czerwone o bledzie

## Uzyte technologie

- React 18 + TypeScript + Vite
- MUI (Material UI) - komponenty i motyw
- React Router - przelaczanie ekranow
- React Hook Form + Zod - formularze i walidacja
- Framer Motion - animacje
- Context API + useReducer - globalny stan
- MSW (Mock Service Worker) - mock REST API w przegladarce (GET/POST/PUT/DELETE)
- react-hot-toast - powiadomienia (toasty) o sukcesie i o bledzie

## Struktura projektu

To aplikacja tylko frontendowa - projekt jest plaski (bez podfolderu `client/`),
caly kod zrodlowy jest w folderze `src/`.

```
public/           pliki statyczne (logo, worker MSW)
src/
  api/            zapytania fetch
  mocks/          mock API (MSW): handlers + worker
  components/     komponenty wielokrotnego uzytku
  context/        globalny stan (zadania, motyw)
  reducers/       logika zmian stanu (taskReducer)
  pages/          ekrany aplikacji
  ...
```

Dokladny opis "co sie gdzie dzieje" (w tym sekcja o zarzadzaniu stanem) znajduje
sie w pliku JAK_TO_DZIALA.md.

## Uruchomienie lokalne

Potrzebny jest zainstalowany Node.js (wersja 18 lub nowsza).

```
npm install
npm run dev
```

Aplikacja otworzy sie na http://localhost:5173. Nie trzeba uruchamiac zadnego
backendu - dane obsluguje mock MSW w przegladarce.

## Wdrozenie (deployment)

Poniewaz aplikacja jest tylko frontendowa, wdrazamy ja w jednym miejscu:

1. Wrzuc projekt do publicznego repozytorium na GitHub.
2. Na Vercel: zaloguj sie przez GitHub i zaimportuj repozytorium.
3. "Root Directory" zostaw na korzeniu repo (projekt jest plaski; framework
   wykryje sie jako Vite).
4. Wdroz. Vercel da publiczny adres, a kazdy `git push` odswiezy strone.

Nie ma osobnego backendu do hostowania - mock MSW dziala w przegladarce takze na
wdrozonej wersji.
