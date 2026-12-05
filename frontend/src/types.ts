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

export const STATUS_LABEL: Record<string, string> = {
  PENDING: "Pendente",
  IN_TRANSIT: "Em rota",
  DELIVERED: "Entregue",
  CANCELED: "Cancelada",
};

export const DELIVERY_LABEL: Record<string, string> = {
  STANDARD: "Padrão",
  EXPRESS: "Expressa",
  PICKUP: "Retirada no Balcão",
};

export interface OrderInput {
  id: string;
  customer: string;
  originAddress: string;
  destinationAddress: string;
  weight: number;
  totalAmount: number;
  deliveryMethod: DeliveryMethod;
}

export interface Order {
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