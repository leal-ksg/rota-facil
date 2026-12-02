import type { OrderRecord } from "../models/order";

interface Database {
  orders: OrderRecord[];
}

export const database: Database = {
  orders: [],
};