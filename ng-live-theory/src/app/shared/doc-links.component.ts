import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { DocLink } from './doc-link';

@Component({
  selector: 'app-doc-links',
  template: `
    @if (links().length) {
      <div class="box mt-5">
        <p class="heading has-text-weight-bold"><fa-icon icon="book-open" /> Dokumentacja</p>
        <ul class="mt-2">
          @for (link of links(); track link.url) {
            <li>
              <a [href]="link.url" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
            </li>
          }
        </ul>
      </div>
    }
  `,
  imports: [FaIconComponent],
})
/**
 * Pokazuje linki do dokumentacji zdefiniowane w `data: { docs: [...] }` aktywnej trasy (app.routes.ts).
 *
 * Komponent stoi OBOK `<router-outlet>` (app.component.ts), a nie w nim – dlatego
 * `inject(ActivatedRoute)` dałby tu trasę root, a nie aktualną stronę. Zamiast tego
 * czytamy globalny stan routera i schodzimy do najgłębszej aktywnej trasy.
 *
 * Statyczne `data` vs resolvery – oba lądują w tym samym `route.data`:
 *  - `data`    – stała wartość wpisana w konfigurację trasy (tu: lista linków),
 *  - `resolve` – funkcja (ResolveFn) liczona/pobierana (np. HTTP) PRZED aktywacją trasy;
 *                wynik trafia do `route.data` pod podanym kluczem.
 * Gdyby linki miały przychodzić z API, wystarczy zamienić `data: { docs }` na
 * `resolve: { docs: docsResolver }` – ten komponent nie wymaga zmian.
 *
 * Docs:
 *  - Route data resolvers: https://angular.dev/guide/routing/data-resolvers
 *  - Read route state (data, snapshot): https://angular.dev/guide/routing/read-route-state
 *  - Router (lastSuccessfulNavigation, routerState): https://angular.dev/api/router/Router
 *  - computed(): https://angular.dev/api/core/computed
 */
export class DocLinksComponent {
  private readonly router = inject(Router);

  readonly links = computed<DocLink[]>(() => {
    // Odczyt sygnału = rejestracja zależności: computed przeliczy się po każdej udanej nawigacji.
    // Samej wartości (obiektu Navigation) nie używamy – służy tylko jako "wyzwalacz".
    this.router.lastSuccessfulNavigation();

    // Drzewo tras: root -> child -> ... ; `data` interesuje nas z liścia (aktualnej strony).
    let route = this.router.routerState.snapshot.root;
    while (route.firstChild) route = route.firstChild;

    // Brak `docs` w trasie => pusta lista => komponent nic nie renderuje (@if w template).
    return route.data['docs'] ?? [];
  });
}
