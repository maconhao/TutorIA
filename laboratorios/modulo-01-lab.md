# Laboratório Prático 1 — Diagnosticando Sistemas de IA e Testando a Natureza Probabilística

> **Tempo estimado:** ~12 minutos  
> **Objetivo prático:** Exercitar o olhar de arquiteto de IA em um fluxo real de produção de conteúdo e observar ao vivo o comportamento probabilístico da *Inferência* (**Inference**).  
> **Ferramentas necessárias:** Apenas leitura ativa e qualquer chat de LLM (ou o próprio chat aqui no Antigravity!).

---

## Parte 1: O Desafio do Arquiteto de Estúdio

Imagine que você está desenhando o sistema automatizado de um canal/portal de conteúdo sobre tecnologia. Você listou **5 etapas** do fluxo de trabalho semanal.

Para cada etapa abaixo, anote qual das **3 abordagens** é a escolha técnica correta:
* **[A] Código / Automação Tradicional (Determinístico)**
* **[B] IA Discriminativa / Preditiva**
* **[C] IA Generativa (GenAI)**

### As 5 Etapas para você classificar:
1. **Etapa 1:** Verificar a cada 1 hora se saiu um artigo novo no feed RSS de 10 sites internacionais e salvar o link e a data em uma planilha.
2. **Etapa 2:** Dar uma nota de `0` a `100` para cada notícia coletada estimando a probabilidade de ela interessar ao seu público brasileiro, com base no histórico das 500 notícias mais clicadas do seu perfil no último ano.
3. **Etapa 3:** Ler as 3 notícias campeãs em inglês e escrever um roteiro original em português para um vídeo de 60 segundos, conectando as notícias com uma analogia simples do cotidiano.
4. **Etapa 4:** Contar quantas palavras tem o roteiro gerado e calcular o tempo estimado de locução dividindo o total de palavras por `140 palavras por minuto`.
5. **Etapa 5:** Criar 3 variações visuais de fundo (*background*) sem texto para ilustrar o tema central do roteiro na capa do vídeo.

<details>
<summary><strong>Clique para conferir o diagnóstico de engenharia</strong></summary>

1. **Etapa 1 → [A] Código / Automação Tradicional:** Checar um feed estruturado em horário fixo e copiar link/data é uma tarefa 100% exata e determinística. Usar IA aqui só gastaria dinheiro à toa.
2. **Etapa 2 → [B] IA Discriminativa / Preditiva:** Você não quer gerar texto novo; quer prever uma pontuação numérica de relevância/clique aprendendo padrões a partir de 500 exemplos históricos rotulados.
3. **Etapa 3 → [C] IA Generativa (GenAI):** Compreender textos longos em outro idioma, sintetizar ideias e redigir uma narrativa original com analogia criativa é o território clássico de um **LLM**.
4. **Etapa 4 → [A] Código / Automação Tradicional:** Contar palavras e dividir por `140` é aritmética pura! Nunca peça para uma rede neural probabilística fazer conta exata quando uma linha de código faz isso em `0.001 ms` com zero erro.
5. **Etapa 5 → [C] IA Generativa (GenAI):** Síntese de pixels inéditos a partir de uma descrição textual (*Modelos de Difusão* / **Diffusion Models**, que estudaremos no Módulo 4).

**Percebeu o poder disso?** Um projeto profissional de IA raramente é "100% GenAI". Ele é uma orquestra em que cada peça faz exatamente aquilo em que é imbatível!

</details>

---

## Parte 2: Experimento Rápido de *Inferência Probabilística* (**Probabilistic Inference**)

Vamos ver com seus próprios olhos a diferença entre **Inference** probabilística e memória congelada de **Weights**:

1. Abra dois chats novos e separados com qualquer LLM (ou teste mentalmente comigo aqui no chat).
2. Envie **exatamente o mesmo Prompt** nos dois chats separados:
   > `"Escreva uma abertura de 2 frases para um vídeo explicando por que aviões conseguem voar, usando uma metáfora culinária."`
3. Compare as duas respostas:
   * Embora os **Weights** (*Pesos*) do modelo sejam **exatamente os mesmos números congelados** nas duas chamadas de **Inference**, as duas aberturas sairão com palavras e metáforas diferentes!
   * Isso comprova na prática a natureza **Probabilística / Não-Determinística** que estudamos no Capítulo 1.2 (no Módulo 2 você descobrirá o botão exato chamado **Temperature** que aumenta ou reduz essa variação!).

---

## Pronto para a Prova do Módulo 1?

Agora você tem duas formas de validar que realmente dominou 100% da base sólida do Módulo 1:
1. **Prova Interativa na Plataforma Online:** Abra a seção **"Prova do Módulo 1"** pelo seu celular ou navegador para responder às 10 questões práticas com correção comentada na hora.
2. **Prova Oral Socrática Rigorosa no Chat:** Venha aqui no chat comigo e mande: `"Quero fazer a prova socrática do Módulo 1"`. Eu vou avaliar seu raciocínio pergunta por pergunta até cravarmos nível máximo de domínio antes de abrirmos o **Módulo 2 (Por Dentro dos LLMs)**!
