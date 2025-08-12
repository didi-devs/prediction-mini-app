export class Market {
    id: string;
    title: string;
    description: string;
    odds: number;
    isOpen: boolean;

    constructor(id: string, title: string, description: string, odds: number) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.odds = odds;
        this.isOpen = true;
    }

    updateOdds(newOdds: number): void {
        this.odds = newOdds;
    }

    closeMarket(): void {
        this.isOpen = false;
    }
}