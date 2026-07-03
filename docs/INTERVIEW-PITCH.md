# Pitch Técnico — ChatHacker Insights

## Pitch curto

O ChatHacker Insights é uma aplicação Full Stack que permite ao usuário enviar planilhas CSV, Excel ou JSON e transformar esses dados em KPIs, gráficos e respostas inteligentes com IA.

A ideia é reduzir a distância entre dados brutos e tomada de decisão. Em vez de depender de alguém técnico para criar uma análise inicial, o usuário consegue subir um arquivo e imediatamente visualizar indicadores, gráficos e um resumo executivo gerado por IA.

---

## Problema

Empresas pequenas e médias geralmente têm muitos dados em planilhas, mas pouca estrutura de BI. Isso faz com que informações importantes fiquem espalhadas em arquivos e sejam pouco exploradas.

O problema não é falta de dados. O problema é transformar dados em informação útil rapidamente.

---

## Solução

A solução foi criar uma plataforma simples onde o usuário:

1. envia um arquivo tabular;
2. o backend processa esse arquivo;
3. a aplicação gera KPIs e gráficos;
4. o usuário faz perguntas sobre os dados;
5. a IA gera uma explicação em linguagem natural.

---

## Stack escolhida

### Frontend: Next.js + React + TypeScript

Escolhi Next.js porque é uma stack moderna e muito utilizada em aplicações web profissionais. O TypeScript ajuda a reduzir erros e melhora a manutenção do projeto.

### Estilização: Tailwind CSS

Usei Tailwind pela produtividade e pela facilidade de criar uma interface moderna sem depender de muitos arquivos CSS separados.

### Gráficos: Recharts

Recharts foi escolhido porque integra muito bem com React e permite criar dashboards com baixo atrito.

### Backend: Python + FastAPI

Python foi escolhido porque é muito forte para análise de dados. FastAPI foi escolhido por ser rápido, moderno, simples e por gerar documentação automática da API.

### Dados: Pandas + DuckDB

Pandas faz a leitura e manipulação inicial dos arquivos. DuckDB entra como motor analítico em memória, permitindo consultas rápidas sobre os dados carregados.

### Banco: SQLite + SQLAlchemy

SQLite foi escolhido para facilitar a execução do projeto em ambiente local. Como é um projeto de portfólio, a simplicidade de instalação é importante. Usei SQLAlchemy para manter a aplicação desacoplada do banco e permitir migração futura para PostgreSQL.

### IA: Gemini

Gemini foi utilizado para gerar resumos executivos e explicações sobre os dados. A IA não substitui a análise, mas ajuda a tornar os resultados mais compreensíveis para usuários não técnicos.

---

## Decisões técnicas que posso defender

### 1. Por que não usar apenas Streamlit?

Streamlit seria mais rápido para criar um protótipo de dados, mas eu queria demonstrar competências de Desenvolvedor Full Stack. Por isso escolhi uma arquitetura com frontend Next.js separado do backend FastAPI.

Isso mostra domínio de API, frontend, backend, integração, CORS, upload, tratamento de dados e arquitetura de produto.

### 2. Por que SQLite em vez de PostgreSQL?

Porque o projeto foi pensado para portfólio e avaliação técnica. SQLite reduz barreiras para quem quiser rodar localmente. Em produção, eu migraria para PostgreSQL sem grandes mudanças, pois a aplicação usa SQLAlchemy.

### 3. Por que DuckDB junto com SQLite?

SQLite guarda metadados da aplicação, como nome do dataset, arquivo, quantidade de linhas e colunas. DuckDB é usado para análise dos dados. Essa separação mostra a diferença entre armazenamento transacional e processamento analítico.

### 4. Por que FastAPI?

FastAPI é moderno, performático e gera documentação automática. Isso melhora a experiência de quem avalia o projeto e permite testar os endpoints diretamente pelo Swagger.

### 5. Por que IA no projeto?

A IA foi usada para transformar análises numéricas em comunicação executiva. Isso simula um caso real em que um gestor quer entender rapidamente o que aconteceu nos dados sem precisar interpretar tabelas manualmente.

---

## Arquitetura explicada

```text
Usuário
  |
  v
Frontend Next.js
  |
  v
API FastAPI
  |
  |-- Salva metadados no SQLite
  |-- Lê arquivos com Pandas
  |-- Executa análises com DuckDB
  |-- Envia contexto para Gemini
  v
Resposta com KPIs, gráficos e resumo
```

---

## O que esse projeto demonstra para uma vaga Full Stack

- Capacidade de criar uma aplicação de ponta a ponta.
- Integração entre frontend e backend.
- Construção de API REST.
- Upload e tratamento de arquivos.
- Modelagem básica de dados.
- Processamento de dados com Python.
- Visualização com React.
- Integração com IA generativa.
- Documentação técnica.
- Pensamento de produto.

---

## Possíveis perguntas de entrevista

### O que você faria diferente em produção?

Eu trocaria SQLite por PostgreSQL, adicionaria autenticação com JWT, controle de usuários, armazenamento de arquivos em S3, filas para processar arquivos grandes e observabilidade com logs estruturados.

### Como você lidaria com arquivos muito grandes?

Eu evitaria carregar tudo em memória com Pandas. Usaria processamento em chunks, DuckDB lendo direto do arquivo, jobs assíncronos com Celery/RQ e armazenamento externo.

### Como evitaria respostas inventadas da IA?

Eu limitaria o contexto enviado para a IA, usaria dados calculados pelo backend como fonte de verdade e deixaria claro no prompt que a IA não deve inventar informações fora do perfil recebido.

### Como escalaria o projeto?

Separaria frontend, API, worker de processamento e banco. Usaria PostgreSQL para metadados, S3 para arquivos, Redis para fila/cache e deploy separado em serviços como Vercel e Render/Railway.

---

## Versão curta para falar em entrevista

> Eu criei o ChatHacker Insights para mostrar uma aplicação Full Stack com IA aplicada a dados. O usuário faz upload de uma planilha, o backend em Python processa com Pandas e DuckDB, salva os metadados em SQLite e expõe tudo por uma API FastAPI. O frontend em Next.js exibe KPIs e gráficos, e o Gemini gera um resumo executivo. Escolhi SQLite para facilitar a execução local, mas a arquitetura permite migrar para PostgreSQL facilmente usando SQLAlchemy.

---

## Próximos passos planejados

- Adicionar autenticação.
- Criar histórico de perguntas.
- Exportar relatórios em PDF.
- Melhorar geração automática de gráficos.
- Criar deploy público.
- Adicionar testes automatizados.
