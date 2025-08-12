export interface Market {
    id: string;
    title: string;
    description: string;
    odds: number;
    state: 'open' | 'closed';
    updateState(newState: 'open' | 'closed'): void;
}

export interface Bet {
    marketId: string;
    userId: string;
    amount: number;
    odds: number;
}