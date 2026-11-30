import { Component, computed, linkedSignal, signal } from '@angular/core';
import { SharedModule } from '../shared/shared.module';

interface Product {
  name: string;
  sizes: string[];
}

const PRODUCTS: Product[] = [
  { name: 'Koszulka', sizes: ['S', 'M', 'L', 'XL'] },
  { name: 'Bluza', sizes: ['M', 'L', 'XL'] },
  { name: 'Czapka', sizes: ['uniwersalny'] },
];

@Component({
  selector: 'app-signal-linked',
  imports: [SharedModule],
  template: `
    <app-source-file path="app/g-signals/signal-linked.ts" />
    <h2 class="is-3">Stan powiązany – <code>linkedSignal</code></h2>

    <div class="content">
      <p>
        <code>computed()</code> jest tylko do odczytu. <code>linkedSignal()</code> to „computed,
        który można nadpisać”: użytkownik ustawia go przez <code>set()</code>, a gdy zmieni się
        źródło – wartość liczy się od nowa.
      </p>
      <p>
        Typowy przypadek: wybór zależny od listy. Wybierz rozmiar <strong>M</strong>, zmień produkt
        na Bluzę (M zostaje, bo istnieje), potem na Czapkę (brak M → pierwszy dostępny).
      </p>
    </div>

    <div class="box">
      <div class="buttons has-addons mb-4">
        @for (p of products; track p.name) {
          <button
            class="button"
            [class.is-link]="p === product()"
            [class.is-selected]="p === product()"
            (click)="product.set(p)"
          >
            {{ p.name }}
          </button>
        }
      </div>

      <div class="buttons mb-4">
        @for (s of sizes(); track s) {
          <button class="button is-small" [class.is-primary]="s === size()" (click)="size.set(s)">
            {{ s }}
          </button>
        }
      </div>

      <p>
        Wybrano: <strong>{{ product().name }}</strong>, rozmiar <code>{{ size() }}</code>
      </p>
    </div>
  `,
})
export class SignalLinked {
  protected readonly products = PRODUCTS;

  readonly product = signal(PRODUCTS[0]);
  readonly sizes = computed(() => this.product().sizes);

  // Zapisywalny (size.set) + reset przy zmianie źródła (sizes).
  // `previous` pozwala zachować wybór, jeśli wciąż ma sens.
  readonly size = linkedSignal<string[], string>({
    source: this.sizes,
    computation: (sizes, previous) =>
      previous && sizes.includes(previous.value) ? previous.value : sizes[0],
  });

  // Wersja skrócona, gdy nie potrzebujesz `previous` – zawsze reset do pierwszego:
  //   readonly size = linkedSignal(() => this.sizes()[0]);
}
