---
titulo: Ponte de Teclado e Mouse
resumo: >-
  Um teclado e um mouse para dois computadores, por um adaptador CH9329.
  Aplicação Java para Windows, com o ponteiro passando de um computador ao outro
  pela borda do monitor.
situacao: Versão 1.0.0, dezembro de 2026
codigo: https://github.com/rafaelbiasi/ponte-teclado-mouse
tecnologias:
  - Java 21
  - Swing e FlatLaf
  - JNA
  - JUnit
  - Maven
  - GitHub Actions
imagem: ../../../assets/projetos/ponte-cabo.jpg
imagemAlt: >-
  Cabo USB preto com um chip em cada ponta. A ponta menor está etiquetada como
  CH340 (serial) e a maior, como CH9329 (HID).
ordem: 1
---

## Problema

Usar um único teclado e um único mouse em dois computadores na mesma mesa. O objetivo é a produtividade: passar de um computador ao outro empurrando o ponteiro pela borda do monitor, como no Synergy, sem o botão de alternância de um KVM comum.

## Solução

Uma aplicação Java com interface Swing, no **computador local**, decide para onde vão o teclado e o mouse. Um **adaptador CH9329** leva essas entradas por cabo ao **computador remoto**.

O adaptador é um cabo USB com dois chips. A ponta **CH340** vai ao computador local e aparece nele como porta serial. A ponta **CH9329** vai ao computador remoto, que a reconhece como um teclado e um mouse USB comuns, sem driver. Por isso **nada precisa ser instalado no computador remoto**.

Opcionalmente, a mesma aplicação roda no computador remoto. Os dois lados passam a conversar pelo próprio adaptador, por um canal de dados: o computador remoto informa seus monitores e a posição real do ponteiro, e dá para copiar e colar texto e enviar arquivos pequenos entre os dois computadores, nos sentidos que o usuário permitir. A interface está em português do Brasil, inglês e espanhol do México.

O código completo, o README e a especificação funcional estão no [repositório](https://github.com/rafaelbiasi/ponte-teclado-mouse). Há também uma demonstração em GIF no README.

## Decisões

- **Prioridades escritas antes do código.** A especificação ordena os princípios: primeiro, o usuário nunca perde o controle do computador local; depois, nada fica preso no computador remoto, e toda saída dele solta todas as teclas e botões. Em conflito entre requisitos, vale essa ordem.
- **A captura de entrada nunca espera.** A thread que recebe teclado e mouse não espera pelo adaptador, pela porta serial nem pela interface. Em uma falha, o controle é devolvido ao computador local primeiro, e só depois se trata do adaptador.
- **Regras separadas do Windows e da porta serial.** O pacote `core`, com as regras de travessia, teclado e monitores, só fala com o exterior por duas interfaces. Os testes as simulam, e um teste de arquitetura confere a cada build que cada pacote só usa os das camadas abaixo dele.
- **O programa do computador remoto é opcional.** Sem ele, tudo funciona como antes. Perder o canal não é falha: a aplicação volta às regras sem ele, sem interromper o controle.
- **O canal é cifrado e autenticado.** O que passa pelo adaptador é cifrado, com chaves novas a cada conexão. Na primeira conexão, os dois computadores mostram o mesmo código de 6 dígitos, e o usuário confirma nos dois que ele é igual.
- **Só o teclado e o mouse físicos controlam o computador remoto.** Entradas geradas por programas, como o teclado virtual, nunca são enviadas. Conteúdo que o programa de origem marca como confidencial, como o de gerenciadores de senhas, não é copiado para o outro computador.
- **Privacidade por construção.** O que é digitado não é guardado, e a aplicação não usa a rede.
- **Qualidade conferida pelo build.** A compilação passa por análise estática (Error Prone e NullAway), a formatação é verificada, e um hook de pré-commit roda compilação e testes. Todo texto da interface fica em arquivos de tradução, e um teste confere que os três idiomas têm as mesmas chaves.

## Dificuldades

- **Movimentos atrasados.** Ao devolver o controle ao computador local, o Windows ainda pode entregar movimentos do mouse calculados a partir da posição antiga do ponteiro. A aplicação os descarta.
- **Quadros sem cabeçalho.** Com o mouse em uso, o adaptador às vezes perde o início de uma mensagem que envia ao computador local: foram 4 em 6.014 mensagens de 8 bytes. A aplicação descarta o resto até o próximo quadro válido, em vez de tratar a situação como falha, o que derrubaria a conexão.
- **Perda de blocos com os dois sentidos em uso.** Medindo com o adaptador real, com o computador remoto enviando um bloco de 16 bytes a cada 8 ms, de 10% a 29% dos blocos no sentido serial para USB se perderam. Enviar um bloco antes da resposta do anterior piorava: cerca de cinco vezes mais perdas. A solução foi enviar um bloco só depois da resposta do anterior e acumular as confirmações dos dados de menor prioridade. Com isso, um arquivo trafega a cerca de 5,5 a 6 KB/s do computador local ao remoto, e a 7,3 KB/s no sentido contrário, a 115200 bps.
- **Velocidade da serial.** A 9600 bps, o ponteiro fica limitado a cerca de 48 atualizações por segundo. Com 115200 bps, a medição deu cerca de 296 por segundo, mas essa velocidade não é suportada quando o adaptador é alimentado com 3,3 V.
- **Um erro silencioso de 64 bits.** Com a biblioteca JNA, uma constante de ponteiro `-1` escrita como `int` vira `0xFFFFFFFF` em 64 bits, e o Windows recusava o pedido de janela sempre no topo sem nenhum erro aparente. A correção foi usar `-1L`.
- **Um travamento sem causa conhecida.** Uma vez, depois de mudar para 115200 bps e reiniciar o chip por comando, nada mais chegou ao USB, embora o chip confirmasse os envios. Religar o cabo resolveu. A causa não foi determinada; a suspeita é a controladora USB usada no teste ou o próprio reinício.

## Limites

- Funciona só no Windows de 64 bits, com um único computador remoto. O programa do computador remoto também é só para Windows.
- Não transmite vídeo nem áudio, não copia imagens e não compartilha pastas. Os arquivos enviados são pequenos, e a vazão é baixa, como mostram os números acima.
- Foi medido com um único adaptador. Outros adaptadores, o Linux, as teclas multimídia a 115200 bps e o uso por horas seguidas ainda não foram testados.
- Parte da validação usa as duas pontas do cabo no mesmo computador, em testes que só rodam por pedido e fora do CI. A versão cifrada do canal, a escolha dos sentidos de copiar e colar no computador local, a trava do ponteiro, o movimento automático e o brilho na borda ainda não foram conferidos com dois computadores.
- Os dois computadores devem ser seus ou usados com a autorização de quem for responsável por eles.

## Uso de IA

Desenvolvido com o [Claude Code](https://claude.com/claude-code), da Anthropic, que escreveu código, testes e documentação sob a minha orientação. A especificação, as decisões e os testes no equipamento foram meus.

## Código

[github.com/rafaelbiasi/ponte-teclado-mouse](https://github.com/rafaelbiasi/ponte-teclado-mouse), com licença MIT. O README está em inglês e o LEIAME, em português. A especificação funcional, em português, define o comportamento e traz, nos anexos, o contrato do adaptador e as medições citadas aqui.
