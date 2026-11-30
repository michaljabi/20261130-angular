import { Component, signal } from '@angular/core';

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
          <li class="nav-item">
            <a class="nav-link" href="/auctions">Aukcje</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="/promotions">Promocje</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="/advices">Podpowiadamy</a>
          </li>
        </ul>
      </div>
    </nav>
  `,
})
export class MainMenuComponent {
  isMenuShown = signal(false);
}
