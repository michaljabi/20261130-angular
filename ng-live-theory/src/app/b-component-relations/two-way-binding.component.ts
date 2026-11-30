import { Component, model, signal } from '@angular/core';
import { SharedModule } from '../shared/shared.module';

// Dziecko: model() = input + output w jednym. Odczyt: value(), zapis: value.set()/update().
// Zapis automatycznie emituje event "valueChange" do rodzica.
@Component({
  selector: 'app-quantity-stepper',
  template: `
    <div class="is-flex is-align-items-center is-column-gap-2">
      <button class="button is-warning" (click)="change(-1)" [disabled]="value() <= min()">
        -
      </button>
      <code class="is-4">{{ value() }}</code>
      <button class="button is-success" (click)="change(1)">+</button>
    </div>
  `,
})
export class QuantityStepperComponent {
  readonly value = model(0);
  readonly min = model(0); // model może też być tylko czytany – jak zwykły input

  protected change(delta: number): void {
    this.value.update((v) => Math.max(this.min(), v + delta));
  }
}

@Component({
  selector: 'app-two-way-binding',
  imports: [QuantityStepperComponent, SharedModule],
  template: `
    <app-source-file path="app/b-component-relations/two-way-binding.component.ts" />
    <h2 class="is-3">Two-way binding – <code>model()</code></h2>

    <div class="content">
      <p>
        <code>input()</code> + <code>output()</code> to dwa osobne kanały: dane w dół, zdarzenia w
        górę. Gdy dziecko ma <strong>zmieniać tę samą wartość</strong>, którą dostało od rodzica
        (licznik, przełącznik, wybrana opcja), używamy <code>model()</code> – sygnału, który można
        czytać i zapisywać, a zapis wraca do rodzica.
      </p>
      <p>W rodzicu wiążemy go składnią „banana in a box” <code>[( )]</code>:</p>
      <pre>{{ parentSnippet }}</pre>
    </div>

    <div class="box">
      <h4 class="title is-5">1. Rodzic trzyma stan w <code>signal</code></h4>
      <app-quantity-stepper [(value)]="quantity" />
      <p class="mt-3">
        Rodzic widzi: <code>quantity() = {{ quantity() }}</code>
        <button class="button is-small ml-3" (click)="quantity.set(0)">Reset z rodzica</button>
      </p>
      <p class="help">Zmiana działa w obie strony: dziecko → rodzic i rodzic → dziecko.</p>
    </div>

    <div class="box">
      <h4 class="title is-5">2. Ten sam stan, dwa komponenty</h4>
      <div class="is-flex is-column-gap-5">
        <app-quantity-stepper [(value)]="shared" />
        <app-quantity-stepper [(value)]="shared" [min]="2" />
      </div>
      <p class="mt-3">
        <code>shared() = {{ shared() }}</code> – drugi stepper ma <code>[min]="2"</code> (model
        użyty jednostronnie, jak input).
      </p>
    </div>

    <div class="box content">
      <h4 class="title is-5">3. Co robi <code>[( )]</code> pod spodem</h4>
      <pre>{{ desugaredSnippet }}</pre>
      <ul>
        <li>
          <code>model()</code> tworzy input <code>value</code> i output
          <code>valueChange</code> (nazwa + <code>Change</code>).
        </li>
        <li>
          Do <code>[( )]</code> przekazujemy <strong>sam sygnał</strong> (<code>quantity</code>, bez
          <code>()</code>) – Angular sam go ustawi. Działa też ze zwykłym polem klasy.
        </li>
        <li><code>model.required&lt;T&gt;()</code> – gdy rodzic musi podać wartość.</li>
        <li>
          Ta sama składnia co <code>[(ngModel)]</code> – tak też działa własna kontrolka formularza.
        </li>
      </ul>
    </div>

    <div class="message is-info">
      <div class="message-body">
        <strong>Kiedy co?</strong> Dane tylko do wyświetlenia → <code>input()</code>. Zdarzenie
        („kliknięto”, „zapisano”) → <code>output()</code>. Wartość edytowana przez dziecko →
        <code>model()</code>.
      </div>
    </div>
  `,
})
export class TwoWayBindingComponent {
  protected readonly quantity = signal(3);
  protected readonly shared = signal(5);

  protected readonly parentSnippet = `// dziecko
readonly value = model(0);
this.value.update((v) => v + 1); // zapis = emisja do rodzica

// rodzic
quantity = signal(3);
<app-quantity-stepper [(value)]="quantity" />`;

  protected readonly desugaredSnippet = `<app-quantity-stepper [(value)]="quantity" />

<!-- to to samo co: -->
<app-quantity-stepper
  [value]="quantity()"
  (valueChange)="quantity.set($event)" />`;
}
