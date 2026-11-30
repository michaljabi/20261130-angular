import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ChildToParentComponent } from './child-to-parent.component';
import { SharedModule } from '../shared/shared.module';

@Component({
  selector: 'app-parent-to-child',
  imports: [ChildToParentComponent, SharedModule, RouterLink],
  template: `
    <app-source-file role="rodzic" path="app/b-component-relations/parent-to-child.component.ts" />
    <h2 class="is-3">Relacja parent - child</h2>

    <div class="content">
      <p>
        Komponent <strong>rodzic</strong> (parent) używa w swoim template innego komponentu –
        <strong>dziecka</strong> (child). Komunikacja idzie dwoma kanałami:
      </p>
      <ul>
        <li>
          <strong>w dół</strong> (rodzic → dziecko): dane przez <code>input()</code>, w template
          rodzica <code>[fruits]="fruitList"</code>,
        </li>
        <li>
          <strong>w górę</strong> (dziecko → rodzic): zdarzenia przez <code>output()</code> i
          <code>.emit()</code>, w template rodzica
          <code>(fruitClicked)="handleFruitClicked($event)"</code>.
        </li>
      </ul>
      <p>
        Dziecko nie wie, kto jest jego rodzicem – dostaje dane i tylko informuje „coś się stało”.
        Decyzję, co z tym zrobić, podejmuje rodzic.
      </p>
      <pre>{{ snippet }}</pre>
    </div>

    <div class="box">
      <app-source-file
        role="dziecko"
        path="app/b-component-relations/child-to-parent.component.ts"
      />
      <h5>Lista owoców z rodzica – wysłana do <code>app-child-to-parent</code></h5>
      <!-- Zobacz, przesyłamy do komponentu [] listę fruitList -->
      <!-- Jednocześnie podając callback na jego event "fruitClicked" -->
      <app-child-to-parent [fruits]="fruitList" (fruitClicked)="handleFruitClicked($event)" />
    </div>

    @if (choice) {
      <div class="notification mt-4">
        Rodzic odebrał event – kliknięto na
        <span class="has-background-info p-2 has-text-dark has-radius-rounded">
          {{ choice }}
        </span>
      </div>
    }

    <div class="message is-info mt-4">
      <div class="message-body">
        Dziecko ma zmieniać wartość od rodzica (licznik, przełącznik)? Zamiast pary
        <code>input()</code> + <code>output()</code> użyj <code>model()</code> – zobacz
        <a routerLink="/two-way-binding">Two-way binding (<em>model</em>)</a>.
      </div>
    </div>
  `,
  styles: [],
})
export class ParentToChildComponent {
  fruitList = ['apple', 'banana', 'mango'];
  choice = '';

  protected readonly snippet = `// dziecko: child-to-parent.component.ts
fruits = input<string[]>([]);
fruitClicked = output<string>();
this.fruitClicked.emit(fruitName);

// rodzic: parent-to-child.component.ts
<app-child-to-parent [fruits]="fruitList" (fruitClicked)="handleFruitClicked($event)" />`;

  handleFruitClicked(fruit: string) {
    this.choice = fruit;
  }
}
