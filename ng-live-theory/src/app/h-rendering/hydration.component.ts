import { Component } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { SharedModule } from '../shared/shared.module';
import { UserDto } from '../b-dependency-injection/data-from-server-side/user-dto';

@Component({
  selector: 'app-hydration',
  imports: [SharedModule],
  template: `
    <app-source-file path="app/h-rendering/hydration.component.ts" />
    <h2 class="is-3">Hydracja</h2>

    <div class="content">
      <p>
        Serwer wysyła gotowy HTML, ale bez JS nic nie reaguje na kliknięcia.
        <strong>Hydracja</strong> = przeglądarka ładuje Angulara i
        <strong>podpina się pod istniejący DOM</strong> (eventy, stan), zamiast go kasować i budować
        od nowa. Brak „mrugnięcia” strony, mniej pracy.
      </p>
      <pre>{{ configSnippet }}</pre>
    </div>

    <div class="box">
      <h4 class="title is-5">HTTP transfer cache</h4>
      @if (user.hasValue()) {
        <p>
          Użytkownik z API: <strong>{{ user.value().name }}</strong> ({{ user.value().email }})
        </p>
      } @else if (user.isLoading()) {
        <p>Ładowanie…</p>
      }
      <p class="help mt-2">
        Odśwież (F5) z otwartą zakładką <em>Network</em> w DevTools: <strong>brak</strong> żądania
        do <code>jsonplaceholder</code>. Serwer pobrał dane i wkleił odpowiedź do HTML (<code
          >&lt;script id="ng-state"&gt;</code
        >), przeglądarka jej użyła. Wejście z menu (CSR) – żądanie już jest.
      </p>
    </div>

    <div class="box content">
      <h4 class="title is-5">Zasady</h4>
      <ul>
        <li>
          HTML z serwera i pierwszy render w przeglądarce muszą mieć tę samą
          <strong>strukturę DOM</strong> – inaczej błąd <code>NG0500</code> (hydration mismatch).
          Różne wartości (<code>new Date()</code>, <code>Math.random()</code>) nie wywalą błędu, ale
          treść „przeskoczy” po hydracji.
        </li>
        <li>
          Nie modyfikuj DOM ręcznie (<code>document.querySelector</code>, <code>innerHTML</code>)
          przed hydracją – użyj <code>afterNextRender</code>.
        </li>
        <li>
          <code>withEventReplay()</code> – kliknięcia zanim JS się załadował nie giną, są
          odtwarzane.
        </li>
        <li>
          <code>withIncrementalHydration()</code> + <code>&#64;defer (hydrate on viewport)</code> –
          fragment hydratuje się dopiero, gdy jest potrzebny (mniej JS na starcie).
        </li>
      </ul>
    </div>
  `,
})
export class HydrationComponent {
  // Ten route ma RenderMode.Server → zapytanie leci na serwerze, odpowiedź trafia do transfer cache
  protected readonly user = httpResource<UserDto>(
    () => 'https://jsonplaceholder.typicode.com/users/1',
  );

  protected readonly configSnippet = `// app.config.ts
provideHttpClient(withFetch()),
provideClientHydration(withEventReplay()),
// opcjonalnie: withIncrementalHydration()`;
}
