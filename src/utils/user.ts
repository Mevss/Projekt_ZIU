// Prosty "profil" uzytkownika trzymany w pamieci przegladarki (localStorage).
// Nie ma prawdziwego serwera ani logowania - po rejestracji zapisujemy tylko
// imie i email, zeby mozna je bylo pokazac w profilu.

export interface User {
  name: string;
  email: string;
}

// odczyt zapisanego profilu (null gdy nikt nie jest "zalogowany")
export function getUser(): User | null {
  const raw = localStorage.getItem("user");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

// zapis profilu po rejestracji
export function saveUser(user: User) {
  localStorage.setItem("user", JSON.stringify(user));
}

// wylogowanie - usuniecie profilu
export function clearUser() {
  localStorage.removeItem("user");
}
