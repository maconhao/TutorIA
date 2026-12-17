# Prova Final — Módulo 2: Por Dentro dos LLMs

> Avalie seu domínio mecânico e prático sobre Tokenization, Embeddings, arquitetura Transformer e Self-Attention, diferença entre Base Model e Instruct Model (Pre-training, SFT, RLHF), Context Window vs. Weights, Knowledge Cutoff, Temperature/Sampling, Hallucinations e Reasoning Models.
> **Nota mínima recomendada:** 80%

---

### Questão 1 *(Tokenization & Custo por Idioma)*

Uma equipe editorial migrou uma automação de resumo de episódios em inglês (3.000 palavras por episódio) para episódios em português brasileiro (também com exatas 3.000 palavras), mantendo o mesmo LLM via API. Ao fechar o mês, o consumo na fatura e a ocupação da memória por chamada subiram cerca de 30%. Qual é a causa técnica real desse aumento?

- **A)** A API executa uma camada oculta de tradução bidirecional em tempo real, convertendo todo texto em português para inglês antes de acionar os Weights.
- **B)** Textos em idiomas latinos ativam obrigatoriamente o modo de Reasoning estendido, exigindo mais rodadas internas de verificação gramatical.
- **C)** O Tokenizer do modelo foi otimizado com predominância do inglês: palavras inglesas comuns viram um único Token, enquanto palavras acentuadas e flexionadas em português são quebradas em múltiplos sub-tokens.
- **D)** Os vetores de Embeddings para vocábulos em português possuem o dobro de dimensões numéricas em relação ao inglês, ocupando mais espaço na Context Window.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: C**

Exato! LLMs cobram e medem memória em Tokens, não em palavras. Como o vocabulário da maioria dos Tokenizers tem maior densidade de dados em inglês, palavras em português (com acentos, sufixos e conjugações ricas) costumam ser fatiadas em mais pedaços numéricos, consumindo mais Tokens para expressar a mesma contagem de palavras.

</details>

---

### Questão 2 *(Embeddings vs. Self-Attention)*

Considere a frase de um roteiro: 'A manga da camisa rasgou enquanto eu colhia manga no quintal.' Como os mecanismos de Embeddings e de Self-Attention dividem o trabalho dentro do Transformer para que o modelo interprete os dois sentidos opostos de 'manga'?

- **A)** O Embedding inicial atribui a mesma representação vetorial base ao token 'manga', e as camadas de Self-Attention cruzam sua relação com os termos vizinhos ('camisa' vs. 'colhia/quintal') para ajustar seu sentido em contexto.
- **B)** O Tokenizer já possui dois identificadores numéricos separados no vocabulário — um exclusivo para 'manga-fruta' e outro para 'manga-roupa' — antes mesmo da frase entrar na rede neural.
- **C)** O Self-Attention consulta verbetes externos para substituir palavras ambíguas por sinônimos, enquanto os Embeddings servem apenas para comprimir os caracteres e economizar espaço na Context Window.
- **D)** O parâmetro Temperature sorteia dois Embeddings diferentes sempre que detecta palavras idênticas na mesma sentença, evitando que a Loss Function penalize o texto por repetição.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: A**

Perfeito! O Tokenizer entrega o mesmo ID numérico para 'manga' nos dois lugares, gerando o mesmo Embedding estático inicial. Quem resolve a ambiguidade em tempo real é o Self-Attention (Autoatenção), que faz cada ocorrência de 'manga' trocar informações com as palavras relevantes ao redor ('camisa' de um lado; 'colhia' e 'quintal' do outro) para refinar sua representação contextual.

</details>

---

### Questão 3 *(Arquitetura Transformer)*

Antes da arquitetura Transformer (2017), redes recorrentes antigas liam textos longos estritamente palavra por palavra em fila indiana, perdendo facilmente a consistência narrativa. Qual mudança estrutural do Transformer destravou tanto o treinamento em escala massiva quanto a coerência de longo alcance?

- **A)** A substituição dos cálculos probabilísticos de próxima palavra por árvores determinísticas de regras sintáticas armazenadas na Context Window.
- **B)** A eliminação completa da etapa de Tokenization, permitindo que placas de vídeo processem páginas inteiras como imagens vetoriais contínuas.
- **C)** A gravação automática do início de cada conversa diretamente nos Weights permanentes da rede neural durante o tempo de inferência.
- **D)** O processamento paralelo da sequência inteira combinado ao Self-Attention, permitindo que qualquer Token conecte-se diretamente a Tokens distantes sem depender de uma fila sequencial na entrada.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: D**

Na mosca! O grande salto do Transformer ('Attention Is All You Need') foi abandonar a leitura sequencial engessada no processamento do contexto: ele analisa os Tokens da entrada em paralelo nas GPUs e usa o Self-Attention para criar 'atalhos diretos' entre o último parágrafo e a primeira frase, sem que a informação se degrade pelo caminho.

</details>

---

### Questão 4 *(Base Model vs. Instruct Model (Pre-training & SFT))*

Um desenvolvedor baixou um Base Model aberto (recém-saído do Pre-training, sem passar por SFT nem RLHF) e enviou o prompt: 'Escreva 3 títulos chamativos para um vídeo sobre iluminação de estúdio.' Em vez de entregar os títulos, o modelo respondeu: 'Escreva também 3 descrições para miniaturas. Questão 2: Configure o balanço de branco...' Por que isso ocorreu?

- **A)** O modelo sofreu uma Hallucination severa causada por Temperature elevada, fazendo o Tokenizer embaralhar instruções do sistema com a saída.
- **B)** Um Base Model puro foi treinado apenas para prever a continuação estatística de documentos (Next-Token Prediction); faltam-lhe o SFT e o RLHF que ensinam o comportamento de assistente que responde instruções.
- **C)** A Context Window de modelos abertos não aceita imperativos em linguagem natural, exigindo formatação em código Python para separar pergunta e resposta.
- **D)** O Pre-training atingiu seu Knowledge Cutoff antes de incluir conteúdos sobre audiovisual, forçando a rede neural a repetir enunciados genéricos de provas.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: B**

Excelente diagnóstico! O Pre-training cria um Base Model genial em linguagem e conhecimento, mas cuja única missão é 'continuar o documento que parece estar lendo' (no caso, ele achou que seu prompt era uma lista de exercícios e continuou escrevendo mais exercícios!). Quem transforma o completador bruto em um assistente obediente ('Instruct Model') são o Supervised Fine-Tuning (SFT) e o RLHF.

</details>

---

### Questão 5 *(Context Window vs. Weights)*

Ao ver o lançamento de um LLM com Context Window de 1 milhão de Tokens, um criador conclui: 'Sensacional! Vou colar meus 150 roteiros antigos em um chat hoje; assim o modelo atualizará seus Weights com meu estilo e nunca mais precisarei enviar exemplos em novas conversas.' Onde está o erro conceitual dessa conclusão?

- **A)** A Context Window atualiza os Weights apenas localmente para o titular da conta, mas travas de RLHF apagam essa calibração após 24 horas por segurança.
- **B)** Modelos com Context Window acima de 100 mil Tokens desativam o mecanismo de Self-Attention no meio do texto, lendo apenas o primeiro e o último roteiro enviados.
- **C)** A Context Window é apenas a memória de trabalho temporária daquela sessão de Inference (somando entrada e saída); os Weights permanecem congelados e uma conversa nova começará sem nenhum acesso aos 150 roteiros.
- **D)** Colar 150 roteiros de uma só vez dispara um ciclo automático de Supervised Fine-Tuning (SFT), o que provocaria Overfitting imediato e inutilizaria o modelo.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: C**

Distinção fundamental! Context Window é como a 'bancada temporária (RAM)' usada exclusivamente durante aquela operação de Inference. Ela não altera um único Weight da rede neural. Abriu um chat novo do zero (sem reenviar o contexto ou usar memória externa/projetos)? Para os Weights congelados do modelo, aqueles 150 roteiros nunca existiram.

</details>

---

### Questão 6 *(Knowledge Cutoff & Temperature)*

Um analista pergunta a um LLM puro (sem ferramenta de busca na web acoplada) quem venceu uma premiação ocorrida ontem — meses após o Knowledge Cutoff do modelo. Ao ver que a IA desconhece o vencedor, um colega sugere: 'Suba a Temperature de 0.2 para 1.0 e o Top-P para 1.0 para liberar respostas atualizadas.' O que acontecerá na prática ao seguir esse conselho?

- **A)** O modelo passará a consultar fontes externas em tempo real, pois Temperature máxima desbloqueia o filtro temporal do Knowledge Cutoff na inferência.
- **B)** A rede ativará camadas profundas de parâmetros pouco utilizados no Pre-training, recuperando fatos recentes que ficam ocultos em temperaturas baixas.
- **C)** A API converterá automaticamente a requisição em um Reasoning Model, deduzindo com exatidão o vencedor real a partir de estatísticas históricas.
- **D)** O modelo continuará sem nenhum acesso ao fato ocorrido ontem, mas o sorteio de Tokens ficará mais disperso e ousado, aumentando muito a chance de inventar um vencedor falso (Hallucination).

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: D**

Pegadinha clássica desarmada! Temperature e Top-P são apenas controles estatísticos de amostragem (Sampling) sobre as probabilidades que o modelo JÁ calcula com seus pesos congelados. Eles jamais conectam o modelo à internet nem empurram o Knowledge Cutoff para frente; aumentar a Temperature diante de um fato desconhecido só incentiva chutes criativos (Hallucinations).

</details>

---

### Questão 7 *(Causa Mecânica das Hallucinations)*

Você pede a um LLM três estudos acadêmicos para embasar uma edição da sua newsletter. Em segundos, ele entrega três citações completas com universidades reais, anos plausíveis e títulos impecáveis — mas, ao checar no Google Acadêmico, nenhum dos três artigos existe. Qual é a explicação mecânica para essa Hallucination?

- **A)** O LLM gera respostas amostrando a sequência linguística estatisticamente mais verossímil Token a Token, sem consultar um banco interno de fatos verificados; faltando o dado exato, ele sintetiza padrões que 'soam' como referências acadêmicas reais.
- **B)** Houve falha momentânea de leitura nos arquivos PDF compactados dentro dos Weights do modelo, fazendo o sistema misturar metadados de artigos corrompidos.
- **C)** O treinamento de RLHF prioriza velocidade de entrega acima de veracidade, instruindo a rede a fabricar fontes propositalmente sempre que uma busca interna passa de dois segundos.
- **D)** O Tokenizer realiza compressão com perda de dados em nomes próprios e títulos técnicos, impedindo matematicamente qualquer LLM de reproduzir citações reais.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: A**

Certeiro! Um LLM não tem um 'arquivo de PDFs verdadeiros' dentro dos pesos: ele é uma máquina probabilística de completamento de padrões (Next-Token Prediction). Ele sabe perfeitamente 'qual é a cara e o ritmo' de uma citação bibliográfica respeitável e monta uma sequência de Tokens altamente plausível — razão pela qual dados factuais críticos exigem fontes fornecidas no contexto (Grounding/RAG) e verificação.

</details>

---

### Questão 8 *(Calibragem de Sampling (Temperature & Top-P))*

Você está configurando duas etapas de um pipeline de conteúdo via API: a Etapa A lê mensagens de leitores e extrai estritamente `{ "tema": "...", "prioridade": 1-5 }` em JSON válido; a Etapa B faz brainstorming de 15 metáforas incomuns para abertura de um ensaio em vídeo. Qual é a configuração adequada de Temperature?

- **A)** Temperature alta (0.9) nas duas etapas, pois modelos generativos precisam de alta entropia para não travar em repetições mecânicas de Tokens.
- **B)** Temperature próxima de zero (0.0 a 0.2) na Etapa A para priorizar os Tokens mais prováveis e preservar o formato estrito, e moderada/alta (0.7 a 0.9) na Etapa B para ampliar a variedade criativa no Sampling.
- **C)** Temperature alta (0.9) na Etapa A para interpretar mensagens ambíguas com flexibilidade humana, e Temperature zero (0.0) na Etapa B para evitar erros gramaticais nas metáforas.
- **D)** Temperature zero (0.0) nas duas etapas, estimulando a criatividade da Etapa B apenas pela redução da Context Window para limitar palavras comuns.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: B**

Perfeito domínio operacional! Em extração estruturada (JSON), código ou classificação (Etapa A), qualquer 'ousadia' no sorteio de um caractere pode quebrar aspas ou inventar chaves — por isso usamos Temperature ~0. Já em ideação aberta e metáforas (Etapa B), subir a Temperature permite explorar caudas mais ricas e menos clichês da distribuição de probabilidades.

</details>

---

### Questão 9 *(RLHF & Alignment)*

Duas versões de um modelo compartilham exatamente o mesmo Pre-training e o mesmo conjunto básico de SFT, mas apenas a Versão B passou por um ciclo rigoroso de RLHF (Alignment). Diante de pedidos ambíguos, delicados ou potencialmente danosos, qual diferença prática se espera da Versão B?

- **A)** A Versão B passará a ter uma Context Window quatro vezes maior e um Knowledge Cutoff atualizado até a data em que os avaliadores encerraram os testes.
- **B)** A Versão B deixará de operar por probabilidades de Tokens e passará a executar regras determinísticas fixas sempre que identificar temas sensíveis.
- **C)** A Versão B gastará metade dos Tokens em português porque o RLHF reconstrói o vocabulário do Tokenizer com base nas palavras preferidas dos avaliadores.
- **D)** A Versão B ajustará suas escolhas às preferências humanas de utilidade, clareza, tom cooperativo e segurança, recusando instruções nocivas e lidando melhor com nuances do que a Versão A.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: D**

Muito bem! O RLHF (Reinforcement Learning from Human Feedback) e técnicas modernas de Alignment não mudam o Tokenizer nem o tamanho da janela de contexto: eles refinam os pesos finais a partir de comparações humanas ('qual resposta é mais útil, honesta e segura?'), lapidando o julgamento social, ético e comunicativo do assistente.

</details>

---

### Questão 10 *(Reasoning / Thinking Models)*

Sua operação precisa executar duas tarefas hoje: (1) corrigir erros básicos de digitação em 5.000 legendas curtas e (2) projetar uma grade curricular de 12 semanas com pré-requisitos cruzados sem nenhuma dependência circular. Um colega sugere rotear AMBAS as tarefas para um Reasoning / Thinking Model com orçamento máximo de pensamento. Qual é a avaliação técnica correta?

- **A)** É excelente para a grade complexa — onde gerar Tokens internos de planejamento e autoverificação evita falhas lógicas —, mas desperdiça tempo (latência) e dinheiro nas 5.000 legendas simples, nas quais um modelo padrão rápido entrega resultado equivalente.
- **B)** É a decisão ideal para os dois casos, pois Reasoning Models não contabilizam nem cobram os Tokens gastos no raciocínio interno, mantendo o mesmo custo e velocidade de um modelo comum.
- **C)** É inadequado para a grade curricular porque Reasoning Models funcionam apenas para compilação de código e equações matemáticas, perdendo fluência em planejamento editorial.
- **D)** É indispensável para as 5.000 legendas porque modelos sem modo Thinking não possuem camadas de Self-Attention capazes de revisar ortografia em português.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: A**

Visão de engenharia afiada! Reasoning Models usam Test-Time Compute: eles geram centenas ou milhares de 'Thinking Tokens' (que custam dinheiro na API e levam segundos extras) para decompor problemas, testar caminhos e corrigir contradições antes da resposta final. Isso vale ouro em arquitetura lógica, código difícil e planejamento complexo, mas é puro desperdício em tarefas diretas e mecânicas em lote.

</details>

---

