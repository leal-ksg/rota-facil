import type { Order } from "../models/order";

export enum DeliveryMethod {
  STANDARD = "STANDARD",
  EXPRESS = "EXPRESS",
  PICKUP = "PICKUP",
}

export enum OrderStatus {
  PENDING = "PENDING",
  IN_TRANSIT = "IN_TRANSIT",
  DELIVERED = "DELIVERED",
  CANCELED = "CANCELED",
}

export interface OrderState {
  status: OrderStatus;
  dispatch(order: Order): void;
  deliver(order: Order): void;
  cancel(order: Order): void;
}

export interface OrderInput {
  id: string;
  customer: string;
  originAddress: string;
  destinationAddress: string;
  weight: number;
  totalAmount: number;
  deliveryMethod: DeliveryMethod;
}

export interface OrderRecord {
  id: string;
  customer: string;
  originAddress: string;
  destinationAddress: string;
  weight: number;
  totalAmount: number;
  deliveryMethod: DeliveryMethod;
  deliveryTax: number;
  status: OrderStatus;
}

export type OrderEvent =
  | {
      type: "CREATED";
      orderId: string;
      status: OrderStatus;
    }
  | {
      type: "STATUS_CHANGED";
      orderId: string;
      previousStatus: OrderStatus;
      newStatus: OrderStatus;
    };
