import { Routes } from '@angular/router';
import { AuctionsPageComponent } from './auctions-page.component';
import { PromotionsPageComponent } from './promotions-page.component';
import { AddAuctionPageComponent } from './add-auction-page/add-auction-page.component';
import { CartPageComponent } from './cart/cart-page.component';

// jesteśmy tutaj osadzeni na /auctions
export const routes: Routes = [
  {
    // /auctions
    path: '',
    component: AuctionsPageComponent,
    // TODO: Przykład child routing:
    // docelowo `advices`
    // children: [{ path: ':id', component: HeaderComponent }],
  },
  {
    // /auctions/promo
    path: 'promo',
    component: PromotionsPageComponent,
  },
  {
    path: 'add',
    component: AddAuctionPageComponent,
  },
  {
    path: 'cart',
    component: CartPageComponent,
  },
];
