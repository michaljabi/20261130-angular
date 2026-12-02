import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [],
  // Wyjaśnienie: nie stosuje selektora CELOWO -> bo chce pokazać że ten komponent ma być sterowany przez router table.
  // selector: 'app-promotions-page',
  styles: ``,
  template: `
    <div>
      {{ activatedRoute.snapshot.toString() }}
    </div>
    <button class="btn btn-primary" (click)="router.navigate([''])">Go home</button>

    <button class="btn btn-primary" (click)="router2.navigate([''])">Go home (klasyczne DI)</button>
  `,
})
export class PromotionsPageComponent {
  activatedRoute = inject(ActivatedRoute);
  protected readonly router = inject(Router);

  // klasyczne DI działa od zawsze w Angular:
  constructor(public readonly router2: Router) {
    // tego nie trzeba bo użyte `protected` - modyfikator
    // this.router2 = router2
  }
  // UNIKAJ w nowym kodzie, zamiast tego stosuj:
  // inject(Router);
  // to nowoczesna składnia!
}
