# Currículo: diferenças entre o `index.html` atual e a especificação

Levantamento da tarefa T02, de 13/12/2026. Compara o `index.html` publicado com a seção 5.2 de [especificacao.md](especificacao.md), que é a fonte de `site/src/content/cv/pt-br.yaml`.

**Situação:** nenhuma decisão foi tomada. O YAML segue só a especificação. Os itens abaixo aguardam revisão.

## Cabeçalho e resumo

1. **Cargo:** "Analista Programador Java Sênior" no `index.html`, contra "Desenvolvedor Back-end Java" na especificação.
2. **Localização, trabalho remoto e freelance:** só existem na especificação.
3. **Resumo:** os textos são diferentes. O `index.html` fala em microsserviços, aplicações web e desktop, suporte a equipes e metodologias ágeis. A especificação fala em Struts → Spring Boot, Apache Camel, SAP Commerce e ferramentas de software e hardware.
4. **"Objetivo":** essa seção só existe no `index.html`.

## Nava (Jun/2024 a atual)

5. **Banco BV:** "com apoio de inteligência artificial" no `index.html`, contra "com apoio do Microsoft 365 Copilot".
6. **Segundo projeto no Banco BV:** um sistema de IA para perguntas sobre o negócio aparece só no `index.html`.
7. **Vtal:** o `index.html` diz "microsserviços para um sistema de abertura de tickets". A especificação diz "integração de APIs para abertura de chamados sobre problemas de rede".
8. **Flex/Alma:** só o `index.html` detalha a plataforma (servidores, redes, nuvem, aplicações), diz que o GLPI substituiu o Jira e que a plataforma atende vários clientes.
9. **Só no `index.html`:** a arquitetura do Banco BV (microsserviços atômicos, BFF, Angular), o suporte técnico, a lista de tecnologias (com Java 11 e 21 e Swagger) e o Scrum.

## Projetos pessoais (Jan/2023 a Jun/2024)

10. O `index.html` cita "ChatGPT e Copilot" e "IoT". A especificação diz "ferramentas de IA" e "integração entre hardware e software", e é a única com o cargo "Estudo independente".

## Keyrus Brasil (Mar/2018 a Jan/2023)

11. **Amway:** só o `index.html` cita a Braspag. Só a especificação diz "grande parte" da migração do Hybris.
12. **Alkosto:** só o `index.html` cita o Alkomprar.
13. **Carrefour:** só o `index.html` cita a API do aplicativo e os testes com Node.js e Mocha. A especificação diz "vários centros de distribuição".
14. **Outras atividades só no `index.html`:** scripts Groovy no Hybris, suporte técnico, automação de VPN, lista de tecnologias (Java 17, PowerMock, Mocha).

## Flexvision, Spread e Freeddom

15. **Oi:** só o `index.html` cita "arquitetura" e "Jira como fonte de dados".
16. **API REST de monitoramento de rede (Flexvision):** aparece só no `index.html`.
17. **Spread:** "Spread Tecnologia" no `index.html`. Ele também traz o detalhamento: versionamento e resolução de conflitos, NetBeans Visual Library, um projeto web e outro desktop, e uma lista longa de tecnologias. Na especificação isso está resumido, seguindo a CV-08.
18. **Freeddom, cartão de crédito:** o `index.html` diz "modularização e adequação de código". A especificação diz "contabilização de cartão de crédito com HornetQ". O HornetQ só aparece na especificação, então esta é a diferença de conteúdo mais importante.

## Projetos, habilidades, formação e idiomas

19. **Ponte, CodeMerge e idiomas:** só existem na especificação.
20. **Habilidades só no `index.html`:** Spring MVC, Spring RCP, EJB, JSF/RichFaces, BFF, Web Services, PowerMock, Mocha, SVN, ANT, jQuery, JSP, IntelliJ IDEA, Eclipse, NetBeans, Tomcat, JBoss, WebLogic, GlassFish, Jira, IBM RTC, Scrum, Extreme Programming. Todas as habilidades da especificação também estão no `index.html`.
21. **Grafia:** "microserviços" no `index.html`, "microsserviços" na especificação. Também "Java (versões 6 a 21)" contra "Java (6 a 21 no trabalho)".
22. **Nomes na formação:** "Universidade Paulista (UNIP)" contra "UNIP", e "Sun Certified Java Programmer (SCJP) 5.0" contra "SCJP 5.0".
23. **Logotipos das empresas:** só o `index.html` usa os logotipos de `icons/`. São marcas de terceiros, e a seção 4 pede só arte própria ou licenciada.

## Pontos para revisar no YAML

- **Saída da Nava:** está sem data de fim, então aparece como "atual". Quando houver a saída, é preciso acrescentar `fim: 2026-12`.
- **Pontuação:** copiada da especificação. Alguns destaques terminam com ponto e outros não (Flex/Alma, Oi, "Merge e deploy", Spread, Freeddom). Dá para padronizar.
- **Maiúscula:** "Português" está com inicial maiúscula para ficar igual a "Inglês"; na especificação está "português".
- **Empresa e complemento:** o nome da empresa está separado do complemento, por exemplo `Flexvision` e `atual Nava`.
