import { Component } from '@angular/core';
import { SharedModule } from '../shared/shared.module';

@Component({
  imports: [SharedModule],
  selector: 'app-template-local-references',
  template: `
    <app-source-file path="app/c-template-refs/template-local-references.component.ts" />
    <h2 class="is-3">Ref na widoku</h2>
    <div>
      <label>
        Test:
        <input class="input" #testInput />
        <!--
            po takim zapisie z hash: # mamy dostęp do lokalnej referencji natywnego elementu DOM.
            co za tym idzie - posiadamy wszystkie natywne metody takie jak testInput.value
            albo
            testInput.focus();
            -->
      </label>
      <button class="button mt-2" (click)="testInput.focus()">Ustaw focus na input</button>
    </div>
  `,
})
export class TemplateLocalReferencesComponent {}
