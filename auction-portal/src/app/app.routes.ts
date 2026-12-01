import { Routes } from '@angular/router';
import { HomePageComponent } from './common/home-page/home-page.component';
import { AuctionsPageComponent } from './auctions/auctions-page.component';
import { PromotionsPageComponent } from './auctions/promotions-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  // { path: '', redirectTo: '/auctions', pathMatch: 'full'},
  {
    path: 'auctions',
    component: AuctionsPageComponent,
    // TODO: Przykład child routing:
    // docelowo `advices`
    // children: [{ path: ':id', component: HeaderComponent }],
  },
  { path: 'promotions', component: PromotionsPageComponent },
];
