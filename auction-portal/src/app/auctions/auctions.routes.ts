import { Routes } from '@angular/router';
import { AuctionsPageComponent } from './auctions-page.component';
import { PromotionsPageComponent } from './promotions-page.component';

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
    path: 'promo', component: PromotionsPageComponent 
  },
];
