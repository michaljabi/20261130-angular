import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './common/header/header.component';
import { MainMenuComponent } from './common/main-menu/main-menu.component';
import { AlertType } from './shared/alert-type';

@Component({
  imports: [RouterOutlet, HeaderComponent, MainMenuComponent],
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
