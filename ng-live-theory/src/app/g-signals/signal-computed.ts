import { Component, computed, Signal, signal, WritableSignal } from '@angular/core';
import { SharedModule } from '../shared/shared.module';

@Component({
  selector: 'app-signal-computed',
  imports: [SharedModule],
  template: `
    <app-source-file path="app/g-signals/signal-computed.ts" />
    <h2 class="is-3">Stan wyliczany – <code>computed</code></h2>

    <div class="content">
      <p>
        <code>computed()</code> to sygnał tylko do odczytu, którego wartość wynika z innych
        sygnałów. Angular sam śledzi zależności (sygnały odczytane w funkcji) i przelicza wartość
        tylko gdy któraś się zmieni – leniwie, przy następnym odczycie, z cache'owaniem.
      </p>
      <p>
        Nie ma <code>set()</code> ani <code>update()</code> – zmieniamy źródło, nie wynik. Klikaj
        <strong>+</strong>/<strong>-</strong>: zmienia się tylko <code>count</code>, a obie wartości
        poniżej przeliczają się same.
      </p>
    </div>

    <div class="is-flex is-justify-content-center is-align-items-center is-column-gap-2">
      <button class="button is-warning" (click)="handleUpdateCount(-1)">-</button>
      <code class="is-4">{{ count() }}</code>
      <button class="button is-success" (click)="handleUpdateCount(1)">+</button>
    </div>
    <div>
      <p>
        Wartość podwojona: <code>{{ computedCount() }}</code>
      </p>
      <p>
        Wartość podniesiona do kwadratu: <code>{{ exponentialCount() }}</code>
      </p>
    </div>
  `,
  styles: ``,
})
export class SignalComputed {
  // WRITABLE:
  count: WritableSignal<number> = signal(2);

  // READ ONLY!
  computedCount: Signal<number> = computed(() => this.count() * 2);
  exponentialCount: Signal<number> = computed(() => this.count() * this.count());

  handleUpdateCount(value: number) {
    this.count.update((c) => c + value);
  }
}
