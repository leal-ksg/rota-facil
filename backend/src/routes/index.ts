import { Router, type Request, type Response } from "express";

import { validationMiddleware } from "../middlewares/validation-middleware";
import { orderSchema, orderStatusSchema } from "../schemas/order";
import { defineDeliveryTaxStrategy } from "../strategies/delivery-tax-strategy";
import { Order } from "../models/order";
import { database } from "../database";
import { HttpError } from "../types/core";
import { createState } from "../states/order-state";
import { OrderStatus } from "../types/order";

export const router = Router();

router.get("/orders", (req: Request, res: Response) => {
  return res.status(200).json(database.orders);
});

router.post(
  "/orders",
  validationMiddleware(orderSchema),
  (req: Request, res: Response) => {
    const index = database.orders.findIndex((o) => o.id === req.body.id);
    const storedOrder = database.orders[index];

    if (storedOrder)
      throw new HttpError("Já existe uma encomenda com este código", 404);

    const deliveryTaxStrategy = defineDeliveryTaxStrategy(
      req.body.deliveryMethod,
    );

    const order = new Order(req.body, deliveryTaxStrategy);
    const record = order.toRecord();

    database.orders.push(record);
    order.notifyCreated();

    return res.status(201).json(record);
  },
);

router.patch(
  "/orders/status/:orderId",
  validationMiddleware(orderStatusSchema),
  (req: Request, res: Response) => {
    const { orderId } = req.params;

    if (!orderId) throw new HttpError("Informe o código da encomenda");

    const index = database.orders.findIndex((o) => o.id === orderId);
    const storedOrder = database.orders[index];

    if (!storedOrder || index === -1)
      throw new HttpError("A encomenda não existe", 404);

    const deliveryTaxStrategy = defineDeliveryTaxStrategy(
      storedOrder.deliveryMethod,
    );

    const order = new Order(storedOrder, deliveryTaxStrategy);

    switch (req.body.status) {
      case OrderStatus.IN_TRANSIT:
        order.dispatch();
        break;

      case OrderStatus.DELIVERED:
        order.deliver();
        break;

      case OrderStatus.CANCELED:
        order.cancel();
        break;

      case OrderStatus.PENDING:
        throw new HttpError(
          "Não é permitido retornar o pedido para pendente",
          422,
        );
    }

    const record = order.toRecord();

    database.orders[index] = record;

    return res.status(200).json(record);
  },
);
