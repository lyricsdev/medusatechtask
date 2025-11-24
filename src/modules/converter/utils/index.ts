import { CURRENCY, Currency } from "../types";

function isValidCurrency(value: string): value is Currency {
    return Object.values(CURRENCY).includes(value as Currency);
}
export {
    isValidCurrency
}