import { Component, OnInit, signal } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { SharedModule } from '../shared/shared.module';

interface Fruit {
  amount: number;
  name: string;
}

@Component({
  selector: 'app-for-of-loop',
  template: `
    <app-source-file path="app/a-basics/for-of-loop.component.ts" />
    <h2 class="is-3">Pętla For-Of w template</h2>
    <div>
      @for (letter of ['a', 'b', 'c', 'd']; track letter) {
        <div>{{ letter }} !</div>
      }
    </div>
    <ul>
      @for (fruit of fruits; track fruit.name) {
        <li>{{ fruit.amount }} - {{ fruit.name }}</li>
      }
    </ul>

    <div class="panel is-info">
      <p class="panel-heading ">Kosz z owocami...</p>
      @for (fruit of fruits; track fruit.name) {
        <div class="panel-block">{{ fruit.amount }} - {{ fruit.name }}</div>
      }
    </div>

    <div class="panel is-warning">
      <p class="panel-heading ">Kosz z owocami zmieniający się w czasie (stan danych)</p>
      @for (fruit of stateFruits(); track fruit.name) {
        <div class="panel-block">{{ fruit.amount }} - {{ fruit.name | titlecase }}</div>
      }
    </div>
  `,
  imports: [TitleCasePipe, SharedModule],
})
export class ForOfLoopComponent implements OnInit {
  // Zwróć uwagę, że korzystamy z modelu danych,
  // Interface (typ danych) jest zdefiniowany powyżej
  fruits: Fruit[] = [
    { amount: 2, name: 'bananas' },
    { amount: 1, name: 'apple' },
    { amount: 10, name: 'cherries' },
  ];

  protected readonly stateFruits = signal<Fruit[]>(this.fruits);

  ngOnInit(): void {
    setTimeout(() => {
      this.stateFruits.update((fruits) => [
        ...fruits,
        { amount: 5, name: 'kiwi' },
        { amount: 3, name: 'mangoes' },
      ]);
    }, 2000);
  }
}
