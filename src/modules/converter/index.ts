import ConverterModuleService from "./converter.service"
import { Module } from "@medusajs/framework/utils"

export const CONVERTER_MODULE = "converter"

export default Module(CONVERTER_MODULE, {
  service: ConverterModuleService,
})