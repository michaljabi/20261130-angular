import { Component } from '@angular/core';
import { AlertComponent } from '../../shared/alert.component';

@Component({
  imports: [AlertComponent],
  // selector: 'app-home-page',
  styles: ``,
  template: `<app-alert text="Witaj na naszej stronie" />`,
})
export class HomePageComponent {}
