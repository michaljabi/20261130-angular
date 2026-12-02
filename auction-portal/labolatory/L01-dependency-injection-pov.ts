import { Signal, signal, WritableSignal } from '@angular/core'

// TZW. statefull service, bo posiada stan
// + dodatkowo - tzw. Signal Store (bo trzymamy stan danych w sygnałach)
// co nam to daje ??
// proste:
// reakcje na zmiany stanu, i automatyczne odświeżanie `templates` w komponentach
class Service {
    private someData: WritableSignal<string> = signal('123');
    readValue: Signal<string> = this.someData.asReadonly()

    // moje API:
    changeData(value: string) {
        this.someData.set(value)
    }
}

// UWAGA: total cocept, tylko po to żeby zrozozumieć jak to działa mniej więcej pod spodem
// Injector + tablica providerów

// Concept tablicy providerów (globalna)
const fakeProvider: typeof Service[] = [
    Service
]

const providedService = new Service();

// Injector
function inject(className: typeof Service): Service {
    // 1. mam provider ?
    const find = fakeProvider.find(s => s === className);
    // 2. mam instancję już ?
    if(find) {
        return providedService;
    }
    // 3. 
    throw new Error(`NG0201: No provider found for ${className.name}`)
}

class ComponentA {
   service = inject(Service);
   
   // 123 
   change() {

        // violation. ktoś po swojemu edytuje sygnał
        // this.service.someData.set('TROLL')
        // jest super bo private!

        this.service.changeData('435')
   }
}

class ComponentB {
   service = inject(Service);

   // 123
   value = this.service.readValue()
}




export {};

