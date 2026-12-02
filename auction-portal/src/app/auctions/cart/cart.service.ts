import { computed, Service, signal, WritableSignal } from '@angular/core';
import { AuctionItem } from '../auction-item';
import { CartItem } from './cart-item';


// Statefull service:
// Trzymam globalny stan koszyka
// + jestem SINGLE SOURCE OF TROUTH koszyka!
@Service()
export class CartService {
  // service cart:

  // klasycznie:
  //items: CartItem[] = [];

  // Anuglarowo:
  #items: WritableSignal<CartItem[]> = signal<CartItem[]>([]);

  // Publiczne wszystkie elementy w koszyku
  allItems = this.#items.asReadonly()

  // Policzenie wszystkich elementów w koszyku (items count)
  count = computed(() => this.#items().reduce((sum: number, item: CartItem) => sum + item.quantity,0))

  

  add(auction: AuctionItem) {
    console.log(auction)

    // Pamiętaj o nowej referencji
    // this.#items.set([...[]])
  }
}
