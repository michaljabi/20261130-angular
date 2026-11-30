import { Component, PLATFORM_ID, afterNextRender, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SharedModule } from '../shared/shared.module';

const VISITS_KEY = 'alt:browser-only:visits';

@Component({
  selector: 'app-browser-only',
  imports: [SharedModule],
  template: `
    <app-source-file path="app/h-rendering/browser-only.component.ts" />
    <h2 class="is-3">Kod tylko w przeglądarce</h2>

    <div class="content">
      <p>
        Przy SSR / SSG ten sam kod komponentu wykonuje się <strong>też w Node</strong>. Tam nie ma
        <code>window</code>, <code>document</code>, <code>localStorage</code> – próba użycia kończy
        się błędem <code>ReferenceError: localStorage is not defined</code>.
      </p>
    </div>

    <div class="box">
      <p>
        Szerokość okna: <code>{{ width() ?? '— (serwer nie ma okna)' }}</code>
      </p>
      <p>
        Twoje wizyty na tej stronie (localStorage): <code>{{ visits() ?? '—' }}</code>
      </p>
      <p>
        <code>isPlatformBrowser</code>: <code>{{ isBrowser }}</code>
      </p>
      <p class="help">
        Odśwież (F5): przez chwilę widać „—” z HTML serwera, potem dane z przeglądarki.
      </p>
    </div>

    <div class="box content">
      <h4 class="title is-5">3 sposoby – od najlepszego</h4>
      <ol>
        <li>
          <code>afterNextRender(() => ...)</code> – uruchamia się
          <strong>tylko w przeglądarce</strong>, po wyrenderowaniu. Najlepsze miejsce na DOM,
          <code>localStorage</code>, biblioteki zewnętrzne.
        </li>
        <li>
          <code>isPlatformBrowser(inject(PLATFORM_ID))</code> – gdy trzeba rozgałęzić logikę (np.
          inna wartość startowa).
        </li>
        <li>
          <code>RenderMode.Client</code> dla całej ścieżki – gdy strona i tak ma sens tylko w
          przeglądarce (tak jest z <code>/signal-effect</code>).
        </li>
      </ol>
      <pre>{{ snippet }}</pre>
    </div>
  `,
})
export class BrowserOnlyComponent {
  protected readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  protected readonly width = signal<number | null>(null);
  protected readonly visits = signal<number | null>(null);

  constructor() {
    // ❌ localStorage.getItem(...) tutaj – wybuchnie na serwerze
    afterNextRender(() => {
      this.width.set(window.innerWidth);
      const visits = Number(localStorage.getItem(VISITS_KEY) ?? 0) + 1;
      localStorage.setItem(VISITS_KEY, String(visits));
      this.visits.set(visits);
    });
  }

  protected readonly snippet = `constructor() {
  // ❌ localStorage.getItem('x')  → ReferenceError na serwerze

  // ✅ tylko w przeglądarce, po renderze
  afterNextRender(() => {
    this.width.set(window.innerWidth);
  });
}

// ✅ rozgałęzienie
readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));`;
}
