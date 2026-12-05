import { useForm } from "react-hook-form";
import "./styles.css";
import type { OrderInput } from "../../types";
import { api } from "../../core/api";

interface OrderManagerProps {
  setIsCreating: React.Dispatch<React.SetStateAction<boolean>>;
}

export function OrderManager({ setIsCreating }: OrderManagerProps) {
  const { register, handleSubmit } = useForm<OrderInput>();

  async function onSubmit(data: OrderInput) {
    try {
      api.post("/orders", data);
      setIsCreating(false);
    } catch (error) {
      console.log("Erro ao criar a encomenda", error);
    }
  }

  return (
    <div className="order-manager-container">
      <form className="order-form" onSubmit={handleSubmit(onSubmit)}>
        <div className="form-row form-row--2">
          <div className="form-field">
            <label htmlFor="originAddress">Código</label>
            <input
              id="id"
              type="text"
              placeholder="Código da encomenda"
              {...register("id")}
            />
          </div>

          <div className="form-field">
            <label htmlFor="destinationAddress">Cliente</label>
            <input
              id="customer"
              type="text"
              placeholder="Nome do cliente"
              {...register("customer")}
            />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="originAddress">Endereço de origem</label>
          <input
            id="originAddress"
            type="text"
            placeholder="Rua, bairro ou número"
            {...register("originAddress")}
          />
        </div>

        <div className="form-field">
          <label htmlFor="destinationAddress">Endereço de destino</label>
          <input
            id="destinationAddress"
            type="text"
            placeholder="Rua, bairro ou número"
            {...register("destinationAddress")}
          />
        </div>

        <div className="form-row form-row--3">
          <div className="form-field">
            <label htmlFor="weight">Peso (kg)</label>
            <input
              id="weight"
              type="number"
              step="0.01"
              placeholder="0.00"
              {...register("weight", { valueAsNumber: true })}
            />
          </div>

          <div className="form-field">
            <label htmlFor="totalAmount">Valor (R$)</label>
            <input
              id="totalAmount"
              type="number"
              step="0.01"
              placeholder="0.00"
              {...register("totalAmount", { valueAsNumber: true })}
            />
          </div>

          <div className="form-field">
            <label htmlFor="deliveryMethod">Tipo de entrega</label>
            <select id="deliveryMethod" {...register("deliveryMethod")}>
              <option value="STANDARD">Padrão</option>
              <option value="EXPRESS">Expressa</option>
              <option value="PICKUP">Retirada no Balcão</option>
            </select>
          </div>
        </div>

        <button type="submit" className="submit-button">
          Cadastrar encomenda
        </button>
      </form>
    </div>
  );
}
