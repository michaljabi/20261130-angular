import { Component } from '@angular/core';

const DEFAULT_TITLE = 'Portal Aukcyjny';

@Component({
  imports: [],
  selector: 'app-header',
  styles: ``,
  template: `
    <header class="mb-2 p-5 bg-warning">
      <!-- <h1 (mouseover)="myTitle = 'test'">{{ myTitle }} {{ 12 + 6 * 2 }}</h1> -->
      <h1 (click)="toggleTitle()">{{ myTitle }}</h1>
      <em>funkcja Kup Teraz, już działa ! </em>
    </header>
  `,
})
export class HeaderComponent {
  myTitle = DEFAULT_TITLE;

  // changeTitle(otherTitle?: string) {
  toggleTitle() {
    // if (this.myTitle === 'Portal Aukcyjny') {
    //   this.myTitle = 'Portal do Kupowania';
    // } else {
    //   this.myTitle = /*otherTitle ??*/ 'Portal Aukcyjny';
    // }
    this.myTitle = this.myTitle === DEFAULT_TITLE ? 'Portal do Kupowania' : DEFAULT_TITLE;
  }
}
