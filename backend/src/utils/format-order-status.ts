import { OrderStatus } from "../types/order";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  [OrderStatus.PENDING]: "Pendente",
  [OrderStatus.IN_TRANSIT]: "Em rota",
  [OrderStatus.DELIVERED]: "Entregue",
  [OrderStatus.CANCELED]: "Cancelada",
};

export function formatOrderStatus(status: OrderStatus): string {
  return ORDER_STATUS_LABELS[status];
}