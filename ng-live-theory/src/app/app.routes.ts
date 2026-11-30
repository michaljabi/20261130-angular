import { Routes } from '@angular/router';
import { HelloComponent } from './common/hello.component';
import { SampleComponent } from './a-basics/sample/sample.component';
import { ADataBindingConceptComponent } from './a-basics/a-data-binding-concept.component';
import { AStyleIsHermeticComponent } from './a-basics/a-style-is-hermetic.component';
import { BasicDirectivesComponent } from './a-basics/basic-directives.component';
import { ForOfLoopComponent } from './a-basics/for-of-loop.component';
import { MethodsComponent } from './a-basics/methods.component';
import { ParentToChildComponent } from './b-component-relations/parent-to-child.component';
import { CommunicateWithLongDistanceComponent } from './b-dependency-injection/communicate-with-long-distance.component';
import { BuildInPipesComponent } from './c-pipes/build-in-pipes.component';
import { TemplateLocalReferencesComponent } from './c-template-refs/template-local-references.component';
import { TemplateLocalRefsWithLogicComponent } from './c-template-refs/template-local-refs-with-logic.component';
import { TemplateDrivenFormComponent } from './d-forms/template-driven-form.component';
import { ReactiveDrivenFormComponent } from './d-forms/reactive-driven-form.component';
import { LifecyclePresentationComponent } from './e-lifecycle/lifecycle-presentation.component';
import { TestMyBehaviourComponent } from './f-testing/test-my-behaviour.component';
import { DataFromServerSideComponent } from './b-dependency-injection/data-from-server-side/data-from-server-side.component';
import { AllInOneComponent } from './a-all-in-one/all-in-one.component';
import { CliCommandsComponent } from './a-all-in-one/cli-commands.component';
import { SignalDrivenFormComponent } from './d-forms/signal-driven-form.component';
import { DocLink } from './shared/doc-link';

export const routes: Routes = [
  { path: '', component: HelloComponent },
  // 0:
  { path: 'all-in-one', title: 'ALT | Wszystko w jednym', component: AllInOneComponent },
  { path: 'cli-commands', title: 'ALT | Komendy CLI', component: CliCommandsComponent },
  {
    path: 'npm-basics',
    title: 'ALT | Używanie NPM',
    loadComponent: () =>
      import('./a-all-in-one/npm-basics.component').then((m) => m.NpmBasicsComponent),
    data: {
      docs: [
        { label: 'npm CLI – komendy', url: 'https://docs.npmjs.com/cli/commands' },
        {
          label: 'package.json – opis pól',
          url: 'https://docs.npmjs.com/cli/configuring-npm/package-json',
        },
        { label: 'Kalkulator semver', url: 'https://semver.npmjs.com/' },
      ] satisfies DocLink[],
    },
  },
  // A:
  {
    path: 'sample',
    title: 'ALT | Przykład wygenerowanego komponentu',
    component: SampleComponent,
    data: {
      docs: [
        { label: 'Components – anatomia komponentu', url: 'https://angular.dev/guide/components' },
        { label: 'Styling components', url: 'https://angular.dev/guide/components/styling' },
        { label: 'ng generate component', url: 'https://angular.dev/cli/generate/component' },
      ] satisfies DocLink[],
    },
  },
  {
    path: 'data-binding',
    title: 'ALT | Bindowanie danych',
    component: ADataBindingConceptComponent,
  },
  {
    path: 'hermetic-style',
    title: 'ALT | Hermetyczność stylu',
    component: AStyleIsHermeticComponent,
  },
  {
    path: 'basic-directives',
    title: 'ALT | Dyrektywy w template',
    component: BasicDirectivesComponent,
  },
  {
    path: 'defer',
    title: 'ALT | @defer – leniwe ładowanie',
    loadComponent: () =>
      import('./a-basics/defer/defer-block.component').then((m) => m.DeferBlockComponent),
    data: {
      docs: [
        { label: 'Deferred loading with @defer', url: 'https://angular.dev/guide/templates/defer' },
      ] satisfies DocLink[],
    },
  },
  { path: 'for-of-loop', title: 'ALT | Pętla For-Of w template', component: ForOfLoopComponent },
  { path: 'methods', title: 'ALT | Metody', component: MethodsComponent },
  // B:
  {
    path: 'parent-child',
    title: 'ALT | Relacja parent - child',
    component: ParentToChildComponent,
    data: {
      docs: [
        {
          label: 'Accepting data with input properties',
          url: 'https://angular.dev/guide/components/inputs',
        },
        {
          label: 'Custom events with outputs',
          url: 'https://angular.dev/guide/components/outputs',
        },
      ] satisfies DocLink[],
    },
  },
  {
    path: 'two-way-binding',
    title: 'ALT | Two-way binding (model)',
    loadComponent: () =>
      import('./b-component-relations/two-way-binding.component').then(
        (m) => m.TwoWayBindingComponent,
      ),
    data: {
      docs: [
        {
          label: 'Two-way binding with model inputs',
          url: 'https://angular.dev/guide/components/inputs#model-inputs',
        },
        { label: 'Two-way binding', url: 'https://angular.dev/guide/templates/two-way-binding' },
        { label: 'model() – API', url: 'https://angular.dev/api/core/model' },
      ] satisfies DocLink[],
    },
  },
  {
    path: 'long-distance',
    title: 'ALT | Daleka odległość...',
    component: CommunicateWithLongDistanceComponent,
  },
  {
    path: 'server-side',
    title: 'ALT | Dane z serwera API',
    component: DataFromServerSideComponent,
    data: {
      docs: [
        { label: 'HttpClient – przegląd', url: 'https://angular.dev/guide/http' },
        {
          label: 'Konfiguracja: provideHttpClient()',
          url: 'https://angular.dev/guide/http/setup',
        },
        {
          label: 'Wysyłanie żądań (GET, POST, błędy)',
          url: 'https://angular.dev/guide/http/making-requests',
        },
        {
          label: 'Cleanup: DestroyRef.onDestroy',
          url: 'https://angular.dev/api/core/DestroyRef',
        },
      ] satisfies DocLink[],
    },
  },
  {
    path: 'server-side-resource',
    title: 'ALT | Dane z serwera API (httpResource)',
    loadComponent: () =>
      import('./b-dependency-injection/data-from-server-side/data-from-server-side-nowadays.component').then(
        (m) => m.DataFromServerSideNowadaysComponent,
      ),
    data: {
      docs: [
        { label: 'httpResource', url: 'https://angular.dev/guide/http/http-resource' },
        {
          label: 'Resource – async z sygnałami',
          url: 'https://angular.dev/guide/signals/resource',
        },
      ] satisfies DocLink[],
    },
  },
  // C:
  { path: 'pipes', title: 'ALT | Pipes na template', component: BuildInPipesComponent },
  {
    path: 'template-ref',
    title: 'ALT | Ref na widoku',
    component: TemplateLocalReferencesComponent,
    data: {
      docs: [
        {
          label: 'Template reference variables (#ref)',
          url: 'https://angular.dev/guide/templates/variables#template-reference-variables',
        },
      ] satisfies DocLink[],
    },
  },
  {
    path: 'template-ref-in-logic',
    title: 'ALT | Ref w logice komponentu',
    component: TemplateLocalRefsWithLogicComponent,
    data: {
      docs: [
        { label: 'View queries', url: 'https://angular.dev/guide/components/queries#view-queries' },
        {
          label: 'Required queries (.required)',
          url: 'https://angular.dev/guide/components/queries#required-queries',
        },
      ] satisfies DocLink[],
    },
  },
  // D:
  { path: 'forms', title: 'ALT | Template driven forms', component: TemplateDrivenFormComponent },
  {
    path: 'reactive-forms',
    title: 'ALT | Reactive driven forms',
    component: ReactiveDrivenFormComponent,
  },
  {
    path: 'signal-forms',
    title: 'ALT | 🆕 Signal driven forms',
    component: SignalDrivenFormComponent,
  },
  // E:
  {
    path: 'lifecycle',
    title: 'ALT | Cykl życia komponentu',
    component: LifecyclePresentationComponent,
    data: {
      docs: [
        { label: 'Component lifecycle', url: 'https://angular.dev/guide/components/lifecycle' },
        { label: 'afterNextRender – API', url: 'https://angular.dev/api/core/afterNextRender' },
      ] satisfies DocLink[],
    },
  },
  {
    path: 'lifecycle-modern',
    title: 'ALT | Lifecycle po nowemu',
    loadComponent: () =>
      import('./e-lifecycle/lifecycle-modern.component').then((m) => m.LifecycleModernComponent),
    data: {
      docs: [
        { label: 'Computed signals', url: 'https://angular.dev/guide/signals#computed-signals' },
        { label: 'DestroyRef – API', url: 'https://angular.dev/api/core/DestroyRef' },
        {
          label: 'View queries (viewChild)',
          url: 'https://angular.dev/guide/components/queries#view-queries',
        },
        { label: 'Component lifecycle', url: 'https://angular.dev/guide/components/lifecycle' },
      ] satisfies DocLink[],
    },
  },
  // F:
  {
    path: 'llm-intro',
    title: 'ALT | LLM i Angular – start',
    loadComponent: () => import('./f-llm/llm-intro.component').then((m) => m.LlmIntroComponent),
    data: {
      docs: [
        { label: 'Develop with AI', url: 'https://angular.dev/ai/develop-with-ai' },
        { label: 'Angular CLI MCP server', url: 'https://angular.dev/ai/mcp' },
      ] satisfies DocLink[],
    },
  },
  {
    path: 'llm-context',
    title: 'ALT | Kontekst projektu dla LLM',
    loadComponent: () => import('./f-llm/llm-context.component').then((m) => m.LlmContextComponent),
    data: {
      docs: [
        { label: 'Develop with AI – rules files', url: 'https://angular.dev/ai/develop-with-ai' },
        { label: 'AGENTS.md – format', url: 'https://agents.md' },
      ] satisfies DocLink[],
    },
  },
  {
    path: 'llm-tests',
    title: 'ALT | Generowanie testów z AI',
    loadComponent: () => import('./f-llm/llm-tests.component').then((m) => m.LlmTestsComponent),
    data: {
      docs: [
        { label: 'Testing – przegląd', url: 'https://angular.dev/guide/testing' },
        { label: 'Testing components', url: 'https://angular.dev/guide/testing/components-basics' },
      ] satisfies DocLink[],
    },
  },
  {
    path: 'llm-good-practices',
    title: 'ALT | Dobre praktyki pracy z AI',
    loadComponent: () =>
      import('./f-llm/llm-good-practices.component').then((m) => m.LlmGoodPracticesComponent),
    data: {
      docs: [
        { label: 'Develop with AI', url: 'https://angular.dev/ai/develop-with-ai' },
      ] satisfies DocLink[],
    },
  },
  {
    path: 'to-test',
    title: 'ALT | Komponent poddany testom (podgląd)',
    component: TestMyBehaviourComponent,
  },
  // G:
  {
    path: 'signals-basics',
    title: 'ALT | signals zamiast zone.js',
    loadComponent: () => import('./g-signals/signals-basics').then((m) => m.SignalsBasics),
    data: {
      docs: [
        { label: 'Signals – przegląd', url: 'https://angular.dev/guide/signals' },
        { label: 'Zoneless – Angular bez zone.js', url: 'https://angular.dev/guide/zoneless' },
        { label: 'signal() – API', url: 'https://angular.dev/api/core/signal' },
      ] satisfies DocLink[],
    },
  },
  {
    path: 'signal-computed',
    title: 'ALT | Stan wyliczany',
    loadComponent: () => import('./g-signals/signal-computed').then((m) => m.SignalComputed),
    data: {
      docs: [
        {
          label: 'Computed signals',
          url: 'https://angular.dev/guide/signals#computed-signals',
        },
        { label: 'computed() – API', url: 'https://angular.dev/api/core/computed' },
      ] satisfies DocLink[],
    },
  },
  {
    path: 'signal-linked',
    title: 'ALT | Stan powiązany (linkedSignal)',
    loadComponent: () => import('./g-signals/signal-linked').then((m) => m.SignalLinked),
    data: {
      docs: [
        {
          label: 'Dependent state with linkedSignal',
          url: 'https://angular.dev/guide/signals/linked-signal',
        },
        { label: 'linkedSignal() – API', url: 'https://angular.dev/api/core/linkedSignal' },
      ] satisfies DocLink[],
    },
  },
  {
    path: 'signal-effect',
    title: 'ALT | Efekty uboczne',
    loadComponent: () => import('./g-signals/signal-effect').then((m) => m.SignalEffect),
    data: {
      docs: [
        {
          label: 'Side effects for non-reactive APIs (effect)',
          url: 'https://angular.dev/guide/signals/effect',
        },
        { label: 'effect() – API', url: 'https://angular.dev/api/core/effect' },
      ] satisfies DocLink[],
    },
  },
  {
    path: 'signal-rxjs-interop',
    title: 'ALT | RxJS ↔ signals',
    loadComponent: () => import('./g-signals/signal-rxjs-interop').then((m) => m.SignalRxjsInterop),
    data: {
      docs: [
        {
          label: 'RxJS interop with Angular signals',
          url: 'https://angular.dev/ecosystem/rxjs-interop',
        },
      ] satisfies DocLink[],
    },
  },
  {
    path: 'signal-http-resource',
    title: 'ALT | Dane z API (httpResource)',
    loadComponent: () =>
      import('./g-signals/signal-http-resource').then((m) => m.SignalHttpResource),
    data: {
      docs: [
        {
          label: 'Reactive data fetching with httpResource',
          url: 'https://angular.dev/guide/http/http-resource',
        },
        {
          label: 'Async reactivity with resources',
          url: 'https://angular.dev/guide/signals/resource',
        },
        { label: 'httpResource() – API', url: 'https://angular.dev/api/common/http/httpResource' },
      ] satisfies DocLink[],
    },
  },
  {
    path: 'signal-store',
    title: 'ALT | Signal store',
    loadComponent: () =>
      import('./g-signals/signal-communication-for-long-distance').then(
        (m) => m.SignalCommunicationForLongDistance,
      ),
    data: {
      docs: [
        {
          label: 'Creating and using services',
          url: 'https://angular.dev/guide/di/creating-and-using-services',
        },
        {
          label: 'Readonly signals (asReadonly)',
          url: 'https://angular.dev/guide/signals#converting-writable-signals-to-readonly',
        },
      ] satisfies DocLink[],
    },
  },
  // H:
  {
    path: 'rendering-modes',
    title: 'ALT | Tryby renderowania',
    loadComponent: () =>
      import('./h-rendering/rendering-modes.component').then((m) => m.RenderingModesComponent),
    data: {
      docs: [
        { label: 'Server and hybrid rendering', url: 'https://angular.dev/guide/ssr' },
        { label: 'Prerendering (SSG)', url: 'https://angular.dev/guide/prerendering' },
      ] satisfies DocLink[],
    },
  },
  {
    path: 'browser-only',
    title: 'ALT | Kod tylko w przeglądarce',
    loadComponent: () =>
      import('./h-rendering/browser-only.component').then((m) => m.BrowserOnlyComponent),
    data: {
      docs: [
        {
          label: 'Authoring server-compatible components',
          url: 'https://angular.dev/guide/ssr#authoring-server-compatible-components',
        },
        { label: 'afterNextRender – API', url: 'https://angular.dev/api/core/afterNextRender' },
      ] satisfies DocLink[],
    },
  },
  {
    path: 'hydration',
    title: 'ALT | Hydracja',
    loadComponent: () =>
      import('./h-rendering/hydration.component').then((m) => m.HydrationComponent),
    data: {
      docs: [
        { label: 'Hydration', url: 'https://angular.dev/guide/hydration' },
        { label: 'Incremental hydration', url: 'https://angular.dev/guide/incremental-hydration' },
      ] satisfies DocLink[],
    },
  },
];
