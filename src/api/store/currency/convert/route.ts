import { MedusaRequest, MedusaResponse } from "@medusajs/framework"
import { CURRENCY } from "../../../../modules/converter/types"
import { isValidCurrency } from "../../../../modules/converter/utils"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
    const amount = req.query.amount as string
    const from = req.query.from as string
    const to = req.query.to as string

    const converterService = req.scope.resolve("converter")
    if (!isValidCurrency(from) || !isValidCurrency(to)) {
        const availableCurrencies = Object.values(CURRENCY).join(", ");
        res.status(400).json({
          success: false,
          message: `Допустимые валюты только из списка: ${availableCurrencies}`
        });
        return;
      }
    const result = await converterService.request({
        amount: parseFloat(amount),
        from,
        to,
    })

    res.json({ result })
}
