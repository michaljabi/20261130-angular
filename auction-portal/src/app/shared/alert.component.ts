import { Component, input } from '@angular/core';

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
  myMessage = input<string>('', { alias: 'text' });
  type = input<string>('info');
}
