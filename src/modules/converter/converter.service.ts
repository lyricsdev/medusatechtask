import { MedusaService } from "@medusajs/framework/utils"
import { Currency, ExchangeRateApiResponse } from "./types"
import { IConverter, IConverterResponse } from "./dto/converter.dto"

class ConverterModuleService extends MedusaService({}){
  private apiKey : undefined | string = undefined;
  private cacheService: any

  constructor({}, container) {
    super({}, container)
    this.setupApikey()
    this.cacheService = container.resolve("cache")
  }

  setupApikey() : boolean {
    if (this.apiKey) return true;
    const exchangerate_api = process.env.exchangerate_api;
    this.apiKey = exchangerate_api;
    if(!this.apiKey) {
      return false
    }
    return true
  }

  async fetching(data: IConverter) : Promise<IConverterResponse> {
    const cacheKey = `convert:${data.amount}:${data.from}:${data.to}`

    try {
      const cached = await this.cacheService.get(cacheKey)
      
      if (cached) {
        return JSON.parse(cached) as IConverterResponse
      }

      const url = `https://v6.exchangerate-api.com/v6/${this.apiKey}/latest/${data.from}`
      const res = await fetch(url);
      if (!res.ok) {
        return {
          success: false,
          message: `Апи конвертера не доступна:  ${res.status}`
        }
      }

      const result : ExchangeRateApiResponse = await res.json() as unknown as ExchangeRateApiResponse;

      if (!result.conversion_rates || !result.conversion_rates[data.to]) {
        return {
          success: false,
          message: `Валюта ${data.to} не найдена на поставщике данных`
        }
      }

      const rating = result.conversion_rates[data.to]
      const amount = data.amount * rating;
      const amountResult = Number.parseFloat(amount.toFixed(2));

      const response = {
        success: true,
        data: {
          to: data.to,
          from: data.from,
          result: amountResult
        }
      }

      await this.cacheService.set(cacheKey, JSON.stringify(response), { ttl: 3600 })

      return response

    } catch (error) {
      return {
        success: false,
        message: `Ошибка при загрузке данных через апи: ${(error as Error).message}`
      }
    }
  }

  async request(data : IConverter) : Promise<IConverterResponse> {
    try {
      const setupped = this.setupApikey()
      if(!setupped) {
        return {
          success: false,
          message: "пожалуйста пропишите exchangerate_api в .env"
        }
      }
      return await this.fetching(data);
    } catch (error) {
      return {
        success: false,
        message: `Максимально неожиданная ошибка: ${(error as Error).message}`
      }
    }
  }
}

export default ConverterModuleService
