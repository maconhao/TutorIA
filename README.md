<div align="center">
  <img src="web/icons/icon-192.png" alt="TutorIA" width="110" />
  <h1>TutorIA</h1>
  <p>
    <strong>Centro de Aprendizado de Inteligência Artificial — do zero absoluto à Engenharia de Agentes, LLMs, CLI, APIs e RAG.</strong>
  </p>
  <p>
    <a href="https://maconhao.github.io/TutorIA/"><strong>Acessar Plataforma Online (PWA Mobile &amp; Desktop) →</strong></a>
  </p>
</div>

---

## O que é o TutorIA

O **TutorIA** é um livro didático interativo e plataforma de estudos pessoal construída para ensinar Inteligência Artificial sem caixas-pretas — com explicações em primeiros princípios, **vocabulário bilíngue obrigatório (Português ↔ Inglês de mercado)** e foco prático aplicado à produção de conteúdo.

Diferente de anotações estáticas ou chats soltos que se perdem no histórico, o projeto une:
- **Livro & Laboratórios em Markdown** versionados no repositório (`livro/` e `laboratorios/`).
- **Aplicativo Web Instalável (PWA)** em `docs/` (acessível no celular e offline via GitHub Pages em [maconhao.github.io/TutorIA](https://maconhao.github.io/TutorIA/)).
- **Tutor IA ao vivo no navegador** (aba *Tutor* com suporte a **Gemini API** ou endpoints compatíveis com OpenAI via chave local no aparelho).
- **Provas de Fim de Módulo** (quiz interativo no app + modo examinador socrático no chat) e **Caderno de Dúvidas** colapsável.

> [!NOTE]
> **Status atual do projeto:** Estrutura completa, PWA instalável, Glossário PT↔EN, Aba Tutor, **Módulo 1 (A Base Sólida)** e **Módulo 2 (Por Dentro dos LLMs)** disponíveis e publicados. Os Módulos 3 a 9 seguem em desenvolvimento progressivo na trilha abaixo.

---

## Trilha de Ensino (9 Módulos)

| Módulo | Tema Principal | Conceitos-Chave (PT ↔ EN) | Status |
| :---: | :--- | :--- | :---: |
| **1** | **A Base Sólida** | *AI, Machine Learning, Deep Learning, Weights, Biases, Training, Inference, GenAI* + Lab e Prova | ✅ Disponível |
| **2** | **Por Dentro dos LLMs** | *Tokens, Embeddings, Transformers, Self-Attention, SFT, RLHF, Context Window, Temperature, Reasoning* + Lab e Prova | ✅ Disponível |
| **3** | **Prompt & Context Engineering** | *System Prompt, Few-Shot, Chain-of-Thought, Structured Outputs (JSON/XML), Context Rot* | 🚧 Em breve |
| **4** | **IA Multimodal** | *Diffusion Models, Latent Space, LoRA, VLMs, Speech-to-Text, Text-to-Speech* | 🚧 Em breve |
| **5** | **Terminal e CLI** | *Shell, Environment Variables (`.env`), Pipes, npm/npx, uv, Git, AI CLIs* | 🚧 Em breve |
| **6** | **APIs, SDKs e Automações** | *HTTP/REST, API Keys, Streaming, Context Caching, Batch API, Webhooks* | 🚧 Em breve |
| **7** | **Memória Externa e RAG** | *Chunking, Vector Databases, Semantic & Hybrid Search, Reranking, Grounding* | 🚧 Em breve |
| **8** | **Agentes de IA e MCP** | *Agent Loop, ReAct, Tool Calling, Sandboxing, HITL, Skills, Model Context Protocol* | 🚧 Em breve |
| **9** | **Multiagentes, IA Local e Evals** | *Orchestrator-Workers, Swarms, Ollama, Quantization, Evals, Guardrails* + Projeto Final | 🚧 Em breve |

---

## Estrutura do Repositório

```text
├── livro/          # Capítulos do livro didático e mapa curricular (curriculum.json)
├── laboratorios/   # Roteiros práticos passo a passo por módulo
├── provas/         # Avaliações de fim de módulo (.json para o app e .md para leitura)
├── glossario/      # Termos técnicos bilíngues PT-BR ↔ Inglês (termos.json e GLOSSARIO.md)
├── duvidas/        # Caderno de dúvidas resolvidas em Markdown
├── web/            # Código-fonte do PWA (HTML, CSS, JS e ícones)
├── scripts/        # Compilador estático (build-site.mjs) e gerador de ícones
├── docs/           # Saída estática pronta publicada no GitHub Pages
└── .agents/        # Skills pedagógicas e regras do Tutor Explicador / Examinador Socrático
```

---

## Como Atualizar a Plataforma Web Localmente

O projeto não depende de `node_modules` externos para compilar o site — apenas **Node.js**. Sempre que editar ou adicionar capítulos, dúvidas, termos ou provas:

```bash
node scripts/build-site.mjs
```

Isso regenera os espelhos em Markdown e compila todo o pacote estático atualizado em `docs/` (com *cache-busting* automático para o PWA e Service Worker).

> [!TIP]
> Para usar a aba **Tutor** dentro do aplicativo web, abra **Tutor → Configuração da API do Tutor**, selecione **Usar Gemini API** (ou outro endpoint compatível) e cole sua API Key. A chave fica salva apenas no `localStorage` do seu navegador.
