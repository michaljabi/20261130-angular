import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { MainMenuComponent } from './main-menu/main-menu.component';
import { AlertComponent } from './shared/alert.component';
import { AlertType } from './shared/alert-type';

@Component({
  imports: [RouterOutlet, HeaderComponent, MainMenuComponent, AlertComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('auction-portal');

  alertType = signal<AlertType>('info');

  constructor() {
    // TODO: zapytać agenta LLM o rozwiązanie, jak użyć localStgrage w konstruktorze, jeśli mamy SSR (Server Side Rendering)
    // localStorage.getItem('hello');

    setTimeout(() => {
      this.alertType.set('secondary');
    }, 5000);
  }
}
