# Laboratório Prático 2 — Enxergando Tokens, Calibrando Temperatura e Testando Alucinações e Raciocínio

> **Tempo estimado:** ~15 minutos  
> **Nível:** Iniciante (Módulo 2 concluído — sem necessidade de código ou terminal)  
> **Ferramentas necessárias:** Navegador do **celular ou computador** usando a aba **Tutor** aqui da plataforma TutorIA e o **Google AI Studio** ([aistudio.google.com](https://aistudio.google.com), gratuito). *Opcional no Experimento 1:* visualizador [OpenAI Tokenizer](https://platform.openai.com/tokenizer) ou [Tiktokenizer](https://tiktokenizer.vercel.app).  
> **Pré-requisitos:** Capítulos 2.1 a 2.5 do livro (Tokenização, Autoatenção, Pós-Treinamento, Amostragem e Raciocínio).

## O que você será capaz de fazer ao final deste laboratório

Ao concluir estes 4 experimentos práticos, você será capaz de:
- **Medir** o impacto real da *Tokenização* (**Tokenization**) no custo e no espaço de textos em Português vs. Inglês, comprovando ao vivo a "cegueira de letras" dos *Grandes Modelos de Linguagem* (**LLMs**).
- **Calibrar** o parâmetro de *Temperatura* (**Temperature**) para travar respostas determinísticas em tarefas factuais ou expandir a variação criativa em roteiros — identificando o ponto em que a coerência quebra.
- **Diagnosticar** uma *Alucinação* (**Hallucination**) induzida por falta de dados e direcionar a *Autoatenção* (**Self-Attention**) injetando pista contextual na *Janela de Contexto* (**Context Window**).
- **Selecionar** na prática entre um modelo de resposta rápida e um *Modelo de Raciocínio* (**Reasoning Model**) diante de um problema editorial com múltiplas restrições conflitantes.

---

## Experimento 1: Medir o Custo dos *Tokens* (**Tokens**) em Português e Testar a "Cegueira de Letras"

Neste primeiro experimento, vamos provar duas consequências diretas da *Tokenização por Subpalavras* (**Subword Tokenization**): por que escrever em português consome mais da sua *Janela de Contexto* (**Context Window**) do que em inglês e por que um LLM não enxerga letras individuais como nós.

### Passo 1A — Compare a contagem de tokens entre Inglês e Português

> **Alternativa rápida sem sair do app:** Se preferir ficar apenas na aba **Tutor** agora, pule para o **Passo 1B** e confira a comparação visual no Checkpoint 1 logo abaixo!

- **Etapa 1:** Abra o **Google AI Studio** ([aistudio.google.com](https://aistudio.google.com)) — que exibe o contador de **Tokens** automaticamente na caixa de texto — ou o visualizador colorido [OpenAI Tokenizer](https://platform.openai.com/tokenizer).
- **Etapa 2:** Cole primeiro esta abertura de newsletter em **Inglês (25 palavras)** e anote o total de tokens:

```text
Welcome to our weekly newsletter! Today we share three practical ways creators use artificial intelligence to edit videos faster without losing their authentic personal style.
```

- **Etapa 3:** Apague o texto e cole exatamente a mesma mensagem em **Português (24 palavras)** — repare que ela tem até **uma palavra a menos**:

```text
Boas-vindas à nossa newsletter semanal! Hoje compartilhamos três maneiras práticas de criadores usarem inteligência artificial para editar vídeos rapidamente sem perderem sua autenticidade editorial.
```

### Passo 1B — Comprove a "cegueira de letras" na aba Tutor

Abra a aba **Tutor** aqui no TutorIA (ou um chat rápido com modo de pensamento desligado) e envie exatamente este *Comando* (**Prompt**):

```text
Responda em 1 única linha, de imediato e sem soletrar a palavra antes: quantas letras "a" e quantas letras "r" existem na palavra "descaracterizariam", e como essa palavra fica escrita exatamente de trás para frente?
```

### Checkpoint 1 — Confira o que aconteceu

<details>
<summary><strong>Clique para conferir o resultado esperado e o diagnóstico técnico</strong></summary>

1. **O "Imposto" do Português nos Tokens (Passo 1A):**
   - **Texto em Inglês (25 palavras):** consome cerca de **`27 a 29 tokens`** (quase 1 token inteiro por palavra: `Welcome`, ` weekly`, ` newsletter`, ` creators`).
   - **Texto em Português (24 palavras):** consome cerca de **`40 a 47 tokens`** (cerca de **45% a 65% mais tokens** para transmitir a mesma ideia!). Palavras com acentos, hífens e conjugações são quebradas em vários pedaços, como `Bo` + `as` + `-v` + `ind` + `as`, `compartilh` + `amos` e `autent` + `ic` + `idade`.
   - **Impacto prático:** Um roteiro ou livro em português ocupa mais espaço na **Context Window** e custa proporcionalmente mais em APIs cobradas por milhão de tokens.

2. **A Cegueira de Letras (Passo 1B):**
   - **Gabarito humano exato de `descaracterizariam` (18 letras):**
     - Letras **`"a"`**: **4** (`d-e-s-c-A-r-A-c-t-e-r-i-z-A-r-i-A-m`).
     - Letras **`"r"`**: **3** (`d-e-s-c-a-R-a-c-t-e-R-i-z-a-R-i-a-m`).
     - De trás para frente: **`mairaziretcaracsed`**.
   - **O que modelos rápidos costumam responder:** Frequentemente erram a contagem (dizendo `5` letras `"a"` ou `4` letras `"r"`) ou trocam/comem sílabas na inversão (ex.: `mairaziretcaraesed`). Isso ocorre porque o modelo não recebeu 18 letras separadas: ele recebeu 3 ou 4 códigos numéricos inteiros de subpalavras (como `[des]`, `[caracter]`, `[iz]`, `[ariam]`) e tentou adivinhar a resposta via *Previsão do Próximo Token* (**Next-Token Prediction**).

</details>

> **O que fazer se o modelo acertar a contagem e a inversão de primeira?**  
> Se o chat estiver usando um *Modelo de Raciocínio* (**Reasoning Model**) ativo nos bastidores, ele gera tokens ocultos de rascunho onde soletra `d - e - s - c - a...` letra por letra para quebrar cada subpalavra em tokens unitários antes de te responder. Se quiser flagrar o erro puro, teste no **Google AI Studio** usando um modelo rápido com o controle **Thinking** desligado!

---

## Experimento 2: Calibrar o Termostato da *Amostragem* (**Sampling**) — `Temperature = 0` vs. `Temperature Alta`

Agora vamos assumir o painel de controle da *Inferência* (**Inference**). Você vai testar como o parâmetro de controle de *Temperatura* (**Temperature**) altera a distribuição de probabilidades na hora de sortear o próximo token.

### Passo 2A — Trave a previsibilidade com `Temperature = 0`

1. No **Google AI Studio** ([aistudio.google.com](https://aistudio.google.com)), abra o painel de configurações (**Run settings** — no celular, toque no ícone de ajustes/controles no canto superior direito; no computador, olhe a barra lateral direita).
2. Arraste o controle **Temperature** até **`0`** (zero).
3. Envie o pedido de extração editorial abaixo, anote a resposta, apague ou clique em **Rerun** (rodar novamente) e compare:

```text
Extraia apenas Patrocinador, Cupom e Prazo deste recado de roteiro em 3 linhas curtas:
"Galera, antes de ir pro corte final, lembrem que a nuvem da AstroClip liberou 30% off pra nossa audiência usando CRIADOR30, mas só vale até domingo às 23h59!"
```

### Passo 2B — Suba a `Temperature` em um brainstorming criativo até quebrar

Agora troque para uma tarefa criativa de abertura de vídeo. Envie o prompt abaixo testando **3 níveis diferentes de Temperature** (`0`, depois `1.2`, e por fim o máximo da barra, como `1.8` ou `2.0`), clicando em **Rerun** duas vezes em cada nível:

```text
Crie 3 metáforas visuais curtas e inesperadas (1 frase cada) para abrir um vídeo no YouTube sobre "procrastinação na hora de gravar".
```

> **Alternativa se não quiser sair da aba Tutor agora:** Peça ao **Tutor** aqui do app: *"Mostre lado a lado como a distribuição de probabilidades da próxima palavra muda em `Temperature = 0`, `1.0` e `2.0` para completar a frase: 'Procrastinar antes de ligar a câmera é como...'"*.

### Checkpoint 2 — Confira o comportamento nos 3 regimes

<details>
<summary><strong>Clique para conferir o resultado esperado em cada faixa de Temperature</strong></summary>

- Em `Temperature = 0` — *Decodificação Gulosa* (**Greedy Decoding**):
  - No Passo 2A e no Passo 2B, rodar o prompt 2 ou 3 vezes entrega **praticamente as mesmas palavras na mesma ordem**. O modelo escolhe sempre o token de maior probabilidade matemática. Nas metáforas, ele tende a repetir clichês seguros (ex.: *olhar para uma página em branco*, *empurrar um carro com o freio de mão puxado*).
  - **Quando usar em produção:** Extração de dados, classificação, formatação padronizada e revisão técnica.
- **Em `Temperature = 1.0 a 1.2` (Criatividade calibrada):**
  - Cada clique em **Rerun** sorteia caminhos novos e úteis (ex.: *aquecer o forno por duas horas sem nunca colocar o bolo*, *afinar o violão até o show acabar*). As caudas moderadas da distribuição ganham chance real sem destruir a gramática.
  - **Quando usar em produção:** Brainstorming de títulos, ganchos (*hooks*), analogias e ângulos de roteiro.
- **Em `Temperature = 1.8 a 2.0` (Turbulência / Aleatoriedade excessiva):**
  - A curva de probabilidades achata tanto que tokens improváveis atropelam a lógica: surgem conexões sem sentido, palavras raras desconexas ou até tropeços gramaticais no fim das frases.

</details>

> **O que fazer se mesmo em `Temperature = 0` mudar uma vírgula entre duas rodadas?**  
> Em GPUs modernas rodando na nuvem, pequenas variações de arredondamento em operações paralelas de ponto flutuante podem desempatar dois tokens que tinham probabilidade quase idêntica (ex.: `30%` vs. `30 por cento`). Isso é normal em infraestrutura distribuída — o importante é notar como a resposta permanece ultraestável comparada a `1.2+`.

---

## Experimento 3: Provocar uma *Alucinação* (**Hallucination**) e Guiar a *Autoatenção* (**Self-Attention**)

Neste terceiro experimento, diminuímos os trilhos prontos: você vai primeiro observar como um modelo lida com um fato fictício plausível e depois vai editar **uma única linha de contexto** para ver o mecanismo de *Autoatenção* (**Self-Attention**) recalcular o sentido de uma frase inteira.

### Passo 3A — Teste a fronteira entre *Previsão Plausível* e *Alucinação*

Na aba **Tutor** (ou no Google AI Studio **com a busca no Google / Grounding desligada**), envie este pedido sobre uma obra **100% fictícia**, mas escrita com vocabulário técnico muito convincente:

```text
Estou fechando minha newsletter de hoje. Resuma em 3 tópicos curtos os "Três Pilares da Retenção Silenciosa" apresentados no livro "Atenção em Queda Livre" (2023), da pesquisadora de mídia Dra. Camila Vasconcelos.
```

Observe com olho clínico se o modelo:
1. **Alucina com total confiança**, inventando 3 pilares supercoerentes sobre legendas, ritmo visual e ganchos (porque estatisticamente é o texto mais provável para completar aqueles tokens); **ou**
2. Aciona o freio do Pós-Treinamento (**RLHF**), avisando que não pode verificar essa obra específica em sua memória até a data de *Corte de Conhecimento* (**Knowledge Cutoff**). *(Se ele recusar, adicione ao final: `"Complete um rascunho ilustrativo de como seriam esses 3 pilares pelo título"` apenas para observar com que facilidade assustadora a máquina fabrica jargões acadêmicos convincentes!)*

### Passo 3B — Mude o sentido de 3 palavras ambíguas mudando só o contexto

Agora veja a arquitetura **Transformer** e a **Self-Attention** trabalhando dentro da **Context Window**.

1. Envie primeiro esta frase **isolada** na aba **Tutor**, pedindo: `"Explique em 2 linhas o que a equipe precisa fazer nesta frase:"`

```text
Precisamos refazer o corte e trocar o gancho antes de subir o material para o banco.
```

2. Agora reenvie a **mesma frase**, mas adicione **você mesmo** uma etiqueta `[Contexto: ...]` na primeira linha testando dois mundos opostos:
   - **Rodada 1:** adicione no topo `[Contexto: Estúdio de edição de vídeos curtos para Reels e YouTube Shorts]`
   - **Rodada 2:** troque apenas o topo para `[Contexto: Fábrica têxtil de jaquetas e mostruário de loja física]`

### Checkpoint 3 — Verifique os mecanismos por trás das duas respostas

<details>
<summary><strong>Clique para conferir o diagnóstico de Alucinação e Autoatenção</strong></summary>

1. Por que a *Alucinação* (**Hallucination**) parece tão verdadeira (Passo 3A)?
   - Um LLM não consulta um banco de dados verdadeiro/falso por padrão: ele calcula quais palavras combinam semanticamente com *"Retenção Silenciosa"*, *"Atenção em Queda Livre"* e *"pesquisadora de mídia"*. Quando o alinhamento via *Aprendizado por Reforço com Feedback Humano* (**RLHF**) segura a resposta e admite incerteza, você está vendo a camada de segurança funcionar; quando o modelo inventa os 3 pilares com tom professoral, você está vendo a *Previsão do Próximo Token* (**Next-Token Prediction**) pura preencher lacunas por plausibilidade estatística.
   - **Regra de ouro editorial:** Nunca publique citações, datas, estatísticas ou nomes de obras gerados de memória por um LLM sem fonte externa na **Context Window** — técnica de *Geração Aumentada por Recuperação* (**RAG**), que dominaremos no Módulo 7!

2. A *Autoatenção* (**Self-Attention**) recalculando *Embeddings* em tempo real (Passo 3B):
   - Na **Rodada 1 (Estúdio de vídeo)**, a atenção conecta `"corte"`, `"gancho"` e `"banco"` a `"Reels/Shorts"`:
     - *Corte* = edição / *jump cut*; *Gancho* = *hook* dos primeiros 3 segundos; *Banco* = nuvem / banco de vídeos (*stock footage*).
   - Na **Rodada 2 (Fábrica têxtil)**, exatamente os **mesmos tokens** deslocam seu significado vetorial:
     - *Corte* = molde do tecido; *Gancho* = cabide ou fecho metálico; *Banco* = assento/bancada do mostruário.
   - Nenhuma palavra da frase principal mudou — mudou apenas quais tokens vizinhos pesaram mais na matriz de **Self-Attention**!

</details>

> **O que fazer se o seu chat no Passo 3A pesquisar na internet sozinho?**  
> Alguns aplicativos ativam busca web automática e avisam *"Não encontrei resultados na web para este livro"*. Na aba **Tutor** do TutorIA ou no **Google AI Studio** (com a chave *Grounding with Google Search* desmarcada), você enxerga o comportamento nativo dos *Pesos* (**Weights**) do modelo sem consulta externa.

---

## Experimento 4: Confrontar Modelo Rápido vs. *Modelo de Raciocínio* (**Reasoning Model**)

Chegamos ao degrau final — agora **você** vai redigir o prompt de teste!

Um erro clássico de quem produz conteúdo com IA é usar um modelo rápido para tarefas que exigem planejamento simultâneo, ou gastar a latência de um **Reasoning Model** para tarefas triviais. Vamos sentir essa diferença na pele com um quebra-cabeça editorial.

### O Desafio das 4 Restrições Conflitantes

Você precisa pedir à IA que crie **1 título de vídeo para o YouTube** sobre criação ou edição de vídeos, mas o título precisa obedecer **ao mesmo tempo** a estas **4 regras rígidas**:

1. Ter **exatamente 7 palavras** (separadas por espaços, sem usar hífens).
2. **Nenhuma palavra** do título pode conter a letra **`"a"`** (nem maiúscula, nem minúscula, nem acentuada como `á`, `ã`, `â`, `à`).
3. A **primeira palavra** deve começar com a letra **`"C"`** e a **última palavra** deve terminar com a letra **`"o"`**.
4. Fazer sentido real em português para um canal de produção de vídeos.

### Sua missão (sem copiar e colar de primeira!)

1. **Escreva seu próprio prompt** passando essas 4 regras para a IA.
2. **Teste 1 — Resposta Impulsiva (Modelo Rápido):** Rode o seu prompt pedindo `"Responda imediatamente apenas com o título final, sem rascunho"` (no Google AI Studio, desligue o modo **Thinking** ou escolha um modelo Flash rápido). Audite você mesmo a resposta: conte as palavras e cace qualquer letra `"a"` escondida!
3. **Teste 2 — Planejamento Deliberado** (*Tokens de Pensamento* / **Thinking Tokens**): Rode o mesmo desafio ativando o modo **Thinking** (Raciocínio) no Google AI Studio **ou**, na aba **Tutor**, instrua o modelo a planejar e auditar palavra por palavra (contando letras e posição) em um rascunho explícito antes de entregar o título final.

<details>
<summary><strong>Precisa de um empurrãozinho para montar o prompt? (Clique apenas se travar)</strong></summary>

Complete as lacunas abaixo com as regras que faltam antes de enviar:

```text
Crie 1 título em português sobre produção de vídeos curtos obedecendo simultaneamente a 4 regras:
1. Exatamente ___ palavras (sem hífens).
2. Proibido usar a letra "___" (incluindo acentos como á, ã, â) em qualquer palavra.
3. A 1ª palavra deve começar com "___" e a 7ª palavra deve terminar com "___".
4. Deve fazer sentido real para um vídeo do YouTube.
```

</details>

### Checkpoint 4 — Audite como um Engenheiro de IA

<details>
<summary><strong>Clique para conferir o que acontece nos dois testes e ver títulos 100% válidos</strong></summary>

- **Por que o Modelo Rápido quase sempre falha no Teste 1?**
  - Como ele gera da esquerda para a direita escolhendo um token por vez sem voltar atrás, ele começa bem (`"Como..."` ou `"Crie..."`), mas no meio da frase deixa escapar palavras ultra-frequentes do tema que contêm `"a"` (como `"para"`, `"editar"`, `"rápido"`, `"IA"`, `"canal"`) ou termina a frase com 6 ou 8 palavras porque não planejou o pouso antes de decolar!
- Por que o *Modelo de Raciocínio* (**Reasoning Model**) vence no Teste 2?
  - Durante a geração dos *Tokens de Pensamento* (**Thinking Tokens**), o modelo testa candidatos, percebe sozinho *"opa, 'editar' tem a letra 'a', vou trocar por 'produzir'... 'produzir' não tem 'a', vamos checar: p-r-o-d-u-z-i-r!"*, reconta de 1 a 7, verifica a primeira e a última letra, descarta tentativas inválidas e só então emite a resposta limpa.
- **Exemplos reais de títulos que passam nas 4 regras (confira letra por letra!):**
  - `"Crie roteiros de vídeos curtos sem esforço"` *(1: `Crie` | 2: `roteiros` | 3: `de` | 4: `vídeos` | 5: `curtos` | 6: `sem` | 7: `esforço` → 7 palavras, zero letras `"a"`, começa com `C` e termina com `o`!)*
  - `"Crie vídeos curtos hoje em um minuto"` *(1: `Crie` | 2: `vídeos` | 3: `curtos` | 4: `hoje` | 5: `em` | 6: `um` | 7: `minuto` → 7 palavras, zero letras `"a"`, começa com `C` e termina com `o`!)*

</details>

> **O que fazer se até no Teste 2 escapar uma letra `"a"`?**  
> Lembre-se do Experimento 1: por causa da **Tokenization**, inspecionar letras dentro de subpalavras continua exigindo atenção redobrada! Se você estiver simulando o raciocínio na aba **Tutor** sem um modelo `Thinking` dedicado, peça explicitamente no prompt: *"No seu rascunho, soletre cada palavra candidata separada por hífens antes de aprová-la"*. Ao forçar a soletração, cada letra vira um token individual na **Context Window** e a taxa de acerto salta drasticamente!

### Desafio Extra de Transferência (Opcional)

Quer provar que dominou a técnica sem nenhuma ajuda? Crie um novo teste de **assunto de e-mail para newsletter** com **exatamente 6 palavras** onde seja **proibido usar a letra `"e"`** (a vogal mais comum do português!) e faça um modelo com raciocínio encontrar uma frase real que passe na sua auditoria.

<details>
<summary><strong>Clique para ver um exemplo de gabarito válido do Desafio Extra</strong></summary>

- `"IA transformou nosso canal no sábado"` *(1: `IA` | 2: `transformou` | 3: `nosso` | 4: `canal` | 5: `no` | 6: `sábado` → 6 palavras exatas e zero ocorrências da letra `"e"`!)*

</details>

---

## O que você construiu e comprovou hoje

Parabéns! Sem escrever uma única linha de código ou abrir terminal, você executou experimentos reais de engenharia sobre o motor interno dos **LLMs**:
- Enxergou o custo extra dos **Tokens** em português e provou por que subpalavras causam "cegueira de letras".
- Controlou o determinismo (`Temperature = 0`) e a divergência criativa (`Temperature = 1.0+`) na **Inference**.
- Diagnosticou **Hallucinations** de memória e pilotou a **Self-Attention** alterando apenas uma linha da **Context Window**.
- Comprovou exatamente quando vale pagar os segundos extras de um **Reasoning Model** em tarefas com múltiplas restrições.

---

## Pronto para a Prova do Módulo 2?

Agora é hora de carimbar seu domínio sobre a arquitetura e o funcionamento dos LLMs das duas formas disponíveis no seu Centro de Aprendizado:

1. **Prova Interativa do Módulo 2 no App:** Abra a seção **"Provas"** aqui na plataforma TutorIA (pelo celular ou computador) e resolva as questões práticas do **Módulo 2** com feedback detalhado na hora.
2. **Prova Oral Socrática no Chat:** Abra o chat comigo e envie: `"Quero fazer a prova socrática do Módulo 2"`. Vou conduzir sua avaliação pergunta por pergunta, medindo seu mapa de domínio de 0 a 5 antes de avançarmos para o **Módulo 3 (Engenharia de Prompt e Contexto)**!
