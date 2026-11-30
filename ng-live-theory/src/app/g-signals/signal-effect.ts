import { Component, computed, effect, signal } from '@angular/core';
import { SharedModule } from '../shared/shared.module';

const STORAGE_KEY = 'alt:signal-effect:count';
const DEFAULT_COUNT = 230;

/** Odczyt raz, przy starcie — to zwykła inicjalizacja, nie efekt. */
function readCount(): number {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved !== null && Number.isFinite(+saved) ? +saved : DEFAULT_COUNT;
}

@Component({
  selector: 'app-signal-effect',
  imports: [SharedModule],
  template: `
    <app-source-file path="app/g-signals/signal-effect.ts" />
    <h2 class="is-3">Efekty uboczne</h2>

    <div class="content">
      <p>
        <code>effect()</code> to most do świata <strong>poza</strong> Angularem: localStorage, logi,
        analityka, canvas, biblioteka nieznająca sygnałów. Uruchamia się po każdej zmianie sygnałów,
        które przeczytał.
      </p>
      <p>
        <strong>Anty-wzorzec:</strong> ustawianie w efekcie innego stanu (np.
        <code>this.message = …</code>). To stan pochodny, więc <code>computed()</code>: zawsze
        aktualny, bez dodatkowego cyklu i bez ryzyka pętli.
      </p>
    </div>

    <div class="box has-text-centered">
      <div class="is-flex is-justify-content-center is-align-items-center is-column-gap-3 mb-3">
        <button class="button is-warning" (click)="count.update((c) => c - 10)">-</button>
        <span class="title is-3 mb-0 counter">{{ count() }}</span>
        <button class="button is-success" (click)="count.update((c) => c + 10)">+</button>
      </div>
      <p class="mb-3" [class.has-text-danger]="message()">{{ message() || 'W normie.' }}</p>
      <button class="button is-light is-small" (click)="count.set(DEFAULT_COUNT)">reset</button>
      <p class="help">
        Zmień wartość i odśwież stronę (F5): zostaje, bo efekt zapisał ją w localStorage.
      </p>
    </div>
  `,
  styles: `
    .counter {
      min-width: 3ch;
    }
  `,
})
export class SignalEffect {
  protected readonly DEFAULT_COUNT = DEFAULT_COUNT;

  readonly count = signal(readCount());

  // Stan pochodny → computed, NIE effect.
  readonly message = computed(() => {
    const c = this.count();
    if (c > 250) return 'Liczba przekroczyła 250!';
    if (c < 220) return 'Liczba jest poniżej 220!';
    return '';
  });

  constructor() {
    // Efekt = synchronizacja z zewnętrznym API. Czyta count(), więc odpali się po każdej jego zmianie.
    effect(() => localStorage.setItem(STORAGE_KEY, String(this.count())));
  }
}
