import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  imports: [JsonPipe],
  // selector: 'app-auctions-page',
  styles: ``,
  template: `
    <section>
      <h2>Lista naszych aukcji</h2>
      <div class="row">
        @for (a of [1, 2, 3, 3, 4, 5, 6]; track a) {
          <div class="col-12 col-sm-6 col-md-4 col-lg-3">
            [aukcja {{ a }}] {{ signleAuction() | json }}
          </div>
        }
      </div>
    </section>
  `,
})
export class AuctionsPageComponent {
  signleAuction = signal({
    id: '1',
    title: 'Części do aparatu',
    imgUrl: 'https://picsum.photos/id/36/600/600',
    description: 'Jakiś opis',
    price: 2000,
  });
}
