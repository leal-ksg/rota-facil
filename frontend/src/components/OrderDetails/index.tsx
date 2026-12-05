import { useState } from "react";
import type { Order, OrderStatus } from "../../types";
import { api } from "../../core/api";
import "./styles.css";

interface OrderDetailsProps {
  order: Order;
  onStatusUpdated: (updatedOrder: Order) => void;
  onBack?: () => void;
}

const STATUS_LABEL: Record<string, string> = {
  PENDING: "Pendente",
  IN_TRANSIT: "Em rota",
  DELIVERED: "Entregue",
  CANCELED: "Cancelada",
};

const DELIVERY_LABEL: Record<string, string> = {
  STANDARD: "Padrão",
  EXPRESS: "Expressa",
  PICKUP: "Retirada no Balcão",
};

export function OrderDetails({
  order,
  onStatusUpdated,
  onBack,
}: OrderDetailsProps) {
  const [isUpdating, setIsUpdating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleChangeStatus(newStatus: OrderStatus) {
    try {
      setIsUpdating(true);
      setErrorMessage(null);

      const response = await api.patch<Order>(`/orders/status/${order.id}`, {
        status: newStatus,
      });

      onStatusUpdated(response.data);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      const apiMessage =
        error?.response?.data?.message ?? "Não foi possível alterar o status.";
      setErrorMessage(apiMessage);
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <div className="order-manager-container">
      <div className="order-form">
        <div className="order-details-top">
          <span className={`status-badge status-${order.status.toLowerCase()}`}>
            {STATUS_LABEL[order.status] ?? order.status}
          </span>
        </div>

        <div className="form-row form-row--2">
          <div className="form-field">
            <label htmlFor="view-id">Código</label>
            <input id="view-id" type="text" value={order.id} readOnly />
          </div>

          <div className="form-field">
            <label htmlFor="view-customer">Cliente</label>
            <input id="view-customer" type="text" value={order.customer} readOnly />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="view-origin">Endereço de origem</label>
          <input
            id="view-origin"
            type="text"
            value={order.originAddress}
            readOnly
          />
        </div>

        <div className="form-field">
          <label htmlFor="view-destination">Endereço de destino</label>
          <input
            id="view-destination"
            type="text"
            value={order.destinationAddress}
            readOnly
          />
        </div>

        <div className="form-row form-row--3">
          <div className="form-field">
            <label htmlFor="view-weight">Peso (kg)</label>
            <input id="view-weight" type="text" value={order.weight} readOnly />
          </div>

          <div className="form-field">
            <label htmlFor="view-amount">Valor (R$)</label>
            <input
              id="view-amount"
              type="text"
              value={order.totalAmount.toFixed(2)}
              readOnly
            />
          </div>

          <div className="form-field">
            <label htmlFor="view-method">Tipo de entrega</label>
            <input
              id="view-method"
              type="text"
              value={DELIVERY_LABEL[order.deliveryMethod] ?? order.deliveryMethod}
              readOnly
            />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="view-tax">Taxa de entrega (R$)</label>
          <input
            id="view-tax"
            type="text"
            value={order.deliveryTax.toFixed(2)}
            readOnly
          />
        </div>

        {errorMessage && <p className="status-error">{errorMessage}</p>}

        {(order.status === "PENDING" || order.status === "IN_TRANSIT") && (
          <div className="status-actions">
            {order.status === "PENDING" && (
              <button
                type="button"
                className="submit-button"
                disabled={isUpdating}
                onClick={() => handleChangeStatus("IN_TRANSIT" as OrderStatus)}
              >
                Iniciar entrega (Em rota)
              </button>
            )}

            {order.status === "IN_TRANSIT" && (
              <button
                type="button"
                className="submit-button btn-deliver"
                disabled={isUpdating}
                onClick={() => handleChangeStatus("DELIVERED" as OrderStatus)}
              >
                Confirmar entrega
              </button>
            )}

            <button
              type="button"
              className="submit-button btn-cancel"
              disabled={isUpdating}
              onClick={() => handleChangeStatus("CANCELED" as OrderStatus)}
            >
              Cancelar encomenda
            </button>
          </div>
        )}

        {onBack && (
          <button type="button" className="submit-button" onClick={onBack}>
            &larr; Voltar
          </button>
        )}
      </div>
    </div>
  );
}