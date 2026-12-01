import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-alert',
  styles: ``,
  template: `
    <div class="alert alert-info" role="alert">
      {{ myMessage() }}
    </div>
  `,
})
export class AlertComponent {
  myMessage = input<string>('', { alias: 'text' } );
}
