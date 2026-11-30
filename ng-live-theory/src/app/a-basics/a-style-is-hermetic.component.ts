import { Component } from '@angular/core';
import { SharedModule } from '../shared/shared.module';

@Component({
  imports: [SharedModule],
  selector: 'app-a-style-is-hermetic',
  template: `
    <app-source-file path="app/a-basics/a-style-is-hermetic.component.ts" />
    <h2 class="is-3">Hermetyczność stylu</h2>
    <div>
      <h1>Style w tym</h1>
      <h2>komponencie</h2>
      <h3>Nie obowiązują w innych</h3>
    </div>
  `,
  styles: [
    `
      div h1 {
        background-color: chocolate;
        color: white;
        padding-left: 20px;
      }
      div h2 {
        background-color: cornflowerblue;
        font-family: Consolas, monospace;
        font-size: small;
        text-align: center;
        color: white;
        padding: 2rem;
      }
      div h3 {
        text-align: right;
      }
    `,
  ],
})
export class AStyleIsHermeticComponent {}
