import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { AuctionItem } from './auction-item';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

// REST API bridge do aukcji do API backendowego
// Stateless service.

@Service() // dawniej (v21) @Injectable({ providedIn: 'root' })
export class AuctionsResourceService {
    private readonly AUCTION_URL = `${environment.apiUrl}/auctions`;
    private readonly httpClient = inject(HttpClient)


    // klasyczne DI przez konstruktor (działa w Angular ale już nie z @Service())
    
    // dowód że w JS nie ma przeładowywania konstruktora (metod też nie, też możemy się pobawić niżej)
    // rozwiązanie: Union type
    // constructor(id: string) {}

    // GET
    getAll(): HttpResourceRef<AuctionItem[] | undefined> {
        return httpResource<AuctionItem[]>(() => this.AUCTION_URL)
    }

    // POST ?
    add(auction: Omit<AuctionItem, 'id'>): Observable<AuctionItem> {
        return this.httpClient.post<AuctionItem>(this.AUCTION_URL, auction);
    }
}
