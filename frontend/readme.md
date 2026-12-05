# RotaFácil

Aplicação web para controle de encomendas, cálculo de taxas por modalidade de entrega, transições de status.

## Como Executar

### 1. Backend

Acesse a pasta "backend", instale as dependências e inicie o servidor:

```bash
npm install
npm run dev
```

A API será iniciada na porta `3001` (base `/api/v1`). Não precisa de arquivo `.env`.

### 2. Frontend

Em outro terminal, acesse a pasta do frontend e instale as dependências:

```bash
npm install
```

Crie um arquivo `.env` na raiz do frontend com a URL base da API:

```env
VITE_API_URL=http://localhost:3001/api/v1
```

Em seguida, inicie o servidor do Vite:

```bash
npm run dev
```

Acesse o endereço exibido no terminal (`http://localhost:5173`).

## Roteiro Rápido de Teste

1. **Listagem inicial:** Abra a aplicação no navegador e veja a tela **Encomendas**, que exibe os cards das encomendas cadastradas ou o aviso de lista vazia.
2. **Cadastrar encomenda:** Clique em **Criar +**, preencha código, cliente, endereço de origem, endereço de destino, peso, valor e tipo de entrega, e clique em **Cadastrar encomenda**.
3. **Consultar detalhes e taxa:** Na listagem, clique no card da encomenda recém-criada para abrir **Detalhes da Encomenda** e conferir os dados preenchidos, o status inicial (`Pendente`) e a taxa de entrega calculada.
4. **Avançar o estado da encomenda**
   - Com o status em **Pendente**, clique em **Iniciar entrega (Em rota)** e verifique a atualização do badge para **Em rota** (e o registro no console da API).
   - Em seguida, clique em **Confirmar entrega** e verifique que o status muda para **Entregue** e os botões de transição não são mais exibidos.
5. **Testar cancelamento:** Cadastre uma nova encomenda, abra seus detalhes e clique em **Cancelar encomenda** para validar a transição para **Cancelada** e o bloqueio de novas alterações.
6. **Testar regras de estado:** Cadastre uma nova encomenda, abra seus detalhes e clique em **Iniciar entrega**. Depois, clique novamente na encomenda em rota e clique em cancelar. Um erro deve aparecer na tela indicando que não é possível cancelar uma entrega em rota.
