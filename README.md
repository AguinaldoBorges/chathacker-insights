# ChatHacker Insights

ChatHacker Insights é uma aplicação Full Stack para transformar planilhas em análises visuais e respostas inteligentes com IA.

O usuário envia um arquivo CSV, Excel ou JSON, a aplicação processa os dados com Python, gera KPIs, gráficos, prévias da tabela e permite fazer perguntas em linguagem natural sobre o dataset.

<p align="center">
  <img src="docs/architecture.png" alt="Arquitetura do ChatHacker Insights" width="850">
</p>

---

## Objetivo do projeto

Este projeto foi criado para portfólio profissional com foco em vagas de Desenvolvedor Full Stack Pleno.

Ele demonstra conhecimento prático em:

- desenvolvimento Full Stack;
- Python para processamento de dados;
- APIs REST;
- upload e leitura de arquivos;
- visualização de dados;
- integração com IA generativa;
- arquitetura separada entre frontend e backend;
- decisões técnicas explicáveis em entrevista.

---

## Problema que o projeto resolve

Muitas empresas têm informações importantes presas em planilhas, mas nem sempre possuem uma equipe de BI ou dados disponível para transformar esses arquivos em insights rápidos.

O ChatHacker Insights resolve isso permitindo que o usuário:

1. envie uma planilha;
2. visualize indicadores automaticamente;
3. veja gráficos iniciais;
4. faça perguntas sobre os dados;
5. receba um resumo executivo com IA.

---

## Stack utilizada

### Frontend

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Recharts

<p align="center">
  <img src="docs/frontend.png" alt="Arquitetura do ChatHacker Insights" width="850">
</p>

### Backend

- Python 3.12
- FastAPI
- SQLAlchemy
- Pandas
- DuckDB
- SQLite
- Gemini API

<p align="center">
  <img src="docs/backend.png" alt="Arquitetura do ChatHacker Insights" width="850">
</p>

### Infraestrutura

- Docker
- Docker Compose
- REST API
- CORS configurado

---

## Arquitetura

```text
Frontend Next.js
    |
    | REST API
    v
Backend FastAPI
    |
    |-- Pandas: leitura e tratamento de CSV, Excel e JSON
    |-- DuckDB: consultas analíticas em memória
    |-- Gemini: geração de resumo executivo
    |-- SQLite: armazenamento dos metadados dos datasets
```

### Por que separar frontend e backend?

Porque essa arquitetura se aproxima mais de aplicações reais de mercado. O frontend fica responsável pela experiência do usuário e visualização dos dados, enquanto o backend fica responsável pelo processamento, persistência e integração com IA.

---

## Decisões técnicas

### Por que Python?

Python foi escolhido porque é uma das linguagens mais fortes para processamento de dados. Bibliotecas como Pandas e DuckDB permitem carregar, analisar e resumir arquivos com muita produtividade.

### Por que FastAPI?

FastAPI foi escolhido por ser moderno, rápido, simples e muito utilizado em APIs Python. Ele também possui documentação automática via Swagger.

Após iniciar o backend, acesse:

```text
http://localhost:8000/docs
```

### Por que SQLite?

SQLite foi escolhido porque o objetivo é facilitar a execução do projeto por recrutadores e avaliadores. Não é necessário instalar PostgreSQL, Docker ou configurar banco externo para testar a aplicação.

Como o projeto utiliza SQLAlchemy, a migração para PostgreSQL seria simples em um cenário de produção.

### Por que DuckDB?

DuckDB foi usado para consultas analíticas em memória. Ele é excelente para trabalhar com arquivos tabulares e permite executar análises rápidas sem exigir um banco analítico externo.

### Por que Next.js?

Next.js foi escolhido porque é uma das stacks mais fortes no mercado React atual. Ele permite criar interfaces modernas, performáticas e bem organizadas.

### Por que Recharts?

Recharts foi escolhido pela simplicidade de integração com React e pela boa experiência para criação de dashboards.

### Por que Gemini?

Gemini foi escolhido para adicionar uma camada de IA generativa ao projeto. A IA transforma análises técnicas em explicações mais acessíveis para usuários de negócio.

---

## Funcionalidades

- Upload de CSV, XLSX e JSON.
- Cadastro de datasets.
- Listagem de datasets enviados.
- KPIs automáticos.
- Geração de gráficos iniciais.
- Prévia dos dados.
- Perguntas em linguagem natural.
- Resumo executivo com Gemini.
- Fallback local quando a chave do Gemini não estiver configurada.
- API documentada automaticamente com Swagger.

---

## Como rodar o projeto

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd chathacker-insights
```

---

## Rodando o backend

```bash
cd backend
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
python -m venv .venv

ou

py -3.12 -m venv .venv
```

### Windows PowerShell

```powershell
.\.venv\Scripts\Activate.ps1
```

### Linux/macOS

```bash
source .venv/bin/activate
```

Instale as dependências:

```bash
pip install -r requirements.txt
```

Crie o arquivo `.env`:

```bash
cp .env.example .env
```

Opcionalmente, adicione sua chave Gemini:

```env
GEMINI_API_KEY=sua_chave_aqui
```

Inicie o backend:

```bash
uvicorn app.main:app --reload
```

Backend disponível em:

```text
http://localhost:8000
```

Swagger:

```text
http://localhost:8000/docs
```

---

## Rodando o frontend

Em outro terminal:

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Frontend disponível em:

```text
http://localhost:3000
```

---

## Rodando com Docker

Crie o arquivo de ambiente do backend:

```bash
cp backend/.env.example backend/.env
```

Depois execute:

```bash
docker compose up --build
```

Acesse:

```text
Frontend: http://localhost:3000
Backend:  http://localhost:8000
Swagger:  http://localhost:8000/docs
```

---

## Dataset de exemplo

O projeto inclui um arquivo de exemplo:

```text
data/sample/vendas.csv
```

Você pode fazer upload dele para testar rapidamente.

Perguntas sugeridas:

```text
Qual é o total das principais colunas?
```

```text
Quem teve o maior resultado?
```

```text
Gere uma visão geral dos dados.
```

---

## Estrutura do projeto

```text
chathacker-insights/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── models/
│   │   └── services/
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── package.json
│   └── Dockerfile
│
├── data/
│   └── sample/
│       └── vendas.csv
│
├── docs/
│   └── INTERVIEW-PITCH.md
│
└── docker-compose.yml
```

---

## Melhorias futuras

- Autenticação com JWT.
- Histórico de perguntas por dataset.
- Geração automática de múltiplos gráficos.
- Exportação de relatório em PDF.
- Upload de arquivos maiores.
- Suporte a múltiplos usuários.
- Deploy em Vercel + Render/Railway.
- Migração opcional para PostgreSQL.
- Integração com fontes externas como Google Sheets.

---

## Resumo

> O ChatHacker Insights é uma aplicação Full Stack que transforma planilhas em dashboards e insights com IA. Eu escolhi Python no backend porque ele é forte para processamento de dados, usando Pandas e DuckDB. Usei FastAPI para expor uma API moderna e documentada. No frontend, usei Next.js com TypeScript para criar uma interface profissional. O SQLite foi escolhido para facilitar a execução por recrutadores, mas como usei SQLAlchemy, posso migrar para PostgreSQL com baixo esforço. A IA com Gemini entra para transformar dados técnicos em resumos executivos mais acessíveis.

---

## Autor

Projeto desenvolvido por Aguinaldo Borges como parte do ecossistema ChatHacker.
