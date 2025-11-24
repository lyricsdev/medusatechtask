export const CURRENCY = {
    USD: "USD",
    RUB: "RUB",
    EUR: "EUR",
} as const;
export type Currency = typeof CURRENCY[keyof typeof CURRENCY];
