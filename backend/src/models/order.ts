import type { OrderSubscriber } from "../observers/order-status-observer";
import { createState } from "../states/order-state";
import type { DeliveryTaxStrategy } from "../strategies/delivery-tax-strategy";
import {
  OrderStatus,
  type DeliveryMethod,
  type OrderInput,
  type OrderRecord,
  type OrderState,
  type OrderEvent,
} from "../types/order";

export class Order {
  private readonly id: string;
  private customer: string;
  private originAddress: string;
  private destinationAddress: string;
  private weight: number;
  private totalAmount: number;
  private deliveryMethod: DeliveryMethod;
  private deliveryTaxStrategy: DeliveryTaxStrategy;
  private deliveryTax: number;
  private currentState: OrderState;
  private static subscribers: Set<OrderSubscriber> = new Set();

  constructor(
    input: OrderInput & { status?: OrderStatus },
    deliveryTaxStrategy: DeliveryTaxStrategy,
  ) {
    this.id = input.id;
    this.customer = input.customer;
    this.originAddress = input.originAddress;
    this.destinationAddress = input.destinationAddress;
    this.weight = input.weight;
    this.totalAmount = input.totalAmount;
    this.deliveryMethod = input.deliveryMethod;
    this.deliveryTaxStrategy = deliveryTaxStrategy;
    this.deliveryTax = this.deliveryTaxStrategy.calculate();
    this.currentState = createState(input.status ?? OrderStatus.PENDING);
  }

  updateDeliveryTaxStrategy(strategy: DeliveryTaxStrategy): void {
    this.deliveryTaxStrategy = strategy;
    this.deliveryTax = this.deliveryTaxStrategy.calculate();
  }

  toRecord(): OrderRecord {
    return {
      id: this.id,
      customer: this.customer,
      originAddress: this.originAddress,
      destinationAddress: this.destinationAddress,
      weight: this.weight,
      totalAmount: this.totalAmount,
      deliveryMethod: this.deliveryMethod,
      deliveryTax: this.deliveryTax,
      status: this.currentState.status,
    };
  }

  changeState(newState: OrderState) {
    const previousStatus = this.currentState.status;

    if (newState.status !== previousStatus) {
      this.currentState = newState;
      this.notifyStatusChanged(previousStatus, newState.status);
    }
  }

  private notifyStatusChanged(
    previousStatus: OrderStatus,
    newStatus: OrderStatus,
  ): void {
    const event: OrderEvent = {
      type: "STATUS_CHANGED",
      orderId: this.id,
      previousStatus,
      newStatus,
    };

    for (const subscriber of Order.subscribers) {
      subscriber.update(event);
    }
  }

  notifyCreated(): void {
    const event: OrderEvent = {
      type: "CREATED",
      orderId: this.id,
      status: this.currentState.status,
    };

    for (const subscriber of Order.subscribers) {
      subscriber.update(event);
    }
  }

  static addSubscriber(subscriber: OrderSubscriber): void {
    Order.subscribers.add(subscriber);
  }

  static removeSubscriber(subscriber: OrderSubscriber): void {
    Order.subscribers.delete(subscriber);
  }

  dispatch() {
    this.currentState.dispatch(this);
  }

  deliver() {
    this.currentState.deliver(this);
  }

  cancel() {
    this.currentState.cancel(this);
  }
}
