import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header',
  styles: ``,
  template: `
    <header class="mb-2 p-5 bg-warning">
      <h1>{{ myTitle }} {{ 12 + 6 * 2 }}</h1>
      <em>funkcja Kup Teraz, już działa ! </em>
    </header>
  `,
})
export class HeaderComponent {
  myTitle = 'Portal Aukcyjny';
}
