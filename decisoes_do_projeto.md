# Decisões de Projeto — RotaFácil

## 1. Funcionalidades Implementadas
- [X] Cadastro de encomendas
- [X] Listagem / consulta de encomendas
- [X] Atualização de status
- [X] Regras / ações implementadas (descreva brevemente)
   Foram implementadas as regras de cálculo das taxas de entrega. Entregas expressas tem taxa fixa de 20 reais. As padrões custam 10 reais e a retirada 
   balcão é gratuita.

    Também, sempre que o status da encomenda muda, é enviado um email informando da mudança e um log de auditoria é criado.     

## 2. Como Executar e Testar

### Passos para rodar a API:

Acesse a pasta "backend", instale as dependências e inicie o servidor:

```bash
npm install
npm run dev
```

A API será iniciada na porta `3001` (base `/api/v1`). Não precisa de arquivo `.env`.


### Passos para rodar a Web:

Acesse a pasta do frontend e instale as dependências:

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


- Roteiro rápido de teste (2 a 3 passos para validar o fluxo):

1. **Listagem inicial:** Abra a aplicação no navegador e veja a tela **Encomendas**, que exibe os cards das encomendas cadastradas ou o aviso de lista vazia.
2. **Cadastrar encomenda:** Clique em **Criar +**, preencha código, cliente, endereço de origem, endereço de destino, peso, valor e tipo de entrega, e clique em **Cadastrar encomenda**.
3. **Consultar detalhes e taxa:** Na listagem, clique no card da encomenda recém-criada para abrir **Detalhes da Encomenda** e conferir os dados preenchidos, o status inicial (`Pendente`) e a taxa de entrega calculada.
4. **Avançar o estado da encomenda**
   - Com o status em **Pendente**, clique em **Iniciar entrega (Em rota)** e verifique a atualização do badge para **Em rota** (e o registro no console da API).
   - Em seguida, clique em **Confirmar entrega** e verifique que o status muda para **Entregue** e os botões de transição não são mais exibidos.
5. **Testar cancelamento:** Cadastre uma nova encomenda, abra seus detalhes e clique em **Cancelar encomenda** para validar a transição para **Cancelada** e o bloqueio de novas alterações.
6. **Testar regras de estado:** Cadastre uma nova encomenda, abra seus detalhes e clique em **Iniciar entrega**. Depois, clique novamente na encomenda em rota e clique em cancelar. Um erro deve aparecer na tela indicando que não é possível cancelar uma entrega em rota.

## 3. Padrões de Projeto Escolhidos (3 padrões)

### Padrão 1: [State] ([Comportamental])
- **Onde foi aplicado:** [Aplicado no backend, na pasta "src/states" e na classe "Order"]
- **Problema / variação que resolve:** [A encomenda precisava alternar seu estado de forma consistente, então eu implementei esse padrão para fazer as transições válidas conforme cada estado.]
- **Por que essa escolha (e não um `if/else` ou código direto)?:** [Porque à medida que as funcionalidades de cada estado crescessem, os if/else também cresceriam e a manutenção ia ficar mais difícil. Usando estado, a lógica fica toda desacoplada da classe Order.]

### Padrão 2: [Observer] ([Comportamental])
- **Onde foi aplicado:** [Aplicado no backend, na pasta "src/observers" e na classe "Order"]
- **Problema / variação que resolve:** [O sistema precisava enviar notificações por e-mail e registrar logs sempre que os status da encomenda mudassem, e esse padrão faz isso de maneira muito simples]
- **Por que essa escolha:** [Porque ao invés de o objeto de Email e Log precisarem sempre verificar se os status mudarem, fica muito melhor o próprio objeto Order notificá-los, pois é ele quem gerencia a mudança.]

### Padrão 3: [Strategy] ([Comportamental])
- **Onde foi aplicado:** [Aplicado no backend, na pasta "src/strategies" e na classe "Order"]
- **Problema / variação que resolve:** [Cada tipo de entrega tem seu próprio cálculo de taxa e isso pode variar no futuro.]
- **Por que essa escolha:** [Hoje a regra até que é simples porque o valor é fixo e a regra não é complexa, mas se o sistema crescer e as regras ficarem maiores, o código já fica todo isolado em cada strategy e desacoplado da classe Order.]