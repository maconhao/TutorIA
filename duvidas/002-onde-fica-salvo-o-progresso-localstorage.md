# Dúvida 002 — Onde fica salvo o progresso no Web App? (GitHub vs. Navegador)

**Data:** 17/12/2026  
**Módulo Relacionado:** Arquitetura Web / Prévia de Cloud & APIs  

## Pergunta
O progresso de quem acessar o web app fica salvo na conta do GitHub de cada pessoa?

## Resposta Direta (TL;DR)
**Não.** O progresso **não** vai para o GitHub. Ele fica salvo **localmente dentro do navegador daquele aparelho específico**, usando um recurso chamado *Armazenamento Local* (**Local Storage**).

## Como funciona por baixo dos panos
1. **Hospedagem Estática (*Static Hosting*):** O GitHub Pages apenas entrega os arquivos prontos do site (`HTML`, `CSS`, `JavaScript`). Ele funciona no modelo **Client-Side** (*Lado do Cliente*): todo o código roda dentro do celular ou computador de quem abriu a página, sem existir um servidor central nem *Banco de Dados* (**Database**) guardando perfis de usuários.
2. **Armazenamento Local (*Local Storage*):** No nosso aplicativo (`web/app.js`), quando você marca uma aula como lida, escolhe o tema (Escuro/Claro/Sépia) ou faz uma prova, o código salva um pequeno objeto **JSON** dentro da memória `localStorage` daquele navegador.

## Consequências práticas
- **No mesmo aparelho e navegador:** fechar o site e abrir amanhã mantém tudo salvo.
- **Para outras pessoas:** se alguém abrir o mesmo link no celular dela, o progresso dela fica isolado no aparelho dela, sem misturar com o seu.
- **Entre seu celular e seu PC:** como cada aparelho tem sua própria memória de navegador, o progresso marcado no celular não sincroniza sozinho com o computador (para sincronizar entre aparelhos diferentes, seria necessário um *Backend* com *Autenticação* e *Banco de Dados* — algo que podemos construir juntos lá na frente!).
