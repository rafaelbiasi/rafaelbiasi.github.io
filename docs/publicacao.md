# Publicação automática (T06)

O fluxo `.github/workflows/publicar.yml` valida, gera `site/` e publica no GitHub Pages.

| Evento | O que acontece |
|---|---|
| Envio (push) ao `main` | Valida, gera e publica |
| Pull request para o `main` | Só valida e gera; nada é publicado |
| Manual (Actions › Publicar site › Run workflow) | Valida e gera; só publica se for rodado no `main` |

**Validar** significa rodar `npm run build`, que faz:

1. o `astro check`, que confere os tipos;
2. a validação do YAML do currículo;
3. a geração estática do site.

Se qualquer passo falhar, a publicação não roda e o site anterior continua no ar (Q-05).

## Estado antes da troca

Consultado pela API do GitHub em 13/12/2026:

| Item | Situação |
|---|---|
| Origem da publicação | "Deploy from a branch", `main`, `/ (root)`, modo antigo (`legacy`, com Jekyll) |
| Domínio personalizado | `rafaelbiasi.com.br` |
| Certificado HTTPS | Aprovado para `rafaelbiasi.com.br` e `www.rafaelbiasi.com.br`, válido até 02/03/2027 |
| Enforce HTTPS | **Desligado** |
| Domínio verificado na conta | **Não** |

## Passos manuais no GitHub

1. **Origem da publicação:** em *Settings › Pages › Build and deployment › Source*, escolha **GitHub Actions**. Faça isso no momento certo da sequência abaixo.
2. **Domínio personalizado:** em *Settings › Pages › Custom domain*, confira que continua `rafaelbiasi.com.br`. Se estiver vazio, digite o domínio e clique em *Save*.
   - Com Actions, o GitHub ignora o arquivo `CNAME`; vale só esta configuração.
   - O `site/public/CNAME` existe apenas por segurança.
3. **Enforce HTTPS:** em *Settings › Pages*, marque **Enforce HTTPS**. Isso faz `http://` redirecionar para `https://`.
4. **Ambiente `github-pages`:** em *Settings › Environments › github-pages › Deployment branches and tags*, deixe só o `main` com permissão de publicar.
   - O ambiente é criado automaticamente na primeira publicação por Actions, se ainda não existir.
5. **Verificar o domínio** (seção 7 da especificação; protege contra o uso do domínio por outra conta):
   1. Na sua conta (não no repositório), abra *Settings › Pages › Add a domain* e digite `rafaelbiasi.com.br`.
   2. O GitHub mostra um registro TXT, com nome e valor.
   3. Crie esse registro no DNS do Registro.br.
   4. Volte e clique em *Verify*. A propagação pode levar algumas horas.
   - Não altere os registros A e CNAME que já existem.

## Ordem da troca, sem derrubar o site

1. **Enviar o ramo e abrir o PR:** envie o ramo `astro-mvp` e abra um pull request para o `main`. O fluxo roda só a validação; confira que o job "Validar e gerar" passou.
   - Neste passo o site no ar não muda.
2. **Anotar a configuração atual:** guarde uma captura de tela de *Settings › Pages*, para conferir depois.
3. **Trocar a origem:** em *Source*, escolha **GitHub Actions** (passo manual 1).
   - A documentação do GitHub não diz o que fica no ar entre a troca e a primeira publicação por Actions. Por isso, faça o passo 4 logo em seguida.
4. **Fazer o merge:** faça o merge do pull request no `main`. O envio dispara o fluxo, que valida, gera e publica.
   - Acompanhe em *Actions › Publicar site*. A publicação leva poucos minutos.
5. **Conferir o domínio:** veja se *Custom domain* ainda mostra `rafaelbiasi.com.br` (passo manual 2).
6. **Ligar o HTTPS forçado:** marque **Enforce HTTPS** (passo manual 3).
7. **Conferir o resultado:**
   - `https://rafaelbiasi.com.br/` mostra a página inicial nova, e `https://rafaelbiasi.com.br/cv/` mostra o currículo.
   - `http://rafaelbiasi.com.br/` redireciona para `https://`.
   - `https://rafaelbiasi.com.br/og.png` e `https://rafaelbiasi.com.br/sitemap-index.xml` abrem.
   - No terminal: `curl -sI https://rafaelbiasi.com.br/` deve responder `HTTP/2 200`.
8. **Ambiente e domínio:** confira o ambiente `github-pages` (passo manual 4) e, quando puder, verifique o domínio (passo manual 5).

## Como voltar atrás

**A) Uma publicação nova saiu com problema, mas a publicação por Actions continua**

- **Mais rápido:** em *Actions › Publicar site*, abra a última execução que deu certo antes do problema e use *Re-run all jobs*. Ela gera e publica de novo o código daquele commit.
- **Definitivo:** reverta o commit com problema (`git revert <commit>`) e envie ao `main`. O fluxo publica a versão revertida.

**B) Voltar para o site antigo (o `index.html` da raiz)**

1. Em *Settings › Pages › Source*, escolha **Deploy from a branch**, ramo `main`, pasta `/ (root)`, e clique em *Save*.
2. Confira *Custom domain*; se estiver vazio, digite `rafaelbiasi.com.br`. O arquivo `CNAME` da raiz continua no repositório.
3. Aguarde a execução "pages build and deployment" na aba Actions.
   - O `_config.yml` da raiz exclui `site/`, `docs/`, `AGENTS.md` e `CLAUDE.md`, então o Jekyll publica só o site antigo.
4. Opcional: para os envios ao `main` não tentarem publicar por Actions, desative o fluxo em *Actions › Publicar site › ⋯ › Disable workflow*.

Para voltar ao site novo, repita a partir do passo 3 da ordem da troca.

## Manutenção

- **Ações fixadas por hash:** cada ação está fixada pelo hash do commit, com a versão num comentário. Para atualizar, troque o hash e o comentário juntos.
- **Node.js:** o fluxo usa o Node 26 (LTS). O mínimo está em `site/package.json` (`engines`).
