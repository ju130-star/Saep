# Almoxerifado


## Visão Geral

O **EstoqueTools** é um sistema web para fabricantes de ferramentas, desenvolvido para permitir o controle completo de produtos em almoxarifados. Ele possibilita:

- Cadastro de produtos;
- Controle de entradas e saídas de estoque;
- Alertas automáticos para níveis mínimos de estoque;
- Registro detalhado de movimentações, com identificação do responsável e data.

O frontend é desenvolvido em **Angular 17** # Comandos atualizados
npm install -g @angular/cli@17
ng new almoxerifado --standalone
cd almoxerifado
npm install json-serverProdutos (Products)
Produtos (Products)
- id: number (PK)  // mudado de string para number
- name: string
- description: string
- category: string
- stock: number    // mudado de estoque para stock
- minStock: number // mudado de min_estoque para minStock
- unit: stringAPI Endpoints:
- GET /api/users
- GET /api/products
- POST /api/products
- PUT /api/products/:id
- DELETE /api/products/:id
- GET /api/movements
- POST /api/movements **JSON Server** para uma API RESTful baseada em JSON.  

---

## Funcionalidades Principais

1. **Autenticação de Usuários**
   - Login com credenciais válidas (Administrador/Usuário);
   - Mensagens de erro para credenciais inválidas;
   - Logout seguro.

2. **Página Inicial (Home)**
   - Exibe o nome do usuário logado;
   - Botões de navegação para cadastro de produtos e gestão de estoque;
   - Opção de logout.

3. **Cadastro de Produtos**
   - Listagem de produtos com filtro por nome;
   - Inserção, edição e exclusão de produtos;
   - Validação de campos (nome obrigatório, estoque numérico, etc.).

4. **Gestão de Estoque**
   - Listagem de produtos em ordem alfabética;
   - Seleção de produtos para movimentação (entrada/saída);
   - Registro de quantidade, data e motivo;
   - Alertas automáticos para estoque abaixo do mínimo.

5. **Persistência de Dados**
   - Simulada via **JSON Server** com endpoints RESTful;
   - CRUD completo para usuários, produtos e movimentações.

6. **Responsividade**
   - Interfaces compatíveis com diferentes tamanhos de tela;
   - Design funcional e intuitivo.

---

## Diagrama de Dados

### Estrutura do Banco (JSON Server)


Modelo básico do banco de dados:

```
Usuários (Users)
- id: int (PK)
- username: string
- password: string
- role: string (admin/user)

Produtos (Products)
- id: string (PK)
- name: string
- description: string
- category: string
- estoque: int
- unit: string
- variations: array
- quantity: int
- min_estoque: int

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
        +string id
        +string name
        +string description
        +string category
        +int stock
        +int minStock
        +string unit
        +array variations
    }

    class Movement {
        +string id
        +string productId
        +string type
        +int quantity
        +string date
        +string user
        +string reason
    }

    User ||--o{ Product : manages
    Product ||--o{ Movement : has
```

## Banco de Dados Usado

O projeto utiliza **JSON Server** como simulação de banco de dados para desenvolvimento e testes. 

- *Arquivo de Dados*: `db.json` na raiz do projeto.
- *Porta*: 3012.
- *Comando para Executar*: `npx json-server --watch db.json --port 3012`.

## Script para Criação e População Inicial do Banco

O script é o arquivo `db.json` localizado na raiz do projeto. Ele contém dados iniciais para usuários, produtos e movimentações.


## Arquitetura Básica e Tecnologias

# Sistema Web - Frontend Angular + Backend Simulado

## Descrição
Este projeto é um sistema web desenvolvido com **Angular** no frontend e **JSON Server** como backend simulado. O objetivo é permitir a prototipagem rápida de uma aplicação web interativa, com operações de CRUD, sem a necessidade de um banco de dados real.

## Arquitetura
- **Frontend**: Angular 20 (Standalone Components)  
- **Backend**: JSON Server (API mock) na porta3012  
- **Comunicação**: HTTP RESTful  

## Tecnologias
- **Linguagens**: TypeScript, JavaScript  
- **Estilização**: CSS puro  
- **Testes**:
  - Unitários: Jasmine/Karma  
  - E2E: Cypress  

## Motivação
- Angular permite construir aplicações web escaláveis, reativas e com manutenção facilitada.  
- JSON Server possibilita simular rapidamente APIs RESTful, acelerando o desenvolvimento e testes.  
- TypeScript/JavaScript garantem integração fluida com Node.js e facilitam a manutenção do código.  

## Como Executar
1. Instale dependências do frontend:
   ```bash
   npm install


## Principais Telas e Funcionalidades

- **Login**:  
  Formulário para inserção de **usuário** e **senha**.  
  **Fluxo**: Inserir credenciais → Validar → Redirecionar para a tela Home ou exibir mensagem de erro.  

- **Home**:  
  Exibe mensagem de boas-vindas: "Bem-vindo, [username]".  
  Botões de navegação para **Cadastro de Produtos** e **Estoque**.  
  O botão **Logout** redireciona de volta para a tela de Login.  

- **Cadastro de Produtos (Produto)**:  
  Lista todos os produtos com opção de filtro por nome ou categoria.  
  Botões para **Adicionar**, **Editar** e **Excluir** produtos.  
  **Validações**:  
  - Nome do produto não pode estar vazio.  
  - Quantidade mínima deve ser maior ou igual a 0.  

- **Estoque**:  
  Lista produtos em ordem alfabética.  
  Permite selecionar um produto e registrar **entrada** ou **saída** de itens.  
  Para cada operação, é necessário inserir **quantidade** e **data**.  
  Exibe alerta caso a quantidade do produto fique abaixo do **estoque mínimo**.


## Casos de Teste

- **Login Válido**:  
  Inserir **usuário** "admin" e **senha** "admin123" → Redirecionar para a tela Home.  

- **Login Inválido**:  
  Inserir **usuário** "wrong" e **senha** "wrong" → Exibir mensagem "Credenciais inválidas".  

- **Cadastro de Produto**:  
  Inserir nome "Novo Produto" e **quantidade** 10 → Produto adicionado à lista.  

- **Editar Produto**:  
  Selecionar um produto → Alterar nome ou quantidade → Salvar → Lista atualizada.  

- **Excluir Produto**:  
  Selecionar um produto → Confirmar exclusão → Produto removido da lista.  

- **Movimentação - Entrada**:  
  Selecionar produto, escolher tipo "Entrada", inserir **quantidade** 5 → Quantidade do produto aumenta.  

- **Movimentação - Saída**:  
  Selecionar produto, escolher tipo "Saída", inserir **quantidade** 3 → Quantidade do produto diminui; alerta se ficar abaixo do **estoque mínimo**.  

- **Filtro de Produtos**:  
  Digitar "Prod" → Lista exibida apenas com produtos correspondentes ao filtro.  

- **Logout**:  
  Clicar no botão **Logout** → Redirecionar para a tela de Login.  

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
ng new almoxerifado - O frontend é desenvolvido em **Angular 17** (não 20, pois ainda não existe)
cd almoxerifado
npm install json-server
```

Configurar JSON Server: Criar `db.json` com dados iniciais, executar `npx json-server --watch db.json --port 3012`.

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
- **Backend Simulado**: JSON Server (porta3012).
- **Estilização**: CSS puro.
- **HTTP Client**: Para comunicação com a API.

## Banco de Dados

- **Tipo**: JSON Server (simulação de banco de dados RESTful baseado em arquivo JSON).
- **Arquivo de Dados**: `db.json` localizado na raiz do projeto.
- **Porta**:3012.
- **Comando para Executar**: `npx json-server --watch db.json --port3012`.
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
   cd almoxerifado
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Inicie o JSON Server (API simulada)**:
   ```bash
   npx json-server --watch db.json --port3012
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

Os arquivos serão gerados em `dist/almoxerifado/`.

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



