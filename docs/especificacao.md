# Especificação técnica: rafaelbiasi.com.br

Versão 1.0, dezembro de 2026. Siglas e abreviaturas estão na [legenda](#legenda-de-siglas-e-abreviaturas).

## 1. Objetivo

1. **Vitrine profissional:** recrutadores entendem o perfil em menos de um minuto; entrevistadores técnicos chegam ao código e às decisões em um clique.
2. **Laboratório pessoal:** experimentos, ferramentas e jogos, sem pôr em risco a vitrine.

**Princípios, em ordem de prioridade**

1. O currículo nunca depende de um servidor.
2. Objetividade na parte profissional; criatividade no laboratório.
3. Só afirmar o que pode ser demonstrado ou explicado.
4. Nada de código, dados ou detalhes internos de empregadores e clientes.
5. Custo zero no começo; até R$ 50 por mês depois.

## 2. Decisões

| # | Decisão | Motivo | Alternativa descartada |
|---|---|---|---|
| 001 | Site estático com Astro | Rápido, barato e simples de operar | Páginas renderizadas em Java |
| 002 | GitHub Pages | Já está no ar | Trocar de hospedagem agora |
| 003 | Um YAML por idioma gera o currículo web e o impresso | Fonte única, sem servidor | Gerar PDF em um back-end |
| 004 | Monorepo público em `rafaelbiasi.github.io` | Tudo visível em um lugar | Um repositório por parte |
| 005 | Java apenas nos serviços (Java 25 e Spring Boot) | Isola a vitrine dos experimentos | Um sistema único |
| 006 | Caminhos `/tools` e `/lab`, sem subdomínios | Menos operação | `tools.` e `lab.` |

As decisões 001 a 004 viram os primeiros ADRs publicados.

## 3. Estrutura do site

| Caminho | Conteúdo | Fase |
|---|---|---|
| `/` | Posicionamento, destaques, contato | MVP |
| `/cv` | Currículo web e impressão | MVP |
| `/projetos` | Estudos de caso: Ponte e CodeMerge | 1 |
| `/decisoes` | ADRs | 1 |
| `/agora` | O que estou fazendo e estudando, com data | 1 |
| `/en/...` | Versão em inglês, começando pelo currículo | 1 |
| `/tools` | Ferramentas | 3 |
| `/lab` | Experimentos | 2 e 3 |
| `/eo/...` | Esperanto | 4 |

O português fica na raiz. Textos de interface ficam separados dos componentes desde o início.

## 4. Identidade visual

- **Profissional (`/`, `/cv`, `/projetos`):** sóbria, muito legível, com no máximo um detalhe em pixel art.
- **Laboratório:** pixel art de 8 e 16 bits, em um mapa de fases.
- **Temas do currículo (fase 3):** Sóbrio (padrão), 8 bits e 16 bits. A impressão é sempre sóbria.
- Somente arte e fontes próprias ou com licença que permita o uso.

## 5. Currículo

### 5.1 Requisitos

- **CV-01.** Todo o conteúdo vem de um arquivo YAML por idioma, validado na geração. Campo obrigatório ausente interrompe a publicação.
- **CV-02.** Funciona sem JavaScript e em telas de celular.
- **CV-03.** Botão "Imprimir / salvar PDF" usa a impressão do navegador.
- **CV-04.** Impressão em A4, até 2 páginas, sem menus nem botões, sem cortar uma experiência curta entre páginas.
- **CV-05.** Texto selecionável e ordem de leitura lógica, para os sistemas de triagem.
- **CV-06.** Endereços dos links legíveis no papel.
- **CV-07.** Sem telefone, endereço residencial ou documentos.
- **CV-08.** Experiências anteriores a 2016 resumidas; habilidades atuais primeiro.

### 5.2 Conteúdo aprovado

**Cabeçalho:** Rafael Costa Biasi, Desenvolvedor Back-end Java. São Paulo (SP). Preferência por trabalho remoto; aberto a híbrido.
**Contato:** rafael.biasi+resume@gmail.com, [LinkedIn](https://www.linkedin.com/in/rafael-biasi/), [GitHub](https://github.com/rafaelbiasi). Também disponível para trabalhos freelance.

**Resumo:** Desde 2006 com Java, em integração de sistemas e modernização de legados: de Struts para Spring Boot, middleware com Apache Camel e SAP Commerce. Fora do trabalho, crio ferramentas para problemas reais, em software e hardware.

| Empresa e período | Cargo | Destaques |
|---|---|---|
| Nava, Jun/2024 a Dez/2026 (usar "atual" até a saída) | Analista Desenvolvedor Java | **Banco BV:** modernizei, praticamente sozinho, sistemas financeiros em Struts para Spring Boot e Angular, com apoio do Microsoft 365 Copilot. **Vtal:** participei da arquitetura e da integração de APIs para abertura de chamados sobre problemas de rede. **Flex/Alma:** mantive a plataforma de monitoramento de TI e implementei funcionalidades, como a integração com o GLPI |
| Projetos pessoais, Jan/2023 a Jun/2024 | Estudo independente | Tecnologias e práticas de desenvolvimento, ferramentas de IA e integração entre hardware e software |
| Keyrus Brasil, Mar/2018 a Jan/2023 | Analista Desenvolvedor Java Sênior | **Carrefour:** operação com vários centros de distribuição. **Alkosto:** vários sites (Alkosto, Kalley, Ktronix) na mesma plataforma. **Amway:** grande parte da migração de versão do Hybris e autenticação 3DS 2.0 nos pagamentos. Merge e deploy em teste e produção |
| Flexvision (atual Nava), Dez/2016 a Mar/2018 | Analista Desenvolvedor Java | **Oi:** middleware com Apache Camel para cadastro e edição de equipamentos de rede em quatro sistemas |
| Spread (alocado na Petrobras), Set/2012 a Mar/2016 | Desenvolvedor de Sistemas | Mesclagem de cenários logísticos e diagrama visual com roteamento próprio |
| Freeddom (antiga Paggo), Ago/2008 a Ago/2012 | Analista de Sistemas | Pagamentos móveis, integração de URA e participação em projeto de contabilização de cartão de crédito com HornetQ |

**Projetos pessoais**

- **Ponte:** teclado e mouse de um computador controlando outro, por um adaptador CH9329, em Java.
- **CodeMerge:** ferramenta em Java que reúne arquivos de código em um único Markdown.

**Habilidades**

- **Principais:** Java (6 a 21 no trabalho), Spring Boot, REST, microsserviços, Apache Camel, SAP Commerce/Hybris, Groovy, MySQL, Oracle Database, JUnit, Mockito, Maven, Git.
- **Também:** Angular, JavaScript, Node.js, HTML, CSS, Struts, Hibernate.

Docker, nuvem e mensageria só entram como habilidade depois que a Fábrica de Pixels funcionar.

**Formação:** Tecnólogo em Comunicação Digital Web Design, UNIP, 2004. Academia do Java, Globalcode, 2006. SCJP 5.0, 2008. Academia do Arquiteto, Globalcode, 2012.

**Idiomas:** português nativo. Inglês: leitura intermediária; conversação básica.

## 6. Requisitos de qualidade

| # | Requisito |
|---|---|
| Q-01 | Notas de 95 ou mais no Lighthouse em desempenho, acessibilidade, boas práticas e SEO (meta) |
| Q-02 | Navegação por teclado, contraste adequado e texto alternativo |
| Q-03 | Sem rastreadores nem cookies no MVP |
| Q-04 | Título, descrição, imagem de compartilhamento, mapa do site e idioma declarado em cada página |
| Q-05 | Publicação automática; se a geração falhar, o site anterior permanece |
| Q-06 | Nenhum segredo no repositório |

## 7. Infraestrutura

```
Navegador
   ├──► rafaelbiasi.com.br ──────► GitHub Pages
   └──► api.rafaelbiasi.com.br ──► Máquina virtual (fase 2)
                                     Caddy (HTTPS) ─► API Java ─► RabbitMQ ─► consumidores
```

```
site/              Astro
services/fabrica/  Java (fase 2)
infra/             Docker Compose e Caddy
docs/adr/          decisões
```

- DNS permanece no Registro.br.
- `api.` só é criado quando houver serviço; o registro é removido se o serviço for desligado.
- Verificar o domínio na conta do GitHub.
- Hospedagem da fase 2: tentar o plano gratuito da Oracle Cloud; plano B, VPS de 4 GB. Conferir limites e preços na hora de contratar.

## 8. Projetos e ferramentas futuras

### 8.1 Fábrica de Pixels

Cada pacote na esteira é uma mensagem real.

| Versão | Escopo | Pronta quando |
|---|---|---|
| 1 (local) | Uma esteira, duas máquinas, gráficos simples, Docker Compose | Repetidas não são processadas duas vezes, defeituosas vão para a fila de erros, uma máquina religada processa o acumulado, e testes provam isso |
| 2 (pública) | Página em `/lab/fabrica`, comandos por HTTPS, eventos por SSE | Limites por visitante, CORS restrito, RabbitMQ não exposto, sem texto livre, vídeo como reserva |

**Decidir antes de começar:** onde guardar as mensagens já processadas (sugestão: PostgreSQL) e se cada visitante tem a própria fábrica (sugestão: sim).

### 8.2 Ferramentas

Rodam no navegador, não enviam dados e têm link para o código. Ordem: Inspetor de teclas, CodeMerge Web, galeria de algoritmos visuais (incluindo ordenação, do ProcessingAlgorithms), montador de quadros CH9329 e validador de CNPJ alfanumérico (conferir a regra oficial).

## 9. Backlog

Estimativas são aproximadas.

| Prioridade | Tarefa | Horas | Prazo |
|---|---|---|---|
| **MVP** | T01 Base do projeto | 3 | 13/12 |
| MVP | T02 Dados do currículo | 4 | 13/12 |
| MVP | T03 Página do currículo | 6 | 20/12 |
| MVP | T04 Impressão | 4 | 20/12 |
| MVP | T05 Página inicial | 4 | 20/12 |
| MVP | T06 Publicação automática | 3 | 20/12 |
| MVP | T07 Atualizar LinkedIn e perfil do GitHub (fora da IDE) | 2 | 20/12 |
| **Fase 1** | T08 Preparar e publicar a Ponte | 6 | 27/12 |
| Fase 1 | T09 Estudos de caso | 5 | 27/12 |
| Fase 1 | T10 ADRs e página "Agora" | 4 | 27/12 |
| Fase 1 | T11 Currículo em inglês | 4 | 27/12 |
| Folga | Ajustes | – | 31/12 |
| **Fase 2** | Fábrica de Pixels, versão 1 (25 a 35 h) e depois versão 2 | – | 2027 |
| **Fase 3** | Ferramentas, temas do currículo, mapa do laboratório | – | – |
| **Fase 4** | Jogo, esperanto, Maestro de setup | – | – |

MVP: cerca de 26 h. Fase 1: cerca de 19 h. Candidaturas começam antes de o site ficar pronto.

## 10. Tarefas prontas para a IDE

Salve o **contexto** abaixo como `AGENTS.md` na raiz do repositório e esta especificação em `docs/`. Depois, execute uma tarefa por vez, revisando o resultado antes de seguir.

### Contexto (`AGENTS.md`)

```text
Projeto: site pessoal rafaelbiasi.com.br. A especificação está em docs/.
- Site estático com Astro e TypeScript em site/, publicado no GitHub Pages.
- Parte profissional sóbria, acessível e sem JavaScript obrigatório.
- Português (pt-BR) na raiz; preparar para inglês e esperanto.
- Não inventar experiências, números ou habilidades: usar só o conteúdo da especificação.
- Sem rastreadores, segredos ou dados pessoais além dos listados.
- Antes de codificar, apresentar um plano curto. Ao terminar, rodar a geração e dizer o que não foi verificado.
- O repositório já publica um site no ar: trabalhar em um ramo, sem alterar o ramo publicado.
```

### T01: base do projeto

```text
Crie em site/ um projeto Astro com TypeScript estrito, na versão estável atual (confirme os requisitos na documentação oficial). Inclua um layout base, variáveis de cor e tipografia, estrutura para textos por idioma e metadados por página (seções 3, 4 e 6 da especificação). Não remova o index.html atual.
Pronto quando: a geração termina sem erros e uma página de exemplo abre localmente.
```

### T02: dados do currículo

```text
Crie o YAML do currículo em pt-BR com o conteúdo exato da seção 5.2 e um esquema que valide os campos. Compare com o index.html atual e liste as diferenças, sem decidir sozinho.
Pronto quando: remover um campo obrigatório faz a geração falhar com mensagem clara.
```

### T03: página do currículo

```text
Implemente /cv a partir do YAML, seguindo CV-01, CV-02, CV-05, CV-07 e CV-08 e Q-02. Nenhum texto do currículo fica fixo nos componentes.
Pronto quando: funciona com JavaScript desligado e a 360 px de largura.
```

### T04: impressão

```text
Implemente os estilos de impressão de /cv, seguindo CV-03, CV-04 e CV-06.
Pronto quando: o PDF gerado no Chrome e no Firefox tem até 2 páginas A4, sem cortes ruins. Diga como conferir.
```

### T05: página inicial

```text
Implemente / com nome, posicionamento, resumo, links para currículo, GitHub, LinkedIn e e-mail, os dois projetos pessoais e uma linha sobre freelance. Um recrutador deve entender o perfil sem rolar muito, inclusive no celular. Use no máximo um detalhe em pixel art.
Pronto quando: atende Q-01 a Q-04.
```

### T06: publicação automática

```text
Crie um fluxo do GitHub Actions que valide, gere site/ e publique no GitHub Pages, preservando o domínio personalizado (Q-05). Liste os passos manuais nas configurações do GitHub, a ordem para trocar a origem da publicação sem derrubar o site e como voltar atrás.
Pronto quando: um envio ao ramo principal atualiza rafaelbiasi.com.br com HTTPS.
```

### T08: preparar e publicar a Ponte

```text
No repositório da Ponte, sem apagar nada antes de eu aprovar: liste referências a empresas, equipamentos de terceiros, caminhos pessoais, manuais do fabricante e código que não faz parte da aplicação, inclusive no histórico do Git. Proponha a preparação de um repositório novo com licença, README com resumo em inglês e instruções, e execute os testes existentes.
Pronto quando: aprovei a lista e o repositório novo compila a partir de um clone limpo.
```

### T09: estudos de caso

```text
Crie /projetos com um estudo de caso para a Ponte e outro para o CodeMerge: problema, solução, decisões, dificuldades, limites e link para o código. Baseie-se no código e na documentação; pergunte o que não estiver neles. Informe o uso de IA conforme eu confirmar. Não ligue os projetos a empregadores ou clientes.
Pronto quando: sei explicar cada afirmação em uma entrevista.
```

### T10: ADRs e página "Agora"

```text
Escreva os ADRs 001 a 004 (contexto, decisão, alternativas, consequências) a partir da seção 2 e publique em /decisoes. Crie /agora com data de atualização, perguntando o conteúdo.
```

### T11: currículo em inglês

```text
Crie o YAML em inglês com o mesmo esquema e publique /en/cv, com troca de idioma. Não melhore o nível de inglês declarado. Liste termos duvidosos para revisão.
Pronto quando: as duas versões têm os mesmos itens e imprimem em até 2 páginas.
```
