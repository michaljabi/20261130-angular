import { httpResource, HttpResourceRef } from '@angular/common/http';
import { Service } from '@angular/core';
import { AuctionItem } from './auction-item';

// REST API bridge do aukcji do API backendowego
// Stateless service.

@Service() // dawniej (v21) @Injectable({ providedIn: 'root' })
export class AuctionsResourceService {
    private readonly AUCTION_URL = 'http://localhost:3000/auctions'

    getAll(): HttpResourceRef<AuctionItem[] | undefined> {
        return httpResource<AuctionItem[]>(() => this.AUCTION_URL)
    }
}
