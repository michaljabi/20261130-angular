import { Routes } from '@angular/router';
import { HomePageComponent } from './common/home-page/home-page.component';

// NIE MOŻEMY TAK, ponieważ to dostałoby się też do "main-" bundle - A NIE O TO CHODZI!
// to ma być osobny CHUNK .js -> dlatego poniżej dynamiczny import();


// import { AuctionsPageComponent } from './auctions/auctions-page.component';
// import { PromotionsPageComponent } from './auctions/promotions-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  // { path: '', redirectTo: '/auctions', pathMatch: 'full'},
  { 
    path: 'auctions', loadChildren: () => import('./auctions/auctions.routes').then(m => m.routes)
  }
];
