# Capítulo 2.1 — Como o LLM Lê o Mundo: Tokenização (Tokenization) e Tokens

> **Tempo de leitura:** ~11 minutos  
> **Objetivo deste capítulo:** Ao terminar este capítulo, você saberá estimar o impacto de **Tokens** no custo e no limite de leitura de textos em português versus inglês, além de diagnosticar por que um **LLM** puro falha ao contar letras ou sílabas exatas e decidir quando delegar essas tarefas a código determinístico.  
> **Pré-requisitos:** Módulo 1 (Capítulos 1.1 a 1.4).

---

## O Segredo por Trás da Caixa de Chat

No Módulo 1, você descobriu duas verdades fundamentais:
1. Modelos de **GenAI** sintetizam textos, códigos e mídias inéditas a partir de um **Prompt**.
2. Por dentro, porém, uma **Neural Network** (*Rede Neural*) não guarda dicionários humanos nem entende letras do alfabeto: ela é uma imensa mesa de som matemática que **só sabe multiplicar e somar números** através de seus bilhões de **Weights** e **Biases**.

Isso levanta a primeira grande pergunta deste módulo: **se uma rede neural só opera com números, como a frase que você digita em português entra nessa máquina e sai do outro lado como um roteiro completo?**

A resposta começa na família de modelos que lidera a revolução atual da **GenAI**: o *Grande Modelo de Linguagem* (**Large Language Model — LLM**).

Chamamos um modelo de **LLM** porque ele é uma rede de **Deep Learning** com bilhões de **Parameters** treinada sobre um volume colossal de textos humanos e códigos-fonte. Mas, ao contrário do que parece na tela do seu celular, um **LLM** não lê letras isoladas, nem lê palavras inteiras como nós aprendemos na escola. Ele lê o mundo fatiado em uma unidade própria chamada **Token**.

---

## Analogia: As Peças de LEGO de uma Gráfica Inteligente

Imagine que você administra uma gráfica que precisa montar milhares de cartazes e legendas por segundo. Você tem três opções para organizar suas gavetas de peças:

1. **Gaveta apenas com letras soltas (`a`, `b`, `c`...):** Você só precisaria de umas poucas dezenas de gavetas. O problema? Para montar um único roteiro de vídeo, você teria que enfileirar dezenas de milhares de pecinhas minúsculas, e olhar para a letra `"r"` isolada não dá pista quase nenhuma sobre o assunto do texto.
2. **Gaveta com uma peça pronta para cada palavra existente no mundo:** Seria rápido montar frases comuns, mas quantas gavetas você precisaria? Só em português, o verbo `"roteirizar"` tem dezenas de conjugações (`roteirizei`, `roteirizássemos`, `roteirizando`), fora nomes próprios, termos técnicos em inglês, gírias da internet, hashtags e até erros de digitação (`roteirzar`). Sua gráfica precisaria de infinitas gavetas — e travaria toda vez que alguém inventasse uma palavra nova!
3. **A solução genial — Peças de LEGO de tamanhos variados:**
   * Palavras supercomuns ganham **um bloco inteiro só para elas** (ex.: `" casa"`, `" video"`, `" the"`).
   * Palavras longas, raras ou conjugadas são montadas **encaixando 2, 3 ou 4 blocos menores** de prefixos, radicais e sufixos (ex.: `"roteir"` + `"iza"` + `"ção"`).
   * Em último caso, se aparecer um emoji raro ou um código estranho, há pecinhas básicas de caracteres individuais para garantir que **nada seja impossível de montar**.

Na engenharia de IA, esse processo de fatiar o texto bruto nessas peças estratégicas chama-se *Tokenização* (**Tokenization**), e cada peça individual — que pode ser uma palavra inteira, um pedaço de palavra, um sinal de pontuação ou até espaços em branco — é um **Token**.

---

## Debaixo do Capô: *Vocabulário* (**Vocabulary**) e **BPE**

Antes mesmo de começar o **Training** da rede neural, os engenheiros constroem a lista oficial de todas as peças permitidas para aquele modelo. Essa lista fixa chama-se *Vocabulário do Modelo* (**Vocabulary**).

Nos **LLMs** modernos, o **Vocabulary** costuma ter entre **100.000 e 250.000 tokens únicos**, e cada um deles recebe um número inteiro fixo de identificação (*Token ID*).

Mas quem escolhe quais pedaços de palavras merecem virar um **Token** próprio no **Vocabulary**? Não é um linguista escolhendo na mão — é um algoritmo estatístico clássico de subpalavras, sendo o mais famoso a *Codificação de Pares de Bytes* (**BPE — Byte-Pair Encoding**).

### Como o **BPE** cria os tokens de forma intuitiva:
1. O algoritmo começa olhando para uma amostra gigantesca de textos como caracteres básicos separados: `r`, `o`, `t`, `e`, `i`, `r`, `o`.
2. Ele conta qual par de peças aparece colado com mais frequência em todo o texto (por exemplo, `"d"` + `"e"` formando `"de"`, ou `"ç"` + `"ã"` + `"o"` formando `"ção"`).
3. Ele funde esse par campeão em uma **nova peça única** e guarda no **Vocabulary**.
4. Ele repete essa fusão dos pares mais frequentes dezenas de milhares de vezes até atingir o tamanho planejado do **Vocabulary** (digamos, 200.000 peças).

Veja o que acontece na prática quando seu **Prompt** entra em um tokenizador moderno (note o símbolo `␣` representando o espaço em branco, que quase sempre fica grudado no início da palavra seguinte!):

| Texto digitado | Como o Tokenizador fatia (**Tokens**) | IDs numéricos enviados à rede | Total de Tokens |
| :--- | :--- | :--- | :---: |
| `Script for video` | `["Script", "␣for", "␣video"]` | `[14290, 369, 2835]` | **3** |
| `Roteiro para vídeo` | `["Rote", "iro", "␣para", "␣ví", "deo"]` | `[49102, 4218, 1890, 21409, 9812]` | **5** |
| `desenvolvêssemos` | `["des", "envolv", "ês", "semos"]` | `[2901, 67312, 19402, 33108]` | **4** |

> **Detalhe que surpreende iniciantes:** Para o tokenizador, `"Roteiro"` (com `R` maiúsculo no começo da linha), `"␣roteiro"` (minúsculo com espaço antes) e `"ROTEIRO"` (tudo em caixa alta) geram **IDs numéricos completamente diferentes**!

---

## O Motor de Escrita do LLM: *Previsão do Próximo Token* (**Next-Token Prediction**)

Agora que o seu texto virou uma fila de números (`Token IDs`), qual é, afinal, a única tarefa matemática que o **LLM** executa durante a **Inference** para responder a você?

Por mais impressionante que pareça ver uma IA escrever um ensaio filosófico ou um código complexo, o mecanismo de geração é surpreendentemente direto: chama-se *Previsão do Próximo Token* (**Next-Token Prediction**), operando em um ciclo conhecido como *Geração Autorregressiva* (**Autoregressive Generation**).

"Autorregressivo" significa simplesmente que **cada nova peça gerada pelo modelo volta imediatamente para a fila de entrada para servir de base para a peça seguinte**, um passo de cada vez:

```mermaid
flowchart LR
    P["Prompt: 'O áudio ficou'"] --> TOK["Tokenização: IDs [46, 38120, 29410]"]
    TOK --> LLM["Rede Neural do LLM (Pesos Congelados)"]
    LLM --> PROB["Calcula probabilidades para todo o Vocabulary"]
    PROB --> ESC["Escolhe 1 próximo Token: '␣limpo' (ID 51204)"]
    ESC --> LOOP["Anexa '␣limpo' ao texto e repete o ciclo!"]
    LOOP --> TOK
```

Acompanhe em câmera lenta:
1. Você envia `"O áudio ficou"`. O tokenizador converte em 3 IDs numéricos.
2. A rede neural processa esses números e atribui uma probabilidade estatística para cada uma das 200.000 peças do seu **Vocabulary** ser a continuação ideal (ex.: `"␣limpo"` = 24%, `"␣baixo"` = 19%, `"␣excelente"` = 14%, `"␣banana"` = 0,00001%).
3. O sistema sorteia/escolhe um token vencedor — digamos, `"␣limpo"` — e o imprime na sua tela.
4. Agora o texto completo passou a ser `"O áudio ficou limpo"`. O modelo pega **toda essa nova sequência**, passa pela rede de novo e prevê o próximo token (por exemplo, `"␣e"`), depois `"␣sem"`, depois `"␣ruído"`, até prever um token especial invisível de parada (`<EOS>` — *End of Sequence*, ou fim da resposta).

Quando você vê as palavras surgindo uma a uma na tela do chat como se alguém estivesse digitando rápido, aquilo não é um efeito visual decorativo: **é literalmente o ciclo de Autoregressive Generation nascendo token por token em tempo real!**

---

## Dois Impactos Diretos no Seu Bolso e na Sua Produção

Compreender **Tokenization** resolve instantaneamente dois mistérios que confundem 95% dos usuários profissionais de IA:

### 1. O "Imposto" do Português vs. Inglês (Custo e Limite de Espaço)
Como a maior fatia dos textos da internet e de programação usados para criar o **BPE** está em inglês — e o inglês quase não tem acentos nem dezenas de terminações verbais —, o inglês é **mais compacto em tokens** do que o português:

* **Em Inglês:** `1 palavra` custa, em média, **~1,3 tokens** (ou `1 token` ≈ 4 caracteres / `0,75 palavra`).
* **Em Português:** `1 palavra` custa, em média, **~1,5 a 1,8 tokens** (palavras técnicas ou conjugadas custam ainda mais).

Na prática, quando você usar ferramentas profissionais e **APIs** (pontes diretas de comunicação entre sistemas, que dominaremos no Módulo 6 e que cobram por **milhão de tokens** lidos e gerados, além de possuírem um teto máximo de tokens por conversa), um livro ou transcrição em português consumirá **de 20% a 40% mais tokens** do que o exato mesmo conteúdo em inglês, custando proporcionalmente mais e ocupando mais espaço na memória da conversa.

### 2. Por Que LLMs Puros Tropeçam em `"strawberry"` e em Rimas Silábicas
Experimente perguntar a um modelo de linguagem puro (que não acione ferramentas ocultas de código): *"Quantas letras R existem na palavra strawberry?"* ou *"Escreva um verso com exatas 10 sílabas poéticas"*. Muitas vezes ele errará com total confiança!

Por quê? Olhe pelos olhos do modelo:
* O humano vê 10 letras individuais: `s - t - r - a - w - b - e - r - r - y`. Basta contar os `r`: são 3.
* O **LLM** **nunca recebeu essas letras!** O tokenizador cortou a palavra antes da porta de entrada e entregou à rede neural apenas dois números inteiros: `[496, 15717]` (equivalentes aos blocos `"straw"` e `"berry"`).
* Pedir para a rede neural contar as letras dentro do token `15717` sem soletrar é como alguém dizer apenas o CEP da sua rua e exigir que você diga de cabeça quantas árvores existem na calçada!

> **Dica prática:** Se você pedir antes para o modelo **"soletrar letra por letra separando por hífens"** — `s-t-r-a-w-b-e-r-r-y` — você força cada letra a virar um **Token** separado na saída autorregressiva, e aí sim ele consegue contar! Melhor ainda: para contagens exatas de caracteres, palavras ou tempo de locução, lembre-se do Capítulo 1.2 e use **código tradicional determinístico**, nunca chute probabilístico.

---

## Exemplos Práticos na Produção de Conteúdo

* **Vídeo e YouTube (Transcrições Longas):** Um episódio de podcast de 2 horas em português gera cerca de **18.000 palavras** na transcrição bruta. Em um **LLM**, isso não representa 18.000 tokens, e sim entre **27.000 e 32.000 tokens** (especialmente se a transcrição incluir marcações de tempo como `[00:14:32]`, onde números e colchetes geram tokens extras!). Saber fazer essa conta rápida evita estourar limites ou gastar o dobro processando textos sujos desnecessários.
* **Newsletters e Artigos (Contagem de Palavras):** Se você pedir em um **Prompt**: *"Escreva uma edição de newsletter com exatas 450 palavras"*, o **LLM** frequentemente entregará 380 ou 520 palavras. Como ele gera token por token olhando para subpalavras — e não mantém um contador aritmético determinístico na lateral —, ele apenas estima o "ritmo visual" de um texto daquele porte.
* **Mídia Visual, Hashtags e Formatação:** Em legendas e scripts, escrever `#roteirizacaodevideoscurtos` tudo junto e sem maiúsculas faz o **BPE** picotar a expressão em vários pedacinhos estranhos (`["#rote", "iriz", "aca", "ode", "vide", "os", "cur", "tos"]`), dificultando a associação clara dos termos. Já `#RoteirizacaoDeVideosCurtos` (*CamelCase*) ou palavras separadas aproveitam tokens muito mais limpos e reconhecíveis pelo **Vocabulary**!

---

## Pegadinhas Comuns

* **Pegadinha 1 — Confundir `1 Token` com `1 Palavra`:** Nunca orce um projeto de IA assumindo proporção 1 para 1, principalmente em português, nem se esqueça de que **pontuação, quebras de linha, emojis e blocos de formatação** também consomem tokens.
* **Pegadinha 2 — Achar que você só paga pela resposta gerada:** Todo **LLM** precisa tokenizar e processar tanto o seu **Prompt** (*Input Tokens*) quanto a resposta que ele escreve (*Output Tokens*). Aliás, os *Output Tokens* costumam ser de **3 a 5 vezes mais caros** que os *Input Tokens*, porque na **Autoregressive Generation** o modelo precisa rodar a rede inteira repetidas vezes, um token de saída por vez!
* **Pegadinha 3 — Exigir aritmética de caracteres de um motor probabilístico de tokens:** Acrósticos rigorosos, anagramas, contagem exata de caracteres para títulos de anúncios (ex.: *"máximo de 60 caracteres"*) devem ser validados por uma linha simples de programação tradicional após a geração criativa do **LLM**.

---

## Termos de Mercado (PT ↔ EN)

| Como traduzimos (Sentido) | Como o mercado usa (Inglês) | Pronúncia aproximada | Onde aparece na prática |
| :--- | :--- | :--- | :--- |
| *Grande Modelo de Linguagem* | **Large Language Model (LLM)** | *lárdj lên-guedj mó-del / él-él-êm* | Nome universal dos modelos generativos de texto e código (Gemini, Claude, GPT, Llama). |
| *Tokenização e Token* | **Tokenization & Token** | *tôu-ke-nai-zêi-xon / tôu-ken* | Tabelas de preços de IA sempre cobram em `$ / 1M Tokens` (*Input* e *Output*). |
| *Vocabulário do Modelo* | **Vocabulary** | *vo-ká-biu-lé-ri* | Ficha técnica de modelos abertos (ex.: `Vocab size: 128,256 tokens`). |
| *Codificação de Pares de Bytes* | **Byte-Pair Encoding (BPE)** | *báit pér en-côu-din / bí-pí-í* | Algoritmo padrão que constrói os tokenizadores modernos baseados em frequência de subpalavras. |
| *Previsão do Próximo Token / Geração Autorregressiva* | **Next-Token Prediction / Autoregressive Generation** | *nékst tôu-ken pri-dík-xon / ó-to-re-gré-siv* | Explica por que o texto surge peça por peça e por que o modelo não pode "voltar atrás" num token já emitido sem reescrever. |

---

## Checagem Rápida de Compreensão

Você está montando um fluxo automatizado para sua produtora de conteúdo com duas tarefas:
1. Resumir 100 transcrições mensais de aulas gravadas em português (totalizando cerca de 1.000.000 de palavras por mês).
2. Garantir que cada título sugerido para o YouTube tenha **no máximo 55 caracteres exatos** para não cortar na tela do celular, descartando ou encurtando os que passarem disso.

Com base no funcionamento de **Tokenization**, **BPE** e **Autoregressive Generation**:
* **(a)** Seria seguro estimar o orçamento mensal da Tarefa 1 calculando exatamente `1.000.000 de Input Tokens`? Por quê?
* **(b)** Na Tarefa 2, você deve confiar apenas em um pedido no **Prompt** (*"Nunca passe de 55 caracteres"*) ou combinar o **LLM** com outra abordagem? Explique o motivo técnico.

<details>
<summary><strong>Clique para conferir sua resposta</strong></summary>

* **(a) Não seria seguro!** Em português, palavras acentuadas e conjugadas são fatiadas pelo **BPE** em múltiplos **Tokens** (além da pontuação e eventuais marcações da transcrição). Assim, `1.000.000 de palavras` em português consumirá na prática cerca de **1,5 milhão a 1,8 milhão de Input Tokens** — fora os **Output Tokens** dos resumos gerados, que têm tarifa própria mais alta devido ao ciclo passo a passo da **Autoregressive Generation**.
* **(b) Você deve combinar o LLM com uma verificação em código determinístico!** Como o **LLM** enxerga blocos de **Tokens** (IDs numéricos inteiros de subpalavras) e gera a saída de modo probabilístico peça por peça, ele não conta caracteres individuais nativamente e pode facilmente gerar títulos com 58 ou 63 caracteres achando que acertou. A arquitetura correta é deixar o **LLM** criar boas opções criativas de títulos e usar uma regra simples de código tradicional (`comprimento <= 55`) para validar na hora!

</details>

---

**Próximo passo:** Espera aí — se a palavra `"roteiro"` virou apenas os números `[49102, 4218]`, números de cadastro soltos não sabem o que significa cinema, humor ou emoção! Como o modelo descobre que `"roteiro"` é irmão gêmeo de `"script"` e primo próximo de `"storyboard"`? → Siga para o **Capítulo 2.2 — O Mapa do Significado: Incorporações Vetoriais (Embeddings)**.
