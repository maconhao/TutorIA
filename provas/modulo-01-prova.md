# Prova Final — Módulo 1: A Base Sólida da IA

> Avalie seu domínio real sobre a hierarquia da IA, sistemas determinísticos vs. probabilísticos, funcionamento interno das redes neurais (Weights, Biases, Training, Inference, Overfitting) e IA Discriminativa vs. Generativa.
> **Nota mínima recomendada:** 80%

---

### Questão 1 *(Hierarquia AI > ML > DL)*

Um amigo diz: 'Nosso aplicativo não usa Inteligência Artificial (AI), ele usa apenas Deep Learning (Aprendizado Profundo)'. Por que essa frase está conceitualmente errada?

- **A)** Porque Deep Learning e AI são tecnologias rivais criadas em décadas diferentes e incompatíveis entre si.
- **B)** Porque Deep Learning é uma subárea dentro de Machine Learning, que por sua vez está dentro do guarda-chuva maior de Artificial Intelligence (AI).
- **C)** Porque Deep Learning serve apenas para gerar imagens, enquanto AI serve apenas para textos e planilhas.
- **D)** Porque todo sistema de AI é obrigado a usar Deep Learning desde 1956.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: B**

Exato! A hierarquia funciona como bonecas russas: todo Deep Learning é um tipo de Machine Learning (baseado em redes neurais de múltiplas camadas), e todo Machine Learning faz parte de Artificial Intelligence (AI).

</details>

---

### Questão 2 *(Determinístico vs. Probabilístico)*

Você precisa construir duas funções para seu fluxo de conteúdo: (1) renomear 800 arquivos de vídeo colocando a data de criação no início do nome; e (2) resumir os 3 melhores momentos falados dentro de cada vídeo. Qual é a arquitetura correta?

- **A)** Usar Generative AI (LLM) para as duas tarefas, pois IA moderna sempre supera código tradicional em tudo.
- **B)** Usar programação tradicional para as duas tarefas, criando uma lista manual de palavras-chave para achar os melhores momentos.
- **C)** Usar código tradicional (determinístico) para renomear os arquivos com precisão zero-erro, e um modelo de IA (probabilístico) para interpretar a fala e resumir os melhores momentos.
- **D)** Usar IA Generativa para renomear os arquivos e código tradicional para resumir os vídeos.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: C**

Perfeito! Renomear arquivos por data tem regra exata e não tolera erros criativos (código tradicional determinístico). Já compreender linguagem natural e julgar relevância narrativa exige Machine Learning / GenAI.

</details>

---

### Questão 3 *(Pesos e Parâmetros (Weights & Parameters))*

Quando lemos na documentação técnica que um modelo aberto possui '27B Parameters' (27 bilhões de parâmetros), o que são fisicamente esses parâmetros dentro do arquivo do modelo?

- **A)** 27 bilhões de artigos da internet e livros em PDF salvos compactados dentro do arquivo.
- **B)** 27 bilhões de regras 'SE / ENTÃO' escritas manualmente pelos engenheiros durante o projeto.
- **C)** Os números internos ajustáveis da rede neural — principalmente Pesos (Weights) e Vieses matemáticos (Biases) — calibrados durante o treinamento.
- **D)** A quantidade máxima de usuários que podem conversar com o modelo ao mesmo tempo.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: C**

Isso mesmo! Um modelo treinado não guarda uma cópia em texto da internet; ele guarda bilhões de valores numéricos (Weights e Biases) que representam matematicamente os padrões aprendidos.

</details>

---

### Questão 4 *(Training vs. Inference)*

Qual termo em inglês você encontrará na fatura e na documentação de uma API de IA para descrever o ato diário de enviar um Prompt a um modelo já treinado e receber uma resposta?

- **A)** Backpropagation
- **B)** Training
- **C)** Overfitting
- **D)** Inference

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: D**

Na mosca! 'Inference' (Inferência) é o termo universal de mercado para a execução/uso de um modelo já treinado com pesos congelados para gerar previsões ou respostas.

</details>

---

### Questão 5 *(Training vs. Inference)*

Você abre uma conversa com um LLM, explica o estilo do seu canal e ele passa a responder no seu estilo durante aquele chat. No dia seguinte, você abre uma conversa nova do zero e ele não lembra mais do seu estilo. Por que isso ocorre?

- **A)** Porque conversar com o modelo realiza apenas Inference (os Weights continuam congelados); o que o guiava ontem era apenas o histórico temporário daquela conversa.
- **B)** Porque o modelo sofreu Overfitting durante a madrugada e apagou os pesos antigos.
- **C)** Porque a Loss Function bloqueia estilos pessoais em conversas novas.
- **D)** Porque sistemas de Deep Learning são determinísticos e voltam sempre à mesma frase padrão.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: A**

Excelente! Durante o uso normal (Inference), os pesos permanentes (Weights) da rede neural NÃO são reescritos pelas suas mensagens.

</details>

---

### Questão 6 *(Loss Function & Backpropagation)*

Durante a fase pesada de Treinamento (Training), qual é o papel da Função de Perda (Loss Function)?

- **A)** Apagar arquivos inúteis do computador do usuário para economizar memória.
- **B)** Medir matematicamente o tamanho do erro entre o chute atual da rede neural e a resposta esperada, guiando o ajuste dos pesos.
- **C)** Cortar a conexão da API caso o usuário envie mensagens rápido demais.
- **D)** Sortear respostas diferentes durante a inferência para deixar o texto mais criativo.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: B**

Correto! A Loss Function é o 'termômetro do erro': quanto menor a Loss (sem cair em decoreba/overfitting), mais calibrados estão os pesos da rede.

</details>

---

### Questão 7 *(Overfitting vs. Generalization)*

Um criador tentou personalizar um modelo com apenas 5 roteiros antigos quase idênticos, treinando por horas em cima deles. Depois disso, qualquer tema novo que ele pede — até culinária ou finanças — o modelo responde copiando frases inteiras daqueles 5 roteiros sem fazer sentido. Como o mercado chama esse problema?

- **A)** Generalization (Generalização)
- **B)** Inference Caching (Cache de Inferência)
- **C)** Overfitting (Sobreajuste)
- **D)** Discriminative Classification (Classificação Discriminativa)

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: C**

Exatamente! Overfitting (Sobreajuste) acontece quando o modelo 'decora' os exemplos exatos de treino em vez de aprender padrões gerais capazes de funcionar em casos novos (Generalization).

</details>

---

### Questão 8 *(Duplo sentido de Bias)*

Em textos técnicos de IA em inglês, a palavra 'Bias' aparece com dois significados distintos dependendo do contexto. Quais são eles?

- **A)** (1) Velocidade da placa de vídeo e (2) preço por milhão de palavras.
- **B)** (1) O número de ajuste/limiar interno somado no neurônio matemático e (2) uma distorção ou tendência injusta herdada dos dados de treinamento.
- **C)** (1) Um tipo de banco de dados e (2) um comando de terminal CLI.
- **D)** (1) Código determinístico e (2) geração de vídeo.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: B**

Muito bem! Em 'Weights & Biases', Bias é o parâmetro numérico de deslocamento do neurônio; já em 'Data Bias / Algorithmic Bias', refere-se a tendências e preconceitos presentes nos dados.

</details>

---

### Questão 9 *(Discriminative vs. Generative AI)*

Qual das alternativas abaixo descreve um sistema de IA Discriminativa / Preditiva (e NÃO de IA Generativa)?

- **A)** Um modelo que cria uma música instrumental inédita de 2 minutos para fundo de podcast.
- **B)** Um modelo que escreve 10 ideias de newsletter a partir de um tópico.
- **C)** Um modelo que analisa o áudio e a imagem de 10.000 vídeos enviados por usuários e apenas rotula se cada vídeo 'Viola Diretrizes' ou 'Está Aprovado'.
- **D)** Um modelo que transforma um esboço rabiscado no papel em uma fotografia realista.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: C**

Certeiro! Rotular/classificar entradas existentes em categorias ('Viola' vs. 'Aprovado') sem sintetizar uma obra nova é o papel clássico da Discriminative / Predictive AI.

</details>

---

### Questão 10 *(Natureza Probabilística)*

Por que enviar exatamente o mesmo Prompt duas vezes para um modelo de Generative AI costuma produzir textos com palavras e estruturas ligeiramente diferentes?

- **A)** Porque o modelo refaz todo o Training de bilhões de dólares entre uma pergunta e outra.
- **B)** Porque há um defeito no computador; modelos de IA deveriam ser 100% determinísticos como uma calculadora.
- **C)** Porque modelos generativos são probabilísticos: eles calculam probabilidades para as próximas partes da resposta e realizam uma amostragem (sorteio guiado) entre caminhos plausíveis.
- **D)** Porque a cada pergunta o modelo troca de idioma interno aleatoriamente.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: C**

Gabaritou a essência da GenAI! Modelos generativos modelam distribuições de probabilidade e amostram as continuações plausíveis, o que permite variedade criativa mantendo coerência.

</details>

---

