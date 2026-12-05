import { useState } from "react";
import "./App.css";
import OrdersList from "./components/OrdersList";
import { OrderManager } from "./components/OrderManager";
import { OrderDetails } from "./components/OrderDetails";
import type { Order } from "./types";

function App() {
  const [isCreating, setIsCreating] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const isDetailOrCreate = isCreating || selectedOrder !== null;

  function handleHeaderButton() {
    if (isCreating) {
      setIsCreating(false);
      return;
    }

    if (selectedOrder) {
      setSelectedOrder(null);
      return;
    }

    setIsCreating(true);
  }

  return (
    <div className="app-container">
      <div className="header">
        <h1>
          {isCreating
            ? "Nova Encomenda"
            : selectedOrder
              ? "Detalhes da Encomenda"
              : "Encomendas"}
        </h1>

        <button
          className="button-new"
          type="button"
          onClick={handleHeaderButton}
        >
          {isDetailOrCreate ? "← Voltar" : "Criar +"}
        </button>
      </div>

      {isCreating ? (
        <OrderManager setIsCreating={setIsCreating} />
      ) : selectedOrder ? (
        <OrderDetails
          order={selectedOrder}
          onStatusUpdated={setSelectedOrder}
        />
      ) : (
        <OrdersList onSelectOrder={setSelectedOrder} />
      )}
    </div>
  );
}

export default App;
