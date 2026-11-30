import { Component, signal } from '@angular/core';
import { SharedModule } from '../shared/shared.module';

/**
 * Uwaga:
 *
 * ten przykład został napisany w jednym pliku (jeden plik, 3 komponenty),
 * wyłącznie dla wygody i pokazania, że "da się" takie coś osiągnąć.
 *
 * Można używać tego "stylu" do prototypowania, pokazania czegoś, wykazania w POC.
 * Natomiast — raczej nie jest to praktykowane w standardowych aplikacjach!
 *
 * klasycznie: jeden komponent — jeden plik (jeśli tzw. SFC — Single File Component jak w tej aplikacji)
 */

/** Zwykłe pole: zmiana poza eventem szablonu (setTimeout) — Angular o niej nie wie. */
@Component({
  selector: 'app-plain-field-counter',
  template: `
    <div class="box has-text-centered">
      <p class="heading">zwykłe pole</p>
      <p class="title is-3 mb-3">{{ count }}</p>
      <button class="button is-light" (click)="incLater()">+1 za 1 s</button>
      <p class="help">Nic? Wartość „dogoni” dopiero przy kolejnym kliknięciu.</p>
    </div>
  `,
})
export class PlainFieldCounter {
  count = 0;

  incLater() {
    setTimeout(() => this.count++, 1000);
  }
}

/** Sygnał: sam powiadamia Angulara o zmianie — skąd by nie przyszła. */
@Component({
  selector: 'app-signal-counter',
  template: `
    <div class="box has-text-centered">
      <p class="heading">signal()</p>
      <div class="is-flex is-justify-content-center is-align-items-center is-column-gap-3 mb-3">
        <button class="button is-warning" (click)="count.update((c) => c - 1)">-</button>
        <span class="title is-3 mb-0 counter">{{ count() }}</span>
        <button class="button is-success" (click)="count.update((c) => c + 1)">+</button>
      </div>
      <button class="button is-light" (click)="incLater()">+1 za 1 s</button>
      <p class="help">Odświeża się sam, bez zone.js.</p>
    </div>
  `,
  styles: `
    .counter {
      min-width: 3ch;
    }
  `,
})
export class SignalCounter {
  count = signal(0);

  incLater() {
    setTimeout(() => this.count.update((c) => c + 1), 1000);
  }
}

@Component({
  selector: 'app-signal-used-in-component',
  imports: [SharedModule, PlainFieldCounter, SignalCounter],
  template: `
    <app-source-file path="app/g-signals/signals-basics.ts" />
    <h2 class="is-3"><em>signals</em> zamiast <em>zone.js</em></h2>

    <div class="content">
      <p>
        <strong>Kiedyś:</strong> <code>zone.js</code> łatał (monkey-patch) każde async API
        przeglądarki – <code>setTimeout</code>, <code>Promise</code>, eventy, XHR. Po każdym z nich
        Angular sprawdzał <em>całe</em> drzewo komponentów, bo nie wiedział, <em>co</em> się
        zmieniło.
      </p>
      <p>
        <strong>Dlaczego nie:</strong> dodatkowe ~30 kB, sprawdzanie wszystkiego przy każdym
        kliknięciu, zaśmiecone stack trace'y, brak natywnego <code>async/await</code>.
      </p>
      <p>
        <strong>Teraz (zoneless, domyślnie od v21):</strong> sygnał wie, kto go czyta.
        <code>set()</code> / <code>update()</code> oznacza do odświeżenia tylko widoki, które go
        używają. Nic nie jest łatane.
      </p>
    </div>

    <div class="columns">
      <div class="column"><app-plain-field-counter /></div>
      <div class="column"><app-signal-counter /></div>
    </div>
  `,
})
export class SignalsBasics {}
