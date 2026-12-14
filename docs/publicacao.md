# Publicação automática (T06)

> **A origem em uso é GitHub Actions.** Desde 13/12/2026, o site é publicado pelo fluxo `.github/workflows/publicar.yml` a cada envio ao `main`.
> Em *Settings › Pages › Build and deployment › Source*, deixe sempre **GitHub Actions**.
> A opção "Deploy from a branch" só aparece neste documento em duas partes: no [plano de emergência](#b-só-em-emergência-voltar-para-o-site-antigo) e no [histórico](#histórico-troca-da-origem-concluída-em-13122026).

## Como funciona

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

## Configuração atual no GitHub

| Item | Onde fica | Valor esperado | Situação em 13/12/2026 |
|---|---|---|---|
| Origem da publicação | Repositório: *Settings › Pages › Source* | **GitHub Actions** | Conferido pela API |
| Domínio personalizado | Repositório: *Settings › Pages › Custom domain* | `rafaelbiasi.com.br` | Conferido pela API |
| Enforce HTTPS | Repositório: *Settings › Pages* | Marcado | Conferido pela API |
| Quem pode publicar | Repositório: *Settings › Environments › github-pages › Deployment branches and tags* | Só o `main` | A conferir |
| Domínio verificado | **Conta**: *Settings › Pages* | "Verified" | Registro TXT criado no Registro.br; a confirmação no GitHub não foi conferida |

Observações:

- **Domínio:** com Actions, o GitHub ignora o arquivo `CNAME`; vale só a configuração *Custom domain*. O `site/public/CNAME` existe apenas por segurança.
- **Verificação do domínio:** protege contra o uso do domínio por outra conta (seção 7 da especificação).
  - Se a conta mostrar o domínio como pendente, clique em *Verify*.
  - Se o GitHub não encontrar o registro TXT, espere a propagação do DNS e tente de novo.
  - Não altere os registros A e CNAME que já existem no Registro.br.

## Como conferir o site no ar

- `https://rafaelbiasi.com.br/` mostra a página inicial, e `https://rafaelbiasi.com.br/cv/` mostra o currículo.
- `http://rafaelbiasi.com.br/` redireciona para `https://`.
- `https://rafaelbiasi.com.br/og.png` e `https://rafaelbiasi.com.br/sitemap-index.xml` abrem.
- No terminal: `curl -sI https://rafaelbiasi.com.br/` deve responder `200`.

## Como voltar atrás

### A) Uma publicação nova saiu com problema

Este é o caso normal: a origem continua **GitHub Actions**.

- **Mais rápido:** em *Actions › Publicar site*, abra a última execução que deu certo antes do problema e use *Re-run all jobs*. Ela gera e publica de novo o código daquele commit.
- **Definitivo:** reverta o commit com problema (`git revert <commit>`) e envie ao `main`. O fluxo publica a versão revertida.

### B) Só em emergência: voltar para o site antigo

Use apenas se o site novo precisar sair do ar e o caso A não resolver. Este é o único uso de "Deploy from a branch".

1. Em *Settings › Pages › Source*, escolha **Deploy from a branch**, ramo `main`, pasta `/ (root)`, e clique em *Save*.
2. Confira *Custom domain*; se estiver vazio, digite `rafaelbiasi.com.br`. O arquivo `CNAME` da raiz continua no repositório.
3. Aguarde a execução "pages build and deployment" na aba Actions.
   - O GitHub gera o site antigo com o Jekyll, e publica o `index.html` antigo da raiz.
   - O `_config.yml` da raiz exclui `site/`, `docs/`, `AGENTS.md` e `CLAUDE.md`, então o Jekyll não toca no resto.
4. Opcional: para os envios ao `main` não tentarem publicar por Actions, desative o fluxo em *Actions › Publicar site › ⋯ › Disable workflow*.

Para voltar ao site novo:

1. Reative o fluxo, se o tiver desativado.
2. Em *Source*, escolha **GitHub Actions**.
3. Rode o fluxo manualmente no `main`, em *Actions › Publicar site › Run workflow*.

## Manutenção

- **Ações fixadas por hash:** cada ação está fixada pelo hash do commit, com a versão num comentário. Para atualizar, troque o hash e o comentário juntos.
- **Node.js:** o fluxo usa o Node 26 (LTS). O mínimo está em `site/package.json` (`engines`).

## Histórico: troca da origem (concluída em 13/12/2026)

Esta parte só registra como era antes e como a troca foi feita. **Não é para repetir.**

### Estado antes da troca

Consultado pela API do GitHub em 13/12/2026, antes da T06:

| Item | Situação naquele momento |
|---|---|
| Origem da publicação | "Deploy from a branch", `main`, `/ (root)`, modo antigo (`legacy`, com Jekyll) |
| Domínio personalizado | `rafaelbiasi.com.br` |
| Certificado HTTPS | Aprovado para `rafaelbiasi.com.br` e `www.rafaelbiasi.com.br`, válido até 02/03/2027 |
| Enforce HTTPS | Desligado |
| Domínio verificado na conta | Não |

### Como a troca foi feita

1. **PR:** o ramo `astro-mvp` foi enviado e o pull request #1 foi aberto. O job "Validar e gerar" passou, sem publicar nada.
2. **Origem:** em *Source*, foi escolhida **GitHub Actions**. A versão antiga do site continuou no ar até a primeira publicação nova.
3. **Merge:** o PR #1 foi mesclado no `main`, e o fluxo validou, gerou e publicou o site novo.
4. **Domínio e HTTPS:** o domínio personalizado continuou `rafaelbiasi.com.br`, e o **Enforce HTTPS** foi ligado.
5. **Conferência:** o site no ar foi conferido (página inicial, currículo, redirecionamentos e certificado).
