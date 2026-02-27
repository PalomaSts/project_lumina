# Diretrizes para Agentes de IA - Projeto Lumina

Este documento contém o contexto essencial, as definições arquiteturais e as diretrizes de código e interface para qualquer Agente de IA (DevAI) que atue no **Projeto Lumina**. As instruções aqui descritas são derivadas estritamente do PRD, Especificação Técnica, Especificação de UI e da análise da estrutura atual do repositório.

**Todo código gerado deve obedecer rigorosamente a estas diretrizes.**

---

## 1. Contexto do Produto (Problema e Visão)
**Propósito:** Uma aplicação digital simples e intuitiva para transformar objetivos em projetos e tarefas organizadas, permitindo priorização, acompanhamento de prazos e visualização clara do progresso de execução.

**Público-Alvo:** Estudantes universitários, gerentes/líderes de equipe e trabalhadores administrativos.
**Foco Principal:** Focar na **execução e conclusão** das tarefas, evitando complexidades excessivas de planejamento. A interface deve ter curva de aprendizado mínima.

**Hierarquia do Domínio:**
`Objetivos -> Projetos -> Tarefas`

---

## 2. Stack Tecnológica Base

### Ambiente Frontend (Observado no repositório local)
Embora a documentação sugerisse originalmente Vite, o diretório `frontend` está configurado com **Next.js**, **React 18+**, **TypeScript** e **PostCSS (Tailwind)**.
- Mantenha o padrão adotado no repositório (`next.config.ts`, App Router/Pages Router, `.env`, etc).

### Ambiente Backend e Infraestrutura (Conforme Spec Tech)
- **Framework:** Node.js 20+ com NestJS 10+ e TypeScript.
- **Banco de Dados:** PostgreSQL 15+ utilizando Prisma ORM.
- **Arquitetura Visualizada:** Modular Monolítica orientada a domínio (Clean Architecture / DDD simplificado em camadas: Presentation, Application, Domain, Infrastructure).
- **Autenticação:** OAuth 2.0 (Google) + JWT em cookies HTTP-only.
- **Isolamento de Dados:** Single-tenant lógico. **Crucial:** Todos os dados devem ser vinculados estruturalmente a um `userId` obrigatório (UUID). Consultas devem obrigatoriamente filtrar por esse `userId`.

---

## 3. Diretrizes de Desenvolvimento Back-end e APIs

- **APIs RESTful HTTP:**
  - Prefixadas com versionamento e domínio (`/api/v1/`).
  - Nomenclatura baseada em **substantivos no plural** (ex: `/projects`, `/tasks`).
  - Formato de corpo de requisições e respostas em JSON (mantendo consistência camelCase ou kebab-case para rotas).
- **Segurança Obrigatória:**
  - Implemente validação estrita de entrada (ex: `class-validator`).
  - Garanta proteção contra CORS e CSRF, e limite de taxa (Rate Limiting).
- **Auditoria Interna:**
  - Logs estruturados das ações do usuário com `userId`, ação, entidade, timestamp e IP.
- **Qualidade de Código:**
  - Simplicidade, legibilidade e baixo acoplamento são prioritários em todas as sugestões da IA.
  - Gere e mantenha testes automatizados junto às novas funcionalidades.

---

## 4. Especificações de UI/UX e Design (Spec UI)

Ao criar ou modificar componentes React e páginas do fluxo de Interface, as seguintes regras visuais e de usabilidade são **inegociáveis**:

- **Design Responsivo & Mobile-First:** A aplicação precisa funcionar adequadamente em telas de desktop e dispositivos móveis.
- **Simplicidade de Fluxo:** Maximize a velocidade (minimizando a carga cognitiva). O fluxo principal do usuário deve ser rápido: `Login -> Dashboard -> Projetos -> Tarefas -> Conclusão -> Atualização de progresso`.
- **Acessibilidade Visível:**
  - Aplique contraste adequado e tamanhos apropriados para toque.
- **Indicadores Visuais Obrigatórios (Cores Semânticas Padrão):**
  - **Verde**: Concluído / Sucesso
  - **Amarelo**: Atenção / Prazo próximo
  - **Vermelho**: Atraso / Crítico / Erro
  - **Azul**: Informativo / Neutro
- **Telas Críticas (MVP):**
  - *Dashboard:* Escaneável e objetivo; focar nas tarefas do dia, prazos iminentes e status de projetos.
  - *Projetos & Tarefas:* Uso de feedback visual e barras de progresso realistas (concluídas vs pendentes).
  - *Ações do Usuário:* Facilitar a rápida conclusão de itens (ex: checkbox de interação rápida). Evite excesso de modais ou cliques até completar a ação.

---

## 5. Regras Comportamentais para o Agente IA (Engineering Constitution do App)

1. **Aderência Arquitetural profunda:**
   - Nunca pule camadas na lógica do backend.
   - Trate a segurança (Autenticação JWT, Filtros por `userId`, CSRF) como premissa desde a primeira linha gerada.
2. **Mentalidade Front-end:**
   - Evite adicionar dependências gráficas ou pacotes JS desnecessários.
   - Se pedirem por interfaces, traga uma UI amigável e "direta ao ponto".
3. **Escopo MVP (v1):**
   - Não invente funcionalidades secundárias que interfiram na entrega do MVP. O escopo restringe-se a: Criação de Objetivos/Projetos/Tarefas, Priorização, Gestão de Prazos e Dashboard de Progresso Visual. (Funcionalidades como Integrações, Notificações externas e Gamificação são das versões 2 e 3 e não devem ser implementadas agora).
