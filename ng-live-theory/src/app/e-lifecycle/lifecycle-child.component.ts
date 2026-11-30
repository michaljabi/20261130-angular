import { Component, OnDestroy, OnInit, afterNextRender, inject, input } from '@angular/core';
import { LifecycleLog } from './lifecycle-log';
import { SharedModule } from '../shared/shared.module';

@Component({
  selector: 'app-lifecycle-child',
  imports: [SharedModule],
  template: `
    <div class="notification is-primary is-light">
      <fa-icon icon="child" /> Komponent dziecko. Sekretny kod: <code>{{ secret() }}</code>
    </div>
  `,
})
export class LifecycleChildComponent implements OnInit, OnDestroy {
  readonly secret = input('');
  private readonly log = inject(LifecycleLog);

  // 1. Tworzenie obiektu: inject(), sygnały, effect(). Inputy NIE są jeszcze ustawione.
  constructor() {
    this.log.add('constructor', `secret() = "${this.secret()}" – input jeszcze pusty`);

    // 3. Po pierwszym renderze, tylko w przeglądarce – miejsce na pracę z DOM.
    afterNextRender(() => {
      this.log.add('afterNextRender', 'DOM gotowy – można mierzyć, ustawiać focus');
    });
  }

  // 2. Inputy już są – jednorazowa inicjalizacja, która ich potrzebuje.
  ngOnInit(): void {
    this.log.add('ngOnInit', `secret() = "${this.secret()}" – input już jest`);
  }

  // 4. Komponent znika z widoku – sprzątanie (timery, subskrypcje).
  ngOnDestroy(): void {
    this.log.add('ngOnDestroy', 'sprzątanie przed usunięciem');
  }
}
