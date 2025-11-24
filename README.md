

# Конвертер валют (currency converter) — Medusa API эндпоинт — README

Этот эндпоинт предназначен для конвертации суммы из одной валюты в другую с использованием внешнего API курсов валют (ExchangeRate-API).

***

## Описание

Путь API:
`GET /store/currency/convert`

Параметры запроса (query params):

- `amount` — число, сумма для конвертации
- `from` — валюта, из которой переводим (например, USD)
- `to` — валюта, в которую переводим (например, RUB)

***

## Пример запроса
x-publishable-api-key 
Создаем тут после запуска бека+фронта медузыки под админским аккаунтом
http://localhost:9000/app/settings/publishable-api-keys
```http
GET http://localhost:9000/store/currency/convert?amount=100&from=USD&to=RUB
content-type: application/json
x-publishable-api-key: pk_037c8d5d835addc0c0ac67123b799251159059e3f84f38cc30ef64f23b22c440
```


***

## Обработка и валидация

- Валюты `from` и `to` проверяются на соответствие списку допустимых (USD, RUB, EUR и др.)
- Если валюта недопустима, возвращается ошибка 400 с сообщением и списком разрешённых валют.
- Запрос передаётся сервису `converter`, который делает внешний запрос за курсами и считает результат.

***

## Пример успешного ответа

```json
{
  "success": true,
  "data": {
    "from": "USD",
    "to": "RUB",
    "result": 7905.49
  }
}
```


***

## Пример ошибки (недопустимая валюта)

```json
{
  "success": false,
  "message": "Допустимые валюты только из списка: USD, RUB, EUR"
}
```


***

## Использование в коде Medusa

- Endpoint реализован в `src/api/store/currency/convert/route.ts`
- Сервис `ConverterModuleService` отвечает за логику: загрузка API ключа из окружения, запрос курсов, расчёт результата и обработка ошибок
- Есть типы и утилиты для проверки валют (`isValidCurrency` и `CURRENCY`)
- В `GET` endpoint загружаются параметры из URL и вызывается сервис, результат отправляется в ответ

***

## Настройка окружения

В `.env` требуется установить ключ API:
exchangerate-api.com
```env
exchangerate_api=
```


