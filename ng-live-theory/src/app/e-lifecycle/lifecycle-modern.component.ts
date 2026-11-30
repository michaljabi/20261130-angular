import { Component } from '@angular/core';
import { SharedModule } from '../shared/shared.module';

interface Pair {
  title: string;
  why: string;
  before: string;
  after: string;
}

@Component({
  selector: 'app-lifecycle-modern',
  imports: [SharedModule],
  template: `
    <app-source-file path="app/e-lifecycle/lifecycle-modern.component.ts" />
    <h2 class="is-3">Lifecycle po nowemu</h2>

    <div class="content">
      <p>
        Stare hooki nadal działają, ale z sygnałami większość z nich
        <strong>nie jest potrzebna</strong>. Trzy najczęstsze zamiany:
      </p>
    </div>

    @for (p of pairs; track p.title; let i = $index) {
      <div class="box">
        <h4 class="title is-5">{{ i + 1 }}. {{ p.title }}</h4>
        <p class="mb-3">{{ p.why }}</p>
        <div class="columns">
          <div class="column">
            <span class="tag is-warning mb-2">
              <fa-icon class="mr-1" icon="clock-rotate-left" /> Kiedyś
            </span>
            <pre>{{ p.before }}</pre>
          </div>
          <div class="column">
            <span class="tag is-success mb-2">
              <fa-icon class="mr-1" icon="wand-magic-sparkles" /> Teraz
            </span>
            <pre>{{ p.after }}</pre>
          </div>
        </div>
      </div>
    }
  `,
})
export class LifecycleModernComponent {
  protected readonly pairs: Pair[] = [
    {
      title: 'Reakcja na zmianę inputu: ngOnChanges → computed()',
      why: 'computed() przelicza się sam, gdy zmieni się input. Bez porównywania previousValue / currentValue.',
      before: `@Input() price = 0;
total = 0;

ngOnChanges(changes: SimpleChanges) {
  if (changes['price']) {
    this.total = this.price * 1.23;
  }
}`,
      after: `price = input(0);

total = computed(() => this.price() * 1.23);`,
    },
    {
      title: 'Sprzątanie: ngOnDestroy → DestroyRef',
      why: 'Sprzątanie zapisujemy obok kodu, który je wymaga – bez osobnej metody i pola na id timera.',
      before: `private timerId = 0;

ngOnInit() {
  this.timerId = setInterval(() => this.tick(), 1000);
}

ngOnDestroy() {
  clearInterval(this.timerId);
}`,
      after: `constructor() {
  const id = setInterval(() => this.tick(), 1000);
  inject(DestroyRef).onDestroy(() => clearInterval(id));
}

// RxJS: .pipe(takeUntilDestroyed())
// toSignal(...) sprząta sam`,
    },
    {
      title: 'Dostęp do DOM: ngAfterViewInit → viewChild() + afterNextRender',
      why: 'viewChild() to sygnał – nie trzeba czekać na hook. afterNextRender działa tylko w przeglądarce, więc jest bezpieczny przy SSR.',
      before: `@ViewChild('box') box!: ElementRef;

ngAfterViewInit() {
  console.log(this.box.nativeElement.offsetWidth);
}`,
      after: `box = viewChild.required<ElementRef<HTMLElement>>('box');

constructor() {
  afterNextRender(() => {
    console.log(this.box().nativeElement.offsetWidth);
  });
}`,
    },
  ];
}
