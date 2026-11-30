import { Component, ElementRef, viewChild } from '@angular/core';
import { SharedModule } from '../shared/shared.module';

@Component({
  imports: [SharedModule],
  selector: 'app-template-local-refs-with-logic',
  template: `
    <app-source-file path="app/c-template-refs/template-local-refs-with-logic.component.ts" />
    <h2 class="is-3">Ref w logice komponentu</h2>
    <div>
      <label>
        Test:
        <input class="input" #testInput />
        <!-- Tutaj robimy to samo co w app-template-local-references z tym że po stronie logiki do widoku -->
      </label>
      <button class="button mt-2" (click)="handleButtonClick()">Ustaw focus na input</button>
    </div>
  `,
})
export class TemplateLocalRefsWithLogicComponent {
  // Aby odczytać referencję do natywnego elementu z widoku, potrzebujemy sygnał:
  // Jako locator w viewChild wpisujemy nazwę ref z #
  // .required - element jest zawsze w widoku (nie w @if/@defer), więc typ to Signal<ElementRef<...>> bez undefined
  // Gdyby element był warunkowy -> viewChild<ElementRef<HTMLInputElement>>('testInput') i obsługa undefined (?.)
  protected readonly testInputRef = viewChild.required<ElementRef<HTMLInputElement>>('testInput');

  protected handleButtonClick(): void {
    // Dostęp do natywnego elementu jest po przez odniesienie:
    this.testInputRef().nativeElement.focus();
  }
}
