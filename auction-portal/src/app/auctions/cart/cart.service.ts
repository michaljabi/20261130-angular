import { Service, signal, WritableSignal } from '@angular/core';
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

  add(auction: AuctionItem) {
    console.log(auction)
  }
}
