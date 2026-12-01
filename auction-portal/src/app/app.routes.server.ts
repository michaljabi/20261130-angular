import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    // To jest właśnie CSR (Client Side Redering)
    // Widok jest w całości "renderowany" po stronie klienta (przeglądarki - za pomocą JS -> HTML + CSS)
    // klasyczny SPA (Single Page Application)
    // przykład: wszystko za login wallem - co nie potrzebuje SEO, etc.
    path: 'auctions/promo',
    renderMode: RenderMode.Client,
  },
  {
    path: '**',
    // Prerender to tak naprawdę SSG (Static Site Generation)
    // Dobry jeśli treść strony rzadko się zmienia i nie zależy od aktualnego "stanu danych" na serwerze
    // przykład strona /about-me /info /refund-policy
    // SSG = muszę przebudować projekt żeby strona była aktualna
    renderMode: RenderMode.Prerender,
    // vs:
    // SSR = Server Side Rednering
    // Za każdym requestem komponent strony jest zaincjowany za aktualnymi danymi z serwea
    // przykład: strona /blog, /aukcje 
    // renderMode: RenderMode.Server, (Faktyczna hydracja)
  },

];
