import { Component, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, interval } from 'rxjs';
import { SharedModule } from '../shared/shared.module';

@Component({
  selector: 'app-signal-rxjs-interop',
  imports: [SharedModule],
  template: `
    <app-source-file path="app/g-signals/signal-rxjs-interop.ts" />
    <h2 class="is-3">RxJS ↔ signals: <code>toSignal</code> / <code>toObservable</code></h2>

    <div class="content">
      <p>
        Signals = <strong>stan</strong> (zawsze ma wartość, czytamy synchronicznie). RxJS =
        <strong>strumień zdarzeń w czasie</strong> (operatory: debounce, switchMap…). Mosty z
        <code>&#64;angular/core/rxjs-interop</code> pozwalają łączyć jedno z drugim.
      </p>
    </div>

    <div class="box">
      <h4 class="title is-5">1. <code>toSignal</code>: Observable → Signal</h4>
      <p>
        Sekundy od wejścia: <code>{{ seconds() }}</code>
      </p>
      <pre>{{ toSignalSnippet }}</pre>
      <ul class="help">
        <li>
          subskrybuje od razu i <strong>sam się odsubskrybuje</strong> przy zniszczeniu komponentu,
        </li>
        <li>
          bez <code>| async</code> w template – czytamy jak każdy sygnał: <code>seconds()</code>,
        </li>
        <li>
          <code>initialValue</code> – wartość zanim Observable coś wyemituje (inaczej
          <code>undefined</code>).
        </li>
      </ul>
    </div>

    <div class="box">
      <h4 class="title is-5">2. <code>toObservable</code>: Signal → Observable (i z powrotem)</h4>
      <input
        class="input"
        placeholder="Wpisz coś…"
        #q
        [value]="query()"
        (input)="query.set(q.value)"
      />
      <p class="mt-2">
        Na żywo: <code>{{ query() }}</code><br />
        Po <code>debounceTime(500)</code>: <code>{{ debouncedQuery() }}</code>
      </p>
      <pre>{{ toObservableSnippet }}</pre>
      <p class="help">
        Sygnał nie ma operatorów czasu – zamieniamy go na Observable, dokładamy
        <code>debounceTime</code> i wracamy do sygnału. Typowe przy wyszukiwarce (mniej żądań do
        API).
      </p>
    </div>
  `,
})
export class SignalRxjsInterop {
  // 1. Observable → Signal
  protected readonly seconds = toSignal(interval(1000), { initialValue: 0 });

  // 2. Signal → Observable → operator → Signal
  protected readonly query = signal('');
  protected readonly debouncedQuery = toSignal(toObservable(this.query).pipe(debounceTime(500)), {
    initialValue: '',
  });

  protected readonly toSignalSnippet = `seconds = toSignal(interval(1000), { initialValue: 0 });

// template:
{{ seconds() }}`;

  protected readonly toObservableSnippet = `query = signal('');

debouncedQuery = toSignal(
  toObservable(this.query).pipe(debounceTime(500)),
  { initialValue: '' },
);`;
}
