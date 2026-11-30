import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SharedModule } from '../shared/shared.module';

@Component({
  selector: 'app-llm-tests',
  imports: [SharedModule, RouterLink],
  template: `
    <app-source-file path="app/f-llm/llm-tests.component.ts" />
    <h2 class="is-3">Generowanie testów z AI</h2>

    <div class="content">
      <p>
        Testy to dobre zadanie dla AI: dużo powtarzalnego kodu, jasne kryterium sukcesu (test
        przechodzi / pada). Ale test, który zawsze przechodzi, jest gorszy niż brak testu – dlatego
        <strong>AI pisze, człowiek sprawdza</strong>.
      </p>
    </div>

    <div class="box content">
      <h4 class="title is-5">Krok 1. Prompt z kontekstem</h4>
      <pre>{{ promptSnippet }}</pre>
      <ul>
        <li>
          <strong>Co</strong> testujemy (plik, komponent) i <strong>jakie zachowania</strong>.
        </li>
        <li><strong>Jak</strong>: framework (Vitest), wzorzec (Given / When / Then).</li>
        <li><strong>Wzór</strong> – istniejący spec w repo, żeby styl był spójny.</li>
        <li>
          <strong>Weryfikacja</strong> – niech agent sam uruchomi testy (MCP:
          <code>run_target</code>).
        </li>
      </ul>
    </div>

    <div class="box content">
      <h4 class="title is-5">Krok 2. Wynik – prawdziwy plik w repo</h4>
      <app-source-file path="app/b-component-relations/two-way-binding.component.spec.ts" />
      <pre>{{ resultSnippet }}</pre>
      <p>
        Testuje <code>QuantityStepperComponent</code> z lekcji
        <a routerLink="/two-way-binding">Two-way binding (<em>model</em>)</a> przez komponent-host,
        czyli tak, jak używa go rodzic. Uruchom: <code>npm test</code>.
      </p>
    </div>

    <div class="box content">
      <h4 class="title is-5">Krok 3. Przegląd – czy test naprawdę coś sprawdza?</h4>
      <p>
        Najprostszy sprawdzian: <strong>zepsuj kod celowo</strong> i zobacz, czy test padnie.
        Zrobiliśmy to dla tego spec-a:
      </p>
      <table class="table is-fullwidth is-striped is-narrow">
        <thead>
          <tr>
            <th>Celowy błąd w komponencie</th>
            <th>Wynik</th>
            <th>Wniosek</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>[disabled]="value() &lt; min()"</code> (zamiast <code>&lt;=</code>)</td>
            <td>❌ 1 test pada</td>
            <td>test łapie błąd ✅</td>
          </tr>
          <tr>
            <td>usunięte <code>Math.max(min, …)</code> w <code>change()</code></td>
            <td>✅ wszystko przechodzi</td>
            <td>
              przycisk „-” jest wtedy <code>disabled</code>, więc ten kod jest nieosiągalny z UI –
              to kod obronny, nie luka w testach. Dobre pytanie do AI: „dlaczego test nie padł?”
            </td>
          </tr>
        </tbody>
      </table>
      <p><strong>Na co jeszcze patrzeć:</strong></p>
      <ul>
        <li>Test sprawdza <strong>zachowanie</strong> (co widzi użytkownik), nie prywatne pola.</li>
        <li>Nazwy testów czytają się jak specyfikacja.</li>
        <li>Brak „pustych” asercji typu tylko <code>toBeTruthy()</code>.</li>
        <li>AI nie „naprawiło” kodu pod test bez pytania.</li>
      </ul>
    </div>

    <div class="message is-info">
      <div class="message-body">
        Kolejny krok: komponent poddany testom ręcznym – zobacz
        <a routerLink="/to-test">Komponent poddany testom (podgląd)</a> i jego
        <code>test-my-behaviour.component.spec.ts</code>.
      </div>
    </div>
  `,
})
export class LlmTestsComponent {
  protected readonly promptSnippet = `Napisz testy jednostkowe dla QuantityStepperComponent
z src/app/b-component-relations/two-way-binding.component.ts.

Sprawdź zachowania:
- wyświetla wartość od rodzica
- "+" zwiększa wartość i aktualizuje sygnał rodzica ([(value)])
- zmiana w rodzicu jest widoczna w dziecku
- nie schodzi poniżej min, "-" jest wtedy disabled

Zasady:
- Vitest + TestBed, testuj przez komponent-host z [(value)]
- styl jak w src/app/f-testing/test-my-behaviour.component.spec.ts (Given / When / Then)
- nie zmieniaj kodu komponentu
- uruchom ng test i popraw, aż wszystko przejdzie`;

  protected readonly resultSnippet = `@Component({
  imports: [QuantityStepperComponent],
  template: \`<app-quantity-stepper [(value)]="quantity" [min]="min()" />\`,
})
class HostComponent {
  readonly quantity = signal(3);
  readonly min = signal(0);
}

it('"+" increments and updates the parent signal (child → parent)', async () => {
  // Given
  const { fixture, host, plus, value } = await setup();

  // When
  plus.click();
  await fixture.whenStable();

  // Then
  expect(value()).toBe('4');
  expect(host.quantity()).toBe(4);
});`;
}
