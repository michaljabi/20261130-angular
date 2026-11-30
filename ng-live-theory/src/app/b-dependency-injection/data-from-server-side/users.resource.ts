import { httpResource } from '@angular/common/http';
import { UserDto } from './user-dto';
import { USERS_API_URL } from './users.service';

// Fabryka zasobu (resource factory) – dobra praktyka zamiast `httpResource(...)` wprost w komponencie:
// - URL, typ i domyślna wartość w jednym miejscu, komponent nie zna szczegółów API,
// - łatwo użyć ponownie w wielu komponentach i podmienić w testach,
// - prefiks `inject…` mówi: wołaj tylko w kontekście wstrzykiwania (pole klasy / konstruktor),
//   bo `httpResource` pod spodem robi `inject(HttpClient)`.
// Uwaga: resource służy do ODCZYTU (GET). Zapis (POST/PUT/DELETE) → `UsersService` + `HttpClient`.
export function injectUsersResource() {
  return httpResource<UserDto[]>(() => USERS_API_URL, { defaultValue: [] });
}
