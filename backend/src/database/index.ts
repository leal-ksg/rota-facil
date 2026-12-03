import type { OrderRecord } from "../types/order";

interface Database {
  orders: OrderRecord[];
}

export const database: Database = {
  orders: [],
};