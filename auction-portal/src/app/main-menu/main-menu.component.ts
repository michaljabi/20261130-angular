import { Component, signal } from '@angular/core';


// Czemu nie ?:
// type MenuItem = {

// To może być type, ale `interface` może być TYLKO obiektowy.
interface MenuItem {
  link: string;
  title: string;
}

@Component({
  imports: [],
  selector: 'app-main-menu',
  styles: ``,
  template: `
    <nav class="navbar navbar-expand-lg navbar-light bg-light px-3 mb-3">
      <!-- <button (click)="isMenuShown = !isMenuShown" class="navbar-toggler" type="button"> -->
      <!-- <button (click)="isMenuShown.set(!isMenuShown())" class="navbar-toggler" type="button"> -->
      <button (click)="isMenuShown.update((value) => !value)" class="navbar-toggler" type="button">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" [class.show]="isMenuShown()">
        <ul class="navbar-nav">
          @for (i of menuItems; track i.link) {
            <li class="nav-item">
              <a class="nav-link" [href]="i.link">{{i.title}}</a>
            </li>
          }
        </ul>
      </div>
    </nav>
  `,
})
export class MainMenuComponent {
  isMenuShown = signal(false);

  menuItems: MenuItem[] = [
    { link: '/auctions', title: 'Aukcje' },
    { link: '/promotions', title: 'Promocje' },
    { link: '/advices', title: 'Podpowiadamy' },
  ];
}
