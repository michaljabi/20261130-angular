import { Component, signal, WritableSignal } from '@angular/core';

const DEFAULT_TITLE = 'Portal Aukcyjny';

@Component({
  imports: [],
  selector: 'app-header',
  styles: ``,
  template: `
    <header class="mb-2 p-5 bg-warning">
      <!-- <h1 (mouseover)="myTitle = 'test'">{{ myTitle }} {{ 12 + 6 * 2 }}</h1> -->
      <h1 (click)="toggleTitle()">{{ myTitle }}</h1>
      <em [title]="myTooltip()">funkcja Kup Teraz, już działa ! {{ myTooltip() }}</em>
    </header>
  `,
})
export class HeaderComponent {
  myTitle = DEFAULT_TITLE;
  myTooltip: WritableSignal<string> = signal('to jest tooltip');

  constructor() {
    setTimeout(() => {
      console.warn(1, 'a', true, [], '!');
      console.log('Wartość sygnału to:', this.myTooltip());
      // this.myTooltip.set('TEST !');
      // jeśli zmiana z 'to jest tooltip' na znów: 'to jest tooltip' - to sygnał się nie odświeży!
      // jest lewniwy
      // udownić można z effect() - będzie później.

      // można udowodnić bez efect idąc z inną zmianą:
      // this.myTitle = 'change!';
      this.myTooltip.set('to jest tooltip');
      console.log('A teraz to', this.myTooltip());
    }, 3000);
  }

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
