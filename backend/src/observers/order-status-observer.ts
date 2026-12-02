import { Order } from "../models/order";
import type { OrderStatusChangedEvent } from "../types/order";
import { formatOrderStatus } from "../utils/format-order-status";

export interface OrderSubscriber {
  update(event: OrderStatusChangedEvent): void;
}

export class EmailObserver implements OrderSubscriber {
  update(event: OrderStatusChangedEvent): void {
    console.log(
      `[EMAIL] Status do pedido ${event.orderId} alterado de ${formatOrderStatus(event.previousStatus)} para ${formatOrderStatus(event.newStatus)}`,
    );
  }
}

export class AuditObserver implements OrderSubscriber {
  update(event: OrderStatusChangedEvent): void {
    console.log(
      `[AUDITORIA] Status do pedido ${event.orderId} alterado de ${formatOrderStatus(event.previousStatus)} para ${formatOrderStatus(event.newStatus)}`,
    );
  }
}

export function configureOrderObservers() {
  const emailObserver = new EmailObserver();
  const auditObserver = new AuditObserver();

  Order.addSubscriber(emailObserver);
  Order.addSubscriber(auditObserver);
}
