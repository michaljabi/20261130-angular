import { DatePipe /* LowerCasePipe, TitleCasePipe, UpperCasePipe */ } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import type { AuctionItem } from './auction-item';
import { httpResource } from '@angular/common/http';
import { AlertComponent } from '../shared/alert.component';
import { AuctionCardComponent } from './auction-card/auction-card.component';
import { AuctionsResourceService } from './auctions-resource.service';
import { CartService } from './cart/cart.service';

@Component({
  imports: [
    AlertComponent,
    AuctionCardComponent,
    DatePipe,
    // UpperCasePipe,
    // LowerCasePipe,
    // TitleCasePipe,
  ],
  // selector: 'app-auctions-page',
  styles: ``,
  template: `
    <section>
      <!-- <h2>Lista naszych aukcji ({{ 'jakiś tekst' | uppercase | lowercase | titlecase }})</h2> -->
      <h2>Lista naszych aukcji ({{ dateToday | date: 'y-mm-dd' }})</h2>
      @if (auctions.hasValue()) {
        <div class="row">
          @for (auction of auctions.value(); track auction) {
            <div class="col-12 col-sm-6 col-md-4 col-lg-3">
              <app-auction-card [auction]="auction" (addToCart)="simulateAddToCart($event)" />
            </div>
          }
        </div>
      } @else if (auctions.error()) {
        <app-alert [text]="translatedError()" type="danger" />
      } @else if (auctions.isLoading()) {
        <app-alert text="Ładuję aukcje..." />
      }
    </section>
  `,
})
export class AuctionsPageComponent {
  private readonly auctionsResource = inject(AuctionsResourceService);

  private readonly cartService = inject(CartService);

  auctions = this.auctionsResource.getAll();
  dateToday = new Date();

  translatedError = computed(() => {
    const error = this.auctions.error();
    if (error) {
      // np. obsługa statusu błędu tutaj...
      // np. 404 -> nie znaleziono... etc.
      return 'Nie udało się załadować aukcji';
    }
    return 'Nieznany błąd....';
  });


  simulateAddToCart(auction: AuctionItem) {
    this.cartService.add(auction);
  }

}
