import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-alert',
  styles: ``,
  template: `
    <div class="alert alert-info" role="alert">
      {{ text() }}
    </div>
  `,
})
export class AlertComponent {
  text = input<string>('');
}
