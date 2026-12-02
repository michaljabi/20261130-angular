import type { AuctionItem } from "../auction-item";

export interface CartItem {
    quantity: number;
    auction: AuctionItem
}
