import { Component, signal } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { HeavyCardComponent } from './heavy-card.component';

@Component({
  selector: 'app-defer-block',
  // HeavyCardComponent użyty TYLKO wewnątrz @defer → Angular wydzieli go do osobnego chunka
  imports: [HeavyCardComponent, SharedModule],
  template: `
    <app-source-file path="app/a-basics/defer/defer-block.component.ts" />
    <h2 class="is-3"><code>&#64;defer</code> – leniwe ładowanie fragmentu widoku</h2>

    <div class="content">
      <p>
        <code>&#64;defer</code> odkłada wyrenderowanie fragmentu template
        <strong>i pobranie jego kodu</strong> (komponenty, dyrektywy, pipes) do momentu, gdy zajdzie
        <em>trigger</em>. Mniej JS na starcie = szybsze pierwsze wyświetlenie strony.
      </p>
      <pre>{{ syntaxSnippet }}</pre>
    </div>

    <div class="box">
      <h4 class="title is-5">1. <code>on interaction</code> – po kliknięciu</h4>
      @defer (on interaction) {
        <app-heavy-card label="on interaction" />
      } @placeholder {
        <button class="button is-info is-light">Kliknij, aby załadować</button>
      }
    </div>

    <div class="box">
      <h4 class="title is-5">2. <code>on timer(2s)</code> + <code>&#64;loading</code></h4>
      @defer (on timer(2s)) {
        <app-heavy-card label="on timer(2s)" />
      } @placeholder {
        <p>⏳ Czekam 2 sekundy…</p>
      } @loading (minimum 500ms) {
        <p>Pobieram kod…</p>
      }
    </div>

    <div class="box">
      <h4 class="title is-5">3. <code>when</code> – warunek + <code>prefetch on hover</code></h4>
      <button class="button mb-3" (click)="showDetails.set(true)">Pokaż szczegóły</button>
      @defer (when showDetails(); prefetch on hover) {
        <app-heavy-card label="when showDetails()" />
      } @placeholder {
        <p class="help">Najedź na przycisk – kod się pobierze (prefetch), kliknij – wyrenderuje.</p>
      }
    </div>

    <div class="box content">
      <h4 class="title is-5">Najważniejsze triggery</h4>
      <table class="table is-fullwidth is-striped is-narrow">
        <tbody>
          @for (t of triggers; track t.trigger) {
            <tr>
              <td style="width: 35%">
                <code>{{ t.trigger }}</code>
              </td>
              <td>{{ t.description }}</td>
            </tr>
          }
        </tbody>
      </table>
      <ul>
        <li>
          <code>&#64;placeholder</code> – przed triggerem, <code>&#64;loading</code> – w trakcie
          pobierania, <code>&#64;error</code> – gdy pobranie się nie uda.
        </li>
        <li>
          Lazy chunk powstaje tylko, gdy komponent jest <strong>standalone</strong>, w
          <strong>osobnym pliku</strong> i nie jest użyty poza <code>&#64;defer</code>.
        </li>
        <li>Na serwerze (SSR / SSG) renderuje się zawsze <code>&#64;placeholder</code>.</li>
      </ul>
    </div>

    <div class="box">
      <h4 class="title is-5">4. <code>on viewport</code> – gdy fragment pojawi się na ekranie</h4>
      @defer (on viewport) {
        <app-heavy-card label="on viewport" />
      } @placeholder {
        <p>👇 Ten fragment załaduje się, gdy go zobaczysz.</p>
      }
    </div>
  `,
})
export class DeferBlockComponent {
  protected readonly showDetails = signal(false);

  protected readonly syntaxSnippet = `@defer (on viewport) {
  <app-heavy-card />          <!-- treść + jej kod ładowane leniwie -->
} @placeholder {
  <p>Zaraz będzie…</p>        <!-- przed triggerem (też na serwerze) -->
} @loading (minimum 500ms) {
  <p>Ładowanie…</p>           <!-- w trakcie pobierania chunka -->
} @error {
  <p>Nie udało się</p>
}`;

  protected readonly triggers = [
    { trigger: 'on idle', description: 'gdy przeglądarka jest bezczynna (domyślny)' },
    { trigger: 'on viewport', description: 'gdy placeholder pojawi się na ekranie' },
    { trigger: 'on interaction', description: 'po kliknięciu / klawiszu na placeholderze' },
    { trigger: 'on hover', description: 'po najechaniu myszą' },
    { trigger: 'on immediate', description: 'od razu po wyrenderowaniu rodzica' },
    { trigger: 'on timer(2s)', description: 'po zadanym czasie' },
    { trigger: 'when warunek', description: 'gdy wyrażenie stanie się true (np. sygnał)' },
    { trigger: 'prefetch on …', description: 'pobierz kod wcześniej, renderuj później' },
  ];
}
