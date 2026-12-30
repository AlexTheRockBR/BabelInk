# ShinarInk · Roadmap de produto

**Same Art. New Language.** · Atualizado em 30 de dezembro de 2026  
Base testada em desenvolvimento · 0.10.2  |  Em validação · 0.10.8

O ShinarInk ajuda leitores, colecionadores e tradutores a ler e traduzir quadrinhos em português brasileiro, preservando a arte, a voz dos personagens e a continuidade da história. O usuário controla o texto final e mantém acesso ao trabalho já feito. A ferramenta trabalha com os arquivos do usuário, sem oferecer catálogo de obras para distribuição.

**Fluxo do produto** — Importar → Compreender → Traduzir → Revisar → Ler → Exportar.

## BabelInk Library · Requisito da 1.0

Biblioteca estritamente pessoal de arquivos importados pelo leitor, sem catálogo de distribuição. Preservar a grade de nove ferramentas e o acesso pelo cabeçalho.

| Versão | Entrega | Validação |
|---|---|---|
| 0.10.3 | Biblioteca local e reabertura automática opcional | Alternar duas obras, recarregar e conferir marcador, tradução e memória. Fechar deve manter a biblioteca visível na próxima sessão. |
| 0.10.4 | Capas, pesquisa, favoritos e filtros | Localizar obras e manter favoritos após reiniciar. |
| 0.10.5 | Busca e gerenciamento de capas em alta resolução | Avaliar a solução do Minha Estante para reaproveitamento pontual. Comparar edição e resolução, confirmar a troca e permitir restauração sem alterar o original. |
| 0.10.6 | Colar e recortar capas | Testar colagem nativa, zoom, edição da capa salva e cancelamento no iPhone. |
| 0.10.7 | Gerenciamento de armazenamento e recuperação | Conferir espaço, reimportação e restauração. Distinguir liberar espaço de excluir dados. |
| 0.10.8 | Identidade ShinarInk | Conferir abertura NE022, temas, atualização e continuidade da biblioteca. |
| 0.10.9 | Refinamentos da experiência de leitura | Validar zoom, navegação, tela cheia e retomada no iPhone e no tablet. |

**0.10.5** — O teste em Casanova mostrou a capa personalizada de 500 × 667 px após importação pelo Fotos. A 0.10.6 complementa o fluxo com colagem e recorte. **Histórico** — O teste da 0.10.4 no iPhone confirmou a capa original de Casanova com 243 × 325 px. Validar a regra de resolução reaproveitada de cover-audit.js do Minha Estante, comparação de edições, persistência, restauração e exportação com e sem troca da primeira página. A 0.10.7 preserva a ficha e a capa ao liberar espaço. Próxima etapa prevista para 0.10.9 — experiência de leitura.

**Teste da 0.10.3 no iPhone em 29/12/2026** — A reabertura automática retomou Casanova na página 42, com 61/61 concluídas ou preservadas e 60/60 auditadas. Falta validar alternância entre várias obras.

A prioridade é a experiência do colecionador no BabelInk. Avaliar componentes internos apenas quando atenderem à entrega em curso. Integração entre aplicativos e motores compartilhados permanecem em estudo, sem dependência para a 1.0.

## Interface 0.10.2

Validar no iPhone a retomada do marcador, os nove atalhos, a edição junto à imagem e o retorno da leitura à revisão. Conferir se o bloco começa na página exibida e se o intervalo do lote permanece independente.

## Decisões de prioridade

| Horizonte | Entrega ou investigação | Critério de decisão |
|---|---|---|
| 0.10.0 | Memória narrativa local por obra, independente do provedor | Recuperar decisões confirmadas depois de fechar o álbum, trocar de sessão e restaurar o JSON. |
| Obrigatório para 1.0 | Seis requisitos do Narrative Engine™, BabelInk Manual, biblioteca pessoal, proteção do progresso, obras longas e exportação fiel | Validar o percurso completo em obras e dispositivos distintos. Registrar erros, custos e limitações. |
| Candidatos antes da 1.0 | OpenRouter como segunda integração e sincronização opcional pela nuvem do usuário | Entram se passarem pelos testes abaixo sem comprometer o núcleo. A ausência de um deles não bloqueia o lançamento. |
| Após a 1.0 | Avaliar integrações diretas com OpenAI e Anthropic, modelos locais via Ollama, etiquetas avançadas e estatísticas | Priorizar apenas demandas observadas que melhorem tradução, organização ou leitura. |
| Após a 1.0 | **BabelInk Community Lexicon** · glossários comunitários opcionais | Validar a curadoria, o uso offline e a prioridade das escolhas individuais. |
| Pesquisa futura | Universe Memory e Canon Intelligence | Explorar relações entre séries, spin-offs, cronologias e continuidades alternativas com escopo explícito e origem verificável. |

Os horizontes podem mudar conforme os testes. Os itens planejados abaixo ainda precisam de validação ou implementação.

## 0.10.0 · Memória narrativa persistente

**Validação 0.10.1** — Na 0.10.0, a grafia confirmada na página 40 persistiu após reabertura no iPhone. As duas etapas usaram Tívoli nas páginas 40 e 42. Na 0.10.1, a repetição local com essas respostas resolveu os dois alertas de memória. Falta validar a correção no iPhone, a restauração entre dispositivos e a medição isolada de tokens.

O BabelInk manterá um formato próprio e versionado para a memória. O provedor receberá apenas as informações relevantes à tarefa. A obra e o backup continuarão utilizáveis mesmo se o modelo mudar.

- [ ] Registrar personagens, variantes de nomes, termos preferidos e formas de tratamento por interlocutor. Guardar a origem por obra, página e região, inclusive subdivisões.
- [ ] Separar sugestões de decisões confirmadas. Permitir consultar, corrigir e excluir entradas. Preservar escolhas humanas quando houver divergências.
- [ ] Recuperar contexto além das quatro páginas anteriores. Limitar o volume enviado por consulta e medir tokens adicionais. Evitar chamadas extras para consultar a memória local.
- [ ] Incluir a memória no backup JSON, aceitar backups anteriores e manter credenciais fora do arquivo.
- [ ] Separar a seleção de contexto da API. Validar a mesma seleção com Gemini e um provedor simulado, sem exigir uma segunda conta paga.

**Teste de aceite** — Registrar uma grafia e um tratamento na página 2. Fechar e reabrir a obra. Na página 10, conferir o contexto selecionado e sinalizar uma grafia divergente sem alterar o texto aprovado. Restaurar o JSON em outro dispositivo, repetir com o provedor simulado e verificar que uma segunda obra não recebeu os dados. Corrigir a entrada e conferir a próxima seleção.

## BabelInk Manual · Obrigatório para 1.0

- [ ] Abrir uma obra e trabalhar sem chave, IA generativa ou consumo de créditos BIC. Detectar balões e caixas localmente, com OCR local opcional.
- [ ] Permitir criar e ajustar regiões, inserir tradução mesmo quando o OCR falhar, editar máscaras, tipografia e encaixe, visualizar e exportar em CBZ.
- [ ] Identificar traduções humanas e protegê-las em reprocessamentos. Permitir combinar Manual, Standard e BYOK na mesma obra, com controle explícito das regiões enviadas.

**Teste de aceite** — Sem rede e com o app carregado, traduzir uma página sem OCR, salvar, reabrir e exportar. Em seguida, processar outra região com IA e verificar que o texto manual, a composição e a origem continuam intactos.

## BabelInk Community Lexicon · Após a 1.0

Leitores e tradutores poderão baixar glossários por idioma, série ou universo e escolher quais usar em cada obra. Por exemplo, um glossário pode sugerir “Coringa” para “The Joker”. Se o leitor confirmar “The Joker” em um álbum, essa escolha permanece mesmo após uma atualização do glossário.

### Como resolver divergências

A primeira fonte aplicável prevalece. Em caso de empate dentro da mesma fonte, mostrar as alternativas e pedir uma decisão ao usuário.

1. Decisão confirmada na obra.
2. Glossário pessoal, reutilizável na biblioteca.
3. Memória do universo narrativo, respeitando a continuidade escolhida.
4. Glossário comunitário validado e ativado pelo usuário.
5. Sugestão do modelo de IA.

### Entregas e critérios de aceite

- [ ] Até a 1.0, preparar a memória local para distinguir origem, escopo e versão das referências. O lançamento da 1.0 independe do serviço comunitário.
- [ ] Permitir baixar, ativar, desativar e consultar glossários offline. Separar a adesão ao uso da autorização para contribuir.
- [ ] Mostrar o conteúdo exato antes da publicação voluntária de termos e equivalências autorizados. Excluir páginas, imagens, diálogos completos e dados privados. Nunca enviar automaticamente a memória pessoal ou da obra.
- [ ] Aceitar variantes por país, editora e época. Registrar procedência e histórico de alterações. Oferecer votação, moderação e revisão editorial antes de publicar uma versão validada.
- [ ] Mostrar mudanças antes de atualizar, permitir voltar à versão anterior e preservar traduções aplicadas. Usar a mesma prioridade na seleção de contexto e na auditoria linguística, independentemente do provedor.

**Teste de aceite** — Ativar um glossário em dois álbuns e registrar uma exceção em apenas um deles. Atualizar o glossário, desligar a rede e reabrir ambos. Conferir a exceção no primeiro álbum e a sugestão comunitária no segundo. A auditoria deve aceitar as duas escolhas em seus respectivos contextos. Desativar o pacote e confirmar que as decisões locais continuam disponíveis.

## Como acompanhar a concorrência

A cada atualização relevante, identificar o problema do leitor, verificar se ele também ocorre no BabelInk e comparar a solução com o fluxo atual. Registrar benefício esperado, custo, risco para a arte ou o progresso e um teste de aceitação. A presença de um recurso no concorrente, por si só, não muda sua prioridade.

| Evidência nas capturas do Comiglot | Decisão para o BabelInk | Como medir o benefício |
|---|---|---|
| Versão 2.4.8 anuncia melhoria em quadrinhos longos | Priorizar recuperação e continuidade no Safari | Interromper um lote, reabrir e medir páginas perdidas, duplicadas ou cobradas novamente. |
| Versão 2.4.8 anuncia sincronização em nuvem própria | Investigar continuidade do projeto entre dispositivos | Retomar na mesma página com textos, máscaras, glossário, memória e decisões preservados. |
| Guia de tradução apresenta Gemini e OpenRouter | Avaliar provedores por função e qualidade em PT-BR | Comparar erros de sentido, intervenções humanas, tempo e custo por página aprovada. |
| Versão 2.4.8 anuncia etiquetas, filtros e estatísticas | Implementar filtros pessoais na 0.10.4 e avaliar estatísticas depois | Observar quanto tempo o leitor leva para localizar e continuar uma obra. |

Calendários de estudo, sequências de dias e métricas de aprendizagem de idiomas ficam fora do foco atual. As capturas documentam recursos anunciados. Não permitem concluir como o concorrente processa narrativas ou qual qualidade alcança.

## Integrações e continuidade entre dispositivos

**Provedores** — Manter Gemini como referência. Avaliar OpenRouter primeiro em um conjunto controlado. Validar respostas estruturadas, identificação das regiões, suporte visual quando necessário, condições de uso, retenção e tarifas por modelo. Mostrar provedor, modelo, dados enviados e custo estimado antes de processar. Exigir consentimento para mudar de provedor ou fonte de pagamento. Se o serviço falhar, preservar as edições e oferecer retomada.

**Nuvem do usuário** — Investigar iCloud Drive, Google Drive, OneDrive e Dropbox conforme viabilidade por plataforma. Começar pela transferência do progresso associado ao mesmo arquivo. Separar sincronização do projeto e envio do quadrinho. Testar edições simultâneas no iPhone e no Mac, restauração de versões e conflito offline. Não sobrescrever silenciosamente uma decisão humana. Manter o backup local independente.

## Evidência recente · Testes da série 0.9

Mesmo bloco de 24 regiões das páginas 40 a 42 de *Mémoires de Casanova*. Valores em dólares calculados pelo app para revisão editorial. A cobrança do provedor e o custo da tradução inicial são medidas separadas.

| Versão | Raciocínio | Tempo na tela | Estimativa | Pendentes / preservadas |
|---|---|---:|---:|---:|
| 0.9.92 | Baixo e médio | 49,8 s | US$ 0,03997 | 20 / 4 |
| 0.9.93 | Baixo e médio | 77,7 s | US$ 0,05556 | 14 / 10 |
| 0.9.94 | Baixo e baixo | 24,2 s | US$ 0,02125 | 20 / 4 |

Na v94, o TXT registrou uma vez o alerta sobre “todos” em 40/R5. As propostas resolveram os alertas de retorno em 41/R6 e administração em 42/R7. Em 41/R7, “tinha o riso fácil” perdeu a nuance de “gostava de gracejar”. Manter esse caso na avaliação de fidelidade. Houve mudanças simultâneas nas instruções e no raciocínio. Uma execução por versão não isola o efeito de cada mudança.

Manter baixo/médio como padrão de referência e econômico como opção enquanto faltarem testes em outras obras. Verificar a persistência das projeções ao reabrir. Medir tempo de revisão humana e custo por página aprovada, além de tokens e latência.

## Próximas melhorias de revisão

- [ ] Separar visualmente correção de OCR, revisão de tradução e divisão de balões. Cada decisão deve indicar quais campos serão alterados.
- [ ] Ampliar os testes com legendas coloridas, balões diagonais, datas, preços e nomes próprios. Medir divisões incorretas e divisões necessárias que ficaram pendentes.
- [ ] Avaliar o desempenho em álbuns longos no Safari. Registrar tempo por página, interrupções, retomada e uso do armazenamento.
- [ ] Comparar o CBZ exportado com a prévia aprovada e verificar texto residual, cortes e sobreposição com a arte.

## BabelInk Narrative Engine · Requisitos da 1.0

A função `narrativeContext(i)` da 0.9.75 reúne até 60 pares de texto original e tradução das quatro páginas anteriores, excluindo regiões ignoradas. Essa janela é uma base para a validação. O histórico de snapshots recupera o progresso do projeto. A continuidade narrativa precisa de testes próprios.

| Requisito | Próxima entrega verificável | Como validar |
|---|---|---|
| Contexto entre balões e páginas | Verificar a ordem de leitura e o contexto enviado em cada fluxo de tradução. | Traduzir uma pergunta e uma resposta em páginas diferentes e conferir pronomes e referências. |
| Memória narrativa persistente | Registrar fatos confirmados, personagens e relações por obra, com origem e opção de correção. | Reabrir a obra e recuperar um fato estabelecido há mais de quatro páginas. |
| Identidade verbal | Vincular falas a personagens e registrar tratamento e registro de linguagem. | Conferir se dois personagens mantêm vozes distintas em cenas diferentes. |
| Glossário consistente | Permitir aprovar, editar e reutilizar nomes e termos por obra. | Definir uma grafia para Don Francesco e detectar variações sem substituir escolhas manuais. |
| Continuidade entre capítulos e volumes | Associar volumes à mesma obra e controlar o contexto compartilhado. | Reutilizar termos no volume seguinte e garantir que não apareçam em outra série. |
| Auditoria linguística | Sinalizar mudanças de sentido, omissões, números e nomes inconsistentes antes de exportar. | Detectar o falso sentido de “cultivé” traduzido como “cultuado” no contexto de Bento XIV e preservar “culto”. |

## Critérios de lançamento

- [ ] Aprovar o percurso Manual offline e a proteção dos textos humanos no fluxo misto.
- [ ] Concluir uma obra extensa após interrupção e retomada, conferir a sequência e comparar o CBZ com a prévia aprovada.
- [ ] Executar auditoria retrospectiva da obra completa, incluindo decisões conflitantes, e permitir revisão humana antes de aplicar mudanças.

- [ ] Documentar evidências e limitações dos seis requisitos narrativos em mais de uma obra.
- [ ] Validar importação, leitura, revisão, recuperação e exportação nos dispositivos suportados.
- [ ] Verificar que a revisão local funciona sem chamadas à IA e que backups e relatórios não expõem credenciais.
- [ ] Registrar no histórico de alterações do projeto o que foi entregue e manter aqui as pendências de validação.

## Tutorial inicial e modelo híbrido de tradução

Diretriz aprovada em 25/12/2026, sem versão de entrega definida. Preços e franquias dependem da medição dos custos reais.

- [ ] Preservar a animação de abertura. Na primeira execução, apresentar um tutorial opcional que o leitor possa rever depois. Demonstrar o fluxo de leitura e tradução e o papel do BabelInk Narrative Engine™ antes de apresentar planos.
- [ ] Oferecer tradução integrada sem chave, com teste gratuito, assinatura ou créditos avulsos, e oferecer também o uso de chave própria (BYOK) e o modo Manual. Permitir decidir mais tarde e continuar usando o leitor.
- [ ] Lembrar a escolha e permitir alterá-la nas configurações. Manter o mesmo motor editorial, progresso, glossários e memória narrativa em todas as modalidades. Permitir que assinantes mantenham a chave própria configurada.
- [ ] Ao esgotar o saldo, oferecer recarga, uso de chave própria ou espera pela renovação, quando aplicável. Não cobrar excedentes nem trocar a fonte de pagamento automaticamente. Manter o acesso às traduções concluídas após o cancelamento.
- [ ] Separar a integração com provedores da lógica narrativa e medir o custo por página concluída, incluindo auditorias e novas tentativas, sem registrar credenciais.

**Teste de aceitação** — Iniciar sem chave, adiar a escolha e reabrir o tutorial. Traduzir com saldo integrado, esgotá-lo no meio de uma obra e retomar com BYOK. Reabrir o app e conferir a preferência, o contexto, as edições e a ausência de débito duplicado.

### BYOK · Qualidade mínima por função

**Diretriz aprovada em 27/12/2026 · implementação futura, sem versão definida.**

Quem já dispõe de acesso à API de um provedor poderá usar a própria chave sem consumir créditos de processamento do BabelInk pela mesma operação. Explicar separadamente a licença do aplicativo, o acesso à API e os custos do provedor. Uma assinatura de chat pode não incluir uso da API.

Aplicar o mesmo padrão editorial mínimo à chave própria, aos créditos avulsos e à assinatura. Preservar o Narrative Engine™, o perfil da obra, a memória narrativa, o glossário e as decisões do leitor em qualquer troca de modalidade.

| Classificação | Uso previsto |
| --- | --- |
| Recomendado | Aprovado para todas as funções avaliadas e indicado como padrão. |
| Compatível | Liberado apenas nas funções aprovadas, como tradução convencional ou revisão editorial. |
| Experimental | Restrito ao desenvolvimento e aos testes de homologação. |
| Incompatível | Bloqueado. Explicar o motivo e oferecer alternativas aprovadas. |

**Quando implementar** — Iniciar a homologação quando houver uma amostra representativa de obras, critérios mensuráveis por função e dados de custo e desempenho. Ativar as restrições comerciais após validar a classificação e o fluxo de recuperação.

- [ ] Comparar modelos econômicos e avançados nas mesmas páginas, com o mesmo perfil e contexto. Avaliar fidelidade, naturalidade em PT-BR, voz, época, subtexto e continuidade. Medir erros graves, estabilidade, tempo e custo por página concluída, incluindo novas tentativas.
- [ ] Definir os limites de aceitação antes de classificar cada modelo. Testar respostas estruturadas, associação correta entre regiões e textos e interpretação visual nas funções que exigem imagens. Registrar provedor, versão do modelo, função e data. Reavaliar quando houver mudanças relevantes.
- [ ] Recomendar automaticamente a opção homologada mais econômica que atenda à tarefa. Permitir ao usuário avançado escolher entre as opções aprovadas. Manter modelos ainda não avaliados em teste até a homologação.
- [ ] Verificar acesso, disponibilidade e cota quando o provedor oferecer esses dados. Distinguir indisponibilidade temporária de falha de qualidade. Exibir a estimativa de custo e indicar quando faltarem dados. Pedir confirmação antes de mudar o modelo ou a fonte de pagamento.
- [ ] Ao bloquear uma operação, preservar o progresso e oferecer retomada com opção compatível. Manter a integração independente do fornecedor para incorporar outras APIs.

**Teste de aceitação** — Usar uma chave própria com modelo aprovado apenas para tradução. Confirmar que o app permite traduzir, impede a revisão avançada antes de enviar dados e explica as alternativas. Simular cota esgotada, retomar com um modelo aprovado e verificar que a obra mantém o contexto, as edições e o glossário, sem débito de créditos integrados pelo uso da chave própria.

## Anexo · Histórico técnico e testes de regressão

Os registros abaixo refletem as prioridades de cada versão à época. A tabela de decisões no início orienta o próximo ciclo.

### Validação da 0.9.94

Comparar o modo econômico com a execução já registrada na v93. Conferir se o TXT mostra cada alerta uma vez e se as projeções persistem ao reabrir a obra. Avaliar qualidade e consumo antes de mudar qualquer padrão.

### Validação da 0.9.93

Conferir alertas e decisões no iPhone e no TXT. Comparar sentido, tempo, tokens e qualidade em um bloco conhecido. Avaliar falsos positivos em outras obras.

### Validação da 0.9.92

Conferir localmente as páginas 40 a 42 e 58. Comparar as sugestões com o original e verificar o histórico por obra antes de ampliar os testes pagos.

### Validação da 0.9.91

Conferir a sequência no iPhone com as páginas 40 a 42, balões conjugados da página 58, restauração do JSON e leitura oriental. Avaliar a necessidade de correção manual e reconhecimento de quadros em páginas irregulares.

### Validação da 0.9.90

Validar o TXT e comparar os níveis de raciocínio com o mesmo perfil. Conferir no Safari as prioridades, os alertas e a retomada ao navegar nas páginas 40 a 42. Medir latência, custo e qualidade em blocos de uma a três páginas. Avaliar a cobertura da seleção local, o encaixe das sugestões e a recuperação de falhas no iPhone. A revisão integral da obra, a memória persistente de personagens e a continuidade entre volumes seguem como frentes de trabalho.

### Auditoria técnica do BabelInk Narrative Engine™ · 0.9.87

A lógica editorial do BabelInk seleciona contexto, orienta o modelo, valida as respostas e controla a aplicação de mudanças. O Gemini gera traduções e sugestões. A identidade visual do produto e a identificação do serviço usado em cada consulta cumprem funções distintas.

| Requisito | Evidência em app.js | Limite atual |
|---|---|---|
| Contexto entre falas e páginas | narrativeContext reúne até 60 pares traduzidos das quatro páginas anteriores. pageText82 inclui as regiões ativas da página na revisão e complementa traduções parciais. | A janela é curta. coveragePage usa imagem e OCR com perfil próprio e ainda precisa compartilhar o mesmo contexto. |
| Memória persistente | fingerprint, serializeProgress e saveBatch guardam OCR, tradução, perfil editorial aceito, estados e histórico por arquivo. | Falta uma memória estruturada de acontecimentos e decisões editoriais. |
| Identidade verbal | profileInstruction combina três estilos de tradução com o perfil editorial por álbum. A orientação pede coerência no tratamento. | Faltam identificação de falantes e regras por personagem e interlocutor. |
| Glossário | Pares anteriores servem de exemplo ao modelo. | Faltam termos aprovados, variantes e verificação de divergências. |
| Capítulos e volumes | A consulta usa o cache do álbum aberto. | Falta associar arquivos à mesma obra e carregar decisões de outros volumes. |
| Auditoria linguística | reviewGo seleciona alertas técnicos. setupReview82 e synthesis87 permitem retraduzir sem ver a tradução atual e comparar as versões em uma segunda consulta, mesmo sem alertas. | Faltam análise retrospectiva da obra inteira e histórico das sugestões recusadas. |

#### Avaliação editorial proposta

Na v87, a síntese é classificada por comparação textual local. Testar a qualidade em outras cenas e verificar mudanças meramente estilísticas. A identificação de interlocutores continua baseada em pistas textuais e geométricas, sem cadastro persistente de personagens.

A v85 identificou uma divergência na região 5 da página 40. A v86 ajusta as orientações e mostra diferenças locais. Verificar a qualidade com o mesmo perfil e modelo em outras páginas e gêneros. A revisão ainda usa até quatro páginas anteriores. A análise retrospectiva da obra inteira e a memória entre volumes continuam pendentes.

No teste da 0.9.84, a página 40 teve oito regiões mantidas. Nas regiões 1 e 6 a justificativa elogiou a tradução independente. Sem a resposta bruta, a origem da divergência permanece incerta. A 0.9.85 pede ação, texto escolhido e trecho de apoio. Comparar os três e examinar as justificativas antes de avaliar uma eventual revisão em lote. Registrar falsos alertas e inconsistências que passaram despercebidas.

Na 0.9.82, o teste no iPhone confirmou a abertura com a assinatura do motor, o exportador atualizado e o progresso de 61/61 páginas e 60/60 auditorias. Na página 40, o modelo sugeriu ajustes nas regiões 5 e 7 e deixou a 6 sem sugestão. Na 0.9.83, conferir se a revisão resolve construções literais, preserva as metáforas e considera o sentido histórico de “voiture”. Verificar a página selecionada ao sair do leitor.

Na 0.9.83, a página 40 recebeu sete propostas. Os travessões nas caixas e o vocabulário histórico mostraram a necessidade de separar narração e diálogo. A 0.9.84 introduz o perfil editorial por amostra e pistas geométricas. A classificação é probabilística e não identifica o falante. A revisão do volume completo, a memória compartilhada entre volumes e o glossário aprovado continuam em planejamento.

Comparar a tradução atual com a revisada usando o mesmo modelo e perfil. Incluir um diálogo entre páginas, uma fala longa, mudanças de interlocutor e uma expressão idiomática. Classificar cada alteração como melhora, equivalente ou piora. Registrar separadamente erros de OCR, perdas de sentido, literalidade, tratamento, época e encaixe. Preservar as escolhas manuais. Priorizar o glossário e a memória de personagens conforme os problemas observados.

### Atualizações no iPhone

- No iPhone, a 0.9.79 abriu pelo ícone e confirmou a versão pelo botão de atualização. O álbum reaberto mostrou 61/61 páginas concluídas ou preservadas, 60/60 auditadas e a separação da página 40 intacta.
- O Comic Books exibiu 61 páginas e foram examinadas as páginas 40, 41, 50 e 58. Com a tela 0.9.80, o compartilhamento ainda mostrou o sufixo antigo [PT-BR]. Na 0.9.81, o teste no iPhone confirmou título e série corretos, idioma português do Brasil, arquivo (PTBR).cbz, separação na página 40 e melhor legibilidade na 58. A leitura integral apontou qualidade linguística irregular. Repetir a abertura offline.
- Na próxima publicação, testar o aviso de nova versão com álbum aberto e o cancelamento antes de recarregar.

### Validação visual no iPhone

- Abrir pelo ícone e pelo Safari, repetir com **Rever abertura** e testar com conexão lenta. Conferir logo ou nome legível, sem caixa de imagem quebrada nem salto no layout.
- Conferir o rodapé, o botão **Pular**, a área de toque de **Localizar cópias neste ambiente** e o retorno à tela inicial.

### Teste anterior · Validar a transferência no iPhone

O teste anterior encontrou dois estados do mesmo álbum. O navegador tinha 469 registros e 60 auditorias. O app instalado tinha 428 registros e 3 auditorias. Após a transferência manual, o app mostrou 60 de 60 páginas elegíveis auditadas e os dois balões da página 40 preenchidos. O caso orienta os testes da nova interface.

- Conferir os rótulos ao abrir pelo ícone e pelo link. Verificar que a busca de cópias mantém o ambiente de origem e que voltar preserva o álbum.
- Usar um álbum de teste para comparar nos dois sentidos. Cancelar antes de gravar, verificar o bloqueio de perda de auditorias e reabrir depois de uma confirmação válida.
- Verificar se as mensagens distinguem falta de espaço para uma cópia adicional de falha no salvamento principal.
- Avaliar comparação detalhada por região e sincronização opcional com resolução de conflitos. Preservar o uso local sem conta.

### Cenários de regressão da 0.9.75 em cópia de teste

Usar o mesmo CBZ de teste, com as cinco propostas de separação ainda pendentes. Registrar a versão, os contadores antes e depois e o diagnóstico TXT quando uma decisão divergir do esperado.

| Caso | Critério de aprovação |
|---|---|
| Reabertura do projeto | Manter 61 páginas concluídas ou preservadas, 60 auditadas e as correções das páginas 25, 54 e 55. |
| Página 40, região 5 | Exibir duas falas em ordem, manter a ligação entre os balões, preservar as bordas e exigir confirmação. |
| Página 41, regiões 2 e 7 | Manter cada narração em uma única caixa. Conferir a hifenização, a leitura de SON e o nome Bento XIV. |
| Página 50, regiões 3 e 8 | Corrigir TROUVAI, MOUCHOIR e UN sem alterar a tradução nem a posição das caixas. |
| Persistência | Salvar uma decisão, comparar o snapshot anterior, reabrir o CBZ, restaurar e desfazer a restauração. Verificar as auditorias em cada etapa. |
| Armazenamento | Reproduzir o aviso de proteção local, identificar o motivo e verificar quais cópias podem ser recuperadas. |

**Meta deste lote.** Após confirmar as quatro narrações, esperar apenas a página 40 pendente, caso a divisão ainda não tenha sido aprovada. Repetir em outras obras antes de generalizar o resultado.
