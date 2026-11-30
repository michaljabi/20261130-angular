import { RenderMode, ServerRoute } from '@angular/ssr';

// Hybrid rendering: tryb renderowania wybieramy per ścieżka.
// Kolejność ma znaczenie – pierwsze dopasowanie wygrywa, '**' na końcu.
export const serverRoutes: ServerRoute[] = [
  // Dane z API – świeże przy każdym żądaniu (SSR), a nie zamrożone w czasie builda (SSG)
  { path: 'hydration', renderMode: RenderMode.Server },
  { path: 'server-side', renderMode: RenderMode.Server },
  { path: 'server-side-resource', renderMode: RenderMode.Server },
  { path: 'signal-http-resource', renderMode: RenderMode.Server },

  // localStorage przy starcie komponentu → serwer go nie ma → tylko przeglądarka (CSR)
  { path: 'signal-effect', renderMode: RenderMode.Client },

  // Reszta to statyczna treść → HTML generowany raz, w czasie `ng build` (SSG)
  { path: '**', renderMode: RenderMode.Prerender },
];
