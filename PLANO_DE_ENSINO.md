# Centro de Aprendizado de IA — Plano de Ensino & Guia de Uso

Bem-vindo ao seu **Centro de Aprendizado de IA**! Todos os arquivos-fonte deste projeto ficam organizados em pastas legíveis aqui no computador e são compilados automaticamente para a sua **Plataforma Web Mobile** (`docs/`) hospedada no GitHub Pages.

## Estrutura do Projeto

- `livro/` — Capítulos do Livro Didático divididos por módulo + `curriculum.json`.
- `laboratorios/` — Exercícios práticos passo a passo de cada módulo.
- `provas/` — Avaliações de fim de módulo (sincronizadas com a plataforma online).
- `glossario/` — Dicionário bilíngue exaltando termos traduzidos (*Português*) e consagrados no mercado (**Inglês**).
- `duvidas/` — Caderno vivo onde o seu **Tutor Explicador** registra explicações detalhadas das dúvidas que você tirar no chat.
- `web/` — Código-fonte visual da plataforma online (HTML, CSS e JS responsivos para celular e PC).
- `scripts/build-site.mjs` — Compilador leve (zero dependências externas) que transforma os arquivos Markdown/JSON na plataforma pronta em `docs/`.
- `.agents/skills/` & `GEMINI.md` — Inteligência pedagógica do seu Tutor Explicador e do Examinador Socrático.

## Ordem dos 9 Módulos

1. **Módulo 1 — A Base Sólida:** AI, Machine Learning, Deep Learning, Redes Neurais, Pesos, Treinamento, Inferência e GenAI *(Disponível completo + Lab + Prova)*
2. **Módulo 2 — Por Dentro dos LLMs:** Tokens, Embeddings, Transformers, Self-Attention, Pre-training, SFT, RLHF, Context Window, Temperature e Reasoning Models *(Disponível completo + Lab + Prova)*
3. **Módulo 3 — Engenharia de Prompt e Contexto:** System Prompts, Few-Shot, CoT, Saídas Estruturadas (JSON/XML) e sistemas editoriais de conteúdo
4. **Módulo 4 — IA Multimodal:** Difusão, Latent Space, LoRA, Visão (VLMs), Áudio (TTS/STT) e Vídeo Generativo
5. **Módulo 5 — Terminal e CLI:** Shell, variáveis `.env`, Pipes, npm/npx, Python/uv, Git e CLIs de IA
6. **Módulo 6 — APIs, SDKs e Automações:** HTTP/REST, API Keys, Streaming, Custos, cURL, SDKs e futura integração do Tutor via API
7. **Módulo 7 — Memória Externa e RAG:** Chunking, Embeddings, Vector Databases, Hybrid Search e Segundo Cérebro
8. **Módulo 8 — Agentes de IA, Ferramentas e MCP:** Agent Loop, ReAct, Tool Calling, Sandboxing, Skills e Model Context Protocol
9. **Módulo 9 — Sistemas Multiagentes, IA Local, Evals e Projeto Final:** Orquestração Multiagente, Ollama/Quantization, Evals, Guardrails e Redação Multiagente

## Comandos Úteis

- Atualizar a plataforma web após editar ou criar capítulos:
  ```powershell
  node scripts/build-site.mjs
  ```
