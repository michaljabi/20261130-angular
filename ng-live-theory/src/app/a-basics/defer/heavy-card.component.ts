import { Component, input } from '@angular/core';

// "Ciężki" komponent – osobny plik = osobny chunk JS, pobierany dopiero gdy @defer go potrzebuje.
// DevTools → Network: chunk-*.js pobiera się przy pierwszym triggerze (kolejne bloki używają już pobranego).
@Component({
  selector: 'app-heavy-card',
  template: `
    <div class="notification is-success is-light">
      ✅ <strong>{{ label() }}</strong> – załadowano o <code>{{ loadedAt }}</code>
    </div>
  `,
})
export class HeavyCardComponent {
  readonly label = input.required<string>();
  protected readonly loadedAt = new Date().toLocaleTimeString('pl-PL');
}
