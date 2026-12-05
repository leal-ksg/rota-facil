import { useEffect, useState } from "react";
import type { Order } from "../../types";
import { api } from "../../core/api";
import "./styles.css";

interface OrdersListProps {
  onSelectOrder: (order: Order) => void;
}

const STATUS_LABEL: Record<string, string> = {
  PENDING: "Pendente",
  IN_TRANSIT: "Em rota",
  DELIVERED: "Entregue",
  CANCELED: "Cancelada",
};

export default function OrdersList({ onSelectOrder }: OrdersListProps) {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const response = await api.get("/orders");
        setOrders(response.data);
      } catch (error) {
        console.error("Erro ao buscar as encomendas:", error);
      }
    }

    fetchOrders();
  }, []);

  return (
    <section className="orders-container">
      {orders.length > 0 ? (
        <ul className="orders-grid">
          {orders.map((order) => (
            <li
              key={order.id}
              className="order-card"
              onClick={() => onSelectOrder(order)}
              style={{ cursor: "pointer" }}
            >
              <div className="order-card-header">
                <span className="order-id" title={order.id}>
                  #{order.id.slice(0, 8)}
                </span>
                <span
                  className={`status-badge status-${order.status.toLowerCase()}`}
                >
                  {STATUS_LABEL[order.status] ?? order.status}
                </span>
              </div>

              <div className="order-card-body">
                <p className="order-customer">{order.customer}</p>
                {order.destinationAddress && (
                  <p className="order-address">{order.destinationAddress}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="orders-empty">Nenhuma encomenda cadastrada.</p>
      )}
    </section>
  );
}