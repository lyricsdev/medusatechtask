import { Currency } from "../types"

export interface IConverter {
    amount: number;
    from: Currency;
    to: Currency;
}
export interface IConverterResultResponse {
    from: Currency;
    to: Currency;
    result: number;
}
export interface IConverterResponse {
    success: boolean;
    message?: string
    data?: IConverterResultResponse
}