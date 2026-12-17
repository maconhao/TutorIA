# Glossário Bilíngue de IA (Português ↔ Inglês de Mercado)

> Este arquivo é sincronizado automaticamente a partir de `glossario/termos.json`.

## **Artificial Intelligence (AI)** — *Inteligência Artificial (IA)*
- **Pronúncia aproximada:** `ar-ti-fí-xol in-té-li-djenss / êi-ái` | **Módulo:** 1
- **Em uma frase:** Campo amplo da ciência da computação dedicado a criar sistemas capazes de realizar tarefas que antes exigiam inteligência humana.
- **Detalhe de mercado:** É o 'guarda-chuva maior'. Inclui desde sistemas antigos baseados em regras fixas (como o xadrez dos anos 90) até os modernos modelos generativos. Em documentações e produtos internacionais, a sigla AI aparece em praticamente todos os nomes de ferramentas e SDKs.
- **Exemplo prático:** Um filtro antigo de corretor ortográfico por regras e um gerador moderno de roteiros de vídeo são ambos sistemas de AI, embora usem tecnologias internas completamente diferentes.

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
- **Detalhe de mercado:** Em nomes de modelos como 'Llama 3 8B' ou 'Gemma 27B', o 'B' significa Billions of Parameters (bilhões de parâmetros). Em geral, mais parâmetros permitem guardar nuances mais sutis, mas exigem mais memória (VRAM) e custam mais caro para rodar.
- **Exemplo prático:** Um modelo compacto de 8B Parameters é ótimo e rápido para classificar comentários, enquanto um modelo gigante brilha em roteiros complexos e raciocínio profundo.

---

## **Training** — *Treinamento do Modelo*
- **Pronúncia aproximada:** `trêi-nin` | **Módulo:** 1
- **Em uma frase:** Fase pesada e cara em que a rede neural processa bilhões de exemplos, erra, mede o erro e ajusta seus pesos repetidamente até aprender.
- **Detalhe de mercado:** Durante o Training, o modelo está 'estudando para a prova'. Exige milhares de placas de vídeo (GPUs/TPUs) rodando por semanas ou meses. Depois que termina, os pesos são congelados.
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

## **Overfitting** — *Sobreajuste (Decorar em vez de Aprender)*
- **Pronúncia aproximada:** `ôu-ver-fí-tin` | **Módulo:** 1
- **Em uma frase:** Defeito de aprendizado em que o modelo decora os exemplos exatos do treinamento, mas falha miseravelmente diante de situações novas.
- **Detalhe de mercado:** É igual ao aluno que decora as respostas do simulado sem entender a matéria: tira 10 no simulado repetido, mas zera na prova com números diferentes. O objetivo real do ML é a Generalization (generalização).
- **Exemplo prático:** Se você fizer um ajuste fino com apenas 10 textos seus mal variados, o modelo sofre Overfitting e passa a repetir exatamente as mesmas frases em todo post.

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
- **Pronúncia aproximada:** `él-él-ém` | **Módulo:** 2
- **Em uma frase:** Rede neural profunda treinada em volumes massivos de texto e código para compreender, raciocinar e gerar linguagem.
- **Detalhe de mercado:** Veremos a fundo no Módulo 2! A sigla LLM é universal — nunca se usa 'GML' em português no mercado.
- **Exemplo prático:** Gemini, Claude, GPT e Llama são famílias de LLMs.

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

