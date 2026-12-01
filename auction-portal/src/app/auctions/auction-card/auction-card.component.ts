import { Component, input } from '@angular/core';
import { AuctionItem } from '../auction-item';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-auction-card',
  styles: ``,
  template: `
    <div class="card">
      @let a = auction();
      <div class="card-header">{{ a.title }}</div>
      <img class="card-img" [src]="a.imgUrl" [alt]="a.title" />
      <div class="card-body">
        <p class="card-text">{{ a.description }}</p>
        <div class="d-flex justify-content-between align-content-center">
          <strong> {{ a.price | currency: 'USD' }}</strong>
          <button class="btn btn-primary">[ + ]</button>
        </div>
      </div>
    </div>
  `,
})
export class AuctionCardComponent {
  auction = input.required<AuctionItem>();
}
