import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import type { AuctionItem } from './auction-item';

@Component({
  imports: [JsonPipe],
  // selector: 'app-auctions-page',
  styles: ``,
  template: `
    <section>
      <h2>Lista naszych aukcji</h2>
      <div class="row">
        @for (auction of auctions(); track auction) {
          <div class="col-12 col-sm-6 col-md-4 col-lg-3">
            {{ auction | json }}
          </div>
        }
      </div>
    </section>
  `,
})
export class AuctionsPageComponent {
  auctions = signal<AuctionItem[]>([
    {
      id: '3',
      title: 'Smartfon',
      imgUrl: 'https://picsum.photos/id/160/600/600',
      price: 800,
    },
    {
      id: '4',
      title: 'Samochoód',
      imgUrl: 'https://picsum.photos/id/183/600/600',
      description: 'Zabytkowy ogórek',
      price: 1200,
    },
    {
      title: 'Smartfon 2',
      imgUrl: 'https://picsum.photos/id/231/600/600',
      price: 3800,
      id: 'B0KYHpsopyk',
    },
  ]);
}
