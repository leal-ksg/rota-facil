import { Order } from "../models/order";
import type { OrderEvent } from "../types/order";
import { formatOrderStatus } from "../utils/format-order-status";

export interface OrderSubscriber {
  update(event: OrderEvent): void;
}

export class EmailObserver implements OrderSubscriber {
  update(event: OrderEvent): void {
    if (event.type === "CREATED") {
      console.log(
        `[EMAIL] O pedido ${event.orderId} foi criado e está com status ${event.status.toUpperCase()}`,
      );
    } else {
      console.log(
        `[EMAIL] Status do pedido ${event.orderId} alterado de ${formatOrderStatus(event.previousStatus).toUpperCase()} para ${formatOrderStatus(event.newStatus).toUpperCase()}`,
      );
    }
  }
}

export class AuditObserver implements OrderSubscriber {
  update(event: OrderEvent): void {
    if (event.type === "CREATED") {
      console.log(
        `[AUDITORIA] O pedido ${event.orderId} foi criado e está com status ${event.status.toUpperCase()}`,
      );
    } else {
      console.log(
        `[AUDITORIA] Status do pedido ${event.orderId} alterado de ${formatOrderStatus(event.previousStatus).toUpperCase()} para ${formatOrderStatus(event.newStatus).toUpperCase()}`,
      );
    }
  }
}

export function configureOrderObservers() {
  const emailObserver = new EmailObserver();
  const auditObserver = new AuditObserver();

  Order.addSubscriber(emailObserver);
  Order.addSubscriber(auditObserver);
}
