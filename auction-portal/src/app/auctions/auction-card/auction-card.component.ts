import { Component, input, output } from '@angular/core';
import { AuctionItem } from '../auction-item';
import { CurrencyPipe } from '@angular/common';

// DUMB component
// nie wiem kto odbiera $event
// nie wiem kto mi przekazuje input

// jestem "reużywalny" + "łatwo testowalny"
@Component({
  imports: [CurrencyPipe],
  selector: 'app-auction-card',
  styles: ``,
  template: `
    <div class="card">
      @let a = auction();
      <div class="card-header" (click)="headerClicked($event)">{{ a.title }}</div>
      <img class="card-img" [src]="a.imgUrl" [alt]="a.title" />
      <div class="card-body">
        <p class="card-text">{{ a.description }}</p>
        <div class="d-flex justify-content-between align-content-center">
          <strong> {{ a.price | currency: 'USD' }}</strong>
          <button class="btn btn-primary" (click)="addToCart.emit(a)">[ + ]</button>
        </div>
      </div>
    </div>
  `,
})
export class AuctionCardComponent {
  auction = input.required<AuctionItem>();

  addToCart = output<AuctionItem>();

  headerClicked(event: PointerEvent) {
    console.log('Header clicked', event)
  }
}
