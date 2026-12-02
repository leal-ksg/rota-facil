import { Router, type Request, type Response } from "express";

import { validationMiddleware } from "../middlewares/validation-middleware";
import { orderSchema } from "../schemas/order";
import { defineDeliveryTaxStrategy } from "../strategies/delivery-tax-strategy";
import { Order } from "../models/order";
import { database } from "../database";

export const router = Router();

router.post(
  "/orders",
  validationMiddleware(orderSchema),
  (req: Request, res: Response) => {
    const deliveryTaxStrategy = defineDeliveryTaxStrategy(
      req.body.deliveryMethod,
    );

    const order = new Order(req.body, deliveryTaxStrategy);
    const record = order.toRecord();

    database.orders.push(record);

    return res.status(201).json(record);
  },
);
