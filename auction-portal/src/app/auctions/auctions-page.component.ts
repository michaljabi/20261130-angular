import { JsonPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import type { AuctionItem } from './auction-item';
import { httpResource } from '@angular/common/http';
import { AlertComponent } from '../shared/alert.component';

@Component({
  imports: [JsonPipe, AlertComponent],
  // selector: 'app-auctions-page',
  styles: ``,
  template: `
    <section>
      <h2>Lista naszych aukcji</h2>
      @if (auctions.hasValue()) {
        <div class="row">
          @for (auction of auctions.value(); track auction) {
            <div class="col-12 col-sm-6 col-md-4 col-lg-3">
              {{ auction | json }}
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
