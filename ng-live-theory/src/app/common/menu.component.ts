import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuLink {
  link: string;
  label: string;
  html?: string;
}

interface MenuSection {
  part: string;
  title: string;
  items: MenuLink[];
}

@Component({
  selector: 'app-menu',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="menu column">
      @for (section of sections; track section.part) {
        <p class="menu-label">
          {{ section.part }} - <strong>{{ section.title }}</strong>
        </p>
        <ul class="menu-list">
          @for (item of section.items; track item.link) {
            <li>
              @if (item.html) {
                <a
                  [routerLink]="item.link"
                  routerLinkActive="is-active"
                  [innerHTML]="item.html"
                ></a>
              } @else {
                <a [routerLink]="item.link" routerLinkActive="is-active"> {{ item.label }} </a>
              }
            </li>
          }
        </ul>
      }
    </nav>
  `,
})
export class MenuComponent {
  readonly sections: MenuSection[] = [
    {
      part: 'Część 0',
      title: 'Rozgrzewka',
      items: [
        { link: '/npm-basics', label: 'Używanie NPM' },
        { link: '/cli-commands', label: 'Komendy CLI' },
        { link: '/all-in-one', label: 'Wszystko w jednym' },
      ],
    },
    {
      part: 'Część A',
      title: 'Podstawy',
      items: [
        { link: '/sample', label: 'Przykład wygenerowanego komponentu' },
        { link: '/data-binding', label: 'Bindowanie danych' },
        { link: '/hermetic-style', label: 'Hermetyczność stylu' },
        { link: '/basic-directives', label: 'Dyrektywy w template' },
        {
          link: '/defer',
          label: '@defer – leniwe ładowanie',
          html: '<em>&#64;defer</em> – leniwe ładowanie',
        },
        { link: '/for-of-loop', label: 'Pętla For-Of w template' },
        { link: '/methods', label: 'Metody' },
      ],
    },
    {
      part: 'Część B',
      title: 'Komunikacja',
      items: [
        { link: '/parent-child', label: 'Relacja parent - child' },
        {
          link: '/two-way-binding',
          label: 'Two-way binding (model)',
          html: 'Two-way binding (<em>model</em>)',
        },
        { link: '/long-distance', label: 'Daleka odległość...' },
        { link: '/server-side', label: 'Dane z serwera API' },
        { link: '/server-side-resource', label: 'Dane z serwera API (httpResource)' },
      ],
    },
    {
      part: 'Część C',
      title: 'Pipes i refs',
      items: [
        { link: '/pipes', label: 'Pipes na template' },
        { link: '/template-ref', label: 'Ref na widoku' },
        { link: '/template-ref-in-logic', label: 'Ref w logice komponentu' },
      ],
    },
    {
      part: 'Część D',
      title: 'Formularze',
      items: [
        { link: '/signal-forms', label: '🆕 Signal driven forms' },
        { link: '/forms', label: 'Template driven forms' },
        { link: '/reactive-forms', label: 'Reactive driven forms' },
      ],
    },
    {
      part: 'Część E',
      title: 'Cykl życia',
      items: [
        { link: '/lifecycle', label: 'Cykl życia komponentu' },
        { link: '/lifecycle-modern', label: 'Lifecycle po nowemu' },
      ],
    },
    {
      part: 'Część F',
      title: 'Wsparcie LLM',
      items: [
        { link: '/llm-intro', label: 'LLM i Angular – start' },
        { link: '/llm-context', label: 'Kontekst projektu dla LLM' },
        { link: '/llm-tests', label: 'Generowanie testów z AI' },
        { link: '/llm-good-practices', label: 'Dobre praktyki pracy z AI' },
        { link: '/to-test', label: 'Komponent poddany testom (podgląd)' },
      ],
    },
    {
      part: 'Część G',
      title: 'Sygnały',
      items: [
        {
          link: '/signals-basics',
          label: 'signals zamiast zone.js',
          html: '<em>signals</em> zamiast <em>zone.js</em>',
        },
        { link: '/signal-computed', label: 'Stan wyliczany' },
        {
          link: '/signal-linked',
          label: 'Stan powiązany (linkedSignal)',
          html: 'Stan powiązany (<em>linkedSignal</em>)',
        },
        { link: '/signal-effect', label: 'Efekty uboczne' },
        {
          link: '/signal-http-resource',
          label: 'Dane z API (httpResource)',
          html: 'Dane z API (<em>httpResource</em>)',
        },
        { link: '/signal-store', label: 'Signal store' },
        {
          link: '/signal-rxjs-interop',
          label: 'RxJS ↔ signals (toSignal / toObservable)',
          html: 'RxJS ↔ signals (<em>toSignal</em> / <em>toObservable</em>)',
        },
      ],
    },
    {
      part: 'Część H',
      title: 'Renderowanie (SSR / SSG / CSR)',
      items: [
        { link: '/rendering-modes', label: 'Tryby renderowania – przegląd' },
        { link: '/browser-only', label: 'Kod tylko w przeglądarce' },
        { link: '/hydration', label: 'Hydracja' },
      ],
    },
  ];
}
