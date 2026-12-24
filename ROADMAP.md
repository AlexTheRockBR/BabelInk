# BabelInk · Caminho até a versão 1.0

Base de referência: [0.9.79](CHANGELOG.md). As prioridades são revisáveis. A inteligência contextual da obra é requisito de lançamento da 1.0. As etapas abaixo não têm datas ou números de versão definidos.

## Atualizações no iPhone

- Testar a passagem do ícone com 0.9.77 para 0.9.79 no mesmo endereço. Verificar a publicação, o rodapé, o retorno offline e o progresso ao reabrir o mesmo CBZ.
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
