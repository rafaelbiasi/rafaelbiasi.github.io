# Estudo de caso da Ponte: fontes de cada afirmação (T09)

Texto publicado em `site/src/content/projetos/pt-br/ponte.md` (página `/projetos/ponte/`). Cada linha abaixo diz de
onde vem uma afirmação, para você conseguir explicá-la em uma entrevista ("pronto quando: sei explicar cada
afirmação").

Fonte: repositório `rafaelbiasi/ponte-teclado-mouse`, no commit `4f8b98f` (versão 1.0.0). Abreviações: **Spec** é
`docs/especificacao-funcional.md`; **README** é `README.md`; **AGENTS** é `AGENTS.md`.

## Problema e solução

| Afirmação | Fonte |
|---|---|
| Um teclado e um mouse em dois computadores na mesma mesa; o objetivo é a produtividade; passar pela borda do monitor, como no Synergy, sem o botão de um KVM comum | Spec 1 (Visão geral) e primeiro parágrafo do README |
| Aplicação Java com Swing no computador local; adaptador CH9329 leva as entradas ao computador remoto | README (início) e AGENTS (primeiro parágrafo) |
| Cabo USB com dois chips: CH340 aparece como porta serial no local; CH9329 é reconhecido como teclado e mouse USB, sem driver | README, seção "Adapter" |
| Nada precisa ser instalado no computador remoto | Spec 1: "No computador remoto, a instalação é opcional"; README |
| Com o programa opcional no remoto: monitores e posição real do ponteiro, copiar e colar texto, arquivos pequenos, nos sentidos permitidos | README (início); Spec 1.2 (Escopo) e RF-134, RF-158 |
| Interface em pt-BR, en-US e es-MX | README ("available in English, Spanish (Mexico) and Portuguese (Brazil)"); AGENTS, Convenções (RF-149) |
| Versão 1.0.0, dezembro de 2026 | `pom.xml` (`<version>1.0.0</version>`); mensagem do único commit; data do commit |

## Decisões

| Afirmação | Fonte |
|---|---|
| Princípios em ordem: 1) nunca perder o controle do local; 2) nada preso no remoto; em conflito, vale a ordem | Spec 1.1 (Princípios) e AGENTS ("Em conflito entre requisitos...") |
| A captura nunca espera pelo adaptador, pela porta ou pela interface; em falha, devolve o controle primeiro | AGENTS, seção Threads (thread `captura`, e "Em uma falha, o controle é devolvido primeiro") |
| `core` não usa Windows nem porta serial; fala com o exterior por duas interfaces (`LocalDesktop` e `RemoteSink`), simuladas nos testes; `ArchitectureTest` confere as camadas | AGENTS, seção Estrutura; README, seção Code; `src/test/.../ArchitectureTest.java` |
| Programa do remoto opcional; perder o canal não é falha | Spec 1.1 (princípios do programa do remoto), RF-121 |
| Canal cifrado e autenticado, chaves novas a cada conexão | README, "Privacy and security" (ChaCha20-Poly1305); Spec RF-141 |
| Código de 6 dígitos mostrado nos dois computadores, confirmado pelo usuário na primeira conexão | Spec RF-142 |
| Só entrada física controla o remoto; entradas geradas por programas nunca são enviadas | Spec RF-50; README, "Privacy and security" |
| Conteúdo marcado como confidencial (gerenciadores de senha) não é enviado | Spec RF-137 |
| O que é digitado não é guardado e a aplicação não usa a rede | Spec RQ-04; AGENTS, última linha; README, "Privacy and security" |
| Error Prone com NullAway; formatação verificada; hook de pré-commit com compilação e testes | AGENTS, seção Comandos e Estrutura; `pom.xml`; `.githooks/pre-commit`; `CONTRIBUTING.md` |
| Textos da interface em arquivos de tradução, com teste que confere os três idiomas | AGENTS, Convenções; `src/test/.../i18n/TextsTest.java` |

## Dificuldades (números e causas)

| Afirmação | Fonte |
|---|---|
| Movimentos em trânsito ao devolver o controle; descartados | AGENTS, "Comportamentos que já causaram erros" (Movimento em trânsito, `Controller.lateMove`) |
| 4 de 6.014 mensagens de 8 bytes sem cabeçalho; descarte até o próximo quadro válido | Spec Anexo A.9, "Defeitos observados", item 1; A.4; AGENTS (`FrameReader`) |
| 10% a 29% dos blocos serial → USB perdidos com o remoto enviando 16 bytes a cada 8 ms | Spec Anexo A.9, defeito 3 (medido em 12/12/2026, a 115200, testes em laço) |
| Enviar sem esperar a resposta: cerca de cinco vezes mais perdas; solução: um bloco só depois da resposta, confirmações acumuladas | Spec Anexo A.9, defeito 4 e tabela "Vazão de um arquivo"; AGENTS, "Blocos do canal seguidos" |
| Arquivo a 5,5 a 6,0 KB/s (local → remoto) e 7,3 KB/s (remoto → local), a 115200 | Spec Anexo A.9, tabela "Vazão de um arquivo na aplicação", linha "com as confirmações acumuladas, em uso" |
| A 9600 bps, cerca de 48 atualizações por segundo; absoluto a 115200: 296 por segundo | Spec Anexo A.1 e tabela de desempenho do A.9 |
| 115200 não é suportado com 3,3 V | Spec Anexo A.1 |
| `-1` como `int` vira `0xFFFFFFFF` em 64 bits no JNA; o Windows recusava `HWND_TOPMOST` sem erro; usar `-1L` | AGENTS, "Comportamentos que já causaram erros" (Constantes de ponteiro no JNA) |
| Travamento uma vez, depois de mudar para 115200 e reiniciar por comando; religar o cabo resolveu; causa não determinada | Spec Anexo A.9, defeito 2, e seção 10, risco 7 |

## Limites

| Afirmação | Fonte |
|---|---|
| Windows de 64 bits; um computador remoto; programa do remoto só para Windows | Spec 1.2 (Escopo) e 1.3 (Premissas) |
| Sem vídeo e áudio; sem imagens na área de transferência; sem pastas compartilhadas; arquivos pequenos | Spec 1.2 (coluna "Não incluído" e linha do RF-158) |
| Não testado: outros adaptadores, Linux, multimídia a 115200, uso por horas | Spec Anexo A.9, "Ainda não testado" |
| Testes em laço (duas pontas no mesmo computador) só rodam por pedido, fora do CI | README, "Loopback tests"; AGENTS, Comandos |
| Versão cifrada do canal, escolha dos sentidos no computador local (RF-154), trava, movimento automático e brilho na borda ainda não conferidos com dois computadores | Spec, início do Anexo C ("a versão `02` ... ainda não foi validada no equipamento"), seção 10 (risco 6), o resultado de C.6 (RF-154), a seção do brilho ("ainda não testado com o computador remoto") e C.10 ("ainda não conferido no equipamento") |
| Os dois computadores são seus ou usados com autorização | Spec 1.3; README, fim de "Privacy and security" |

## Uso de IA

| Afirmação | Fonte |
|---|---|
| Claude Code, da Anthropic, escreveu código, testes e documentação sob a orientação do autor | README, seção "Use of AI" |
| "A especificação, as decisões e os testes no equipamento foram meus" | Confirmado por você em 19/12/2026 |

## Pontos para conferir antes de uma entrevista

- **Canal cifrado:** o início do Anexo C da especificação diz que a versão cifrada (`02`) "ainda não foi validada no
  equipamento", e a seção 10 (risco 6) ainda a lista. Já o C.8 diz que os testes em laço de 12/12/2026 usaram a
  versão `02`, com o adaptador real e as duas pontas no mesmo computador. O estudo evita afirmar "validado com dois
  computadores". Se quiser, atualize a especificação da Ponte para dizer o que vale hoje.
- **Data de início:** o texto só diz "Versão 1.0.0, dezembro de 2026". Não afirma quando o projeto começou nem que
  seja usado todo dia.
- **Números:** vêm de medições de 12/12/2026 com um único adaptador. Não diga que valem para outros.
- **Código escrito por IA:** esteja pronto para explicar, no nível das decisões acima, por que o design é assim. O
  que você deve saber contar sem consultar: a ordem dos princípios, por que a captura nunca espera, por que um
  bloco por vez no canal, e o que ainda não foi testado.
