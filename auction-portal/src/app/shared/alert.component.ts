import { Component, computed, input } from '@angular/core';
import type { AlertType } from './alert-type';


// outer scope:
// function type() {}
@Component({
  imports: [],
  selector: 'app-alert',
  styles: ``,
  template: `
    <div class="alert" [class]="alertClass()" role="alert">
      {{ myMessage() }}
    </div>
  `,
})
export class AlertComponent {
  // myMessage = input<string>('', { alias: 'text' });
  myMessage = input.required<string>({ alias: 'text' });
  type = input<AlertType>('info');

  // stan wyliczany na podstawie `type()`
  alertClass = computed(() => 'alert-' + this.type())
}
