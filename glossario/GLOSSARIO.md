# Glossário Bilíngue de IA (Português ↔ Inglês de Mercado)

> Este arquivo é sincronizado automaticamente a partir de `glossario/termos.json`.

## **Artificial Intelligence (AI)** — *Inteligência Artificial (IA)*
- **Pronúncia aproximada:** `ar-ti-fí-xol in-té-li-djenss / êi-ái` | **Módulo:** 1
- **Em uma frase:** Campo amplo da ciência da computação dedicado a criar sistemas capazes de realizar tarefas que antes exigiam inteligência humana.
- **Detalhe de mercado:** É o 'guarda-chuva maior'. Inclui desde sistemas antigos baseados em regras fixas (como o xadrez dos anos 90) até os modernos modelos generativos. Em documentações, ferramentas e bibliotecas de programação internacionais, a sigla AI aparece em praticamente todos os nomes de produtos.
- **Exemplo prático:** Um filtro antigo de corretor ortográfico por regras e um gerador moderno de roteiros de vídeo são ambos sistemas de AI, embora usem tecnologias internas completamente diferentes.

---

## **Symbolic AI / Rule-Based System** — *IA Simbólica / Sistema Baseado em Regras*
- **Pronúncia aproximada:** `sim-bó-lik êi-ái / rúl-bêisd sís-tem` | **Módulo:** 1
- **Em uma frase:** Abordagem clássica da IA em que especialistas humanos escrevem manualmente regras lógicas explícitas ('SE acontecer X, ENTÃO faça Y'), sem que a máquina aprenda com dados.
- **Detalhe de mercado:** Dominou as primeiras décadas da Inteligência Artificial (como o supercomputador Deep Blue da IBM no xadrez em 1997). Pertence ao guarda-chuva de AI, mas NÃO é Machine Learning! É excelente e 100% previsível para problemas com regras fechadas (impostos, fluxos fixos), porém falha quando a tarefa envolve nuances humanas difíceis de listar em regras, como reconhecer sotaques ou ironia.
- **Exemplo prático:** Uma regra fixa no editor que corta qualquer trecho de áudio abaixo de -40 dB por mais de 1,5 segundo opera pela lógica determinística de um Rule-Based System, não por Machine Learning.

---

## **Machine Learning (ML)** — *Aprendizado de Máquina*
- **Pronúncia aproximada:** `ma-xín lâr-nin` | **Módulo:** 1
- **Em uma frase:** Subárea da IA em que o computador aprende padrões estatísticos a partir de dados, em vez de seguir regras escritas manualmente por um programador.
- **Detalhe de mercado:** No mercado de tecnologia, ninguém diz 'AM' (Aprendizado de Máquina); usa-se sempre 'ML' ou 'Machine Learning'. Sempre que um sistema melhora sua capacidade de prever ou classificar algo analisando milhares de exemplos históricos, estamos falando de ML.
- **Exemplo prático:** O algoritmo de recomendação do YouTube usa Machine Learning para aprender quais temas e durações de vídeo retêm mais cada perfil de espectador.

---

## **Deep Learning (DL)** — *Aprendizado Profundo*
- **Pronúncia aproximada:** `díp lâr-nin` | **Módulo:** 1
- **Em uma frase:** Ramo especializado do Machine Learning que utiliza Redes Neurais Artificiais com muitas camadas empilhadas para aprender padrões ultra-complexos.
- **Detalhe de mercado:** A palavra 'Deep' (profundo) não significa 'filosoficamente profundo', e sim 'muitas camadas matemáticas empilhadas'. É a tecnologia que destravou o reconhecimento de voz, visão computacional moderna e todos os LLMs atuais.
- **Exemplo prático:** Transcrever automaticamente um podcast com ruído de fundo ou gerar imagens fotorrealistas exige Deep Learning.

---

## **Neural Network (NN)** — *Rede Neural Artificial*
- **Pronúncia aproximada:** `níu-rol nét-uôrk` | **Módulo:** 1
- **Em uma frase:** Estrutura matemática inspirada vagamente nos neurônios biológicos, formada por camadas de nós conectados que transformam entradas numéricas em saídas.
- **Detalhe de mercado:** Cada conexão entre nós possui um número ajustável chamado Weight (peso). Sozinho, um 'neurônio' faz uma conta simples; milhões ou bilhões deles em camadas conseguem representar gramática, estilo literário, luz/sombra e raciocínio lógico.
- **Exemplo prático:** Todo modelo como Gemini, Claude ou GPT é, em sua essência física, uma imensa Neural Network salva como bilhões de números em arquivos.

---

## **Training Data / Dataset** — *Dados de Treinamento / Conjunto de Dados*
- **Pronúncia aproximada:** `trêi-nin dêi-ta / dêi-ta-sét` | **Módulo:** 1
- **Em uma frase:** O acervo de exemplos (textos, códigos, imagens, áudios) usado para ensinar um modelo de Machine Learning durante a fase de treinamento.
- **Detalhe de mercado:** A qualidade e diversidade do Dataset determinam o teto de inteligência do modelo — princípio famoso em inglês: 'Garbage In, Garbage Out' (entra lixo, sai lixo).
- **Exemplo prático:** Se o Dataset de um modelo tiver muito conteúdo em inglês e pouco em português regional, ele entenderá gírias americanas melhor que expressões locais.

---

## **Weights & Biases** — *Pesos e Vieses (Parâmetros Internos)*
- **Pronúncia aproximada:** `uêits end bái-a-ses` | **Módulo:** 1
- **Em uma frase:** Os 'botões de volume' numéricos internos de uma rede neural que são ajustados durante o treinamento para capturar o conhecimento aprendido.
- **Detalhe de mercado:** Um Weight (peso) define a força da conexão entre dois sinais; o Bias (viés matemático, não confundir com preconceito social, embora a mesma palavra inglesa seja usada para ambos!) define o ponto de partida/limiar de ativação. Quando dizemos que um modelo tem '70 bilhões de parâmetros' (70B Parameters), estamos contando seus Weights e Biases!
- **Exemplo prático:** Baixar um modelo aberto no seu computador nada mais é do que baixar um arquivo grande contendo os bilhões de Weights já calibrados.

---

## **Parameters** — *Parâmetros do Modelo*
- **Pronúncia aproximada:** `pa-rá-me-ters` | **Módulo:** 1
- **Em uma frase:** Quantidade total de valores ajustáveis (pesos e vieses) dentro de uma rede neural que armazenam o que o modelo aprendeu.
- **Detalhe de mercado:** Em nomes de modelos como 'Llama 3 8B' ou 'Gemma 27B', o 'B' significa Billions of Parameters (bilhões de parâmetros). Em geral, mais parâmetros permitem guardar nuances mais sutis, mas exigem mais memória de vídeo na placa gráfica e custam mais caro para rodar.
- **Exemplo prático:** Um modelo compacto de 8B Parameters é ótimo e rápido para classificar comentários, enquanto um modelo gigante brilha em roteiros complexos e raciocínio profundo.

---

## **Training** — *Treinamento do Modelo*
- **Pronúncia aproximada:** `trêi-nin` | **Módulo:** 1
- **Em uma frase:** Fase pesada e cara em que a rede neural processa bilhões de exemplos, erra, mede o erro e ajusta seus pesos repetidamente até aprender.
- **Detalhe de mercado:** Durante o Training, o modelo está 'estudando para a prova'. Exige milhares de placas gráficas especializadas (chips como GPUs) rodando por semanas ou meses. Depois que termina, os pesos são congelados.
- **Exemplo prático:** Quando você conversa com um LLM no dia a dia, ele NÃO está em fase de Training — ele não altera os próprios pesos com a sua conversa naquele instante.

---

## **Inference** — *Inferência (Execução / Uso do Modelo)*
- **Pronúncia aproximada:** `ín-fe-rênss` | **Módulo:** 1
- **Em uma frase:** O ato de usar um modelo já treinado para processar uma nova entrada e gerar uma previsão ou resposta.
- **Detalhe de mercado:** Termo importantíssimo no mercado! Em português leigo diríamos 'rodar o modelo' ou 'pedir uma resposta', mas em APIs, faturas de nuvem e artigos técnicos chama-se SEMPRE Inference (ex.: Inference Cost, Inference Speed, Inference API).
- **Exemplo prático:** Toda vez que você envia um prompt pedindo 5 títulos de vídeo e a IA responde em 2 segundos, aconteceu uma operação de Inference.

---

## **Loss Function** — *Função de Perda (Medidor de Erro)*
- **Pronúncia aproximada:** `lóss fânk-xon` | **Módulo:** 1
- **Em uma frase:** Fórmula matemática usada no treinamento para medir o quão longe o chute da rede neural passou da resposta correta.
- **Detalhe de mercado:** Se a Loss (perda/erro) é alta, o modelo chutou muito mal; o objetivo de todo treinamento de IA é diminuir essa Loss aos poucos usando um algoritmo de ajuste chamado Backpropagation (retropropagação do erro).
- **Exemplo prático:** Na frase 'O café está muito ___', se o texto real dizia 'quente' e o modelo em treinamento chutou 'azul', a Loss Function gera uma penalidade alta para corrigir os pesos.

---

## **Backpropagation** — *Retropropagação do Erro*
- **Pronúncia aproximada:** `bék-pro-pa-guêi-xon` | **Módulo:** 1
- **Em uma frase:** Algoritmo central do treinamento que leva o erro medido pela Loss Function de trás para frente na rede neural, ajustando levemente cada peso culpado pelo erro.
- **Detalhe de mercado:** Imagine a rede neural como uma mesa de som com bilhões de botões (Weights): depois que a rede faz um chute e a Loss Function calcula o tamanho do erro, o Backpropagation descobre qual botão contribuiu para o deslize e gira cada um milimetricamente na direção certa. Importante: o Backpropagation só roda durante o Training — na Inference diária ele está desligado e os pesos ficam congelados.
- **Exemplo prático:** Se durante o treinamento o modelo completou 'roteiro de ___' com 'cimento' em vez de 'vídeo', é o Backpropagation que volta pelas camadas diminuindo o peso de 'cimento' e reforçando 'vídeo'.

---

## **Overfitting** — *Sobreajuste (Decorar em vez de Aprender)*
- **Pronúncia aproximada:** `ôu-ver-fí-tin` | **Módulo:** 1
- **Em uma frase:** Defeito de aprendizado em que o modelo decora os exemplos exatos do treinamento, mas falha miseravelmente diante de situações novas.
- **Detalhe de mercado:** É igual ao aluno que decora as respostas do simulado sem entender a matéria: tira 10 no simulado repetido, mas zera na prova com números diferentes. O objetivo real do ML é a Generalization (generalização).
- **Exemplo prático:** Se você treinar uma personalização com apenas 10 textos seus muito parecidos, o modelo sofre Overfitting e passa a repetir exatamente as mesmas frases em todo post.

---

## **Generalization** — *Generalização*
- **Pronúncia aproximada:** `dje-ne-ra-lai-zêi-xon` | **Módulo:** 1
- **Em uma frase:** Capacidade real de um modelo aplicar os padrões aprendidos no treinamento para acertar, classificar ou criar com qualidade diante de dados inéditos que nunca viu antes.
- **Detalhe de mercado:** É o grande troféu de todo Machine Learning e o oposto direto do Overfitting (decoreba). Para testar se houve Generalization verdadeira, os engenheiros sempre separam exemplos novos que ficaram escondidos fora do treino: se o modelo vai bem neles, ele realmente aprendeu a lógica por trás dos dados em vez de apenas memorizar frases.
- **Exemplo prático:** Um modelo que estudou milhares de roteiros variados e consegue estruturar um ótimo vídeo sobre um hobby inédito demonstra alta Generalization.

---

## **Discriminative / Predictive AI** — *IA Discriminativa / Preditiva*
- **Pronúncia aproximada:** `dis-crí-mi-na-tiv êi-ái` | **Módulo:** 1
- **Em uma frase:** Modelos projetados para classificar dados existentes, detectar padrões ou prever um número/categoria (eles julgam, não criam obras novas).
- **Detalhe de mercado:** Responde perguntas como: 'Isto é spam ou não?', 'Qual a chance deste cliente cancelar?', 'Qual o sentimento deste comentário?'. Continua sendo a base de grande parte das análises de dados nas empresas.
- **Exemplo prático:** Um detector que analisa 1.000 comentários do seu canal e classifica cada um como 'Elogio', 'Dúvida Técnica' ou 'Spam' é IA Discriminativa.

---

## **Generative AI (GenAI)** — *IA Generativa*
- **Pronúncia aproximada:** `dje-ne-rêi-tiv êi-ái / djên-êi-ái` | **Módulo:** 1
- **Em uma frase:** Modelos capazes de criar conteúdos novos e inéditos (texto, código, imagem, áudio, vídeo) que seguem os padrões aprendidos no treinamento.
- **Detalhe de mercado:** Em vez de apenas escolher um rótulo ('A' ou 'B'), a GenAI modela a distribuição de probabilidade dos dados para sintetizar algo novo passo a passo.
- **Exemplo prático:** Escrever o rascunho de uma newsletter, sintetizar uma locução realista ou gerar uma ilustração de capa são tarefas clássicas de GenAI.

---

## **Probabilistic / Non-Deterministic** — *Probabilístico / Não-Determinístico*
- **Pronúncia aproximada:** `nón-de-ter-mi-nís-tik` | **Módulo:** 1
- **Em uma frase:** Característica de sistemas que trabalham por sorteio guiado de probabilidades, podendo gerar saídas diferentes para a mesma entrada.
- **Detalhe de mercado:** O software tradicional é determinístico (`2 + 2` é sempre `4`). Já a GenAI calcula probabilidades para o próximo pedaço da resposta e faz uma amostragem (Sampling). Por isso o mesmo prompt pode gerar três textos diferentes — ótimo para criatividade, mas exige técnicas específicas quando precisamos de precisão.
- **Exemplo prático:** Pedir 'Crie 3 ganchos para um Reels sobre produtividade' duas vezes seguidas trará opções diferentes graças à natureza probabilística da inferência.

---

## **Large Language Model (LLM)** — *Grande Modelo de Linguagem*
- **Pronúncia aproximada:** `lár-dj lén-güidj mó-del / él-él-ém` | **Módulo:** 2
- **Em uma frase:** Rede neural profunda baseada na arquitetura Transformer, treinada em volumes massivos de texto e código para prever, compreender e gerar linguagem.
- **Detalhe de mercado:** A sigla LLM é universal — nunca se usa 'GML' em português no mercado. 'Large' refere-se tanto à escala de bilhões de parâmetros (Weights) quanto aos trilhões de Tokens vistos no treinamento. Apesar de parecer conversar como humano, seu núcleo matemático opera prevendo iterativamente a distribuição de probabilidade do próximo Token (Next-Token Prediction).
- **Exemplo prático:** Famílias como Gemini, Claude, GPT, Llama e Qwen são LLMs capazes de revisar roteiros, estruturar dados editoriais e escrever código usando a mesma arquitetura fundamental.

---

## **Tokenization & Tokens** — *Tokenização e Tokens*
- **Pronúncia aproximada:** `tôu-ke-nai-zêi-xon end tôu-kens` | **Módulo:** 2
- **Em uma frase:** Processo de fatiar o texto bruto em unidades mínimas frequentes (palavras curtas, sílabas, pontuação ou espaços) convertidas em números inteiros para o modelo processar.
- **Detalhe de mercado:** LLMs não leem letras nem palavras inteiras como nós: um algoritmo Tokenizer (como BPE — Byte-Pair Encoding) quebra a entrada em Tokens numéricos. Como a maior parte dos vocabulários foi calibrada com predominância do inglês, palavras inglesas comuns costumam virar 1 único Token, enquanto palavras acentuadas e flexionadas em português gastam mais sub-tokens — afetando diretamente o custo na fatura da API e o espaço útil da conversa.
- **Exemplo prático:** A transcrição de um episódio de 3.000 palavras em português pode consumir cerca de 4.500 a 5.500 Tokens na API, cerca de 25% a 35% a mais do que um texto equivalente em inglês.

---

## **Embeddings (Vector Embeddings)** — *Incorporações Vetoriais*
- **Pronúncia aproximada:** `em-bé-dins / véc-tor em-bé-dins` | **Módulo:** 2
- **Em uma frase:** Lista longa de números decimais (vetor) que traduz o significado semântico de um Token, frase ou documento em coordenadas dentro de um espaço matemático multidimensional.
- **Detalhe de mercado:** O número identificador de um Token (ex.: ID 4821) é apenas uma etiqueta sem significado próprio. A camada de Embeddings converte cada etiqueta em coordenadas ricas (centenas ou milhares de dimensões) onde ideias com sentidos próximos ficam geometricamente vizinhas, mesmo que não compartilhem nenhuma letra em comum. No mercado, diz-se sempre 'Embeddings' — nunca 'incorporações'.
- **Exemplo prático:** No mapa vetorial de Embeddings, 'roteiro para YouTube' e 'script audiovisual' ficam muito próximos, permitindo encontrar pautas antigas pelo tema mesmo sem lembrar a palavra exata.

---

## **Transformer Architecture** — *Arquitetura Transformer*
- **Pronúncia aproximada:** `trans-fór-mer ár-ki-ték-txur` | **Módulo:** 2
- **Em uma frase:** Arquitetura de rede neural criada em 2017 que processa sequências inteiras em paralelo e conecta partes distantes do texto por meio de mecanismos de atenção.
- **Detalhe de mercado:** Apresentada no artigo 'Attention Is All You Need' (Google, 2017), superou as antigas redes sequenciais (RNNs/LSTMs) que liam palavra por palavra em fila indiana e perdiam o fio da meada em textos longos. É o 'T' da sigla GPT (Generative Pre-trained Transformer) e a espinha dorsal de praticamente todos os LLMs e modelos multimodais atuais.
- **Exemplo prático:** É graças à arquitetura Transformer que um LLM consegue lembrar a regra de estilo editorial definida na primeira linha do prompt enquanto escreve o último parágrafo de um artigo longo.

---

## **Self-Attention** — *Mecanismo de Autoatenção*
- **Pronúncia aproximada:** `sélf a-tén-xon` | **Módulo:** 2
- **Em uma frase:** Cálculo central do Transformer em que cada Token avalia sua relação com todos os demais Tokens da sequência para refinar seu significado de acordo com o contexto.
- **Detalhe de mercado:** Enquanto o Embedding inicial entrega o significado 'genérico' de cada pedaço, o Self-Attention cruza dinamicamente quem influencia quem na frase (por meio de vetores chamados Query, Key e Value). Modelos modernos empilham Multi-Head Attention (múltiplas cabeças de atenção) para rastrear sujeito, tom, ironia e coesão lógica ao mesmo tempo.
- **Exemplo prático:** Na frase 'Fechei um banco de trilhas sonoras sentado no banco da praça', é o Self-Attention que liga o primeiro 'banco' a 'trilhas sonoras' (acervo) e o segundo a 'praça' (assento).

---

## **Pre-training & Base Model** — *Pré-Treinamento e Modelo Base*
- **Pronúncia aproximada:** `prí-trêi-nin end bêis mó-del` | **Módulo:** 2
- **Em uma frase:** Primeira e mais pesada fase de construção de um LLM, na qual a rede lê trilhões de Tokens aprendendo a prever a continuação de textos e originando um Modelo Base bruto.
- **Detalhe de mercado:** No Pre-training (aprendizado autossupervisionado), o modelo absorve gramática, conhecimento de mundo, raciocínio e linguagens de programação. Contudo, o artefato resultante — o Base Model — é apenas um completador estatístico de documentos, e não um assistente: se você mandar uma pergunta para um Base Model puro, ele pode apenas continuar escrevendo outras perguntas parecidas!
- **Exemplo prático:** Enviar 'Liste 5 ideias de newsletter sobre IA' a um Base Model puro pode fazê-lo completar com 'Liste 5 ideias sobre finanças. Capítulo 4: Marketing Digital', imitando uma apostila da internet.

---

## **Supervised Fine-Tuning (SFT)** — *Ajuste Fino Supervisionado*
- **Pronúncia aproximada:** `su-per-vái-zd fáin tíu-nin / és-éf-tí` | **Módulo:** 2
- **Em uma frase:** Etapa pós-pré-treinamento que treina o Base Model com milhares de pares curados de 'Instrução → Resposta Ideal', moldando-o para agir como assistente.
- **Detalhe de mercado:** O SFT não serve para ensinar português ou fatos básicos do zero, e sim para ensinar obediência a comandos e estrutura de diálogo — transformando o Base Model em um Instruct Model (ou Chat Model). Em projetos avançados, empresas também aplicam Fine-Tuning específico para fixar formatos ou jargões muito estritos.
- **Exemplo prático:** Quando você pede 'Transforme estas anotações soltas em uma thread de 5 posts' e o modelo executa a tarefa em vez de continuar as anotações, você está colhendo o resultado direto do SFT.

---

## **RLHF & Alignment** — *Alinhamento e Aprendizado por Reforço com Feedback Humano*
- **Pronúncia aproximada:** `ár-él-êitch-éf end a-láin-ment` | **Módulo:** 2
- **Em uma frase:** Refinamento final em que preferências e notas humanas ensinam o modelo a priorizar respostas úteis, claras, honestas e seguras.
- **Detalhe de mercado:** RLHF significa Reinforcement Learning from Human Feedback (hoje complementado por técnicas irmãs como DPO e RLAIF). Avaliadores comparam duas ou mais respostas do próprio modelo para o mesmo prompt e indicam qual é superior em tom, precisão e ética. Todo esse esforço para tornar a IA confiável e cooperativa recebe o nome de Alignment (Alinhamento).
- **Exemplo prático:** É o trabalho de Alignment via RLHF que faz um assistente recusar pedidos maliciosos, evitar tom arrogante e estruturar explicações didáticas espontaneamente.

---

## **Knowledge Cutoff** — *Corte de Conhecimento (Data Limite de Treino)*
- **Pronúncia aproximada:** `nó-ledj cât-óf` | **Módulo:** 2
- **Em uma frase:** Data final até a qual eventos, documentações e fatos do mundo foram incorporados aos pesos internos do modelo durante o treinamento.
- **Detalhe de mercado:** Como os Weights ficam congelados após o treino, o modelo é 'cego' por conta própria para qualquer acontecimento posterior ao seu Knowledge Cutoff. Para trabalhar com fatos atuais sem retreinar o modelo inteiro, injetamos dados frescos na conversa usando ferramentas de busca na web ou documentos de referência (RAG).
- **Exemplo prático:** Pedir a um LLM isolado (sem acesso à busca web) para analisar uma mudança no algoritmo do Instagram anunciada ontem esbarra no Knowledge Cutoff do modelo.

---

## **Context Window** — *Janela de Contexto*
- **Pronúncia aproximada:** `cón-text uín-dou` | **Módulo:** 2
- **Em uma frase:** Capacidade máxima de Tokens — somando instruções do sistema, arquivos anexados, histórico da conversa e a resposta gerada — que o modelo processa em uma única execução.
- **Detalhe de mercado:** Pense na Context Window como a 'memória RAM / bancada de trabalho temporária' da sessão atual (ex.: 128k, 200k ou 1M Tokens). Jamais confunda Context Window com Weights: colocar um PDF na janela de contexto permite que o modelo o leia agora, mas não grava nada permanentemente nos parâmetros para outras conversas.
- **Exemplo prático:** Enviar um livro inteiro e 10 roteiros anteriores numa única conversa para manter continuidade narrativa só é possível quando tudo cabe dentro da Context Window do modelo.

---

## **Temperature & Top-P (Sampling)** — *Temperatura e Amostragem*
- **Pronúncia aproximada:** `tém-pra-txur end tóp-pí / sém-plin` | **Módulo:** 2
- **Em uma frase:** Parâmetros de inferência que controlam o grau de previsibilidade ou variação criativa na hora de sortear (Sampling) cada próximo Token da resposta.
- **Detalhe de mercado:** Com Temperature baixa (0.0 a 0.2), o modelo escolhe quase sempre o Token campeão de probabilidade — essencial para JSON, código, extração fiel e classificação. Com Temperature mais alta (0.7 a 1.0), a curva achata e palavras menos óbvias ganham chance. Já o Top-P (Nucleus Sampling) restringe o sorteio apenas à fatia acumulada mais plausível, podando escolhas absurdas. Atenção: mexer em Temperature nunca adiciona fatos novos ao modelo!
- **Exemplo prático:** Em uma automação editorial, usa-se Temperature 0.0 para extrair metadados exatos de vídeos e Temperature 0.8 para explorar ângulos criativos de títulos.

---

## **Hallucination** — *Alucinação*
- **Pronúncia aproximada:** `ha-lu-si-nêi-xon` | **Módulo:** 2
- **Em uma frase:** Geração de afirmações falsas, dados inexistentes ou referências inventadas apresentadas pelo modelo com gramática impecável e tom de absoluta certeza.
- **Detalhe de mercado:** A causa mecânica da Hallucination é estrutural: um LLM não consulta um banco de verdades factuais; ele calcula sequências de Tokens estatisticamente verossímeis. Quando o prompt exige um detalhe ausente dos pesos ou da Context Window, o modelo completa o padrão com o texto que 'parece' mais convincente naquele formato.
- **Exemplo prático:** Pedir 'Cite 3 artigos científicos com link sobre este método' sem fornecer as fontes pode levar o LLM a fabricar títulos, autores e URLs falsos perfeitamente formatados.

---

## **Reasoning / Thinking Models** — *Modelos de Raciocínio (Pensamento Estendido)*
- **Pronúncia aproximada:** `rí-zo-nin / thín-kin mó-dels` | **Módulo:** 2
- **Em uma frase:** Modelos treinados para gerar uma cadeia interna de análise, decomposição, tentativa e autoverificação em Tokens antes de escrever a resposta final ao usuário.
- **Detalhe de mercado:** Em vez de emitir a resposta final imediatamente no primeiro fluxo, Reasoning Models investem computação extra na hora da inferência (Test-Time Compute), produzindo Tokens de pensamento ('Thinking Tokens') que funcionam como um rascunho lógico. Elevam muito o acerto em código, matemática, planejamento complexo e revisão crítica, mas custam mais Tokens e têm maior tempo de espera (latência).
- **Exemplo prático:** Para corrigir vírgulas em legendas curtas, um modelo rápido padrão basta; já para arquitetar um funil editorial multicanal sem contradições ou depurar uma automação, um Reasoning Model faz enorme diferença.

---

## **Command-Line Interface (CLI)** — *Interface de Linha de Comando*
- **Pronúncia aproximada:** `sí-él-ái` | **Módulo:** 5
- **Em uma frase:** Modo de operar programas digitando comandos de texto no terminal, sem depender de botões e janelas visuais.
- **Detalhe de mercado:** Veremos passo a passo no Módulo 5. É o ambiente favorito de ferramentas avançadas de IA e automação porque permite encadear tarefas repetitivas em segundos.
- **Exemplo prático:** Quando rodamos 'npx skills add' no terminal para instalar habilidades neste projeto, usamos uma ferramenta CLI.

---

## **Application Programming Interface (API)** — *Interface de Programação de Aplicações*
- **Pronúncia aproximada:** `êi-pí-ái` | **Módulo:** 6
- **Em uma frase:** Ponte padronizada que permite que um programa ou site converse diretamente com outro sistema (como um modelo de IA) sem interface humana.
- **Detalhe de mercado:** Veremos na prática no Módulo 6. É por meio de uma API que aplicativos, automações e plataformas próprias enviam prompts para um LLM e recebem respostas estruturadas.
- **Exemplo prático:** No futuro Módulo 6, poderemos conectar esta sua plataforma web diretamente à API de um LLM para ter tutoria dinâmica dentro do site.

---

