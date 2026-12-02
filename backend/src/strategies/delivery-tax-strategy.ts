import { DeliveryMethod } from "../types/order";

export interface DeliveryTaxStrategy {
  calculate(): number;
}

export class ExpressDeliveryTaxStrategy implements DeliveryTaxStrategy {
  calculate(): number {
    return 20;
  }
}

export class StandardDeliveryTaxStrategy implements DeliveryTaxStrategy {
  calculate(): number {
    return 10;
  }
}

export class PickupDeliveryTaxStrategy implements DeliveryTaxStrategy {
  calculate(): number {
    return 0;
  }
}

export function defineDeliveryTaxStrategy(
  deliveryMethod: DeliveryMethod,
): DeliveryTaxStrategy {
  switch (deliveryMethod) {
    case DeliveryMethod.EXPRESS:
      return new ExpressDeliveryTaxStrategy();
    case DeliveryMethod.STANDARD:
      return new StandardDeliveryTaxStrategy();
    case DeliveryMethod.PICKUP:
      return new PickupDeliveryTaxStrategy();
  }
}
