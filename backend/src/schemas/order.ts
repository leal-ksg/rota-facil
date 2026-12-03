import * as z from "zod";
import { DeliveryMethod, OrderStatus } from "../types/order";

export const orderSchema = z.object({
  id: z
    .string("Informe o código da encomenda")
    .min(1, "Informe o código da encomenda"),
  customer: z
    .string("Informe o nome do cliente")
    .min(1, "Informe o nome do cliente"),
  originAddress: z
    .string("Informe o endereço de origem")
    .min(1, "Informe o endereço de origem"),
  destinationAddress: z
    .string("Informe o endereço de destino")
    .min(1, "Informe o endereço de destino"),
  weight: z
    .number("Informe o peso da encomenda")
    .positive("O peso deve ser positivo"),
  totalAmount: z
    .number("Informe o valor da encomenda")
    .positive("O valor deve ser positivo"),
  deliveryMethod: z.enum(DeliveryMethod, "Tipo de entrega inválido"),
});

export const orderStatusSchema = z.object({
  status: z.enum(OrderStatus, "Status da encomenda"),
});
