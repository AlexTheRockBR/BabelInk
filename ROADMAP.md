# BabelInk · Caminho até a versão 1.0

Base de referência: [0.9.75](CHANGELOG.md). As prioridades são revisáveis. A inteligência contextual da obra é requisito de lançamento da 1.0. As etapas abaixo não têm datas ou números de versão definidos.

## Prioridade imediata · Validar a 0.9.75 no iPhone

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
