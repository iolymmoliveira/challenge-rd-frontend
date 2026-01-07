<h1 align="center">🔍 Recomendador de Produtos RD Station</h1>

Este projeto é parte do teste técnico para a vaga de desenvolvedor front-end na RD Station. O objetivo principal é implementar a lógica de recomendação de produtos RD Station em uma aplicação web existente.

## 🎯 Missão

Desenvolver a funcionalidade central de recomendação de produtos dentro de uma aplicação React.js pré-existente, ou seja, implementar a lógica que permite aos usuários selecionar suas preferências e funcionalidades desejadas, e então receber recomendações de produtos correspondentes.

## 🧭 Contexto

Este projeto é parte de uma etapa técnica do processo seletivo para a vaga de desenvolvedor front-end na RD Station. A estrutura básica da aplicação já está construída com React.js para o front-end e utiliza json-server para simular um servidor RESTful com dados de produtos.

O foco deve estar na implementação da lógica de recomendação e na integração desta funcionalidade com a interface do usuário existente. A aplicação já possui um layout básico utilizando Tailwind CSS.

## 🛠️ Tecnologias Utilizadas

- ⚛️ **React.js** – Para o desenvolvimento do front-end  
- 🖼️ **Tailwind CSS** – Para estilização e layout responsivo  
- 🗃️ **json-server** – Para simular um servidor RESTful com dados de produtos  
- 🧪 **Jest/Testing Library** – Para testes unitários

## ⚙️ Requisitos Técnicos

### 🟢 Versão do Node.js

Este projeto requer Node.js versão 18.3 ou superior. 
Se você não tem essa versão instalada, siga as instruções abaixo para instalá-la usando `n` ou `nvm`.

#### Usando `n` (Node Version Manager):
```bash
npm install -g n
n 18.3
```

#### Usando `nvm` (Node Version Manager):
```bash
nvm install 18.3
nvm use 18.3
```

## 🧩 Desenvolvimento

Para o teste o foco deve estar principalmente em três arquivos específicos:

1. **`App.js`**: Implementar a lógica necessária para atualizar a lista de recomendações com base nas entradas do usuário.

2. **`Form.js`**: Desenvolver a lógica para processar as entradas do usuário e gerar as recomendações apropriadas.

3. **`recommendation.service.js`**: Implementar a lógica de negócios para determinar quais produtos devem ser recomendados com base nos critérios fornecidos.


## 📋 Requisitos

- Implementar a lógica de recomendação de produtos com base nas preferências do usuário.
- Utilizar React.js para o desenvolvimento do front-end.
- Consumir a API fornecida pelo json-server para obter os dados dos produtos.
- Seguir as boas práticas de desenvolvimento e organização de código.
- Implementar testes unitários para as funcionalidades desenvolvidas.

## ▶️ Como Executar

1. Clone o repositório: `git clone https://github.com/iolymmoliveira/challenge-rd-frontend`
2. Instale as dependências: `yarn install`
3. Para instalar o projeto, execute o script `./install.sh` 
4. Inicie a aplicação: `yarn start`

### 📜 Scripts Disponíveis

- `start`: Inicia a aplicação React em modo de desenvolvimento.
- `start:frontend`: Inicia apenas a parte frontend da aplicação em modo de desenvolvimento.
- `start:backend`: Inicia apenas a parte backend da aplicação em modo de desenvolvimento.
- `dev`: Inicia simultaneamente a parte frontend e backend da aplicação em modo de desenvolvimento.

## ✅ Critérios de Aceite

1. O serviço de recomendação de produtos deve ser capaz de receber as preferências e funcionalidades desejadas do usuário através de um formulário.
2. O serviço deve retornar recomendações de produtos com base nas preferências e funcionalidades selecionadas pelo usuário.
3. Se o tipo de recomendação selecionado for "SingleProduct", o serviço deve retornar apenas um produto que corresponda melhor às preferências e funcionalidades do usuário.
4. Se o tipo de recomendação selecionado for "MultipleProducts", o serviço deve retornar uma lista de produtos que correspondam às preferências e funcionalidades do usuário.
5. Em caso de empate na seleção de produtos com base nas preferências e funcionalidades do usuário, o serviço deve retornar o último produto que atende aos critérios de seleção.
6. O serviço deve ser capaz de lidar com diferentes tipos de preferências e funcionalidades selecionadas pelo usuário.
7. O serviço deve ser modular e facilmente extensível para futuras atualizações e adições de funcionalidades.

## 🧠 **Visão Geral da Lógica de Recomendação**

A lógica de recomendação foi implementada no arquivo `recommendation.service.js` e é responsável por calcular um score para cada produto com base nas preferências e funcionalidades selecionadas pelo usuário.

Cada produto recebe:
- **+1 ponto** para cada preferência correspondente
- **+1 ponto** para cada funcionalidade correspondente

Após o cálculo:
- Os produtos são ordenados por maior score
- Em caso de empate, o último produto válido é retornado, conforme regra do desafio
- O modo de recomendação (**SingleProduct** ou **MultipleProducts**) define se será retornado um único produto ou uma lista

## 🏗️ **Decisões Técnicas**

- A lógica de recomendação foi isolada em um **service**, mantendo o código desacoplado da UI

- O uso de **Set** foi adotado para otimizar a busca de preferências e funcionalidades

- O fluxo de dados segue o padrão:

  - **`Form`** → coleta entradas do usuário

  - **`App`** → gerencia estado global

  - **`recommendation.service`** → aplica regras de negócio

Essa abordagem facilita manutenção, testes e extensibilidade.

## ⚡ **Performance**

Para melhorar a performance da lógica de recomendação:

- Foram utilizados objetos **Set** para buscas em tempo constante **O(1)**

- A complexidade do cálculo de score é **O(p + f)** por produto, onde:

  - **p** = número de preferências do produto

  - **f** = número de funcionalidades do produto

Essa solução é eficiente mesmo com aumento no número de produtos.

## 🧪 **Testes**

### ▶️ Como executar os testes

>⚠️ **Observação importante:**
>O projeto é organizado em duas pastas principais:
>- `frontend/` → aplicação React e testes
>- `backend/` → json-server (API simulada)
>
>Os testes estão localizados exclusivamente no **frontend**.

Passo a passo
```
cd frontend
yarn test
```
O comando inicia o runner de testes do React (`react-scripts test`) em modo interativo(watch mode).

### ▶️ Execução em modo watch

Os testes são executados automaticamente a cada alteração

Pressione `a` para rodar todos os testes

Pressione `q` para sair do modo watch

### ▶️ Executar testes uma única vez (CI)
```
cd frontend
yarn test --watchAll=false
```
Indicado para validação manual ou execução em pipelines de CI.

### ▶️ Escopo dos testes

Os testes atuais cobrem principalmente:

- Serviço de recomendação (`recommendation.service.js`)
- Regras de negócio:
  - Modo **SingleProduct**
  - Modo **MultipleProducts**
  - Regra de desempate
  - Casos de borda:
    - Lista de produtos vazia ou nula
    - Preferências inexistentes
    - `formData` incompleto

Os testes garantem previsibilidade e segurança na evolução da lógica de negócio.

## ℹ️ Informações Técnicas

- **Node.js:** >= 18.3  
- **JavaScript:** ES6+  
- **Gerenciador de pacotes:** Yarn  
- **Framework Front-end:** React 18  
- **Estilização:** Tailwind CSS  

## 👩‍💻 Autor

Desenvolvido por **Ioly M M Oliveira**

## 📄 Licença

Este projeto está licenciado sob a [Licença MIT](LICENSE).
