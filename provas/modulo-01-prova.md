# Prova Final — Módulo 1: A Base Sólida da IA

> Avalie seu domínio prático sobre a hierarquia AI > ML > DL (incluindo IA Simbólica), sistemas determinísticos vs. probabilísticos, estrutura interna das redes neurais (Weights, Biases, Parameters, Loss Function, Backpropagation), Training vs. Inference, Overfitting vs. Generalization e orquestração entre IA Discriminativa e Generativa.
> **Nota mínima recomendada:** 80%

---

### Questão 1 *(Hierarquia AI > ML > DL & IA Simbólica)*

Uma startup anuncia dois recursos em seu editor audiovisual: o Recurso X corta trechos onde o áudio fica abaixo de -40 dB por mais de 1,5s usando regras lógicas fixas programadas por engenheiros; o Recurso Y isola a voz humana no meio do barulho de trânsito usando uma rede neural de múltiplas camadas. Como esses dois recursos se classificam na hierarquia da área?

- **A)** O Recurso X é Machine Learning clássico por operar com limiares numéricos fixos de decibéis, enquanto o Recurso Y é IA Simbólica por separar frequências sonoras em camadas lógicas.
- **B)** Ambos pertencem ao Deep Learning moderno, pois qualquer processamento automatizado de trilhas digitais depende de redes neurais profundas calibradas previamente com amostras de áudio.
- **C)** O Recurso X é automação por regras explícitas (como na IA Simbólica, sem Machine Learning), enquanto o Recurso Y usa Deep Learning — contido em Machine Learning e em AI.
- **D)** O Recurso X faz parte de Artificial Intelligence (AI), mas o Recurso Y fica fora de AI por utilizar filtragem estatística de sinais acústicos em vez de árvores de regras humanas.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: C**

Exato! Nem toda automação ou sistema de AI usa Machine Learning: regras explícitas escritas por humanos ('SE volume < -40 dB POR > 1,5s, ENTÃO cortar') seguem a lógica determinística/simbólica sem aprender com dados. Já isolar voz em ruído caótico exige uma rede neural profunda (Deep Learning), que é uma subárea dentro de Machine Learning, que por sua vez habita o guarda-chuva maior de Artificial Intelligence (AI).

</details>

---

### Questão 2 *(Determinístico vs. Probabilístico)*

Você está projetando um fluxo automatizado com duas etapas: (1) converter datas do padrão `AAAA-MM-DD` para `DD/MM/AAAA` e verificar se legendas passaram de 280 caracteres em 3.000 arquivos; (2) ler 400 e-mails da audiência para identificar frustração velada mesmo em textos irônicos. Qual arquitetura aplica corretamente os paradigmas determinístico e probabilístico?

- **A)** Resolver a Etapa 1 com código tradicional determinístico (custo mínimo e precisão exata de 100%) e delegar a Etapa 2 a um modelo de IA probabilístico para avaliar nuances de linguagem.
- **B)** Delegar ambas as etapas a um modelo de Generative AI, pois redes neurais profundas executam contagens exatas e formatação de strings com maior confiabilidade do que scripts fixos.
- **C)** Resolver ambas as etapas com programação tradicional baseada em dicionários de palavras-chave, garantindo detecção 100% determinística de ironia, tom passivo e sarcasmo.
- **D)** Usar um modelo de Machine Learning na Etapa 1 para generalizar variações de calendário em lote e aplicar regras fixas de pontuação na Etapa 2 para evitar erros probabilísticos.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: A**

Visão de engenharia certeira! Reformatar datas e contar caracteres seguem regras exatas e sem ambiguidade: código tradicional determinístico faz isso instantaneamente, de graça e com zero chance de erro criativo. Já interpretar ironia e frustração implícita não cabe em regras 'SE/ENTÃO' de palavras-chave — é o terreno ideal para a inferência probabilística de Machine Learning / Deep Learning. A principal armadilha de iniciantes é usar GenAI para tarefas matemáticas ou estruturais exatas.

</details>

---

### Questão 3 *(Pesos e Parâmetros (Weights & Parameters))*

Ao baixar localmente um modelo aberto descrito na documentação como 'Open-Weights 27B Parameters' (cerca de 54 GB em disco), o que está fisicamente armazenado dentro desse arquivo para que ele consiga redigir textos e códigos?

- **A)** Um banco de dados compactado contendo 27 bilhões de parágrafos, artigos técnicos, livros e códigos-fonte indexados para consulta instantânea durante cada pergunta enviada.
- **B)** Uma árvore lógica com 27 bilhões de instruções condicionais 'SE/ENTÃO' escritas e revisadas pelas equipes de engenharia linguística durante o projeto da arquitetura.
- **C)** O histórico acumulado e filtrado das 27 bilhões de interações reais mais bem avaliadas pelos usuários desde o lançamento público da primeira versão comercial do sistema.
- **D)** Matrizes com 27 bilhões de números decimais calibrados no treinamento — os Pesos (Weights) e Vieses matemáticos (Biases) que codificam padrões estatísticos.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: D**

Isso mesmo! Um arquivo de modelo ('Open-Weights') não guarda textos da Wikipédia nem regras escritas à mão: ele guarda exclusivamente bilhões de parâmetros numéricos (Weights, que multiplicam a força dos sinais entre neurônios, e Biases, que ajustam o limiar base de ativação). A armadilha clássica é imaginar o modelo como um 'ZIP da internet' que pesquisa frases guardadas, quando na verdade ele sintetiza respostas atravessando essas matrizes matemáticas.

</details>

---

### Questão 4 *(Training vs. Inference (Memória Congelada))*

Durante duas horas em um único chat, um roteirista corrige o estilo de um modelo generativo até ele acertar perfeitamente o tom do seu canal. Na manhã seguinte, ele abre uma conversa limpa do zero com o mesmo modelo e percebe que a IA voltou ao estilo padrão genérico. Qual é a razão técnica desse comportamento?

- **A)** O sistema aplicou uma penalidade automática da Loss Function durante a madrugada para reverter ajustes individuais que causariam Overfitting nos demais assinantes da plataforma.
- **B)** A interação diária executa apenas Inference sobre Weights congelados; o estilo adaptado ontem dependia somente do histórico temporário enviado naquela sessão.
- **C)** O algoritmo de Backpropagation descarta calibrações feitas por um único usuário quando o volume de exemplos não atinge o lote estatístico mínimo exigido pela rede neural.
- **D)** Modelos probabilísticos reiniciam seus Parameters internos periodicamente a cada nova sessão para impedir que tendências estilísticas de um chat contaminem outros assuntos.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: B**

Distinção crucial! Conversar com um modelo pronto é realizar Inference (uso/execução), fase em que todos os bilhões de Weights permanecem 100% travados e inalterados. O modelo só parecia 'ter aprendido' ontem porque as correções estavam visíveis no histórico temporário daquele chat; ao abrir um chat limpo, os mesmos pesos congelados de sempre respondem sem nenhuma memória permanente da conversa anterior. Confundir adaptação em conversa (Inference) com alteração de pesos (Training) é um dos erros mais comuns do mercado.

</details>

---

### Questão 5 *(Training vs. Inference (Operação e Custos))*

Uma produtora vai conectar seu sistema de roteiros a um modelo comercial na nuvem, enviando 20.000 pedidos por mês e pagando centavos por lote processado. Na documentação técnica e na fatura do provedor, como é denominada essa operação diária e por que seu custo unitário é tão inferior ao de criar o modelo?

- **A)** Chama-se Backpropagation; custa pouco porque reutiliza os ajustes de erro pré-calculados nas placas gráficas sem precisar percorrer novamente o Dataset original completo.
- **B)** Chama-se Generalization; custa pouco porque converte os parâmetros ativos da rede neural em árvores de regras determinísticas leves antes de responder a cada requisição.
- **C)** Chama-se Training Incremental; custa pouco porque recalibra somente a última camada superficial de Weights a cada prompt enviado em vez de atualizar a rede neural inteira.
- **D)** Chama-se Inference; custa frações de centavo porque apenas passa a entrada pelos Weights já fixos (Forward Pass), sem executar ciclos iterativos de ajuste de erro.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: D**

Na mosca! No vocabulário técnico e financeiro de APIs e nuvem, colocar um modelo treinado para trabalhar chama-se sempre Inference (ex.: Inference API, Inference Cost). Enquanto o Training exige milhares de GPUs rodando semanas para chutar, medir erro e girar pesos trilhões de vezes, a Inference faz apenas uma travessia direta (Forward Pass) pelos pesos já prontos e congelados. Cuidado com o distrator 'Training Incremental': chamadas normais de API jamais retreinam camadas do modelo.

</details>

---

### Questão 6 *(Loss Function & Backpropagation)*

Durante o Training de uma rede neural, o modelo recebe a frase incompleta 'O microfone captou muito ___' (cujo original no Dataset era 'ruído') e chuta inicialmente a palavra 'oceano'. Como a Loss Function e o Backpropagation atuam em sequência nesse exato instante?

- **A)** A Loss Function substitui imediatamente a palavra incorreta no arquivo de saída, e o Backpropagation desativa o neurônio defeituoso para impedir novos sorteios.
- **B)** A Loss Function mede matematicamente a distância do erro entre 'oceano' e 'ruído', e o Backpropagation percorre a rede de trás para frente ajustando levemente os Weights culpados.
- **C)** A Loss Function filtra e descarta frases ambíguas do Dataset de estudo, e o Backpropagation duplica camadas profundas para ampliar a memorização literal.
- **D)** A Loss Function reduz a variação probabilística da inferência em tempo real, e o Backpropagation grava a sentença corrigida em uma tabela determinística fixa.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: B**

Domínio mecânico impecável! A dupla central do aprendizado funciona em dois passos: primeiro, a Loss Function (Função de Perda) atua como o termômetro matemático que calcula o tamanho exato do tombo entre o chute atual ('oceano') e o alvo esperado ('ruído'). Em seguida, o Backpropagation (Retropropagação) leva esse sinal de erro da saída de volta às camadas anteriores, girando milimetricamente os Weights e Biases culpados para que, na próxima vez, a probabilidade de 'ruído' suba e a de 'oceano' caia.

</details>

---

### Questão 7 *(Overfitting vs. Generalization)*

Uma equipe ajustou um modelo com apenas 12 newsletters antigas muito parecidas, repetindo o treinamento até a Loss cair quase a zero nesses textos. Ao testar o modelo em pautas inéditas, ele passou a repetir bordões e parágrafos inteiros das 12 edições originais fora de contexto. Qual diagnóstico descreve essa falha?

- **A)** O modelo atingiu alta Generalization nos exemplos iniciais fornecidos, mas precisa de mais rodadas de treino no mesmo Dataset para estabilizar os Biases matemáticos.
- **B)** O modelo sofreu Data Bias severo na coleta, defeito corrigido aumentando o total de Parameters da rede neural para acomodar integralmente o vocabulário dos 12 textos.
- **C)** O modelo sofreu Overfitting: memorizou literalmente as amostras restritas de treino em vez de extrair padrões transferíveis para casos inéditos (Generalization).
- **D)** O modelo travou em modo determinístico porque a Loss próxima de zero desativa a amostragem probabilística, exigindo reiniciar a Inference limpa em outro servidor.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: C**

Diagnóstico preciso! Zerou a Loss nos dados de estudo, mas fracassou nos casos inéditos? Isso é a assinatura clássica do Overfitting (Sobreajuste): com poucos exemplos repetidos à exaustão, a rede 'decorou o simulado' em vez de aprender a estrutura subjacente. Repare na armadilha perigosa da letra A: treinar por MAIS rodadas no mesmo conjunto pequeno só agravaria a decoreba! O verdadeiro sucesso em Machine Learning mede-se pela Generalization (desempenho em entradas nunca vistas no treino).

</details>

---

### Questão 8 *(Duplo sentido de Bias (Matemático vs. Dados))*

Em uma reunião técnica, a engenheira diz: 'Cada camada linear soma um vetor de Bias após multiplicar as entradas pelos Weights.' Minutos depois, a editora alerta: 'Nosso avaliador automático de currículos apresenta forte Bias contra candidatos autodidatas.' Qual é a interpretação técnica correta dos dois usos de 'Bias'?

- **A)** A engenheira refere-se ao ajuste numérico interno que desloca o limiar do neurônio; a editora refere-se à distorção sistemática herdada de padrões tendenciosos no Dataset.
- **B)** Ambas descrevem exatamente o mesmo defeito estatístico, pois zerar o vetor numérico de Bias nas camadas da rede elimina automaticamente preconceitos sociais nas decisões do modelo.
- **C)** A engenheira refere-se à margem residual calculada pela Loss Function no treinamento; a editora refere-se à variação criativa gerada pelo sorteio probabilístico durante a Inference.
- **D)** A engenheira refere-se a uma trava manual da IA Simbólica para conter saídas extremas; a editora refere-se ao Overfitting causado pelo excesso de parâmetros na arquitetura escolhida.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: A**

Excelente leitura bilíngue! Em inglês técnico de IA, 'Bias' tem dois significados independentes que jamais devem ser confundidos: (1) Mathematical Bias (em 'Weights & Biases') é um parâmetro numérico legítimo e indispensável dentro da equação de cada neurônio (o ponto de partida/limiar de ativação); (2) Data / Algorithmic Bias é o viés social, histórico ou amostral presente nos dados de treinamento que faz o modelo reproduzir injustiças. A armadilha da letra B é fatal: apagar o Bias matemático estragaria a capacidade de cálculo da rede sem corrigir um Dataset enviesado!

</details>

---

### Questão 9 *(Natureza Probabilística da IA Generativa)*

Um produtor envia exatamente o mesmo Prompt duas vezes seguidas a um modelo de Generative AI pedindo uma introdução de vídeo sobre café especial e recebe dois parágrafos bem escritos, porém com metáforas e estruturas diferentes. Por que um mesmo modelo com Weights congelados produz saídas distintas?

- **A)** Porque a rede neural executa um microciclo contínuo de Backpropagation ao final da primeira resposta, alterando levemente os Weights para evitar repetição na chamada seguinte.
- **B)** Porque modelos generativos calculam uma distribuição de probabilidades para as continuações plausíveis e realizam amostragem (Sampling) entre os caminhos candidatos.
- **C)** Porque servidores comerciais de Inference alternam automaticamente entre modelos Discriminativos e Generativos a cada requisição para distribuir a carga de processamento.
- **D)** Porque sistemas não-determinísticos descartam a influência dos Weights treinados diante de prompts idênticos, recorrendo a mutações aleatórias livres de base estatística.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: B**

Gabaritou o coração da GenAI! Os Weights estão congelados (não há Backpropagation na inferência, como tenta enganar a letra A), mas o que a rede calcula a cada passo não é uma resposta única travada, e sim um cardápio de probabilidades para as continuações plausíveis. Ao aplicar amostragem (Sampling — sorteio guiado pelas probabilidades), o modelo pode seguir trilhas criativas diferentes mantendo total coerência estatística, sem cair no caos aleatório sugerido pela letra D.

</details>

---

### Questão 10 *(Discriminative vs. Generative AI (Orquestração))*

Uma operação de mídia processa 50.000 comentários diários em duas fases: a Fase 1 atribui a cada comentário um rótulo (`Dúvida Técnica`, `Elogio` ou `Spam`) e uma chance de conversão de `0%` a `100%`; a Fase 2 pega as dúvidas mais frequentes e redige um roteiro inédito de FAQ com locução sintetizada em áudio. Como as famílias de IA estão orquestradas aqui?

- **A)** A Fase 1 utiliza Generative AI por produzir porcentagens inéditas para cada comentário, enquanto a Fase 2 utiliza Discriminative AI por resumir dúvidas já existentes da audiência.
- **B)** Ambas as fases são exemplos estritos de Discriminative AI, pois o pipeline parte da triagem de comentários reais enviados por humanos em vez de inventar pautas sem dados prévios.
- **C)** A Fase 1 opera como IA Simbólica determinística por restringir a saída a três rótulos fechados, enquanto a Fase 2 opera como Machine Learning preditivo ao converter texto em áudio.
- **D)** A Fase 1 executa tarefas de Discriminative / Predictive AI (classificação e estimativa numérica), enquanto a Fase 2 executa Generative AI ao sintetizar texto autoral e ondas sonoras novas.

<details>
<summary><strong>Ver gabarito e explicação</strong></summary>

**Resposta correta: D**

Fechou com visão completa de arquitetura! Na Fase 1 temos o papel clássico do 'Juiz' (Discriminative / Predictive AI): receber entradas existentes e devolver rótulos de categoria ou probabilidades numéricas em altíssima escala e baixo custo. Na Fase 2 entra o 'Criador' (Generative AI / GenAI): sintetizar artefatos novos (um roteiro estruturado inédito e áudio de voz sintetizada). Repare na pegadinha da letra A: prever um número inédito (`87% de chance`) não torna o modelo Generativo — continua sendo predição/regressão!

</details>

---

