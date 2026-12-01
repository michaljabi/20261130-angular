import { Component, computed, effect, input } from '@angular/core';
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
  alertClass = computed(() => 'alert-' + this.type());

  // reagowanie na zmianę sygnału:
  // efekt uboczny
  // nie interesuje mnie obliczenie `nowego stanu` - tylko odczytanie `type()` i wywołanie efektu ubocznego
  effectTest = effect(() => {
    console.log('Sygnał alertClass = ', this.alertClass(), ', właśnie się zmienił !');
    // jeśli type było by wirtable to:
    // this.type.set('alert')
    // spowoduje nieszkończoną pętle wywołań ? (TODO: do sprawdzenia.)
  });
}
