# Ponte: levantamento para a publicação (T08)

Levantamento feito em 13/12/2026 no repositório `rafaelbiasi/ponte-teclado-mouse` (cópia local em
`IdeaProjects/POCHID`), na árvore do `main` (`e9d0839`) e nos 111 commits de todos os ramos. Nada foi alterado.

O repositório **já é público**, com licença MIT. O que está no histórico já pode ter sido visto ou copiado.

## Decisões

Marque com `x` a opção escolhida em cada item. O que ficar sem marca deve ser perguntado antes de mexer.

Decisões tomadas em 13 e 14/12/2026. O que foi feito está em [Resultado](#resultado).

| # | Item | Opções |
|---|---|---|
| D1 | `docs/imagens/ligacao.png` (foto do cabo) | [x] trocar por foto própria · [ ] trocar por desenho · [ ] manter |
| D2 | `"Dell (DELA0B1)"` nos testes | [x] trocar por nome genérico · [ ] manter |
| D3 | `demonstracao.gif` | [x] conferi e mantenho · [ ] refazer |
| D4 | Anexo A da especificação (resumo do manual) | [x] manter · [ ] reduzir ao que o código usa |
| D5 | `.idea/` versionado | [x] tirar do Git e incluir no `.gitignore` · [ ] manter |
| D6 | `AGENTS.md` e `CLAUDE.md` | [x] manter, e declarar o uso de IA no README · [ ] tirar · [ ] tirar e declarar o uso de IA no README |
| D7 | Histórico | [x] repositório novo com um único commit · [ ] manter o atual |
| D8 | Repositório atual, se D7 for novo | [x] renomear (`-antigo`) e tornar privado · [ ] só arquivar · [ ] outro |
| D9 | Actions do CI fixadas por SHA | [x] sim · [ ] não |

## Lista

### Empresas

Nenhuma. Não aparecem as empresas do currículo (Nava, Petrobras, Paggo, Freeddom, Keyrus, Flexvision, Spread,
Globalcode, UNIP), nem termos como cliente, empresa, escritório, VPN ou notebook do trabalho.

### Equipamentos de terceiros

1. **`docs/imagens/ligacao.png`:** parece foto de anúncio de vendedor (fundo branco, legendas "CH9329 port" e
   "CH340 port"). Se não for sua, não está claro se você pode usá-la. Está no histórico desde o primeiro commit
   (`795872c`). Decisão D1.
2. **`src/test/java/br/com/rafaelbiasi/kvm/channel/LocalChannelTest.java`** (antes em `adapter/`): usa
   `"DISPLAY2", "Dell (DELA0B1)"`, identificador de um monitor real, provavelmente o seu. Decisão D2.
3. **CH340, CH9329, Arduino, Synergy e VID `1A86`:** citações que explicam o uso ou o protocolo. Proposta: manter.
4. **`docs/imagens/demonstracao.gif`:** filmagem da mesa, 640×280. No levantamento não se leu marca nem dado
   pessoal, mas a resolução não permite garantir. Decisão D3.

### Caminhos pessoais

Nenhum no Git (`C:\Users`, `AppData`, `IdeaProjects`, `/home` e semelhantes). Os arquivos `.idea/` versionados só
citam o nome do JDK (`zulu-25`).

### Manuais do fabricante

- Nenhum PDF entrou no Git, nem no histórico. Os PDFs estão em `tmp/`, que fica fora do Git e deve continuar fora.
- O **Anexo A** de `docs/especificacao-funcional.md` resume o protocolo do manual com palavras próprias: comandos,
  respostas, códigos de erro e a tabela de teclas multimídia ("conferida no manual de protocolo serial do
  fabricante"). São fatos necessários para conversar com o adaptador. Decisão D4.

### Código ou arquivos que não fazem parte da aplicação

- **`.idea/`** (`.gitignore`, `encodings.xml`, `misc.xml`, `vcs.xml`): configuração da IDE. Decisão D5.
- **`AGENTS.md` e `CLAUDE.md`:** instruções para agentes de IA. Além disso, 95 dos 111 commits têm
  `Co-Authored-By: Claude`, e esse registro some se o histórico recomeçar. Isso toca no ponto da T09 sobre informar o
  uso de IA. Decisão D6.
- **`.githooks/pre-commit`, testes em laço (`src/test/java/.../loopback/`) e `DocumentationImages`:** ferramentas
  documentadas do projeto. Proposta: manter.
- **Só no histórico:** `core/Diagnostics.java` e `core/DiagnosticTest.java` (removidos em `8cdc2ca`) e
  `docs/evolucao-comunicacao-bidirecional.md` (removido em `8e30e41`).
- **`tmp/` local:** manuais, `PCB/`, `PUB/`, `TOOLS/`, `vysor/`, `demonstracao.mp4` e notas. Fora do Git; não copiar
  para o repositório novo.

### Dados pessoais

- **E-mail pessoal como autor em 16 commits:** os merges de PR feitos pelo botão do GitHub. Os outros commits usam o
  endereço noreply. Já está público. Para os próximos, ativar no GitHub "Keep my email addresses private".
- Nome no `LICENSE`, no pacote `br.com.rafaelbiasi` e no `groupId`: intencional.
- Nenhum segredo, endereço de rede ou nome de computador encontrado.

### Outros achados

- O build avisa que as imagens de `docs/imagens` estão desatualizadas desde o PR #16 (textos do movimento automático
  e da trava).
- O ramo local `trava-e-movimento-automatico` já está no `main`.
- O CI usa as actions por versão (`actions/checkout@v6`, `actions/setup-java@v5`), não pelo SHA. Decisão D9.

## Testes

Clone limpo do GitHub (`e9d0839`), `./mvnw --batch-mode verify`, com Java 25 (Zulu):
- **BUILD SUCCESS**, com 656 testes e nenhuma falha, em 1 min 34 s;
- `target/kvm.jar` foi gerado;
- houve 79 avisos do Error Prone, que não param o build.

Não verificado:
- os testes em laço, que precisam do adaptador e do pedido do usuário;
- as capturas de tela, que não foram refeitas;
- o Java 21, testado só pelo CI;
- a origem de `ligacao.png` e se o monitor Dell é o seu;
- se o histórico público já foi copiado por alguém.

## Proposta de preparação

1. Em um ramo do repositório atual, aplicar as decisões D1 a D6 e D9 e refazer as imagens. Abrir PR.
2. Se D7 for repositório novo: criar um repositório com **um único commit** a partir da árvore limpa, com o endereço
   noreply como autor. O README em inglês (resumo e instruções), o LEIAME e a licença MIT já existem; só revisar.
3. Se D8 for renomear: renomear o atual e torná-lo privado **antes** de criar o novo com o nome
   `ponte-teclado-mouse`. Nada é apagado.
4. Conferir o build a partir de um clone limpo do repositório novo, e o CI passando.

Os passos 2 e 3 mudam o que é público e só são feitos com aprovação explícita.

## Resultado

Os quatro passos foram feitos em 13 e 14/12/2026.

### Passo 1: decisões aplicadas no repositório atual

Por três PRs, todos mergeados: #17, #18 e #19.

- **D1:** `ligacao.png` deu lugar a `docs/imagens/ligacao.jpg`, uma foto própria.
  - Tem etiquetas nas pontas: CH340 (serial) na menor e CH9329 (HID) na maior.
  - Os metadados da câmera foram removidos; a foto original tinha a localização do GPS.
  - O original continua só em `tmp/`.
- **D2:** `LocalChannelTest` passou a usar `"Monitor (ABC0001)"`.
- **D5:** os quatro arquivos de `.idea/` saíram do Git, e o `.gitignore` passou a ignorar a pasta inteira.
- **D6:** `AGENTS.md` e `CLAUDE.md` ficaram.
  - O README e o LEIAME ganharam a seção "Use of AI" / "Uso de IA": o Claude Code, da Anthropic, escreveu código, testes e documentação sob a orientação do autor.
  - A frase que citava os commits com `Co-Authored-By: Claude` saiu no #19, porque o histórico recomeçou.
- **D9:** as actions do CI foram fixadas por SHA, nas mesmas versões principais.
  - `actions/checkout`: v6.1.0.
  - `actions/setup-java`: v5.7.0.
- **Imagens das janelas:** refeitas.
  - Entrou a imagem da aba Movimento automático, que faltava.
  - O #18 corrigiu as abas das configurações, que se quebravam em duas colunas nas abas curtas.

### Passos 2 e 3: repositório novo

- **Repositório antigo:** renomeado para `rafaelbiasi/ponte-teclado-mouse-antigo` e tornado privado. Nada foi apagado.
- **Repositório novo:** `rafaelbiasi/ponte-teclado-mouse` foi criado público, com a mesma descrição e a licença MIT.
  - Tem um único commit, `4f8b98f` ("Ponte de Teclado e Mouse 1.0.0"), com o endereço noreply como autor e committer.
  - Os arquivos são os mesmos do `main` antigo depois do #19 (árvore `d4edbd7`). O `mvnw` e o `.githooks/pre-commit` continuam executáveis.
- **Cópia local (`POCHID`):** só tem o remoto `origin` e o ramo `main`, ambos do repositório novo.
- **Histórico antigo:** fica só no repositório antigo, privado, com o `main` em `82deb28` (merge do #19). Nenhuma cópia
  local aponta para ele; para consultá-lo, clone `rafaelbiasi/ponte-teclado-mouse-antigo`.
- **E-mail privado:** a opção "Keep my email addresses private" foi ativada na conta do GitHub. Antes disso, os merges dos PRs #17 a #19 ainda usaram o e-mail pessoal; eles ficaram só no repositório antigo.

### Passo 4: conferência

- **Clone limpo do repositório novo:** o `./mvnw --batch-mode verify` passou, com 657 testes, nenhuma falha, `target/kvm.jar` gerado e sem aviso de imagens desatualizadas.
- **CI do push no repositório novo:** passou.

### Não verificado

- **Testes em laço:** não foram feitos, porque precisam do adaptador.
- **Histórico copiado:** não se sabe se o histórico, que foi público até 14/12/2026, já tinha sido copiado por alguém.
- **Versão nas imagens:** as imagens das janelas mostram, no registro, a versão `(b655572)`, um commit que só existe no repositório antigo. Com um único commit, isso não tem como coincidir.
