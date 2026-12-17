# Dúvida 003 — O que é preciso para sincronizar o progresso na nuvem (Celular ↔ PC)?

**Data:** 17/12/2026  
**Módulo Relacionado:** Arquitetura Web / Prévia do Módulo 6 (APIs & Cloud)  

## Pergunta
O que seria preciso para adicionar a função de armazenamento na nuvem para ter o mesmo progresso sincronizado no celular e no PC?

## Resposta Direta (TL;DR)
Como o GitHub Pages é apenas uma *Hospedagem Estática* (**Static Hosting**), você precisa adicionar **três peças** externas ao site: um *Banco de Dados na Nuvem* (**Cloud Database**), um sistema de *Autenticação* (**Authentication**) para identificar você nos dois aparelhos e chamadas de **API / SDK** no código do web app para salvar e buscar seu progresso.

## As 3 Peças da Arquitetura (Modo Profissional — BaaS)
Usando um *Backend como Serviço* (**BaaS — Backend-as-a-Service**), como **Supabase** ou **Firebase** (ambos gratuitos para uso pessoal):

1. **Autenticação (*Authentication / Auth*):** Tela simples de login (ex.: "Entrar com Google" ou "Entrar com GitHub" ou *Magic Link* por e-mail) para provar que o celular e o PC são da mesma pessoa.
2. **Banco de Dados na Nuvem (*Cloud Database*):** Uma tabela simples guardando `user_id` + o JSON do seu progresso (`completedChapters`, `examScores`).
3. **Regras de Segurança (*Row Level Security — RLS*):** Regra configurada dentro do servidor do banco garantindo que você só consiga ler e editar a *sua própria linha* — nunca a de outra pessoa, mesmo usando uma *Chave Pública* (**Public / Anon Key**) no navegador.

## Alternativas Mais Simples (Sem montar Backend)
- **Exportar / Importar JSON:** Um botão no site que gera um código ou arquivo com seu progresso para você colar no outro aparelho (zero custo e zero conta).
- **GitHub Gist Privado com PAT:** O app salva um arquivo JSON em um Gist privado na sua conta usando um *Token de Acesso Pessoal* (**PAT — Personal Access Token**) que você cola uma vez em cada navegador.
