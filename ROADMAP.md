# BabelInk · Caminho até a versão 1.0

A base atual é a [0.9.94](CHANGELOG.md). As prioridades são revisáveis. A inteligência contextual da obra é requisito de lançamento da 1.0.

## Validação da 0.9.94

Comparar o modo econômico com a execução já registrada na v93. Conferir se o TXT mostra cada alerta uma vez e se as projeções persistem ao reabrir a obra. Avaliar qualidade e consumo antes de mudar qualquer padrão.

## Validação da 0.9.93

Conferir alertas e decisões no iPhone e no TXT. Comparar sentido, tempo, tokens e qualidade em um bloco conhecido. Avaliar falsos positivos em outras obras.

## Marco proposto para 0.10.0

Salvar nomes, personagens e formas de tratamento confirmados por obra. Ao reabrir o projeto, reutilizar essas decisões em traduções e revisões além das quatro páginas de contexto. Permitir corrigir a memória e verificar que ela não se mistura entre obras.

## Validação da 0.9.92

Conferir localmente as páginas 40 a 42 e 58. Comparar as sugestões com o original e verificar o histórico por obra antes de ampliar os testes pagos.

## Validação da 0.9.91

Conferir a sequência no iPhone com as páginas 40 a 42, balões conjugados da página 58, restauração do JSON e leitura oriental. Avaliar a necessidade de correção manual e reconhecimento de quadros em páginas irregulares.

## Validação da 0.9.90

Validar o TXT e comparar os níveis de raciocínio com o mesmo perfil. Conferir no Safari as prioridades, os alertas e a retomada ao navegar nas páginas 40 a 42. Medir latência, custo e qualidade em blocos de uma a três páginas. Avaliar a cobertura da seleção local, o encaixe das sugestões e a recuperação de falhas no iPhone. A revisão integral da obra, a memória persistente de personagens e a continuidade entre volumes seguem como frentes de trabalho.

## Auditoria técnica do BabelInk Narrative Engine™ · 0.9.87

A lógica editorial do BabelInk seleciona contexto, orienta o modelo, valida as respostas e controla a aplicação de mudanças. O Gemini gera traduções e sugestões. A identidade visual do produto e a identificação do serviço usado em cada consulta cumprem funções distintas.

| Requisito | Evidência em app.js | Limite atual |
|---|---|---|
| Contexto entre falas e páginas | narrativeContext reúne até 60 pares traduzidos das quatro páginas anteriores. pageText82 inclui as regiões ativas da página na revisão e complementa traduções parciais. | A janela é curta. coveragePage usa imagem e OCR com perfil próprio e ainda precisa compartilhar o mesmo contexto. |
| Memória persistente | fingerprint, serializeProgress e saveBatch guardam OCR, tradução, perfil editorial aceito, estados e histórico por arquivo. | Falta uma memória estruturada de acontecimentos e decisões editoriais. |
| Identidade verbal | profileInstruction combina três estilos de tradução com o perfil editorial por álbum. A orientação pede coerência no tratamento. | Faltam identificação de falantes e regras por personagem e interlocutor. |
| Glossário | Pares anteriores servem de exemplo ao modelo. | Faltam termos aprovados, variantes e verificação de divergências. |
| Capítulos e volumes | A consulta usa o cache do álbum aberto. | Falta associar arquivos à mesma obra e carregar decisões de outros volumes. |
| Auditoria linguística | reviewGo seleciona alertas técnicos. setupReview82 e synthesis87 permitem retraduzir sem ver a tradução atual e comparar as versões em uma segunda consulta, mesmo sem alertas. | Faltam análise retrospectiva da obra inteira e histórico das sugestões recusadas. |

### Avaliação editorial proposta

Na v87, a síntese é classificada por comparação textual local. Testar a qualidade em outras cenas e verificar mudanças meramente estilísticas. A identificação de interlocutores continua baseada em pistas textuais e geométricas, sem cadastro persistente de personagens.

A v85 identificou uma divergência na região 5 da página 40. A v86 ajusta as orientações e mostra diferenças locais. Verificar a qualidade com o mesmo perfil e modelo em outras páginas e gêneros. A revisão ainda usa até quatro páginas anteriores. A análise retrospectiva da obra inteira e a memória entre volumes continuam pendentes.

No teste da 0.9.84, a página 40 teve oito regiões mantidas. Nas regiões 1 e 6 a justificativa elogiou a tradução independente. Sem a resposta bruta, a origem da divergência permanece incerta. A 0.9.85 pede ação, texto escolhido e trecho de apoio. Comparar os três e examinar as justificativas antes de avaliar uma eventual revisão em lote. Registrar falsos alertas e inconsistências que passaram despercebidas.

Na 0.9.82, o teste no iPhone confirmou a abertura com a assinatura do motor, o exportador atualizado e o progresso de 61/61 páginas e 60/60 auditorias. Na página 40, o modelo sugeriu ajustes nas regiões 5 e 7 e deixou a 6 sem sugestão. Na 0.9.83, conferir se a revisão resolve construções literais, preserva as metáforas e considera o sentido histórico de “voiture”. Verificar a página selecionada ao sair do leitor.

Na 0.9.83, a página 40 recebeu sete propostas. Os travessões nas caixas e o vocabulário histórico mostraram a necessidade de separar narração e diálogo. A 0.9.84 introduz o perfil editorial por amostra e pistas geométricas. A classificação é probabilística e não identifica o falante. A revisão do volume completo, a memória compartilhada entre volumes e o glossário aprovado continuam em planejamento.

Comparar a tradução atual com a revisada usando o mesmo modelo e perfil. Incluir um diálogo entre páginas, uma fala longa, mudanças de interlocutor e uma expressão idiomática. Classificar cada alteração como melhora, equivalente ou piora. Registrar separadamente erros de OCR, perdas de sentido, literalidade, tratamento, época e encaixe. Preservar as escolhas manuais. Priorizar o glossário e a memória de personagens conforme os problemas observados.

## Atualizações no iPhone

- No iPhone, a 0.9.79 abriu pelo ícone e confirmou a versão pelo botão de atualização. O álbum reaberto mostrou 61/61 páginas concluídas ou preservadas, 60/60 auditadas e a separação da página 40 intacta.
- O Comic Books exibiu 61 páginas e foram examinadas as páginas 40, 41, 50 e 58. Com a tela 0.9.80, o compartilhamento ainda mostrou o sufixo antigo [PT-BR]. Na 0.9.81, o teste no iPhone confirmou título e série corretos, idioma português do Brasil, arquivo (PTBR).cbz, separação na página 40 e melhor legibilidade na 58. A leitura integral apontou qualidade linguística irregular. Repetir a abertura offline.
- Na próxima publicação, testar o aviso de nova versão com álbum aberto e o cancelamento antes de recarregar.

## Validação visual no iPhone

- Abrir pelo ícone e pelo Safari, repetir com **Rever abertura** e testar com conexão lenta. Conferir logo ou nome legível, sem caixa de imagem quebrada nem salto no layout.
- Conferir o rodapé, o botão **Pular**, a área de toque de **Localizar cópias neste ambiente** e o retorno à tela inicial.

## Prioridade imediata · Validar a transferência no iPhone

O teste anterior encontrou dois estados do mesmo álbum. O navegador tinha 469 registros e 60 auditorias. O app instalado tinha 428 registros e 3 auditorias. Após a transferência manual, o app mostrou 60 de 60 páginas elegíveis auditadas e os dois balões da página 40 preenchidos. O caso orienta os testes da nova interface.

- Conferir os rótulos ao abrir pelo ícone e pelo link. Verificar que a busca de cópias mantém o ambiente de origem e que voltar preserva o álbum.
- Usar um álbum de teste para comparar nos dois sentidos. Cancelar antes de gravar, verificar o bloqueio de perda de auditorias e reabrir depois de uma confirmação válida.
- Verificar se as mensagens distinguem falta de espaço para uma cópia adicional de falha no salvamento principal.
- Avaliar comparação detalhada por região e sincronização opcional com resolução de conflitos. Preservar o uso local sem conta.

## Cenários de regressão da 0.9.75 em cópia de teste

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

- [ ] Documentar evidências e limitações dos seis requisitos narrativos em mais de uma obra.
- [ ] Validar importação, leitura, revisão, recuperação e exportação nos dispositivos suportados.
- [ ] Verificar que a revisão local funciona sem chamadas à IA e que backups e relatórios não expõem credenciais.
- [ ] Registrar no [histórico de alterações](CHANGELOG.md) o que foi entregue e manter aqui as pendências de validação.

## Tutorial inicial e modelo híbrido de tradução

Diretriz aprovada em 25/12/2026, sem versão de entrega definida. Preços e franquias dependem da medição dos custos reais.

- [ ] Preservar a animação de abertura. Na primeira execução, apresentar um tutorial opcional que o leitor possa rever depois. Demonstrar o fluxo de leitura e tradução e o papel do BabelInk Narrative Engine™ antes de apresentar planos.
- [ ] Oferecer tradução integrada sem chave, com teste gratuito, assinatura ou créditos avulsos, e a alternativa de usar chave própria (BYOK). Permitir decidir mais tarde e continuar usando o leitor.
- [ ] Lembrar a escolha e permitir alterá-la nas configurações. Manter o mesmo motor editorial, progresso, glossários e memória narrativa nas duas modalidades. Permitir que assinantes mantenham a chave própria configurada.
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
