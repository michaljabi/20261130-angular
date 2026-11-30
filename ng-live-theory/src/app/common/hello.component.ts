import { Component } from '@angular/core';
import { SharedModule } from '../shared/shared.module';

@Component({
  selector: 'app-hello',
  imports: [SharedModule],
  template: `
    <h2>Start</h2>
    <app-source-file path="app/hello.component.ts" />
    <section class="message is-info">
      <div class="message-body">
        Wybierz interesujący Cię temat z menu po lewej. Zauważ tytuł
        <code>h3</code> w każdym komponencie, sygnalizuje jaki to komponent np. tutaj jesteś w
        <code>hello</code>
      </div>
    </section>
    <div class="notification">
      Po wybraniu linka z lewej, tutaj zostanie osadzony odpowiadający tej ścieżce - komponent.
      Szczegóły znajdziesz w plikach:
      <code>app-routing.module.ts</code> oraz <code>app.component.ts</code>
    </div>
  `,
})
export class HelloComponent {}
