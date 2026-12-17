<h1 align="center">Clínica Anaesthetic</h1>

<p align="center">Sistema acadêmico de agendamento cirúrgico e gestão de cadastros.</p>

<p align="center">
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-0E1728?labelColor=293E65" alt="React 19" /></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-24%20LTS-0E1728?labelColor=293E65" alt="Node.js 24 LTS" /></a>
  <a href="https://expressjs.com/"><img src="https://img.shields.io/badge/Express-5-0E1728?labelColor=293E65" alt="Express 5" /></a>
  <a href="https://www.mysql.com/"><img src="https://img.shields.io/badge/MySQL-8.0-0E1728?labelColor=293E65" alt="MySQL 8.0" /></a>
</p>

## Visão do sistema

<p align="center">
  <a href="docs/assets/agenda.webp"><img src="docs/assets/agenda.webp" width="900" alt="Lista de agendamentos com quatro exemplos que mostram cliente, profissional, procedimento, sala, data, status e ações de edição e exclusão" /></a>
</p>

<p align="center"><em>Agenda cirúrgica preenchida com dados fictícios para demonstração.</em></p>

<details>
<summary>Ver a tela de login e os painéis</summary>

### Login

<a href="docs/assets/login.webp"><img src="docs/assets/login.webp" width="420" alt="Tela de login com campos de e-mail e senha, botão Entrar e link de cadastro" /></a>

### Painel do usuário

<a href="docs/assets/painel-usuario.webp"><img src="docs/assets/painel-usuario.webp" width="760" alt="Painel do usuário com atalhos para clientes, procedimentos, profissionais, salas cirúrgicas e agendamentos" /></a>

### Painel do administrador

<a href="docs/assets/painel-administrador.webp"><img src="docs/assets/painel-administrador.webp" width="760" alt="Painel administrativo com atalhos para gestão de usuários, desbloqueio de contas, troca de senha e histórico de agendamentos" /></a>

</details>

## Funcionalidades

| Módulo | O que faz |
| --- | --- |
| **Agenda cirúrgica** | Vincula cliente, profissional, procedimento e sala a um agendamento. Permite consultar, editar e excluir agendamentos. |
| **Cadastros** | Centraliza a consulta e a manutenção de clientes, profissionais, procedimentos e salas cirúrgicas. |
| **Contas de usuário** | Oferece telas de cadastro, login, troca de senha e painéis para usuários e administradores. |
| **Administração** | Reúne a gestão de perfis, o desbloqueio de contas e a consulta filtrada ao histórico de agendamentos. |

## Arquitetura

```text
Interface React   →   API Express   →   MySQL
localhost:3000        localhost:5000    tabelas e procedimentos armazenados
```

| Caminho | Responsabilidade |
| --- | --- |
| [`clinica_anaesthetic/frontend/`](clinica_anaesthetic/frontend/) | Interface React com navegação via React Router e chamadas à API. |
| [`clinica_anaesthetic/backend/`](clinica_anaesthetic/backend/) | API HTTP com rotas, controladores e conexão via `mysql2`. |
| [`database/schema.sql`](database/schema.sql) | Estrutura inicial das 11 tabelas e seus relacionamentos. |

## Execução local

Use Node.js 24 LTS, npm e MySQL 8.0. Execute os comandos a partir da raiz do repositório.

### 1. Prepare o banco

No cliente `mysql`, importe o esquema com uma conta autorizada a criar o banco e as tabelas.

```sql
SOURCE database/schema.sql;
```

O arquivo disponível contém a estrutura das tabelas. O login, os cadastros e os agendamentos também dependem de procedimentos armazenados, incluindo `valida_login`, `criar_usuario` e `inserir_agendamento`. As definições dessas rotinas precisam ser importadas de uma exportação do banco original para usar esses fluxos.

### 2. Inicie a API

```bash
cd clinica_anaesthetic/backend
npm ci
```

Copie o conteúdo de [`.env.example`](clinica_anaesthetic/backend/.env.example) para `.env` nessa pasta e preencha as credenciais do MySQL local. Em seguida, execute `npm start`. A API fica em `http://localhost:5000/api`.

### 3. Inicie a interface

Em outro terminal, abra a raiz do repositório e execute os comandos abaixo. A tela inicial estará em `http://localhost:3000`.

```bash
cd clinica_anaesthetic/frontend
npm ci
npm start
```

Para compilar a interface, execute `npm run build` na pasta `frontend`.

## Autoria

Projeto desenvolvido em conjunto por [Arthur Fernandes (@yofernandesz)](https://github.com/yofernandesz) e [Fernando Sousa (@Fernando-Ssousa)](https://github.com/Fernando-Ssousa).
