import { Order } from "../models/order";
import { HttpError } from "../types/core";
import { OrderStatus, type OrderState } from "../types/order";

export class PendingState implements OrderState {
  readonly status: OrderStatus = OrderStatus.PENDING;

  dispatch(order: Order): void {
    order.changeState(new InTransitState());
  }

  deliver(order: Order): void {
    throw new HttpError("Encomenda não pode ser entregue sem ter sido enviada");
  }

  cancel(order: Order): void {
    order.changeState(new CanceledState());
  }
}

export class InTransitState implements OrderState {
  readonly status: OrderStatus = OrderStatus.IN_TRANSIT;

  dispatch(order: Order): void {
    throw new HttpError("A encomenda já está em trânsito");
  }

  deliver(order: Order): void {
    order.changeState(new DeliveredState());
  }

  cancel(order: Order): void {
    throw new HttpError(
      "A encomenda não pode ser cancelada, pois está em trânsito",
    );
  }
}

export class DeliveredState implements OrderState {
  readonly status: OrderStatus = OrderStatus.DELIVERED;

  dispatch(order: Order): void {
    throw new HttpError("A encomenda já foi entregue");
  }

  deliver(order: Order): void {
    throw new HttpError("A encomenda já foi entregue");
  }

  cancel(order: Order): void {
    throw new HttpError("A encomenda já foi entregue");
  }
}

export class CanceledState implements OrderState {
  readonly status: OrderStatus = OrderStatus.CANCELED;

  dispatch(order: Order): void {
    throw new HttpError("Transição inválida porque a encomenda está cancelada");
  }

  deliver(order: Order): void {
    throw new HttpError("Transição inválida porque a encomenda está cancelada");
  }

  cancel(order: Order): void {
    throw new HttpError("Transição inválida porque a encomenda está cancelada");
  }
}

export function createState(status: OrderStatus): OrderState {
  switch (status) {
    case OrderStatus.PENDING:
      return new PendingState();
    case OrderStatus.IN_TRANSIT:
      return new InTransitState();
    case OrderStatus.DELIVERED:
      return new DeliveredState();
    case OrderStatus.CANCELED:
      return new CanceledState();
  }
}
