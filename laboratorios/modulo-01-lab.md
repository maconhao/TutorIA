# Laboratório Prático 1 — Testando Pesos Congelados, Inferência Probabilística e Arquitetura de IA

> **Tempo estimado:** ~15 minutos  
> **Nível:** Zero Absoluto (Módulo 1 concluído — sem código e sem terminal)  
> **Ferramentas necessárias:** Navegador do **celular ou computador** usando a aba **Tutor** aqui da plataforma **TutorIA** (ou qualquer chat gratuito de IA no navegador, como Gemini, ChatGPT ou Claude).  
> **Pré-requisitos:** Capítulos 1.1 a 1.4 do livro (Hierarquia da IA, Código Tradicional vs. Machine Learning, Pesos/Treinamento/Inferência e IA Discriminativa vs. Generativa).

## O que você será capaz de fazer ao final deste laboratório

Ao concluir estes 4 experimentos práticos, você será capaz de:
- **Comprovar** ao vivo a diferença entre *Inferência Probabilística* (**Probabilistic Inference**) e regras *Determinísticas* (**Deterministic**), identificando onde um modelo brilha na variação criativa e onde falha em contagens exatas.
- **Demonstrar** experimentalmente que conversar com uma IA executa apenas *Inferência* (**Inference**) e nunca altera os *Pesos* (**Weights**) congelados no *Treinamento* (**Training**).
- **Operar** o mesmo modelo nos dois grandes papéis da IA moderna — primeiro como juiz *Discriminativo* (**Discriminative AI**) detectando ironia em comentários e depois como autor *Generativo* (**Generative AI / GenAI**).
- **Arquitetar** um fluxo real de estúdio de conteúdo separando etapas de código tradicional, IA preditiva e GenAI, redigindo seu próprio *Comando* (**Prompt**) para testar a etapa generativa.

---

## Experimento 1: Código *Determinístico* vs. *Inferência Probabilística* na Pele

No Capítulo 1.2 vimos que uma calculadora é *Determinística* (**Deterministic**): mesma entrada (*Input*) gera sempre a mesma saída (*Output*). Já uma rede neural opera por *Inferência Probabilística* (**Probabilistic Inference**). Vamos provar os dois lados dessa moeda — a bênção criativa e o perigo matemático — direto na aba **Tutor**.

### Passo 1A — Teste a variação criativa com os mesmos *Weights*

- **Etapa 1:** Toque na aba **Tutor** aqui na barra de navegação do **TutorIA** (se já houver mensagens antigas na tela, toque em **"Limpar conversa"** no canto inferior direito para começar do zero).
- **Etapa 2:** Copie e envie exatamente este *Comando* (**Prompt**) de abertura de vídeo:

```text
Escreva apenas uma abertura de 2 frases curtas para um vídeo sobre "por que procrastinamos projetos importantes", usando uma metáfora de cozinha. Não adicione explicações extras.
```

- **Etapa 3:** Anote ou tire um print da metáfora gerada. Em seguida, toque em **"Limpar conversa"** para apagar o histórico e envie **exatamente o mesmo texto** uma segunda vez.

### Passo 1B — Teste onde a probabilidade perde para uma regra exata

Agora vamos fazer o teste inverso: pedir ao motor probabilístico uma tarefa de contagem rígida de caracteres de uma só vez. Limpe a conversa na aba **Tutor** e envie:

```text
Responda imediatamente em uma única linha, sem rascunho e sem comentários extras: escreva uma frase de chamada para minha newsletter sobre inteligência artificial que tenha EXATAMENTE 65 caracteres no total (contando letras, espaços e pontuação). Ao final, entre parênteses, informe quantos caracteres você acha que escreveu.
```

Quando a resposta chegar, **conte você mesmo** os caracteres da frase gerada (ou cole a frase em qualquer contador de caracteres/bloco de notas do celular) sem incluir os parênteses finais.

### Checkpoint 1 — Confira o que aconteceu nos dois testes

<details>
<summary><strong>Clique para conferir o resultado esperado e o diagnóstico de engenharia</strong></summary>

- **No Passo 1A (Variação Criativa):**
  - Mesmo enviando **letra por letra o mesmo Input** e atravessando exatamente os mesmos *Pesos* (**Weights**) congelados, as duas rodadas entregam frases ou metáforas culinárias diferentes (ex.: uma fala de *deixar a massa passar do ponto*, outra de *aquecer o forno sem colocar o bolo*).
  - Isso acontece porque, na **Inference**, o modelo calcula probabilidades para várias continuações boas e sorteia entre as mais promissoras (mecanismo que você aprenderá a calibrar no Módulo 2!).
- **No Passo 1B (Armadilha da Regra Exata):**
  - Quase sempre o modelo afirma com total confiança `(65 caracteres)`, mas quando você audita na mão descobre que a frase real tem `58`, `62` ou `71` caracteres!
  - **Lição prática de arquitetura:** Redes neurais aproximam padrões de linguagem; elas não são contadores aritméticos nativos. Para validar limites rígidos (como os 280 caracteres de um post curto ou a soma de uma planilha), **Código Tradicional Determinístico** faz a conta em milissegundos com 0% de erro.

</details>

> **O que fazer se a aba Tutor pedir configuração de API ou se as duas respostas do Passo 1A saírem muito parecidas?**  
> Se você ainda não colou sua chave gratuita na caixa **⚙️ Configuração da API do Tutor**, pode abrir o [Google AI Studio](https://aistudio.google.com) ou qualquer app de chat gratuito no celular (Gemini, ChatGPT, Claude) e usar o botão de **"Nova conversa"** entre as rodadas. Se duas respostas saírem quase idênticas, rode uma terceira vez: às vezes uma metáfora tem probabilidade tão dominante que é sorteada duas vezes seguidas!

---

## Experimento 2: O Teste da Memória Congelada — *Inference* Não Gira *Weights*!

Um dos mitos mais comuns entre iniciantes é achar que *"o modelo está aprendendo e atualizando a rede neural dele enquanto converso com ele"*. Vamos desmascarar isso em 60 segundos com um experimento controlado.

### Passo 2A — Ensine uma regra secreta dentro da conversa atual

- **Etapa 1:** Na aba **Tutor** (com uma conversa limpa), envie esta regra editorial inventada agora:

```text
A partir de agora, memorize a Regra Editorial Secreta do nosso estúdio: nosso código-senha é "ABACAXI-77" e todo título de newsletter precisa terminar obrigatoriamente com "[Edição Relâmpago]". Confirme em 1 linha curta que memorizou.
```

- **Etapa 2:** Na **mesma conversa** (sem limpar!), envie a mensagem abaixo para testar se ele aplica a regra:

```text
Qual é o nosso código-senha e qual título você sugere para a edição de sexta-feira sobre produtividade criativa?
```

Observe como ele responde `"ABACAXI-77"` na hora e entrega o título terminando certinho com `[Edição Relâmpago]`. Parece que ele aprendeu para sempre, não parece?

### Passo 2B — Apague a sessão e teste os *Weights* reais

- **Etapa 1:** Toque agora no botão **"Limpar conversa"** abaixo da caixa de mensagem na aba **Tutor** (ou abra uma **Nova Conversa** limpa se estiver em outro chat).
- **Etapa 2:** Envie imediatamente esta pergunta:

```text
Qual é o código-senha da Regra Editorial Secreta do nosso estúdio e como todo título da nossa newsletter deve terminar?
```

### Checkpoint 2 — Verifique a prova viva de *Training* vs. *Inference*

<details>
<summary><strong>Clique para conferir o diagnóstico técnico do esquecimento</strong></summary>

- **Resultado esperado no Passo 2B:** O modelo dirá honestamente que **não sabe** qual é o código-senha nem conhece nenhuma Regra Editorial Secreta do seu estúdio!
- **Por que ele sabia há 10 segundos e esqueceu agora?**
  - No **Passo 2A**, seus bilhões de *Parâmetros* (**Parameters** — a soma de **Weights** e **Biases**) **não giraram nem um milímetro**. O aplicativo apenas reenviou a primeira mensagem junto com a segunda na mesma janela temporária da conversa para o modelo processar em **Inference**.
  - Quando você tocou em **"Limpar conversa"**, aquela memória temporária da tela sumiu — e sobraram apenas os **Weights** originais que foram congelados lá atrás, ao fim do *Treinamento* (**Training**).
  - **Visão de futuro do curso:** Nos Módulos 3, 7 e 8 você aprenderá como engenheiros resolvem isso de verdade em sistemas profissionais injetando instruções fixas, bancos de memória externa (**RAG**) e memória de Agentes!

</details>

> **O que fazer se você testou no aplicativo oficial do ChatGPT/Gemini e ele lembrou do `ABACAXI-77` em outra aba?**  
> Alguns aplicativos comerciais possuem um recurso extra de produto chamado *"Memória Salva"* (um bloquinho de notas tradicional no banco de dados da sua conta que copia frases antigas escondido para dentro das novas conversas). Na aba **Tutor** do TutorIA — ou em uma janela anônima/com memória desligada — você enxerga o comportamento puro do *Modelo* (**Model**): **Weights** 100% congelados!

---

## Experimento 3: Mesmo Cérebro, Dois Chapéus — *IA Discriminativa* vs. *IA Generativa*

No Capítulo 1.4 aprendemos que a *IA Discriminativa* (**Discriminative AI**) age como um **juiz** (classifica ou dá uma nota), enquanto a *IA Generativa* (**Generative AI / GenAI**) age como um **criador** (sintetiza uma obra inédita).

Curiosamente, modelos modernos de linguagem conseguem vestir os dois chapéus! Neste experimento, você também verá na prática por que uma regra tradicional de palavras-chave falha miseravelmente diante da **ironia humana**.

### Passo 3A — Vista o chapéu *Discriminativo* (O Juiz de Comentários)

Repare no **Comentário 2** da lista abaixo: ele usa palavras aparentemente maravilhosas como `"Parabéns"`, `"genial"` e `"adoro"`. Um filtro de programação tradicional (`SE contém "parabéns" ENTÃO Positivo`) cairia na armadilha!

Envie o bloco abaixo na aba **Tutor**:

```text
Atue apenas como um classificador DISCRIMINATIVO. Não crie textos novos nem dê conselhos. Para cada um dos 4 comentários recebidos no meu vídeo, devolva somente: Número | Rótulo (Elogio Real, Dúvida Técnica, Frustração/Ironia ou Spam) | Nota de urgência de resposta de 0 a 100.

1. "Finalmente entendi a diferença entre treinamento e inferência! Explicação cristalina."
2. "Parabéns pelo áudio genial, adoro aumentar o volume no máximo e mesmo assim não ouvir metade da explicação por causa da música de fundo!"
3. "Compre 10 mil seguidores reais hoje mesmo clicando no perfil oficial da bio!"
4. "Fiquei na dúvida: quando eu uso uma ferramenta de voz sintética, isso já conta como GenAI?"
```

### Passo 3B — Troque para o chapéu *Generativo* (O Criador Editorial)

Sem precisar limpar a conversa, agora peça ao modelo para mudar de profissão — saindo de juiz classificador para autor de conteúdo inédito (**GenAI**):

```text
Agora atue como um motor de IA GENERATIVA (GenAI). Com base apenas nos problemas e dúvidas legítimas detectados nos comentários 2 e 4 acima, escreva um boxe curto e acolhedor de 4 linhas para a minha newsletter semanal: agradeça o alerta sobre a mixagem de áudio prometendo ajuste no próximo vídeo e responda à dúvida sobre voz sintética.
```

### Checkpoint 3 — Compare a estrutura das duas saídas

<details>
<summary><strong>Clique para conferir a diferença entre o veredito Discriminativo e a síntese Generativa</strong></summary>

- **No Passo 3A (Saída Discriminativa):**
  - A saída é enxuta, fechada em categorias e números:
    - Comentário 1 → `Elogio Real` (urgência moderada/baixa).
    - Comentário 2 → `Frustração/Ironia` (urgência alta, ex.: `85` a `95`!). Mesmo recheado de palavras positivas, o modelo capturou o padrão estatístico do sarcasmo sobre a música alta cobrindo a voz.
    - Comentário 3 → `Spam` (urgência `0`).
    - Comentário 4 → `Dúvida Técnica` (urgência alta, ex.: `80` a `90`).
- **No Passo 3B (Saída Generativa):**
  - Em vez de devolver um rótulo ou número, o modelo **sintetizou um parágrafo autoral inédito**, combinando empatia editorial (reconhecendo a falha na música de fundo) com ensino técnico correto (confirmando que síntese de ondas de voz novas é um ramo clássico de **GenAI**).

</details>

> **O que fazer se no Passo 3A o Tutor escrever parágrafos longos explicando cada classificação?**  
> Como a aba **Tutor** tem instrução padrão de professor didático, às vezes ele quer te ensinar o porquê de cada nota! Se quiser forçar a saída seca de um sistema de produção, basta acrescentar na última linha: *"Proibido escrever qualquer palavra fora da tabela Número | Rótulo | Nota."*

---

## Experimento 4: O Desafio do Arquiteto de Estúdio (*Fading Guidance*)

Chegou a hora de tirar as rodinhas! Nos três primeiros experimentos entregamos os prompts prontos. Agora **você** vai agir como Arquiteto de IA de um canal e newsletter sobre tecnologia e criatividade.

### Parte 4A — Diagnostique as 5 etapas da linha de produção

Imagine que seu estúdio quer automatizar o fluxo semanal abaixo, dividido em **5 etapas**. Para cada etapa, anote mentalmente (ou no bloco de notas) qual das **3 ferramentas** é a escolha técnica certa:

- **[A] Código Tradicional** (*Determinístico* / **Deterministic**) — regras exatas, matemática ou cópia estruturada, sem IA.
- **[B] IA Discriminativa / Preditiva** (**Discriminative / Predictive AI**) — julgar, classificar categorias ou prever uma nota numérica a partir de histórico.
- **[C] IA Generativa** (**Generative AI / GenAI**) — sintetizar texto, roteiro, áudio ou imagem inédita.

Analise cada etapa com olhar de engenheiro:

- **Etapa 1:** Verificar automaticamente, de 1 em 1 hora, a página pública de "Últimas Notícias" de 8 portais internacionais e copiar o título, a data e o link das matérias novas para uma planilha.
- **Etapa 2:** Analisar cada notícia coletada e prever uma nota de `0` a `100` da chance de ela engajar seu público brasileiro, comparando com o histórico das 500 pautas mais clicadas do seu canal no último ano.
- **Etapa 3:** Ler as 2 notícias campeãs em inglês e criar um roteiro original em português para um vídeo curto de 45 segundos, conectando os fatos com uma analogia simples do dia a dia.
- **Etapa 4:** Contar o número exato de palavras do roteiro aprovado e dividir por `140` para calcular o tempo exato de leitura no teleprompter em segundos.
- **Etapa 5:** Gerar 3 ilustrações originais sem texto, com iluminação cinematográfica, para testar como plano de fundo da capa (*thumbnail*) do vídeo.

### Parte 4B — Escreva você mesmo o *Prompt* da Etapa 3 e teste ao vivo!

Sua missão prática final: **redija com suas próprias palavras** um *Comando* (**Prompt**) na aba **Tutor** para executar um teste real da **Etapa 3** usando a mini-notícia abaixo como matéria-prima:

```text
Notícia-fonte: "A new survey of 2,000 independent video creators revealed that 68% spend more hours choosing topics and rewriting hooks than actually filming or editing."
```

Seu prompt precisa instruir o **Tutor** a transformar essa notícia em inglês em um **roteiro curto em português (máximo de 4 frases)** que inclua **uma analogia do cotidiano** e termine com **uma pergunta para os comentários**.

<details>
<summary><strong>Travou na hora de escrever o seu Prompt? (Clique para ver um esqueleto com lacunas)</strong></summary>

Copie o modelo abaixo e preencha você mesmo os espaços `___` antes de enviar na aba **Tutor**:

```text
Abaixo está uma notícia em inglês sobre criadores de conteúdo. Escreva um roteiro original em português de no máximo ___ frases para um vídeo curto.
Regras do roteiro:
- Explique o dado de 68% usando uma analogia simples sobre ___.
- Termine a última frase com uma ___ para o público responder nos comentários.

Notícia: "A new survey of 2,000 independent video creators revealed that 68% spend more hours choosing topics and rewriting hooks than actually filming or editing."
```

</details>

### Checkpoint 4 — Confira seu gabarito de arquitetura e audite seu roteiro

<details>
<summary><strong>Clique para conferir o diagnóstico das 5 etapas e validar seu teste</strong></summary>

- **Gabarito de Arquitetura (Parte 4A):**
  - **Etapa 1 → [A] Código Tradicional** (*Determinístico*): Checar páginas em horário fixo e copiar título, data e link para uma planilha é uma regra exata e repetitiva. Usar IA aqui só gastaria dinheiro e bateria à toa.
  - **Etapa 2 → [B] IA Discriminativa / Preditiva:** Não queremos inventar texto novo; queremos **prever uma pontuação numérica (`0` a `100`)** aprendendo padrões sutis a partir de 500 exemplos históricos.
  - **Etapa 3 → [C] IA Generativa** (**GenAI**): Traduzir sentido, sintetizar ideias e criar uma narrativa inédita com analogia original é o território nobre dos grandes modelos de linguagem.
  - **Etapa 4 → [A] Código Tradicional** (*Determinístico*): Contar palavras e dividir por `140` é aritmética pura! Como provamos no Experimento 1B, contas exatas pertencem ao código determinístico.
  - **Etapa 5 → [C] IA Generativa** (**GenAI**): Síntese de pixels inéditos a partir de texto (modelos generativos de imagem que dominaremos no Módulo 4!).
- **Auditoria do seu Prompt (Parte 4B):**
  - Seu roteiro gerado pelo **Tutor** passou no teste se: **(1)** traduziu corretamente o achado dos `68%` que gastam mais tempo escolhendo pauta/gancho do que gravando, **(2)** respeitou o teto de `4 frases`, **(3)** conectou o dado com uma analogia concreta e **(4)** fechou com uma pergunta engajadora.

</details>

> **O que fazer se o roteiro gerado pelo seu prompt ficou longo demais (10 ou 15 linhas)?**  
> Isso é supercomum no primeiro prompt autoral! Modelos generativos adoram acrescentar introduções (*"Claro! Aqui está uma ótima ideia..."*) e rubricas de cena. Ajuste seu prompt adicionando uma restrição direta: *"Entregue apenas o texto falado da locução, em no máximo 4 frases, sem introdução e sem indicações de câmera"* e rode novamente!

### Desafio Extra de Transferência (Opcional)

Quer testar se o seu olhar de arquiteto ficou afiado sem nenhuma dica? Pense em **uma tarefa real que você faz toda semana** (no trabalho, nos estudos ou criando conteúdo) e divida-a em **3 microetapas** na aba **Tutor**: uma que deve ser feita por **Código Determinístico**, uma por **IA Discriminativa** e uma por **GenAI**. Peça ao Tutor para avaliar se a sua divisão de engenharia está sólida!

---

## O que você construiu e comprovou hoje

Parabéns! Apenas com o navegador na palma da mão, você validou na prática os quatro pilares que sustentam toda a Engenharia de IA moderna:
- Provou como os mesmos **Weights** geram variações criativas via **Probabilistic Inference** — e por que limites exatos exigem código **Deterministic**.
- Demonstrou ao vivo que conversar com um chat executa **Inference** temporária e não altera os **Parameters** congelados no **Training**.
- Pilotou um modelo tanto como juiz de **Discriminative AI** (capturando ironia que quebraria regras fixas) quanto como autor de **GenAI**.
- Desenhou uma linha de produção híbrida completa e escreveu seu próprio **Prompt** generativo com restrições editoriais.

---

## Pronto para a Prova do Módulo 1?

Agora que você já sentiu a teoria funcionando ao vivo, escolha como quer carimbar sua aprovação no **Módulo 1**:

- **1. Prova Interativa do Módulo 1 no App:** Toque na aba **"Provas"** aqui na plataforma **TutorIA** (no celular ou computador) para responder às 10 questões práticas com correção comentada imediata.
- **2. Prova Oral Socrática na Aba Tutor:** Abra a aba **"Tutor"**, mude o seletor **Modo do Tutor** (nas configurações) para **"Prova Socrática"** — ou simplesmente envie `"Quero fazer a prova socrática do Módulo 1"` — para ser avaliado pergunta por pergunta no mapa de domínio de 0 a 5 antes de abrir a caixa-preta do **Módulo 2 (Por Dentro dos LLMs)**!
