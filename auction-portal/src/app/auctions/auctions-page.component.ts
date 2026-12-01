import { DatePipe, /* LowerCasePipe, TitleCasePipe, UpperCasePipe */ } from '@angular/common';
import { Component, computed } from '@angular/core';
import type { AuctionItem } from './auction-item';
import { httpResource } from '@angular/common/http';
import { AlertComponent } from '../shared/alert.component';
import { AuctionCardComponent } from './auction-card/auction-card.component';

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
              <app-auction-card [auction]="auction" />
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
  dateToday = new Date();
  auctions = httpResource<AuctionItem[]>(() => 'http://localhost:3000/auctions');

  translatedError = computed(() => {
    const error = this.auctions.error();
    if (error) {
      // np. obsługa statusu błędu tutaj...
      // np. 404 -> nie znaleziono... etc.
      return 'Nie udało się załadować aukcji';
    }
    return 'Nieznany błąd....';
  });
}
