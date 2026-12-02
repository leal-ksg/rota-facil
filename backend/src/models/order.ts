import type { OrderSubscriber } from "../observers/order-status-observer";
import type { DeliveryTaxStrategy } from "../strategies/delivery-tax-strategy";
import { OrderStatus, type DeliveryMethod, type OrderInput, type OrderRecord, type OrderState, type OrderStatusChangedEvent } from "../types/order";
import { randomUUID } from "node:crypto";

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

  constructor(input: OrderInput, deliveryTaxStrategy: DeliveryTaxStrategy) {
    this.id = randomUUID();
    this.customer = input.customer;
    this.originAddress = input.originAddress;
    this.destinationAddress = input.destinationAddress;
    this.weight = input.weight;
    this.totalAmount = input.totalAmount;
    this.deliveryMethod = input.deliveryMethod;
    this.deliveryTaxStrategy = deliveryTaxStrategy;
    this.deliveryTax = this.deliveryTaxStrategy.calculate();
    this.currentState = {} as OrderState;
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
      status: this.status,
    };
  }

  changeStatus(newStatus: OrderStatus): void {
    if (newStatus !== this.currentState.status) {
      // const previousStatus = this.status;
      // this.status = newStatus;
      this.notifyStatusChanged(previousStatus, newStatus);
    }
  }

  private notifyStatusChanged(
    previousStatus: OrderStatus,
    newStatus: OrderStatus,
  ): void {
    const event: OrderStatusChangedEvent = {
      orderId: this.id,
      previousStatus,
      newStatus,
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
}

