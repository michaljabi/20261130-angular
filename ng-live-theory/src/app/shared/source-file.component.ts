import { Component, input } from '@angular/core';

@Component({
  selector: 'app-source-file',
  template: `
    <div class="tags has-addons is-right mb-4">
      @if (role()) {
        <span class="tag is-warning">{{ role() }}</span>
      }
      <span class="tag is-dark">plik</span>
      <span class="tag is-info is-light is-family-monospace">{{ path() }}</span>
    </div>
  `,
})
export class SourceFileComponent {
  readonly path = input.required<string>();
  /** Opcjonalna rola pliku, np. "rodzic" / "dziecko". */
  readonly role = input<string>();
}
