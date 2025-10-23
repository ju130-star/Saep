# EstoqueTools

## Contexto do Projeto

Desenvolver um sistema web para uma fabricante de ferramentas que permita ao usuário do almoxarifado cadastrar produtos, controlar entrada e saída de estoque, emitir alertas automáticos para níveis mínimos e registrar histórico completo das movimentações com identificação do responsável e data. O sistema utiliza a linguagem TypeScript/JavaScript para o frontend e JavaScript para o backend simulado, com banco de dados baseado em JSON Server para simulação de dados RESTful.

## Requisitos Funcionais Detalhados

1. **Autenticação de Usuários**: O sistema deve permitir login com credenciais válidas (admin/user) e exibir mensagens de erro para credenciais inválidas.
2. **Página Inicial**: Exibir nome do usuário logado, opções de logout e navegação para cadastro de produtos e gestão de estoque.
3. **Cadastro de Produtos**: Listar produtos com filtro por nome, permitir inserção, edição, exclusão e validação de dados (ex: nome obrigatório, quantidade numérica).
4. **Gestão de Estoque**: Listar produtos alfabeticamente, permitir seleção para movimentação (entrada/saída), registrar data e quantidade, alertar se estoque abaixo do mínimo.
5. **Persistência de Dados**: Usar JSON Server para simular API RESTful com endpoints para usuários, produtos e movimentações.
6. **Tratamento de Erros**: Exibir mensagens claras para falhas de rede, dados inválidos ou operações não autorizadas.
7. **Responsividade**: Interfaces devem funcionar em diferentes tamanhos de tela.

## Diagrama Entidade-Relacionamento (DER)

Modelo básico do banco de dados:

```
Usuários (Users)
- id: int (PK)
- username: string
- password: string
- role: string (admin/user)

Produtos (Products)
- id: int (PK)
- name: string
- quantity: int
- min_stock: int

Movimentações (Movements)
- id: int (PK)
- product_id: int (FK -> Products.id)
- type: string (entrada/saída)
- quantity: int
- date: string
```

Diagrama de Classe em Código (Mermaid):

```mermaid
classDiagram
    class User {
        +int id
        +string username
        +string password
        +string role
    }

    class Product {
        +int id
        +string name
        +int quantity
        +int min_stock
    }

    class Movement {
        +int id
        +int product_id
        +string type
        +int quantity
        +string date
    }

    User ||--o{ Product : manages
    Product ||--o{ Movement : has
```

## Banco de Dados Usado

O projeto utiliza **JSON Server** como simulação de banco de dados para desenvolvimento e testes. O JSON Server cria uma API RESTful baseada em um arquivo JSON (`db.json`), permitindo operações CRUD sem necessidade de um SGBD real. Este banco foi escolhido por sua simplicidade e rapidez na prototipagem, evitando a necessidade de configurar um SGBD completo durante o desenvolvimento.

- **Arquivo de Dados**: `db.json` na raiz do projeto.
- **Porta**: 3009.
- **Comando para Executar**: `npx json-server --watch db.json --port 3009`.

## Script para Criação e População Inicial do Banco

O script é o arquivo `db.json` localizado na raiz do projeto. Ele contém dados iniciais para usuários, produtos e movimentações.


## Arquitetura Básica e Tecnologias

- **Arquitetura**: Frontend (Angular) separado do backend simulado (JSON Server). Comunicação via HTTP RESTful.
- **Tecnologias Recomendadas**:
  - Frontend: Angular 20.3.7 (Standalone Components) para UI responsiva.
  - Backend: JSON Server para simulação de API (porta 3009).
  - Linguagem: TypeScript/JavaScript.
  - Estilização: CSS puro.
  - Testes: Karma/Jasmine para unitários, Cypress para E2E.
- **Justificativa**: Angular para aplicações web robustas; JSON Server para prototipagem rápida sem SGBD real; escolha baseada em simplicidade e compatibilidade com Node.js.

## Principais Telas e Funcionalidades

- **Login**: Formulário com username/password. Fluxo: Inserir credenciais -> Validar -> Redirecionar para Home ou erro.
- **Home**: Exibe "Bem-vindo, [username]" e botões para Prod-Reg e Stock-Mgmt. Logout redireciona para Login.
- **Prod-Reg**: Lista produtos com filtro. Botões para Add/Edit/Delete. Validação: Nome não vazio, quantidade >=0.
- **Stock-Mgmt**: Lista produtos alfabética. Selecionar produto -> Escolher entrada/saída -> Inserir quantidade/data -> Salvar. Alerta se quantity < min_stock.

## Casos de Teste

- **Login Válido**: Username "admin", password "admin123" -> Redirecionar para Home.
- **Login Inválido**: Username "wrong", password "wrong" -> Mensagem "Credenciais inválidas".
- **Cadastro Produto**: Inserir nome "Novo Produto", quantity 10 -> Produto adicionado à lista.
- **Editar Produto**: Selecionar produto -> Alterar nome -> Salvar -> Lista atualizada.
- **Excluir Produto**: Selecionar produto -> Confirmar exclusão -> Produto removido.
- **Movimentação Entrada**: Selecionar produto, type "entrada", quantity 5 -> Quantity aumenta.
- **Movimentação Saída**: Selecionar produto, type "saída", quantity 3 -> Quantity diminui, alerta se < min_stock.
- **Filtro Produtos**: Digitar "Prod" -> Lista filtrada.
- **Logout**: Clicar Logout -> Redirecionar para Login.

Ferramentas: Karma para unitários, Cypress para E2E. Ambiente: Node.js 18+, navegador Chrome.

## Requisitos de Infraestrutura

- **SGBD**: JSON Server (simulação, sem SGBD real).
- **Linguagem**: TypeScript 5.9.2, JavaScript.
- **Versões**: Angular 20.3.7, Node.js 18+.
- **Sistema Operacional**: Windows 11, compatível com Linux/Mac via Node.js.

## Comandos para Criar Projeto e Configurar

Para criar novo projeto Angular:

```bash
npm install -g @angular/cli
ng new estoque-tools --standalone
cd estoque-tools
npm install json-server
```

Configurar JSON Server: Criar `db.json` com dados iniciais, executar `npx json-server --watch db.json --port 3009`.

## Funcionalidades

O sistema permite ao usuário do almoxarifado:

- **Cadastrar Produtos**: Inserir, editar, excluir e listar produtos com filtros por nome.
- **Controlar Entrada e Saída de Estoque**: Registrar movimentações de entrada e saída, atualizando automaticamente o estoque.
- **Emitir Alertas Automáticos**: Alertas para níveis mínimos de estoque.
- **Registrar Histórico Completo**: Movimentações com identificação do responsável e data.

## Linguagem Utilizada

- **Frontend**: TypeScript (para desenvolvimento de componentes Angular) e JavaScript (para lógica de aplicação e interações).
- **Backend Simulado**: JavaScript (para execução do JSON Server).

## Tecnologias Utilizadas

- **Frontend**: Angular 20.3.7 com Standalone Components.
- **Backend Simulado**: JSON Server (porta 3009).
- **Estilização**: CSS puro.
- **HTTP Client**: Para comunicação com a API.

## Banco de Dados

- **Tipo**: JSON Server (simulação de banco de dados RESTful baseado em arquivo JSON).
- **Arquivo de Dados**: `db.json` localizado na raiz do projeto.
- **Porta**: 3009.
- **Comando para Executar**: `npx json-server --watch db.json --port 3009`.
- **Estrutura**:
  - Usuários: id, username, password, name.
  - Produtos: id, name, description, category, stock, minStock, unit, variations.
  - Movimentações: id, productId, type, quantity, date, user, reason.
- **Justificativa**: Escolhido por simplicidade e rapidez na prototipagem, evitando configuração de SGBD real durante desenvolvimento. Para produção, migrar para PostgreSQL ou MySQL.
- **Dados Iniciais**:
  - Usuários: Administrador (username: Administrador, password: 123456), Usuário (username: Usuário, password: 123456).
  - Produtos: Martelo de Cabo de Madeira (stock: 50, minStock: 10), Chave de Fenda Phillips (stock: 30, minStock: 5), Alicate Universal (stock: 25, minStock: 8).
  - Movimentações: Entradas iniciais para os produtos acima.

## Instalação e Execução

- Node.js (versão 18 ou superior).
- Angular CLI instalado globalmente: `npm install -g @angular/cli`.

### Passos para Executar

1. **Clone ou baixe o projeto**:
   ```bash
   git clone <url-do-repositorio>
   cd estoque-tools
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Inicie o JSON Server (API simulada)**:
   ```bash
   npx json-server --watch db.json --port 3009
   ```

4. **Inicie o servidor de desenvolvimento Angular**:
   ```bash
   ng serve --port 4200
   ```

5. **Acesse a aplicação**:
   - Abra o navegador e vá para `http://localhost:4200/`.
   - Faça login com:
     - Usuário: `Administrador` ou `Usuário`
     - Senha: `123456`

## Estrutura do Projeto

- `src/app/`: Código fonte da aplicação.
  - `login/`: Componente de login.
  - `home/`: Página inicial.
  - `prod-reg/`: Cadastro de produtos.
  - `stock-mgmt/`: Gerenciamento de estoque.
- `db.json`: Dados simulados para a API (usuários, produtos, movimentos).

## Endpoints da API

- `GET /users`: Lista usuários.
- `GET /products`: Lista produtos.
- `POST /products`: Adiciona produto.
- `PUT /products/:id`: Edita produto.
- `DELETE /products/:id`: Exclui produto.
- `GET /movements`: Lista movimentos de estoque.
- `POST /movements`: Registra movimento.

## Build

Para gerar o build de produção:

```bash
ng build
```

Os arquivos serão gerados em `dist/estoque-tools/`.

## Testes

### Testes Unitários

Execute testes unitários com Karma e Jasmine:

```bash
ng test
```

Os testes unitários cobrem:
- Componentes (login, home, prod-reg, stock-mgmt): Verificam a lógica de autenticação, navegação, CRUD de produtos e gerenciamento de estoque.
- Serviços HTTP: Simulam chamadas para a API e verificam tratamento de erros.
- Pipes e diretivas: Validação de dados e formatação.

### Testes de Integração

- Testes de componentes com dependências: Verificam a interação entre componentes e serviços.
- Testes de roteamento: Garantem que as rotas funcionem corretamente (login -> home, navegação entre módulos).

### Testes End-to-End (E2E)

Para testes E2E, configure um framework como Cypress ou Protractor:

```bash
ng e2e
```

Cenários de teste E2E possíveis:
- **Login**: Inserir credenciais válidas/inválidas e verificar redirecionamento.
- **Cadastro de Produtos**: Adicionar, editar e excluir produtos, verificar persistência no JSON Server.
- **Gerenciamento de Estoque**: Registrar entradas/saídas, verificar alertas de estoque baixo.
- **Fluxo Completo**: Login -> Home -> Cadastro -> Gerenciamento -> Logout.

### Testes Manuais

Execute manualmente no navegador (http://localhost:4200/):
- **Autenticação**: Teste login com usuários admin/user, logout.
- **Navegação**: Verifique links e botões de navegação.
- **CRUD Produtos**: Adicione produtos, filtre por nome, edite/exclua.
- **Estoque**: Selecione produto, registre movimento, verifique atualização de estoque e alertas.
- **Responsividade**: Teste em diferentes tamanhos de tela.
- **Erros**: Simule falhas de rede, dados inválidos.

### Cobertura de Testes

Para verificar cobertura:

```bash
ng test --code-coverage
```

A cobertura deve incluir pelo menos 80% das linhas de código, focando em lógica crítica como validações e chamadas HTTP.

## Contribuição

1. Faça um fork do projeto.
2. Crie uma branch para sua feature: `git checkout -b feature/nova-feature`.
3. Commit suas mudanças: `git commit -m 'Adiciona nova feature'`.
4. Push para a branch: `git push origin feature/nova-feature`.
5. Abra um Pull Request.

## Licença

Este projeto é de código aberto e está sob a licença MIT.
