import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // withFetch – na serwerze (Node) HttpClient używa fetch zamiast XHR
    provideHttpClient(withFetch()),
    // hydracja: przeglądarka "przejmuje" HTML z serwera zamiast budować go od zera
    // withEventReplay – kliknięcia sprzed hydracji nie giną, są odtwarzane po niej
    provideClientHydration(withEventReplay()),
  ],
};
