import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuComponent } from './common/menu.component';
import { SharedModule } from './shared/shared.module';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MenuComponent, SharedModule],
  template: `
    <main class="container mb-5">
      <header class="hero is-info">
        <div class="hero-body">
          <h1 class="title">Angular Live Theory</h1>
          <h4 class="subtitle">sprawdź jak działa {{ title }}!...</h4>
        </div>
      </header>
      <section class="columns mt-5">
        <app-menu />
        <div class="column is-9 content">
          <router-outlet />
          <app-doc-links />
        </div>
      </section>
    </main>
  `,
})
export class AppComponent {
  protected readonly title = 'Angular';
}
