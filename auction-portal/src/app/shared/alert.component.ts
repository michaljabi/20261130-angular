import { Component, input } from '@angular/core';
import type { AlertType } from './alert-type';

@Component({
  imports: [],
  selector: 'app-alert',
  styles: ``,
  template: `
    <div class="alert" [class]="'alert-' + type()" role="alert">
      {{ myMessage() }}
    </div>
  `,
})
export class AlertComponent {
  // myMessage = input<string>('', { alias: 'text' });
  myMessage = input.required<string>({ alias: 'text' });
  type = input<AlertType>('info');
}
