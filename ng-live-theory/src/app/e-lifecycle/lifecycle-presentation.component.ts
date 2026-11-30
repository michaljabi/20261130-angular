import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IconDefinition,
  faBroom,
  faHammer,
  faPaintbrush,
  faPlay,
} from '@fortawesome/free-solid-svg-icons';
import { LifecycleChildComponent } from './lifecycle-child.component';
import { LifecycleLog } from './lifecycle-log';
import { SharedModule } from '../shared/shared.module';

interface HookRow {
  hook: string;
  when: string;
  use: string;
  everyday: boolean;
}

@Component({
  selector: 'app-lifecycle-presentation',
  imports: [LifecycleChildComponent, SharedModule, RouterLink],
  // Własna instancja dziennika dla tej strony – dziecko dostanie tę samą (DI z rodzica)
  providers: [LifecycleLog],
  template: `
    <app-source-file role="rodzic" path="app/e-lifecycle/lifecycle-presentation.component.ts" />
    <h2 class="is-3">Cykl życia komponentu</h2>

    <div class="content">
      <p>
        Komponent <strong>powstaje</strong>, <strong>renderuje się</strong> i
        <strong>znika</strong>. W tych momentach Angular woła metody (<em>hooki</em>). W nowoczesnym
        Angularze (signals, OnPush, zoneless) na co dzień wystarczą <strong>cztery</strong>.
      </p>
    </div>

    <div class="columns">
      <div class="column is-5">
        <div class="box">
          <label class="label">
            <fa-icon icon="key" /> Sekretny kod (input dziecka)
            <input class="input" #code [value]="secret()" (input)="secret.set(code.value)" />
          </label>
          <div class="buttons">
            <button class="button is-success" (click)="visible.set(true)" [disabled]="visible()">
              <span class="icon"><fa-icon icon="eye" /></span>
              <span>Pokaż dziecko</span>
            </button>
            <button class="button is-danger" (click)="visible.set(false)" [disabled]="!visible()">
              <span class="icon"><fa-icon icon="eye-slash" /></span>
              <span>Ukryj dziecko</span>
            </button>
          </div>

          <app-source-file role="dziecko" path="app/e-lifecycle/lifecycle-child.component.ts" />
          @if (visible()) {
            <app-lifecycle-child [secret]="secret()" />
          } @else {
            <p class="has-text-grey">Brak dziecka w widoku.</p>
          }
        </div>
      </div>

      <div class="column is-7">
        <div class="box">
          <div class="is-flex is-justify-content-space-between is-align-items-center mb-3">
            <strong><fa-icon icon="list-ul" /> Dziennik zdarzeń</strong>
            <button class="button is-small" (click)="log.clear()">
              <span class="icon"><fa-icon icon="eraser" /></span>
              <span>Wyczyść</span>
            </button>
          </div>
          @for (e of log.entries(); track e.id) {
            @let style = hookStyle[e.hook];
            <div class="is-flex is-align-items-center mb-2">
              <span class="tag is-rounded mr-2">{{ e.id }}</span>
              <span class="tag mr-2 is-family-monospace" [class]="style.color">
                <fa-icon class="mr-1" [icon]="style.icon" /> {{ e.hook }}
              </span>
              <small>{{ e.note }}</small>
            </div>
          } @empty {
            <p class="has-text-grey">Pokaż / ukryj dziecko, aby zobaczyć zdarzenia.</p>
          }
        </div>
      </div>
    </div>

    <div class="message is-info">
      <div class="message-body">
        <strong>Zauważ:</strong> pisanie w polu zmienia input, ale <strong>żaden hook</strong> się
        nie wywołuje – widok odświeża się sam, bo <code>secret</code> to sygnał. Jak reagować na
        zmianę inputu? → <a routerLink="/lifecycle-modern">Lifecycle po nowemu</a>.
      </div>
    </div>

    <div class="box content">
      <h4 class="title is-5">Kolejność wszystkich hooków</h4>
      <table class="table is-fullwidth is-striped is-narrow">
        <thead>
          <tr>
            <th></th>
            <th>Hook</th>
            <th>Kiedy</th>
            <th>Do czego</th>
          </tr>
        </thead>
        <tbody>
          @for (r of hooks; track r.hook) {
            <tr>
              <td>
                @if (r.everyday) {
                  <fa-icon icon="star" class="has-text-warning" />
                } @else {
                  <fa-icon icon="circle-info" class="has-text-grey" />
                }
              </td>
              <td>
                <code>{{ r.hook }}</code>
              </td>
              <td>{{ r.when }}</td>
              <td>{{ r.use }}</td>
            </tr>
          }
        </tbody>
      </table>
      <p class="help">
        <fa-icon icon="star" class="has-text-warning" /> na co dzień ·
        <fa-icon icon="circle-info" class="has-text-grey" /> rzadko – hooki <code>*Checked</code> i
        <code>ngDoCheck</code> wołane są przy każdym sprawdzeniu widoku, więc łatwo nimi spowolnić
        aplikację.
      </p>
    </div>
  `,
})
export class LifecyclePresentationComponent {
  protected readonly log = inject(LifecycleLog);
  protected readonly visible = signal(true);
  protected readonly secret = signal('s3cr3t');

  // Ikona i kolor dla każdego hooka w dzienniku
  protected readonly hookStyle: Record<string, { icon: IconDefinition; color: string }> = {
    constructor: { icon: faHammer, color: 'is-light' }, // budowa obiektu
    ngOnInit: { icon: faPlay, color: 'is-info' }, // start
    afterNextRender: { icon: faPaintbrush, color: 'is-success' }, // wyrenderowany
    ngOnDestroy: { icon: faBroom, color: 'is-danger' }, // sprzątanie
  };

  protected readonly hooks: HookRow[] = [
    {
      everyday: true,
      hook: 'constructor',
      when: 'tworzenie obiektu',
      use: 'inject(), signal, computed, effect',
    },
    {
      everyday: false,
      hook: 'ngOnChanges',
      when: 'zmiana inputu (też przed ngOnInit)',
      use: 'dziś: computed() / effect() na input()',
    },
    {
      everyday: true,
      hook: 'ngOnInit',
      when: 'raz, inputy już ustawione',
      use: 'inicjalizacja zależna od inputów',
    },
    {
      everyday: false,
      hook: 'ngDoCheck',
      when: 'każde sprawdzenie widoku',
      use: 'własne wykrywanie zmian – prawie nigdy',
    },
    {
      everyday: false,
      hook: 'ngAfterContentInit',
      when: 'raz, po <ng-content>',
      use: 'dziś: contentChild()',
    },
    {
      everyday: false,
      hook: 'ngAfterContentChecked',
      when: 'każde sprawdzenie treści',
      use: 'prawie nigdy',
    },
    {
      everyday: false,
      hook: 'ngAfterViewInit',
      when: 'raz, widok dziecka gotowy',
      use: 'dziś: viewChild() + afterNextRender',
    },
    {
      everyday: false,
      hook: 'ngAfterViewChecked',
      when: 'każde sprawdzenie widoku',
      use: 'prawie nigdy',
    },
    {
      everyday: true,
      hook: 'afterNextRender',
      when: 'raz, po renderze (tylko przeglądarka)',
      use: 'DOM: pomiar, focus, biblioteki',
    },
    {
      everyday: true,
      hook: 'ngOnDestroy',
      when: 'usunięcie komponentu',
      use: 'sprzątanie (albo DestroyRef)',
    },
  ];
}
