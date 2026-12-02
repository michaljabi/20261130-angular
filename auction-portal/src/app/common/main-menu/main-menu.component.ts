import { Component, signal, ViewEncapsulation } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

// Czemu nie ?:
// type MenuItem = {

// To może być type, ale `interface` może być TYLKO obiektowy.
interface MenuItem {
  link: string;
  title: string;
}

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-main-menu',
  styles: `
    .nav-link.active {
      color: orangered;
    }
    /*
    Jeśli ViewEncapsulation.None,
    ale to czysto "labolatoryjnie", bo globalne style chcemy mieć w pliku src/styles.css
    a.nav-link.active[data-link] {
      color: red;
    }
    */
  `,
  // encapsulation: ViewEncapsulation.None,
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
              <!-- tutaj przy ViewEncapsulation.None był  data-link ! -->
              <a class="nav-link" [routerLink]="i.link" routerLinkActive="active">{{ i.title }}</a>
            </li>
          }
        </ul>
      </div>
      <div class="text-light d-flex gap-2">
        <a class="btn btn-outline-primary" routerLink="/auctions/add"> Dodaj </a>
        <a class="btn btn-outline-secondary" routerLink="/auctions/cart"> Koszyk </a>
      </div>
    </nav>
  `,
})
export class MainMenuComponent {
  isMenuShown = signal(false);

  menuItems: MenuItem[] = [
    { link: '/auctions', title: 'Aukcje' },
    { link: '/auctions/promo', title: 'Promocje' },
    { link: '/advices', title: 'Podpowiadamy' },
  ];
}
