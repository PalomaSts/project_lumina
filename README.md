# Project Lumina

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Node](https://img.shields.io/badge/node->=20.0.0-brightgreen.svg)
![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black.svg?logo=next.js)

Uma aplicação digital simples e intuitiva que permite transformar objetivos pessoais e profissionais em projetos e tarefas organizadas, definir prioridades, acompanhar prazos e visualizar o progresso de forma clara. Cobre o vácuo entre o planejamento de alto nível e a execução prática, ajudando estudantes, gerentes e trabalhadores administrativos a concluírem suas iniciativas com sucesso.

## 📋 Índice

- [Funcionalidades Principais](#-funcionalidades-principais)
- [Stack Tecnológica](#-stack-tecnológica)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação e Execução](#-instalação-e-execução)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Segurança](#-segurança)
- [Documentação Completa](#-documentação-completa)
- [Como Contribuir](#-como-contribuir)
- [Licença](#-licença)

---

## ✨ Funcionalidades Principais

- **Desdobramento de Objetivos**: Crie projetos como desdobramentos de objetivos maiores.
- **Gerenciamento de Tarefas**: Crie, edite, priorize e gerencie estados de tarefas dentro de cada projeto.
- **Priorização Visual**: Defina prioridades (Baixa, Média, Alta) com destaque claro.
- **Gestão de Prazos**: Defina prazos, com alertas para tarefas próximas ao vencimento ou atrasadas.
- **Acompanhamento de Progresso**: Acompanhe o avanço através de painéis visuais e porcentagem de conclusão.
- **Dashboard Resumo**: Visão geral das tarefas diárias e prazos críticos.

---

## 💻 Stack Tecnológica

O projeto utiliza uma arquitetura moderna, dividida em monorepo e orientada à separação de responsabilidades (Clean Architecture, DDD):

**Frontend**
- React 18+ / Next.js 16
- TypeScript
- Tailwind CSS / Lucide React

**Backend (Arquitetura Projetada)**
- Node.js 20+
- NestJS 10+
- Prisma ORM
- PostgreSQL 15+

**Infraestrutura & DevOps**
- Docker & Docker Compose
- GitHub Actions (CI/CD)
- AWS

**Autenticação**
- OAuth 2.0 (Google) & JWT Token

---

## 🛠 Pré-requisitos

Certifique-se de ter as seguintes ferramentas instaladas antes de prosseguir:

- [Node.js](https://nodejs.org/) (v20 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- [Docker](https://www.docker.com/) e Docker Compose (para rodar serviços locais como o banco de dados)
- [Git](https://git-scm.com/)

---

## 🚀 Instalação e Execução

Siga as etapas abaixo para configurar o ambiente de desenvolvimento local.

1. **Clone o repositório**
   ```bash
   git clone https://github.com/seu-usuario/project_lumina.git
   cd project_lumina
   ```

2. **Instale as dependências na pasta raíz**
   O projeto utiliza Workspaces do NPM. Use o comando na raiz para instalar as dependências de todos os pacotes.
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente**
   - Acesse a pasta `frontend` e duplique o arquivo de exemplo de configuração (se houver) para `.env.local`
   - Preencha as chaves necessárias (ex: Client ID do Google, URL da API).

4. **Execute a aplicação Frontend**
   ```bash
   npm run dev --workspace=frontend
   ```
   A aplicação frontend estará disponível em [http://localhost:3000](http://localhost:3000).

---

## 🗂 Estrutura do Projeto

O código-fonte segue a organização de monorepo por domínios, com as principais pastas sendo:

```text
project_lumina/
├── docs/               # Documentação técnica, requisitos, arquitetura e fluxogramas
├── frontend/           # Aplicação frontend em Next.js / React
├── package.json        # Configuração principal e NPM Workspaces
└── README.md           # Este arquivo
```

---

## 🔒 Segurança

Garantimos a proteção dos dados dos usuários através de:
- Autenticação baseada em provedor OAuth 2.0 (Google).
- Comunicação isolada utilizando JWT com validade restrita e Refresh Tokens salvos em cookies HTTP-only.
- Implementação Single-tenant lógica onde cada dado possui vínculo isolado ao identificador do usuário (`userId`).

---

## 📚 Documentação Completa

Para um mergulho aprofundado na concepção do software, definições de banco de dados e fluxos de tela, consulte a pasta [`/docs`](./docs/):
- [Product Requirements Document (PRD)](./docs/prd.md)
- [Especificação Técnica](./docs/spec_tech.md)
- [Especificação de UI](./docs/spec_ui.md)
- [Diretrizes de Design System](./docs/design_system.md)

---

## 🤝 Como Contribuir

1. Faça o **fork** do projeto.
2. Crie uma nova branch com a sua feature: `git checkout -b minha-feature`
3. Salve suas alterações e crie uma mensagem de commit detalhada: `git commit -m 'feat: Adicionada nova feature XYZ'`
4. Envie as suas alterações: `git push origin minha-feature`
5. Abra um **Pull Request**.

> Dica: Consulte sempre a [Especificação Técnica](./docs/spec_tech.md) para manter a padronização e respeitar o fluxo do projeto.

---

## 📄 Licença

Este projeto está sob a licença [MIT](https://opensource.org/licenses/MIT). Veja o arquivo `LICENSE` para mais detalhes.
