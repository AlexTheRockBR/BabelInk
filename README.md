# ShinarInk 0.10.8 — Biblioteca pessoal

Same Art. New Language.

A identidade ShinarInk usa a assinatura B2.2, o selo Narrative Engine 02.2 e a abertura integrada. Para manter o acervo, atualize na instalação atual. O endereço, os bancos locais e o formato dos backups do BabelInk permanecem iguais.

[Histórico](CHANGELOG.md) · [Evolução do Narrative Engine](ROADMAP.md)

## Atualizações pelo GitHub

As atualizações são enviadas diretamente para [main](https://github.com/AlexTheRockBR/BabelInk/commits/main/). O [GitHub Pages](https://github.com/AlexTheRockBR/BabelInk/actions) publica a raiz do repositório. O upload manual dos arquivos é dispensável.

Após a publicação, salve o trabalho, feche o álbum e toque em **Verificar atualizações** no [BabelInk](https://alextherockbr.github.io/BabelInk/). Confira a versão do app e do exportador. Preserve os dados do site.

Para preparar uma nova versão, use Node 20 ou superior e execute `node .github/release.mjs --prepare X.Y.Z` na raiz, substituindo X.Y.Z pelo número da versão. O comando atualiza as referências de versão e os hashes de integridade. Execute `node .github/release.mjs` para conferir os arquivos sem modificá-los. A verificação é local e o envio pelo GitHub é uma etapa separada. As instruções de upload nas notas históricas se referem ao processo anterior.

## Biblioteca · 0.10.7

Abra **Armazenamento e recuperação**. O total soma os tamanhos dos arquivos de quadrinhos presentes, sem capas, cache ou progresso. A estimativa do navegador inclui outros dados do site e pode variar. Ordene por **Maior arquivo** e use **Detalhes → Liberar espaço**. A obra aberta continua disponível em memória até ser fechada.

Em **Sem arquivo**, use **Reimportar** com o mesmo original. A identificação compara tamanho e amostras do início e do fim, sem validar o conteúdo integral. A recuperação não aciona IA nem substitui o progresso. Para fichas removidas em versões anteriores ou após limpeza do navegador, use **Importar quadrinho** e, se necessário, **Backup → Comparar backup JSON sem gravar**. Mantenha uma cópia externa do original, da capa personalizada e do JSON.

## Colar e editar

Abra Biblioteca → Capa. Copie a imagem e toque em **Colar imagem**. Se necessário, mantenha o dedo no campo e escolha Colar. Também é possível colar pelo teclado. Links diretos HTTPS pedem confirmação e dependem das permissões da origem. Se o Google copiar apenas o endereço da página, abra a imagem e copie a própria imagem.

**Editar capa** abre a proposta ou, na ausência dela, a capa atual em resolução completa. Arraste os cantos e o centro. O zoom automático ajuda no ajuste fino. Reiniciar recupera o enquadramento inteiro. Cancelar mantém a proposta anterior. **Usar recorte** gera uma prévia PNG sem ampliar os pixels. Confirme em **Aplicar à estante**. Limites do recorte de 32 px por lado, 15 megapixels e 24 MB. Restaurar original volta à primeira página do álbum. A personalizada anterior é substituída ao aplicar.

## Gerenciamento de capas

Em Biblioteca, toque em **Capa**. A estante sinaliza imagens com lado menor abaixo de 300 px ou maior abaixo de 450 px. O aviso considera dimensões, sem avaliar nitidez. Compare a primeira página com a proposta antes de aplicar. A comparação mostra miniaturas e as dimensões reais.

Use **Fotos ou arquivos**, uma página original ou pesquise por título, autor ou ISBN na Open Library. A busca externa recebe a consulta e os identificadores das capas solicitadas. Verifique edição, idioma e permissão de uso. A disponibilidade de imagens maiores depende da fonte e das permissões de acesso do navegador. Google Imagens abre em outra aba para seleção manual. Não há chamada ao Gemini.

Prefira JPEG ou PNG até 24 MB. A capa personalizada fica neste ambiente e pode ser restaurada para a original. Liberar espaço remove a cópia local do álbum e sua capa personalizada. Guarde a imagem separadamente do backup JSON. A leitura mantém a primeira página original. Ao exportar, a substituição da página 1 é opcional e começa desmarcada.

## Estante visual

A estrela salva favoritos locais. Busque com ou sem acentos, filtre por marcador ou tradução e ordene por título, acesso ou importação. Para obras antigas, a ordem de importação usa o último acesso conhecido até a migração. A barra acompanha a página marcada. Chegar à última página não comprova a leitura integral.

O contador de tradução inclui páginas preservadas e sem texto confirmado. O traço indica progresso desconhecido até abrir a obra. Detalhes mostra dimensões da primeira imagem, tamanho do arquivo, data de acesso e a opção de liberar espaço. A miniatura é reduzida localmente. Para obras anteriores, abra o álbum se a capa não aparecer, especialmente em CBR. A pesquisa externa só começa por solicitação.

## Minha biblioteca

Abra cada arquivo anterior uma vez no mesmo ambiente. A biblioteca guarda o CBZ ou CBR no IndexedDB e consulta o progresso pelo identificador já usado pelo app. A lista mostra primeiro os últimos acessos. Use Biblioteca no cabeçalho para trocar de álbum. A troca descarta propostas não aplicadas. A retomada não ativa análise automática nem consulta o Gemini.

Fechar retorna à lista e cancela a retomada até a próxima abertura. Desmarque a opção na biblioteca ou em Ajustes para iniciar sempre na lista. Liberar espaço remove apenas a cópia do arquivo e sua linha na lista. Reimporte o original para recuperar o progresso disponível.

Mantenha o arquivo original e o JSON separados. A cópia local ocupa espaço e pode ser perdida se os dados do site forem removidos. O JSON não contém o quadrinho. O Safari e o app instalado podem ter bibliotecas separadas. A abertura pode precisar de conexão para carregar o descompactador. CBR permanece experimental.

## Ferramentas da obra

Ao abrir a obra, o editor procura o marcador de leitura deste ambiente. Use a barra de páginas ou Anterior e Próxima para escolher uma página. O leitor em tela cheia acompanha a página ativa. A posição de leitura e a página de trabalho passam a compartilhar o mesmo marcador durante a navegação manual. Os lotes mantêm seu próprio intervalo.

| Atalho | Funções |
|---|---|
| Traduzir | Traduzir pendências da página, acessar OCR e iniciar ou retomar lotes. |
| Revisar | Rever a página ou o bloco, conferir ordem, memória e consumo, auditar e revisar em lote. |
| Editar | Trabalhar junto à imagem com regiões, máscaras, OCR, lettering e propostas de cobertura. |
| Memória | Gerir as referências desta obra. O contador mostra entradas cadastradas. |
| Perfil | Editar o perfil editorial ou solicitar análise pelo Gemini. |
| Pendências | Ver páginas a conferir e filtrar o estado da obra. O contador indica páginas. |
| Exportar | Gerar e compartilhar o CBZ. |
| Backup | Recuperar, comparar e transferir o progresso. |
| Ajustes | Configurar chave, modelos, câmbio e tarifas. |

Fechar um painel mantém o álbum aberto. Para parar uma tarefa use o comando de cancelamento da ferramenta. O botão Fechar ao lado do título da obra encerra o álbum. Guarde o JSON e exporte as propostas em TXT antes de atualizar.

### Verificação rápida sem API

Retome um álbum com marcador na página 40. Confira a página na imagem e nos painéis. Em Revisar, selecione Atual e duas seguintes e confira as páginas elegíveis. Abra Tarifas e ajustes, volte e verifique o intervalo. Avance no leitor e toque em Revisar. Confira a nova página no título. No editor toque em Fechar editor para recolher as ferramentas. Teste o modo claro e o escuro.

## Auditoria de grafias na 0.10.1

Antes de atualizar, exporte a revisão pendente em TXT e o progresso em JSON. Recarregar o app encerra as propostas em aberto. O TXT serve para consulta. O JSON guarda as escolhas confirmadas.

O dourado identifica alertas de memória e o azul identifica alertas linguísticos. Ambos trazem rótulos em texto. A conferência local avalia a tradução salva. O cartão avalia separadamente a síntese e a edição proposta. “Resolvido” no cartão indica que a proposta atende ao alerta. Para mudar a página, use **Aplicar alteração**.

Com Tivoli → Tívoli cadastrado, a proposta “em Tívoli” atende à preferência. Se outro nome desaparecer do trecho, a conferência de nomes continua ativa. Para testar sem API, abra uma região com o termo, compare a prévia antes e depois de editar o texto e restaure a grafia inicial se desejar. Alterações no editor da região afetam o texto da obra.

## Memória narrativa por obra

Antes de atualizar, exporte o JSON da obra. Mantenha a mesma origem e o mesmo navegador. Uma versão antiga do app pode descartar a memória ao salvar o projeto.

1. Abra **Memória** e escolha Personagem, Glossário, Tratamento entre personagens ou Tradução aprovada. Preencha os campos e toque em **Confirmar e guardar**. Aguarde a mensagem de gravação.
2. Para registrar uma região, use **Guardar na memória** no editor ou em um cartão resolvido ou preservado. Confira a página e a região antes de confirmar. O cadastro manual usa a página atual. Uma proposta da IA só entra na memória após sua confirmação.
3. Pesquise uma entrada e abra seu resumo para editar ou excluir. A alteração vale para consultas futuras. Nenhuma página é reescrita em lote.
4. Em **Memória na revisão**, veja o que vai nas duas etapas. Desativar o envio mantém os avisos locais. O perfil editorial, os textos e o contexto normal da consulta continuam ativos. O JSON inclui a memória e a preferência de envio. Restaurar um JSON anterior deixa a memória vazia.

### Teste local sem API

Cadastre Tivoli → Tívoli no glossário da página 40. Exporte o JSON, feche e reabra a obra. Na página 42 já reconhecida, confira a referência e o aviso se a grafia salva divergir. Abra outro álbum e confira o isolamento. Compare o backup antes de restaurar. Na obra de teste, restaure, confirme a recuperação e repita a consulta.

### Limites desta prévia

Até 1.000 escolhas por obra. Uma tradução aprovada exige o mesmo original após normalização de espaços e Unicode. Para nomes e termos, a busca respeita acentos e ignora maiúsculas. Cadastre variantes separadas por vírgulas. Tratamentos exigem menções aos dois nomes ou variantes no bloco. A identificação de quem fala ainda depende do contexto.

Cada consulta recebe até 12 referências relevantes que caibam em 1.200 caracteres de JSON, além da orientação fixa. Decisões têm prioridade, seguidas de tratamentos, personagens e termos. Uma referência longa pode ficar só na memória local. A estimativa de tokens adicionais é aproximada. O histórico usa o consumo total informado pelo provedor. O cadastro e a consulta local dispensam chamadas externas.

As escolhas orientam o modelo e ajudam a identificar divergências. A proteção de traduções aprovadas cobre a revisão automática de texto e pede confirmação em alterações editoriais e no novo OCR da página. Mantenha backups antes de operações em lote. A memória ainda não abrange outros volumes.

## Acompanhar alertas da revisão

Abra **Conferência local** para ver os indícios na tradução salva. A revisão usa as mesmas duas etapas, com orientações sobre tempos verbais, metáforas, tratamento e mudanças de sentido. Os avisos locais acompanham a síntese como hipóteses. O número de tokens pode variar.

Após a revisão, use **Exibir → Alertas em aberto**. O filtro conta regiões, o resumo conta alertas. Cada aviso compara o texto inicial com a síntese e com o campo editado ou a decisão final. Se o campo estiver vazio, vale a proposta. Manter o texto inicial recupera a avaliação daquele texto. Uma decisão sobre o texto pode deixar um alerta em aberto.

- **Resolvido** indica que uma regra encontrou sinal de correção ou que você confirmou a resolução. Use **Pedir conferência manual** para questionar uma resolução automática.
- **Persistente** indica que o indício original continua presente.
- **Inconclusivo** pede leitura humana, inclusive quando surge um indício novo na síntese ou faltam evidências de correção.
- **Descartado** registra que você considerou o alerta improcedente. Você pode reabri-lo em **Todas**.

Confirmar ou descartar um alerta vale para aquele texto e não aplica uma tradução. Use **Aplicar alteração** para mudar a obra. Antes de fechar, recarregar, alterar o contexto ou revisar o bloco novamente, use **Exportar revisão em TXT**. A trilha da revisão fica na sessão e no TXT. O backup JSON conserva o progresso da obra, sem os cartões da revisão.

## Conferir antes de gastar

Abra a revisão e expanda **Conferência local**. Os avisos apontam possíveis misturas de tratamento, mudanças de nomes em propostas e alguns casos de perda ou acréscimo de sentido. As regras têm cobertura parcial, sobretudo para francês e português. Confira o original antes de decidir. Abrir o painel não chama a API nem aplica alterações.

Em **Consumo desta obra**, confira as 200 chamadas de geração mais recentes desta obra neste navegador a partir da versão 0.9.92. Cada tentativa fica registrada mesmo sem contagem disponível. Os totais podem estar incompletos. O histórico fica fora do JSON, sem a chave e sem os textos. Apagar os dados do site remove o histórico.

## Conferir a sequência sem chamar a API

Abra o projeto salvo e, na revisão editorial, expanda **Conferir ordem de leitura**. A prévia inclui o contexto do bloco, mesmo com revisão seletiva. Cada página começa em 1. Para Casanova, verifique na página 42 se a chegada à casa aparece depois da viagem e antes da conversa com Angelica. Não é necessário refazer o OCR nem iniciar a revisão.

A direção em **Ordem de leitura da obra** é aplicada às faixas horizontais e salva com o progresso. A primeira opção é a ocidental. Inverter a direção não troca o conteúdo nem os identificadores. Em páginas irregulares, a ordem geométrica pode divergir da intenção do autor.

Uma divisão nova de R4 gera R4.1 e R4.2. A região anterior fica arquivada no progresso, fora da renderização e das chamadas à IA. R4.2.1 é uma filha de R4.2. Uma inclusão independente depois de R5 pode receber R5a. Antes da primeira região, a referência é R0a. O identificador registra a origem e a ordem é calculada pelas posições. As filhas ficam agrupadas no lugar da mãe.

Projetos anteriores mantêm suas referências locais. O aplicativo não deduz parentescos de divisões antigas sem histórico. Uma nova análise OCR integral substitui as regiões da página. Faça backup em JSON antes de reanalisar. A versão não adiciona um comando para desfazer divisões.

## Revisar um bloco

Em **Configurar Gemini**, toque em **Conectar e listar modelos**. O modelo de tradução continua atendendo análise e tradução. A revisão linguística segue o mesmo modelo por padrão. Escolha outro para as duas etapas se desejar. Essa escolha separada vale na sessão atual.

Abra uma página traduzida e selecione até três páginas consecutivas a partir dela. Confira os números na prévia. O bloco usa duas consultas em caso de sucesso na primeira tentativa de cada etapa. O serviço pode cobrar por novas tentativas. Cada tentativa tem limite de 90 segundos. Falhas de rede e erros temporários do servidor admitem até três tentativas por etapa. Tempo esgotado, falta de saldo e cota exigem intervenção.

A revisão completa considera regiões com original e tradução. A seletiva filtra localmente alertas de encaixe, confiança de OCR inferior a 75% sem confirmação, números divergentes, original idêntico à tradução, caracteres de substituição e comprimentos atípicos. Pode deixar passar problemas literários ou selecionar nomes próprios. A seleção limita os IDs revisados. Os textos do bloco continuam servindo de contexto junto às quatro páginas anteriores, limitadas a 60 trechos. Páginas preservadas e regiões ignoradas ficam de fora.

Se a síntese falhar, use **Retomar síntese nesta sessão** sem navegar, alterar o bloco ou sair do aplicativo. O rascunho fica em memória. Reiniciar, cancelar, mudar de página ou iniciar nova revisão descarta o rascunho. Alterações de contexto invalidam a retomada. Após concluir as duas etapas, é possível navegar entre as páginas e voltar às sugestões sem nova consulta. Cada cartão identifica sua página no bloco.

### Revisão por prioridade

O filtro inicial mostra pendências. Use Anterior e Próxima para percorrer as sugestões visíveis. Abra o cartão para comparar as versões. Em Todas, confira também as decisões tomadas. As propostas do bloco podem ser acessadas a partir de qualquer página participante. Uma nova revisão bem-sucedida substitui blocos sobrepostos por inteiro. A troca de perfil ou uma alteração externa nos textos do bloco ou no contexto pode invalidar as sugestões. Os rascunhos dos cartões ficam na memória do álbum aberto, fora do backup.

O BabelInk prioriza alertas, sentido e continuidade como essenciais. Gramática e OCR são importantes. Naturalidade, voz e registro são recomendações. Concisão e mudanças só de pontuação ou caixa são opcionais. Os alertas prevalecem. As verificações locais comparam algarismos, extensão e algumas expressões de totalidade, tempo e negação. A cobertura varia por idioma. Podem ocorrer falsos positivos e omissões. Confira cada proposta, inclusive as sem alerta.

### Síntese, raciocínio e relatório

A síntese volta a receber instruções editoriais detalhadas e solicita o texto final por extenso. Confira registro histórico, relações sociais, quantificadores e expressões idiomáticas. A classificação é uma triagem. As heurísticas são limitadas, especialmente fora do francês. O app verifica alguns resíduos de francês na síntese e sinaliza possíveis confusões de OCR como “5A”. Um aviso técnico isolado entra em Importantes. O original fica intacto. O destaque visual ignora a caixa das letras e preserva acentos. Trechos acima de 1.400 unidades de comparação somadas aparecem sem destaques.

Na revisão com Gemini 3.8 Flash, **Baixo e médio** continua sendo o padrão. O modo **Econômico · baixo e baixo (teste)** solicita raciocínio baixo nas duas etapas. A economia e a qualidade variam. Também é possível usar o padrão do provedor. Outros modelos seguem o padrão do provedor. Mudar a seleção não inicia uma consulta.

Após a revisão, toque em **Exportar revisão em TXT**. O arquivo contém todos os trechos revisados do bloco, inclusive preservados e ocultos pelo filtro, versões, alertas, justificativas, decisões, duração e tokens informados por etapa. A exportação local dispensa nova consulta. O TXT inclui o conteúdo da obra. Confira antes de compartilhar. Em caso de retomada, o medidor e o TXT indicam somente o consumo da retomada. Guarde as métricas anteriores à parte.

### Tempo e consumo

A partir da v94, a projeção usa até cinco blocos recentes da obra na janela das últimas 200 chamadas locais. Cada amostra exige duas etapas concluídas com contagens completas, sem repetição ou retomada. O cálculo divide a soma dos tokens pela soma das regiões revisadas e multiplica pelo número de alvos. Só entram blocos do mesmo modelo, modo e tipo de seleção (todos ou seletiva). O contexto e a extensão dos textos podem causar desvios. Os registros anteriores continuam visíveis, sem compor a média. Limpar o histórico também remove as amostras.

Até haver dados compatíveis, o Flash 3.8 nos modos baixo/médio e econômico usa a referência baixo/médio da v92 de 11.127 tokens de entrada e 8.433 de saída em 24 regiões. Essa referência não mede o desempenho do econômico. A saída já inclui o raciocínio informado. Em **Conferir tarifas e estimativa**, consulte a [tarifa padrão do Flash 3.8](https://aistudio.google.com/docs/pricing#gemini-3.8-flash). O app muda os valores em 1º de janeiro de 2027 UTC. Para exibir reais, informe o câmbio. Duas tarifas manuais em reais por milhão substituem a tabela para o modelo selecionado. Apague as duas para restaurar o automático. Outros modelos precisam de tarifas manuais. Mudanças não recalculam chamadas anteriores. Confira a cobrança no AI Studio, pois cache, impostos e outros ajustes podem alterar o total.

### Teste sugerido

Com o perfil ativo, escolha a página 40 e o bloco até 42. Compare o tempo e o consumo por página com o teste individual. Verifique a separação entre páginas, os pronomes nos balões e o encaixe após aprovar. As medições de velocidade e custo exigem uma execução real.

## Comparar traduções

Abra o álbum original e confirme que o perfil editorial está ativo. No leitor, abra uma página traduzida, toque em **Revisar** e escolha **Revisar em duas etapas**. O fluxo mantém as duas consultas de texto ao Gemini, com possíveis custos e novas tentativas em caso de erro.

O Gemini produz um texto final por região na segunda consulta. O BabelInk compara os textos localmente, normalizando espaços e a composição Unicode. Acentos, pontuação, hífens e maiúsculas contam como diferenças.

- **Manter atual** quando a síntese coincide com a tradução salva, inclusive em empate.
- **Usar independente** quando coincide apenas com a primeira etapa.
- **Reformulação editorial** quando difere das duas. A diferença por si só não garante melhoria.
- **Conferir síntese** quando falta um trecho de apoio válido no texto final. O campo começa vazio. A verificação não avalia a correção semântica da justificativa.

Selecionar uma opção preenche o campo editável. **Aplicar alteração** grava a escolha na região e invalida o CBZ preparado. **Manter atual** fecha o cartão sem editar a tradução. Ao fechar o álbum ou recarregar o aplicativo, as sugestões temporárias são descartadas. As traduções aplicadas seguem o salvamento habitual. Confira o encaixe antes de exportar.

## Teste no iPhone

Use o mesmo modelo e perfil da v87 na página 40. Confira o presente narrativo e a intensidade na região 1, mudanças de sinônimos nas regiões 2 e 8, fluência na 4, continuidade entre os balões 5 e 6 e o veículo de época e duplo sentido na 7. As sugestões variam. A avaliação linguística exige leitura do resultado real.

A versão atual é destacada em relação à síntese. A independente é destacada em relação à atual. Reformulações e textos divergentes são destacados em relação à atual. Em blocos muito longos o destaque pode abranger o bloco inteiro. Os destaques ficam na comparação, fora do CBZ. Edite o campo e veja a opção de restaurar a independente reaparecer. Confira se o perfil ativo mostra a amostra uma vez e se os controles de gravação aparecem ao personalizar.

## GitHub

```text
BabelInk 0.10.6 — Paste and crop covers directly in the library
```

## Histórico das versões anteriores

# BabelInk 0.9.84 — Perfil editorial da obra

[Histórico](CHANGELOG.md) · [Evolução do Narrative Engine](ROADMAP.md)

Salve um backup JSON antes da atualização. Publique os 11 arquivos na raiz do repositório. Com o álbum fechado, toque em **Verificar atualizações** no app instalado e confira se o app e o exportador mostram 0.9.84.

## Como usar

- Para um álbum já aberto, expanda **Perfil editorial da obra** em **Seu progresso**. Selecione **Analisar obra com Gemini** ou crie um perfil manual.
- Para iniciar a análise ao importar, marque a opção antes de escolher o arquivo. Ela vale para uma importação e exige modelo e chave configurados. Um perfil já salvo evita uma nova consulta automática.
- A análise usa uma consulta com até cinco imagens originais reduzidas para até 1280 pixels no lado maior. O Gemini pode cobrar pela consulta. A seleção é distribuída pelo álbum e pode incluir cenas sensíveis ou revelações do enredo. A opção manual dispensa o envio dessas imagens.
- Confira as dez categorias. Corrija campos duvidosos e toque em **Aceitar perfil sugerido** ou **Salvar perfil**. Só o perfil salvo orienta as próximas traduções e revisões. Ele acompanha as consultas ao Gemini e integra o progresso e o backup JSON. Os campos manuais prevalecem ao analisar novamente. Descartar alterações recupera o último perfil aceito.
- Ao restaurar um backup anterior à v84, o perfil poderá estar ausente. Salve um novo backup após aceitar o perfil. O Safari e o app instalado podem ter cópias distintas.

## Teste no iPhone

Abra o mesmo arquivo original de Casanova. Em 61 páginas, a amostra seleciona as páginas 2, 17, 31, 46 e 60. Verifique época, voz e vocabulário. Salve, feche e reabra o álbum para conferir o perfil ativo. Em **Revisar** na página 40, mantenha o modelo e o estilo usados na versão anterior. A revisão em duas etapas envolve duas consultas de texto e possíveis novas tentativas. Confira os travessões nas regiões 2 e 3, a relação entre os diálogos 5 e 6 e o vocabulário de época na região 7. Compare com a arte antes de aceitar alterações. A revisão global e a memória entre volumes ainda estão em planejamento.

## GitHub

```text
BabelInk 0.9.84 — Add per-book editorial profiles and context-aware comic review
```

## Histórico das versões anteriores

# BabelInk 0.9.83 — Revisão editorial em duas etapas

[Histórico](CHANGELOG.md) · [Auditoria do Narrative Engine](ROADMAP.md)

Salve um backup JSON. Publique os 11 arquivos na raiz sem editar os scripts após o cálculo da integridade. Com o álbum fechado, toque em **Verificar atualizações** no app instalado e confira a versão 0.9.83 do app e do exportador.

1. Reabra o CBZ original. Confira o progresso antes de editar. Use o mesmo modelo e perfil da 0.9.82.
2. No leitor, vá à página 40 e toque na tela para mostrar os controles. Toque em **Revisar**. Confira o número da página no painel. **Sair** também sincroniza o editor com a última página aberta.
3. **Revisar em duas etapas** inicia duas consultas de texto ao Gemini, sujeitas a custos e novas tentativas. A primeira recebe originais da página e até 60 trechos das quatro anteriores sem traduções. A segunda compara os textos e recebe também as traduções anteriores. A revisão exige original e tradução na região. Regiões ignoradas e páginas preservadas ficam fora da revisão.
4. Compare as regiões 5, 6 e 7, inclusive as mantidas. Confira o sentido, a naturalidade e a adequação à época. Edite antes de aplicar ou mantenha o texto atual. Em caso de dúvida no OCR, confira a arte. Sugestões são temporárias e desaparecem ao trocar de página.
5. Confira o encaixe de qualquer alteração, reabra o álbum para verificar a persistência e prepare um novo CBZ se necessário. A revisão por página é opcional e independente da auditoria de cobertura.

## GitHub

```text
BabelInk 0.9.83 — Add independent retranslation and editorial review, sync reader and editor
```

## Histórico das versões anteriores

# BabelInk 0.9.82 — Revisão linguística da página

[Histórico](CHANGELOG.md) · [Auditoria do Narrative Engine](ROADMAP.md)

Publique os 11 arquivos na raiz, sem modificar os scripts após o cálculo dos valores de integridade. No app instalado, com o álbum salvo e fechado, verifique as atualizações. Confira a abertura pelo botão **Rever abertura**.

Faça um backup JSON e abra o mesmo álbum original. Selecione o perfil de tradução desejado. Na página 40, abra **Revisar página atual** e **Revisão linguística da página**. Toque em **Revisar texto com Gemini**. A chamada usa o modelo configurado, envia texto e pode consumir a cota da API. O original exibido vem do OCR e pode conter erros. Compare com a arte antes de aceitar. Edite e aplique apenas o que fizer sentido. As sugestões pendentes são temporárias. A troca de página as descarta.

Confira o encaixe de cada mudança na página traduzida antes de exportar um novo CBZ. A revisão não reprocessa automaticamente o álbum. A contagem de cobertura continua medindo a análise de regiões.

## GitHub

```text
BabelInk 0.9.82 — Add opt-in page language review and refine Narrative Engine branding
```

## Histórico das versões anteriores

# BabelInk 0.9.81 — Verificação da versão do exportador

[Histórico](CHANGELOG.md) · [Roadmap](ROADMAP.md)

Publique os 11 arquivos juntos na raiz. Preserve os bytes dos scripts ao publicar. O HTML e o service worker usam os valores de integridade SHA-256 em Base64. Ao alterar app.js ou review-worker.js em versões futuras, recalcule os valores, atualize as referências correspondentes e incremente a versão do cache.

No app instalado, salve o progresso e feche o álbum. Use **Verificar atualizações**. Confira se o rodapé indica **Exportador 0.9.81 carregado**. Abra o mesmo arquivo original, prepare a exportação e confira o nome exibido antes de compartilhar. Compare o nome com o que aparece no iOS e confira a página 58 no leitor. Guarde os backups e mantenha o app instalado.

## GitHub

```text
BabelInk 0.9.81 — Verify app assets and display the CBZ filename before sharing
```

## Histórico das versões anteriores

# BabelInk 0.9.80 — Balões longos e exportação CBZ

[Histórico](CHANGELOG.md) · [Roadmap](ROADMAP.md)

Publique os 11 arquivos na raiz do projeto. Após a publicação, com o álbum salvo e fechado, toque em **Verificar atualizações** no app instalado. Confira a versão 0.9.80 e abra o mesmo CBZ original. Guarde o backup JSON.

Verifique o progresso, a divisão da página 40 e a letra da página 58 com a fonte padrão em 100%. Exporte novamente. Abra a nova cópia (PTBR).cbz no Comic Books e confira o título, o total de páginas e as duas páginas de referência. O leitor pode interpretar os metadados de forma própria.

## GitHub

```text
BabelInk 0.9.80 — Improve long balloon lettering and add ComicInfo to CBZ exports
```

## Histórico das versões anteriores

# BabelInk 0.9.79 — Atualização do app instalado

[Histórico](CHANGELOG.md) · [Roadmap](ROADMAP.md)

Publique os 11 arquivos juntos na raiz do projeto e aguarde a conclusão do GitHub Pages. Abra pelo ícone com acesso à internet. Uma sessão anterior pode permanecer visível enquanto o service worker atualiza em segundo plano. Nesse caso, aguarde a instalação e volte a abrir pelo ícone. Não remova o app nem limpe os dados.

O rodapé da 0.9.79 inclui **Verificar atualizações**. Quando houver versão mais nova, feche o quadrinho após salvar e confirme a abertura da nova versão. A consulta depende da conexão. O botão só aparece depois que a 0.9.79 carregar pela primeira vez.

## GitHub

```text
BabelInk 0.9.79 — Validate the installed app shell and check for updates
```

## Histórico das versões anteriores

# BabelInk 0.9.78 — Abertura e tela inicial

[Histórico](CHANGELOG.md) · [Roadmap](ROADMAP.md)

Publique os 11 arquivos no mesmo endereço, mantendo os nomes e as maiúsculas. Quem já publicou a 0.9.77 pode atualizar apenas index.html, app.js, sw.js, recuperacao.html, README.md, CHANGELOG.md e ROADMAP.md se o PNG original estiver disponível.

Confira a versão no rodapé e use **Rever abertura**. Se o logo demorar, o nome da marca ocupa o mesmo espaço. Abra o CBZ original para retomar o progresso. Não é necessário limpar os dados do site.

## GitHub

```text
BabelInk 0.9.78 — Prevent broken opening logos and stabilize the home screen
```

## Histórico das versões anteriores

# BabelInk 0.9.77 — Transferência de progresso

[Histórico](CHANGELOG.md) · [Roadmap](ROADMAP.md) · [Recuperação](recuperacao.html)

Publique os 11 arquivos juntos na raiz do site. Preserve o endereço de instalação e os dados do site. Confira a versão no rodapé ao reabrir pelo ícone e pelo navegador.

## Levar um projeto para outro ambiente

No iPhone, o app instalado e o Safari podem ter históricos e progressos diferentes. O rótulo indica como o BabelInk foi aberto. Ele não identifica o dispositivo nem o perfil do usuário.

1. Na origem, abra **Recuperação e backup** e escolha **Salvar backup do progresso**. Mantenha o CBZ ou CBR original.
2. No destino, abra o mesmo quadrinho e salve uma cópia do progresso atual. Use **Comparar backup JSON sem gravar** e selecione o JSON da origem.
3. Confira as auditorias e as diferenças. O horário indica a exportação, inclusive quando a cópia é antiga. Se já estiver tudo igual, encerre aqui.
4. Escolha **Carregar backup comparado** para abrir a cópia em memória. Confira o conteúdo. **Confirmar progresso recuperado** substitui o progresso do álbum inteiro nesse ambiente. A transferência não mescla edições.
5. Reabra pelo mesmo caminho e confira o resultado. Guarde o JSON. As mudanças futuras não são sincronizadas automaticamente.

## GitHub

```text
BabelInk 0.9.77 — Identify storage environments and transfer reviewed backups

Keep recovery search in the current environment. Label JSON exports,
reuse the compared backup and require confirmation before saving.
Include 0.9.76 recovery search and reserve protection. Update documentation.
```

# BabelInk 0.9.76 — Localizar cópias

[Histórico](CHANGELOG.md) · [Roadmap](ROADMAP.md) · [Recuperação](recuperacao.html)

Publique os 11 arquivos na mesma pasta. Antes de abrir o álbum, use **Localizar cópias neste ambiente** no mesmo perfil do Safari em que fez a revisão. A página de recuperação também funciona publicada sozinha no mesmo site. Abrir o HTML pelo app Arquivos não dá acesso aos dados do site.

1. Toque em **Buscar cópias**. Confira o número de páginas auditadas, os registros e a data. Várias entradas podem conter os mesmos dados.
2. Use **Identificar um CBZ ou CBR** com o arquivo original. A identificação usa o tamanho e amostras das extremidades do arquivo. O prefixo exibido serve para facilitar a leitura. A comparação usa o identificador completo.
3. Baixe cada cópia de interesse em JSON e confirme o número total de páginas do quadrinho. O valor sugerido conta páginas salvas e pode ser menor que o total em projetos incompletos.
4. Use **Comparar backup JSON sem gravar** apenas no projeto correspondente. Nunca altere a chave de um backup para forçar a importação.

A busca lê apenas dados disponíveis neste site e perfil. O histórico não é sincronizado entre perfis. Uma lista vazia não comprova exclusão. A versão não recupera dados apagados.

## GitHub

```text
BabelInk 0.9.76 — Add read-only recovery search and preserve reserve copies

Inspect saved projects and unindexed snapshots before opening a comic.
Verify the selected copy before JSON download and preserve existing
reserve checkpoints on timestamp-only saves. Update release documentation.
```

## Histórico das versões anteriores

# BabelInk 0.9.75 — Narração, OCR e balões conjugados

[Histórico de alterações](CHANGELOG.md) · [Roadmap até a versão 1.0](ROADMAP.md)

## O que mudou

- A revisão local verifica se uma região larga contém uma caixa narrativa contínua. Com correspondência textual alta, sugere manter a caixa inteira e corrigir apenas a transcrição. A tradução em português e o contorno continuam iguais.
- O painel **Conferir alterações** identifica as sugestões pré-selecionadas. Leia cada proposta antes de confirmar. Para retirar uma correção, abra **Conferir região** e desmarque a correção. Use **Manter texto atual sem dividir** apenas para encerrar a pendência descartando a proposta.
- Uma possível confusão de dígitos com letras pode seguir para avaliação visual quando as palavras vizinhas coincidem. A divisão continua exigindo prévia e seleção individual. Confira os números, a ordem das falas e as bordas.
- O detector de balões ligados trata passagens estreitas e tenta excluir a cauda do balão da área de pintura.
- O aviso de armazenamento diferencia falta de espaço local de outras falhas. A proteção independente continua no mesmo navegador. O histórico aberto se atualiza após salvar.

## Teste no iPhone

1. Abra o mesmo CBZ e confira o progresso, as auditorias e as traduções já salvas.
2. Toque em **Revisar álbum sem usar IA**. No resumo, confira as narrações antes de salvar. Use **Voltar à revisão** ou **Ver pendências** para abrir **Separações**.
3. Verifique se as regiões 2 e 7 da página 41 e as regiões 3 e 8 da página 50 continuam inteiras e com o português original do projeto. Confirme apenas os textos conferidos.
4. Na página 40, região 5, confira a prévia dos dois balões. Se faltar texto ou se a pintura cobrir o contorno, deixe pendente e baixe o diagnóstico TXT.
5. Após confirmar uma alteração, abra **Recuperação e backup → Snapshots automáticos**. Compare a versão anterior e reabra o CBZ para conferir a persistência. Restaurar substitui o progresso do álbum inteiro.
6. Se persistir um aviso de proteção local, guarde um JSON fora do navegador antes de testar a restauração. Limpar os dados do site apaga o histórico local.

Os testes de imagem usaram capturas de tela com coordenadas estimadas. A posição dos recortes, a resolução e a fonte no arquivo original podem alterar o resultado.

## Commit sugerido

```text
BabelInk 0.9.75 — Caption review and connected balloon previews

- Detect likely narrative captions and suggest OCR-only edits.
- Preserve existing translations and geometry for caption corrections.
- Check contextual digit confusions before previewing linked balloons.
- Refine narrow bridge detection and reduce tail overlap.
- Refresh snapshot history after saves and clarify local quota warnings.
```

# BabelInk 0.9.74 — Snapshots automáticos

Ao salvar uma alteração no progresso, o BabelInk guarda a versão anterior no navegador. O histórico começa com as mudanças salvas a partir desta versão. A primeira gravação de um projeto novo estabelece o ponto de partida. Propostas ainda sem confirmação ficam fora do histórico. A digitação contínua no mesmo campo é agrupada com intervalos inferiores a 1,6 segundo.

Abra o mesmo quadrinho e acesse **Recuperação e backup → Snapshots automáticos**. Selecione uma versão para comparar as páginas ou baixar o JSON. A restauração substitui o progresso do quadrinho inteiro após confirmação. Para desfazer, restaure a versão que acabou de entrar no histórico.

O histórico mantém até 20 versões por quadrinho e remove as mais antigas ao ultrapassar 32 MiB estimados, mantendo a mais recente mesmo que seja maior. Se faltar espaço para o snapshot, o app tenta salvar o progresso sem essa versão e exibe um aviso. A restauração exige espaço para guardar o estado anterior.

Os snapshots ficam no navegador e não incluem o arquivo do quadrinho. Guarde o original e exporte um JSON periodicamente e antes de limpar os dados do site ou trocar de aparelho.

## Histórico de versões

# BabelInk 0.9.73 — Prévia de divisão em dois balões

Salve um backup JSON antes de atualizar. Reabra o mesmo CBZ e use **Revisar álbum sem usar IA → Ver pendências → Separações**.

Para dois trechos vinculados à mesma região, a análise local compara a transcrição conjunta com o OCR, confere números e procura balões ligados, blocos diagonais ou dois contornos independentes. Cada proposta precisa de transcrição, tradução e coordenadas. O diagnóstico TXT inclui as caixas em milésimos e o resultado da tentativa.

A divisão exige escolha individual. Confira as duas falas, sua ordem e a arte original. Se a prévia estiver correta, toque em **Dividir em dois balões**, salve e confirme. A região é substituída por duas. Confira a página completa e gere novamente a exportação.

**Manter texto atual sem dividir** descarta as propostas ao salvar. Para investigar um caso inconclusivo, deixe o grupo desmarcado. Grupos com um trecho continuam no fluxo anterior.

# BabelInk 0.9.72 — Corrigir uma fala no balão existente

1. Salve um backup JSON. Abra o mesmo CBZ após a atualização e toque em **Revisar álbum sem usar IA**.
2. Em **Textos ausentes**, selecione a página pelo número e compare a transcrição, a tradução e a prévia com a imagem original.
3. Se o texto proposto recuperar a fala e couber no balão, escolha **Corrigir OCR e tradução na região**. Para manter o texto registrado e remover apenas uma sugestão repetida, use **Já traduzida · descartar proposta**. Toque novamente na opção marcada para desmarcar.
4. Confira o resumo, salve e confirme. Abra a página para verificar o resultado e gere uma nova exportação. Uma nova revisão local pode validar a prévia da página.

A correção exige uma única região elegível com sobreposição de pelo menos 90% da menor máscara, semelhança do OCR de pelo menos 75%, números compatíveis e prévia renderizada. A seleção em lote não marca essa correção. Se faltar a prévia, deixe pendente e baixe o diagnóstico TXT.

# BabelInk 0.9.71 — Conferência de regiões sobrepostas e balões na margem

Salve um backup JSON antes de atualizar. Abra o mesmo CBZ e toque em **Revisar álbum sem usar IA**. A lista pode priorizar as prévias disponíveis. Confira pelo número da página.

Quando uma fala encontrada se sobrepõe a uma região cadastrada, confira os dois textos e o recorte. A opção **Já traduzida · descartar proposta** só aparece para uma única região traduzida e ativa com forte sobreposição, sem erro de renderização registrado e com semelhança suficiente no OCR ou na tradução. Só use se a fala já estiver completa. Salvar e confirmar retira apenas a proposta. O texto, o contorno e a tradução existentes são mantidos. Em caso de dúvida, deixe pendente.

A busca de falas próximas agora considera balões cortados pela margem direita física da página. A prévia exige consenso em pelo menos dois níveis e conferência manual. Se não houver encaixe, baixe o diagnóstico TXT. Ele registra os conflitos, as semelhanças e o resultado da busca próxima.

# BabelInk 0.9.70 — Proteção da cobertura auditada

Antes da atualização, salve o progresso atual em um novo JSON e guarde os backups anteriores. Abra o mesmo arquivo no mesmo navegador e perfil. Em **Recuperação e backup**, confira **Checkpoints disponíveis**. Use **Comparar backup JSON sem gravar** para comparar com um backup anterior do mesmo álbum. Essa ação não importa dados, não usa IA e não faz gravações no projeto.

A seleção de checkpoints considera páginas, registros e, em caso de empate, páginas com auditoria antes da data. Uma cópia divergente pode abrir em modo protegido. A gravação é bloqueada se perder páginas auditadas de outro checkpoint, mesmo se o total de auditorias for igual. A lista conta os registros de auditoria existentes, inclusive em páginas que tenham sido preservadas posteriormente. O painel principal conta apenas as elegíveis.

A comparação mostra as diferenças entre páginas auditadas e o número de páginas atuais com diferenças nas regiões ou na preservação. Ela não verifica a qualidade das traduções, não mescla cópias e não recria dados ausentes. Confira alterações manuais recentes antes de confirmar qualquer recuperação.

# BabelInk 0.9.69 — Balões próximos e inscrições originais

Faça um backup JSON. Abra o mesmo quadrinho e toque em **Revisar álbum sem usar IA**. Confira cada proposta em **Textos ausentes**.

Quando a caixa indicada falha por falta de fundo claro ou contorno estável, a revisão tenta localizar falas longas próximas. Compara contornos em três níveis de luminosidade e exige concordância em pelo menos dois. Pode mostrar até três opções com prévia. Use **Ver outro** para alternar. Compare a transcrição com a imagem original antes de incluir. A busca é visual e não executa OCR novo. Os candidatos desta busca nunca entram na seleção automática.

Quando a transcrição e a tradução são iguais, **Preservar inscrição original** permite encerrar a proposta sem desenhar sobre a arte. Confira o recorte, marque a ação, toque em **Salvar** e confirme. A decisão só vale para essa proposta. Uma nova auditoria pode gerar outra proposta.

# BabelInk 0.9.68 — Verificação local de prévias pendentes

Salve uma cópia JSON do progresso antes de atualizar. Abra o mesmo quadrinho e toque em **Revisar álbum sem usar IA**. O aplicativo testa as páginas com o aviso “Traduzida (prévia não verificada)” usando o lettering atual. Em seguida, abre a revisão de propostas se houver alguma.

Cada página é renderizada separadamente. A verificação só é registrada quando todas as regiões ativas foram desenhadas sem erros. Se houver falha, confira o aviso no painel de progresso e abra a página para verificar o encaixe. Esta etapa não altera textos, contornos ou decisões de revisão. A cobertura auditada e as propostas ainda pendentes têm contadores próprios.

# BabelInk 0.9.67 — Recuperação de leitura

Guarde o backup anterior. Em caso de bloqueio, use **Recuperação e backup → Verificar cópias sem gravar**. O botão relê os checkpoints sem restaurar ou substituir dados. Só libera a revisão quando as duas cópias principais confirmadas coincidem com a melhor cópia e o projeto aberto, sem falhas de leitura ou redução do progresso protegido. Se a divergência persistir, confira os horários e registros antes de qualquer restauração.

O leitor tenta novamente duas vezes em falhas transitórias do IndexedDB, reabrindo a conexão. Se o navegador interromper uma transação sem fornecer o erro, a interface identifica a interrupção e mostra o número de tentativas. A fila suspende gravações automáticas pendentes após o bloqueio do projeto.

# BabelInk 0.9.66 — Fragmentos nas margens do OCR

Na revisão de uma única proposta, o botão **Corrigir só o OCR** também pode aparecer quando há fragmentos curtos nas duas extremidades e um dígito isolado após a pontuação final. A comparação exige a mesma sequência de palavras na parte central e admite a troca de barra por exclamação. Exige consenso visual, pelo menos 98% de área contida e prévia válida. Confira a fala inteira e os números na imagem antes de escolher. Nenhuma correção desse tipo é pré-selecionada. O português, o contorno e a validação visual existente são preservados.

# BabelInk 0.9.65 — Gravação da revisão

Antes de atualizar, salve o backup JSON do progresso. Reabra o mesmo arquivo. Confira páginas, registros e pendências antes de repetir uma alteração. Uma correção apenas de OCR conserva a validação visual existente. Páginas anteriormente marcadas como prévia não verificada podem continuar na fila.

A gravação no IndexedDB agrupa reserva, proteção e progresso em uma transação. Verifica os dados antes de concluir e interrompe se outra sessão mudou as cópias durante a verificação. Há uma nova tentativa para alguns erros transitórios. Os eventos de saída e ocultação não iniciam outro salvamento durante a gravação das decisões do lote. Erros de armazenamento na revisão exibem o motivo e permitem baixar o estado anterior à seleção. O espelho local continua separado.

# BabelInk 0.9.64 — Conferência de ruído no OCR

Em Revisar álbum sem usar IA, abra Conferir região. Quando a proposta de um único balão reproduz a sequência de palavras e o OCR contém um dígito inicial isolado e uma ou duas letras minúsculas extras, o aplicativo pode oferecer **Corrigir só o OCR** após consenso visual e teste de encaixe. Confira o dígito e todas as palavras na imagem antes de selecionar. Números divergentes continuam bloqueando a seleção automática. O resumo mostra o novo OCR e a tradução preservada. Manter texto atual descarta a proposta. A opção de manter o texto fica após a comparação.

# BabelInk 0.9.63 — Corrigir a fala sem dividir o balão

Em Revisar álbum sem usar IA, abra Conferir região. Para uma proposta única de confiança média com vínculo exclusivo, contorno válido e encaixe verificado, compare a imagem com o OCR e a prévia. Use **Usar proposta sem dividir** para trocar o OCR e a tradução juntos. Confira o resumo e salve. **Manter texto atual sem dividir** descarta a proposta sem corrigir o texto. A correção é opcional e nunca pré-selecionada. Gere novamente qualquer CBZ anterior para incorporar a mudança.

# BabelInk 0.9.62 — Revisão local do álbum

Reabra o mesmo arquivo e compare o progresso com a versão anterior. O botão **Revisar álbum sem usar IA** aparece na tela de progresso quando há propostas de textos ausentes ou de separação. Ele examina essas duas categorias em todo o álbum, mesmo que haja um número no campo Página de teste. A análise usa imagens do arquivo e traduções salvas localmente. Não inicia uma nova tradução ou auditoria.

O resumo mostra quantas páginas distintas têm itens no lote, a quantidade de propostas de textos ausentes e os grupos de separação. A contagem pode diferir da fila geral, que também inclui outras pendências. Os itens selecionados aparecem primeiro. Manter um balão inteiro remove a sugestão de separação correspondente. Use Ver prévia e editar ou Conferir região para inspecionar o item. Voltar à revisão conserva a seleção na sessão. Salvar grava as decisões selecionadas. Quando não há seleção, o resumo oferece a revisão individual. Fechar a revisão sem salvar descarta a seleção.

**Baixar diagnóstico inicial TXT** gera um relatório da análise antes da gravação. Ele pode conter trechos da obra. Confira o conteúdo antes de compartilhar. O relatório não substitui o backup JSON.

## Publicação

Faça o backup JSON, publique os oito arquivos na raiz do GitHub Pages e confira a versão no rodapé. No álbum de teste, a referência antes desta atualização é 61 páginas concluídas ou preservadas, 60 auditadas e 10 na fila. A atualização não altera a tradução da página 26 já salva.

## Histórico

# BabelInk 0.9.61 — Legendas e recuperação assistida

## Leitura

O BabelInk Traço usa a forma do contorno para reconhecer caixas retangulares mesmo quando o texto ocupa boa parte do fundo. O traço ficou um pouco mais espesso e as legendas têm inclinação reduzida. O encaixe leva em conta a proximidade entre cedilhas e acentos de linhas consecutivas. A leitura, a prévia e a exportação usam os mesmos critérios.

## Revisão

Em Revisar, deixe Página de teste vazia para o álbum inteiro ou informe uma página. Escolha Recuperar textos ausentes. O BabelInk analisa localmente as propostas salvas de textos ausentes. A revisão rápida não altera separações. O aplicativo seleciona as traduções elegíveis e mostra o lote para confirmação. Cancelar permite conferir as prévias individualmente. Se nenhuma proposta for elegível, confira os motivos da revisão.

Uma nova busca amplia a faixa vertical de propostas estreitas. Exige concordância entre três níveis de luminosidade, limites de distância, área compatível e verificação de sobreposições. Casos ambíguos permanecem pendentes. Uma regra específica sugere trocar “tipo” por “tiro” quando a frase francesa começa com ou contém “j’enlève” seguido de possessivo e o trecho português tem a construção correspondente. A sugestão exige nova prévia válida e confirmação. Não há revisão linguística geral.

## Teste no iPhone

Salve o backup JSON antes de publicar os oito arquivos na raiz. Abra o mesmo álbum no mesmo navegador. Compare as legendas da página 11. Revise o lote e confira a legenda da 26 e os dois balões da 52. A existência de uma prévia não garante que toda a página foi traduzida. Use o relatório TXT para examinar os casos restantes. Gere o CBZ novamente após aprovar as alterações.

## Histórico

# BabelInk 0.9.60 — Traço e revisão em lote

O novo estilo padrão BabelInk Traço usa letras vetoriais desenhadas para o aplicativo. Os diálogos têm leve inclinação. Caixas de narração identificadas e faixas largas usam letras mais estreitas e retas. A leitura, as prévias e o CBZ usam o mesmo desenho. Em Ajustes de lettering é possível voltar ao estilo anterior. Com a caixa alta desativada ou caracteres sem desenho próprio, o trecho usa uma fonte do sistema.

O indicador da barra de leitura fica mais alto para preservar a visibilidade do aviso.

## Recuperar traduções

Abra Revisar e escolha Analisar separações e textos ausentes. Deixe o campo de teste vazio para percorrer o álbum. A análise usa as propostas já salvas, sem chamadas adicionais à IA. Em Textos ausentes, o botão Selecionar traduções com encaixe verificado aparece quando há candidatas. A seleção inclui as prévias com contorno detectado, três níveis de confirmação ou quatro bordas. Exclui deslocamentos para balões vizinhos, repetições identificadas, ajustes manuais e prévias sem encaixe. As edições continuam disponíveis individualmente.

Confira os textos e as sugestões da aba Separações antes de salvar. O encaixe visual não verifica a qualidade da tradução. Cancele a confirmação para corrigir o texto, atualizar a prévia e incluí-la individualmente. Após salvar, gere de novo o CBZ para incorporar as alterações. Propostas inconclusivas continuam pendentes.

## Atualização

Faça backup JSON e publique os oito arquivos juntos. Reabra o mesmo arquivo no mesmo navegador. Confira o novo lettering na página 4 e as pendências nas páginas 26 e 52 do álbum de teste. Não é necessário traduzir de novo.

## Histórico

# BabelInk 0.9.59.1 — Navegação no leitor

Ao arrastar a barra, veja o destino no topo e no indicador dourado acima do dedo. A imagem e o marcador de leitura só mudam após confirmar o destino e carregar a página. Com os controles visíveis, “Tradução · conferir textos” indica propostas de textos ausentes ainda em revisão. Essa indicação depende da auditoria salva. Nenhuma proposta é aplicada automaticamente.

Teste no Safari. Arraste da página 4 até a 52, volte à 4 sem soltar e solte. Depois vá até a 26 e solte. Confira se a leitura reabre na 26. A atualização mantém o formato do backup.

## Histórico

# BabelInk 0.9.59 — Modo de leitura

Abra o mesmo CBZ ou CBR e toque em **Ler quadrinho**. A página traduzida aparece quando há regiões renderizáveis. Uma página preservada ou sem tradução mostra o original. O leitor sinaliza traduções parciais conforme as regiões ativas conhecidas. Esse aviso não detecta falas ausentes do OCR.

- Toque na página para esconder ou mostrar os controles. Deslize na horizontal, use as setas do teclado ou escolha a página pela barra. Em ampliação, volte ao zoom normal para deslizar entre páginas.
- Use **Ver original** e **Ver tradução** para comparar. A leitura não chama a IA nem aprova propostas.
- **Sair da leitura** retorna ao editor sem mover a página de trabalho. A última página aberta com sucesso fica salva separadamente por arquivo no armazenamento local do navegador, quando disponível. O marcador não integra o backup JSON.
- **Revisar** abre a revisão em lote. O diagnóstico de geometria e os testes de OCR ficam em **Ferramentas avançadas**. **Revisar por página** mostra as pendências individuais.
- O ajuste das linhas leva em conta as dimensões dos caracteres, dá preferência a quebras após a pontuação e evita deixar artigos e preposições isolados no fim da linha quando há espaço. A prévia e a exportação compartilham as regras. O resultado depende das fontes do dispositivo.

## Publicação e teste

Salve um backup JSON antes da atualização. Publique os oito arquivos juntos na raiz. Reabra o mesmo quadrinho no mesmo navegador. Compare os totais de progresso, teste a alternância original/tradução e a retomada. Verifique a legenda da página 26 e o balão de Bellino na 52 antes de aprovar as prévias. O motor de tradução continua sendo o Gemini. A automação integral e a escolha de provedores permanecem em desenvolvimento.

## Histórico

# BabelInk 0.9.58.1 — Legibilidade do nome

O l de Babel tem uma curva na base e o I de Ink tem duas barras horizontais. O ajuste aparece na abertura, no cabeçalho e na assinatura do Narrative Engine. O ícone principal permanece o mesmo.

Publique os oito arquivos na raiz do repositório. Confira o nome no cabeçalho e use Rever abertura no rodapé. Esta revisão preserva as funções da versão 0.9.58.

## Histórico

# BabelInk 0.9.58 — Abertura e edição de prévias

A pena traça o balão e assume a posição do ícone original. Em seguida aparecem o título BabelInk e a assinatura Powered by com o logo do Narrative Engine™ e a indicação (in development). A assinatura identifica a tecnologia em desenvolvimento. Esta edição não ativa novos recursos de inteligência narrativa.

## Atualização

Guarde o arquivo original e o backup JSON atualizado. Extraia o ZIP, envie os oito arquivos para a raiz da branch main e aguarde a publicação. Recarregue no mesmo navegador e confirme a versão no rodapé. As imagens das duas marcas permanecem inalteradas.

## Abertura

A animação dura 2,9 segundos e pode ser encerrada com um toque ou com Esc. A abertura automática roda uma vez por sessão de aba quando o armazenamento de sessão está disponível. Com movimento reduzido, o aplicativo abre diretamente. Use Rever abertura no rodapé para visualizar de novo. Com movimento reduzido essa opção mostra uma composição estática. O aplicativo usa SVG e as imagens locais, sem precisar de um arquivo de vídeo.

## Revisão

Abra o mesmo quadrinho, confira o progresso e deixe Página de teste em branco. Toque em Analisar separações e textos ausentes. A análise local reaproveita as traduções existentes. Em Textos ausentes, escolha uma proposta com prévia.

1. Corrija o texto em Editar tradução e toque em Atualizar prévia. A imagem anterior permanece visível até a atualização.
2. Compare a imagem atualizada com o original. O aplicativo estima o tamanho das letras em áreas adaptativas e procura pequenos fragmentos isolados nas margens de balões reconstruídos com várias linhas e fundo claro. Confira as extremidades da fala e as bordas do desenho.
3. Toque em Incluir esta tradução para marcar a prévia. Uma nova edição desmarca a proposta. Confira também as seleções na aba Separações.
4. Toque em Salvar e confirme as escolhas. Fechar sem salvar descarta os rascunhos. Gere novamente o CBZ depois de salvar mudanças.

A edição de prévias não altera traduções já salvas. A análise não garante a remoção de todo resíduo de texto.

## Histórico

# BabelInk 0.9.57 — Revisão de textos fora de posição

## Instalação

Guarde o backup do progresso e o quadrinho original. Extraia os oito arquivos e envie o conteúdo diretamente para a raiz do mesmo repositório na branch main. Aguarde a publicação, recarregue no mesmo navegador e confira a versão no rodapé. O ícone original do BabelInk continua sendo icon.png. A assinatura da tecnologia em desenvolvimento permanece no rodapé e na documentação.

## Como testar

1. Abra o mesmo quadrinho e confira o progresso recuperado.
2. Deixe Página de teste em branco e toque em Analisar separações e textos ausentes.
3. Na aba Textos ausentes, baixe o diagnóstico inicial TXT antes de salvar. O relatório registra as áreas em milésimos da página, as buscas executadas e os motivos de rejeição. Um intervalo de tinta corresponde a traços na imagem e pode incluir mais de uma letra.
4. Compare o original com cada prévia. Confira a fala e a tradução, o enquadramento, o contorno e o desenho. Deixe desmarcados os casos duvidosos. O botão Salvar reúne as decisões das duas abas.

## O que mudou

- Para falas curtas fora de posição, a análise procura um único balão próximo com traços compatíveis. Uma área vizinha pode conter outra fala. A busca é geométrica e a confirmação é manual.
- Em balões claros com várias linhas, a busca distingue tons de cinza nas bordas das letras da textura colorida.
- Para legendas estreitas, a busca aceita caixas mais baixas e deslocamentos verticais maiores. Exige quatro bordas e rejeita resultados ambíguos.
- A análise local reutiliza a tradução existente. Ela não corrige erros linguísticos e não grava decisões durante o diagnóstico.

## BabelInk Narrative Engine™

<img src="./BabelInk-Narrative-Engine.png" alt="BabelInk Narrative Engine™" width="480">

O Narrative Engine é uma tecnologia em desenvolvimento. O objetivo é manter a voz dos personagens e a continuidade da história entre balões, páginas e volumes.

A pena dourada vem da marca BabelInk. As ramificações representam as conexões entre falas e acontecimentos. O símbolo e o nome formam uma assinatura horizontal. O ícone principal do aplicativo continua sendo icon.png.

[Baixar a arte original em PNG](./BabelInk-Narrative-Engine.png) · 2172 × 724 px · proporção 3:1

Preserve o fundo grafite e as proporções da imagem nos temas claro e escuro. Mantenha o PNG na raiz, ao lado do index.html, nas próximas versões. A página, este documento e o cache offline usam o mesmo arquivo.

SHA-256 do PNG atualizado — `6e131f69dcfdd4054aff94a99730e659075a3d6c5e020544b3adcc8237f21c81`

## Histórico

# BabelInk 0.9.56-marca

Esta edição incorpora a identidade visual do Narrative Engine ao rodapé e mantém as funções da versão 0.9.56.

## BabelInk Narrative Engine™

<img src="./BabelInk-Narrative-Engine.png" alt="BabelInk Narrative Engine™" width="480">

O Narrative Engine é uma tecnologia em desenvolvimento. O objetivo é manter a voz dos personagens e a continuidade da história entre balões, páginas e volumes.

A pena dourada vem da marca BabelInk. As ramificações representam as conexões entre falas e acontecimentos. O símbolo e o nome formam uma assinatura horizontal. O ícone principal do aplicativo continua sendo icon.png.

[Baixar a arte original em PNG](./BabelInk-Narrative-Engine.png) · 2172 × 724 px · proporção 3:1

Preserve o fundo grafite e as proporções da imagem nos temas claro e escuro. Mantenha o PNG na raiz, ao lado do index.html, nas próximas versões. A página, este documento e o cache offline usam o mesmo arquivo.

SHA-256 do PNG atualizado — `6e131f69dcfdd4054aff94a99730e659075a3d6c5e020544b3adcc8237f21c81`

## Publicação

Envie os oito arquivos extraídos para a raiz do repositório e aguarde a publicação no GitHub Pages. Confira o logo e a identificação 0.9.56-marca no rodapé. Esta edição mantém o formato do backup e dispensa uma nova auditoria.

## Histórico

# BabelInk 0.9.56 — Posição das legendas e balões com várias linhas

## Atualização

1. Mantenha o backup JSON e o quadrinho original. Se salvou novas decisões, atualize o backup.
2. Extraia o arquivo ZIP e envie os sete arquivos diretamente à raiz do mesmo repositório, na branch main. Confirme o commit.
3. Aguarde a publicação em Actions, recarregue o site no mesmo navegador e confira a versão 0.9.56. Abra o mesmo quadrinho e confira o progresso. Evite apagar os dados do site.

## Teste local

Deixe Página de teste em branco e toque em Analisar separações e textos ausentes. Em Textos ausentes, use Baixar diagnóstico inicial TXT antes de salvar qualquer decisão. A análise usa as propostas existentes e as imagens originais.

A busca adicional por uma legenda deslocada requer uma única faixa compatível com quatro bordas e traços de letras sobre fundo claro. Em balões com várias linhas, o detector tenta isolar o corpo do balão quando há uma extensão estreita, como uma cauda. As prévias ainda dependem das verificações de encaixe e sobreposição.

Os casos sem prévia mostram mais contexto ao redor da caixa azul. O relatório pode apontar outra região com o mesmo texto ou detalhar a proporção de traços escuros e quantos deles estão na área proposta. O diagnóstico é uma indicação para conferência visual. Uma frase pode se repetir na mesma página.

Antes de incluir uma tradução, confira o texto, a posição, as bordas e as falas vizinhas. A recuperação geométrica preserva a tradução proposta, inclusive eventuais erros de linguagem. Deixe desmarcada qualquer prévia incorreta. Salvar reúne as seleções das duas abas.

## Histórico

# BabelInk 0.9.55 — Revisão em lote por categoria

## Atualização pelo GitHub Pages

1. Guarde o backup JSON do progresso e o quadrinho original.
2. Extraia o ZIP e envie os sete arquivos diretamente à raiz do repositório BabelInk, na branch main. Mantenha o mesmo endereço de publicação.
3. Confirme o commit e aguarde a conclusão da publicação em Actions.
4. Reabra o site no mesmo navegador, recarregue e confira a versão 0.9.55. Abra o mesmo quadrinho e verifique seu progresso antes de continuar. Se os dados estiverem ausentes, confira Recuperação e backup. Evite apagar os dados do site.

## Primeiro teste

Deixe Página de teste em branco. Toque em Analisar separações e textos ausentes e aguarde o fim da análise local. Use Baixar diagnóstico inicial TXT antes de salvar decisões. Não é preciso traduzir ou auditar novamente.

- Textos ausentes abre primeiro quando houver propostas. O seletor e as setas percorrem as propostas, começando pelas que têm prévia. Confira o original e a tradução antes de tocar em Incluir esta tradução.
- Sem prévia, o aplicativo tenta mostrar o recorte da página com a área indicada em azul. Confira a transcrição, a tradução proposta e o motivo. Essas regiões continuam pendentes.
- Separações tem seu próprio seletor. Confira as sugestões já marcadas para manter balões inteiros. As escolhas nas duas abas são mantidas ao alternar. Salvar soma as duas categorias e solicita confirmação. Fechar sem salvar descarta as escolhas.

O aplicativo testa pequenas interrupções na borda e fundos claros de cor uniforme, inclusive em legendas retangulares. A recomposição acontece na máscara de análise. Verifique visualmente se a prévia preserva o desenho, o texto e a cor do fundo. Gradientes, ilustrações e aberturas grandes podem impedir o encaixe. Uma prévia disponível ainda precisa de revisão humana. Gere novamente o CBZ após salvar traduções novas.

## Histórico e instruções de versões anteriores

# BabelInk 0.9.54 — Recuperação de textos ausentes

Salve o progresso em JSON antes da atualização. Substitua os sete arquivos na raiz do mesmo site. Abra o mesmo quadrinho e confira os totais após a recuperação.

## Análise local

Em Seu progresso, deixe Página de teste em branco e toque em Analisar separações e textos ausentes. A análise parte das propostas já salvas e das páginas do arquivo original. Não é necessário repetir a auditoria. Este comando não chama o Gemini.

Se a busca inicial não encontrar contorno, o aplicativo procura uma área clara fechada ao redor do texto em três níveis de luminosidade. A reconstrução exige resultados semelhantes em pelo menos dois níveis, presença de traços escuros e espaço para a tradução. Áreas abertas, ilustrações, letras coloridas e baixa resolução podem impedir a recuperação. As verificações reduzem o risco de sobreposição, mas não garantem uma máscara perfeita.

Em Textos ausentes, compare o original e a prévia. Confira se o texto está completo, se corresponde ao recorte e se as bordas, as outras falas e a arte estão intactas. Toque em Incluir esta tradução apenas quando o resultado estiver adequado. Todas as inclusões começam desmarcadas. Os casos sem prévia ficam pendentes com um motivo. As prévias mostram a nova tradução isolada sobre a imagem original.

As sugestões de manter balões inteiros continuam separadas das inclusões. Desmarcar separações mantém as inclusões escolhidas. Salvar apresenta as duas listas e grava as decisões juntas. Fechar sem salvar descarta as escolhas. Baixar diagnóstico inicial TXT mostra o resultado antes de salvar. Após salvar, use Baixar relatório TXT para consultar as ações aplicadas. Gere o CBZ novamente após incluir textos.

## Comparação de números

O comparador de falas corrige possíveis trocas entre dígitos e letras apenas na comparação, quando há uma palavra correspondente e contexto compatível. Números isolados, códigos divergentes e horários conflitantes deixam a proposta para conferência. O OCR armazenado permanece inalterado.

## Histórico
# BabelInk 0.9.53 — Revisão em lote

Salve o progresso em JSON antes de atualizar. Substitua os sete arquivos na raiz do mesmo site. Abra o mesmo quadrinho e confira o progresso recuperado.

## Um comando para duas análises

Em Seu progresso, deixe Página de teste em branco para examinar todas as propostas da auditoria salva ou informe uma página. Toque em Analisar separações e textos ausentes. O processamento é local e não chama o Gemini. Não é necessário executar a auditoria de cobertura novamente.

Baixar diagnóstico inicial TXT registra as sugestões antes da gravação e os motivos das pendências, sem reproduzir os diálogos. O botão fica dentro da janela. Se só houver textos ausentes, o relatório aparece no painel principal. Após salvar, Baixar relatório TXT mostra as decisões confirmadas.

## Separações

A análise compara o OCR com a proposta sem reescrever o texto. Considera algumas trocas de letras por dígitos em palavras e resíduos curtos depois de uma frase completa. Números divergentes podem impedir a pré-seleção. O detector compara até três escalas da imagem. Pequenos desvios de posição só são tolerados com correspondência textual reforçada e concordância visual nas escalas avaliadas.

A confiança é uma estimativa por regras sobre a hipótese de manter o balão inteiro. Não mede a qualidade da tradução. Uma sugestão de confiança alta vem marcada. Grupos médios ou baixos ficam para conferência. Ajustes protegidos não são marcados. Confira as sugestões, desmarque casos duvidosos e confirme o resumo. Salvar retira somente as propostas de separação selecionadas. Fechar sem salvar mantém o projeto intacto.

## Textos ausentes

Abra Textos ausentes para consultar cada proposta por página. A classificação procura duplicatas e trechos repetidos, identifica dados insuficientes e simula o encaixe da tradução quando houver condições. A simulação não grava textos, não altera a imagem e não descarta alertas de ausência. Uma candidata à inclusão ainda exige conferência do conteúdo. O relatório não garante que todos os textos da obra tenham sido detectados.

## Histórico
# BabelInk 0.9.52 — Separação de balões em lote

Antes de atualizar, salve um backup JSON do progresso. Publique os sete arquivos na raiz do mesmo site. Reabra o mesmo quadrinho e confira a recuperação.

## Primeiro uso

Em Seu progresso, deixe Página de teste vazia e toque em Analisar separações em lote. Para limitar a uma página, informe o número dela. A análise usa as propostas da auditoria já salva e as imagens do quadrinho aberto. Não refaz a tradução nem chama o Gemini.

O seletor reúne todas as propostas de separação ligadas à mesma região. O número entre parênteses indica quantas propostas pertencem a ela. As sugestões vêm primeiro e já aparecem com ✓. O azul delimita a região atual. A área central mostra a tradução, o OCR e os trechos propostos.

- O aplicativo sugere manter inteiro quando há uma única proposta confirmada pela auditoria, forte correspondência textual e espacial e um contorno sem sinais claros de divisão ou conflito.
- Desmarque sugestões duvidosas. Desmarcar todos permite recomeçar sem seleção. Selecionar sugestões restaura a seleção sugerida.
- Se o recorte mostrar um só balão, também é possível marcar manualmente Manter balão inteiro. Confirme que a tradução cobre a fala completa. Se houver falas distintas, deixe o grupo sem marcação. A revisão de balões diagonais e o teste de separação continuam disponíveis.
- Vínculos ambíguos, áreas protegidas e outras condições de risco bloqueiam a decisão neste painel.

Salvar informa quantas regiões e propostas serão afetadas. Só as propostas de separação selecionadas são retiradas da fila. Texto, tradução, geometria, arte e demais propostas são mantidos. Fechar sem salvar não altera o projeto. Para recuperar propostas removidas, guarde o backup anterior.

## Relatório e limites

Após a análise, feche o painel ou confirme a seleção e abra Relatório da revisão automática. Baixar relatório TXT gera um resumo local dos grupos, dos motivos e das pendências por página, sem transcrever os diálogos. Antes da gravação, o relatório registra as sugestões iniciais. Depois de salvar, registra as decisões confirmadas. Outra análise substitui esse relatório.

O algoritmo procura estreitamentos do contorno, espaços entre blocos, deslocamentos diagonais e conflitos. Estilos incomuns podem resultar em falsos positivos ou omissões. A decisão de manter inteiro não cria novos balões e não corrige máscaras ou texto. A contagem geral também inclui problemas de tradução, cobertura e posicionamento.

## Histórico

# BabelInk 0.9.51 — Revisão por região

Salve o progresso em JSON antes da atualização. Publique os sete arquivos na raiz do mesmo site. Reabra o mesmo quadrinho e confira os totais. As novas ações são locais.

## Revisar ruídos por recorte

Deixe Página de teste em branco para listar todos os grupos. A área central rola separadamente. As setas e o botão Salvar ficam na base. Cada região recebe uma ação por vez. Toque na mesma ação para desmarcar. Fechar sem salvar abandona as escolhas.

- Descartar alerta e manter texto conserva OCR e tradução. Uma separação pendente continua na fila.
- Preservar arte original mantém a tradução guardada e a exclui da renderização, da exportação visual e do contexto das próximas páginas. Para desfazer essa decisão, abra a página, entre em Editar textos e regiões e use Restaurar região. Isso reativa o registro, sem recriar o alerta.
- Limpar fragmento do OCR altera só a transcrição. Informe um trecho exato que apareça uma única vez, confira a prévia e marque a limpeza. O texto restante deve conter letras. Somente alertas que coincidam integralmente com a remoção são retirados. A tradução não é refeita. Para acessar falas sem alertas, informe a página e use Revisar OCR da página.

Confira o resumo antes de confirmar. Após salvar, gere novamente qualquer CBZ preparado antes da mudança.

## Limites da análise

Repetição é uma indicação baseada em sequências de palavras da mesma página. A análise de posição verifica sobreposição de caixas, presença de contorno e concentração de traços escuros nas bordas. Desenhos também podem causar esses avisos. Não há reposicionamento nem descarte automático. Confira a página inteira antes de ocultar qualquer fala. Algumas interjeições e onomatopeias reconhecidas, seleções manuais e regiões validadas bloqueiam limpeza e preservação por esta janela.

## Histórico

# BabelInk 0.9.50 — Revisão de ruídos por recorte

Antes de atualizar, salve o backup JSON do progresso. Mantenha o mesmo endereço do aplicativo e abra o mesmo arquivo do quadrinho. Confirme a recuperação se solicitado.

Em Seu progresso, abra **Revisar ruídos por recorte**. Deixe Página de teste em branco para revisar o livro ou informe uma página específica. O contorno azul mostra a região inteira do OCR. O trecho sinalizado pode corresponder a apenas parte da região.

Compare a imagem com o OCR e a tradução. Se o alerta de ausência de texto for indevido, marque o grupo para descarte. Se houver ruído real ou dúvida, avance sem marcar e use a revisão da página para corrigir o conteúdo. Quando vários alertas se referem à mesma região, o descarte abrange o grupo inteiro. Para rejeitar apenas uma proposta, use a revisão individual da página.

Confira os grupos marcados com ✓ na lista. Salvar seleção pede confirmação e atualiza a triagem. Fechar sem salvar abandona as marcações. A revisão não chama o Gemini, não corrige texto e não apaga falas, traduções ou propostas de separação. Regiões sem recorte válido ficam pendentes.

## Histórico

# BabelInk 0.9.49 — Balões diagonais e limpeza de alertas

Salve um backup JSON antes de aplicar mudanças. Os novos comandos funcionam localmente, sem chamadas à IA.

## Balões diagonais

Informe 58 em Página de teste e toque em Analisar balões diagonais. Com o campo vazio, este comando examina apenas a página aberta. A análise usa o contorno salvo e a distribuição dos pixels escuros da imagem original para detectar dois blocos deslocados lateralmente. Funciona mesmo que a auditoria anterior não tenha proposto uma separação.

Escolha a região e confira as divisões sugeridas no original e na tradução. A barra vertical mostra a passagem do primeiro para o segundo balão. Toque no campo para escolher outra divisão entre palavras. Toque em Ver prévia. Se mudar uma divisão, gere novamente a prévia.

Aplicar e salvar divisão substitui o registro anterior pela primeira fala e acrescenta a segunda ao fim da lista para preservar os números das outras regiões. Fechar descarta a sugestão antes da aplicação. Confira a página traduzida após reabrir o quadrinho. As palavras da tradução são reaproveitadas sem revisão linguística.

O detector exige um contorno com dois blocos visuais distintos. Não altera automaticamente áreas preservadas, divisões já validadas ou regiões com propostas conflitantes. Páginas com seleção manual ficam protegidas. O reconhecimento pode falhar ou sugerir uma divisão incorreta. Confira a ordem e o encaixe antes de aplicar. O Safari pode usar fontes diferentes na prévia do Worker.

## Limpeza independente

Deixe Página de teste em branco para abranger o quadrinho inteiro. Use Analisar ruídos do OCR sem salvar para conferir o relatório. Limpar alertas já preservados pede confirmação com o número de alertas e as páginas. Remove somente propostas de ausência de texto em regiões já ignoradas e sem conflito. As regiões, as traduções e as decisões de preservação ficam intactas. Execute novamente a triagem para conferir os totais.
# BabelInk 0.9.48 — Intelligent Review & False Positive Detection

## Primeiro teste

Em Seu progresso, deixe Página de teste vazia para examinar todas as pendências de ruído ou informe uma página. Toque em Analisar ruídos do OCR sem salvar e depois em Baixar relatório TXT. A triagem usa o texto e os dados da auditoria que já estão na memória. Não grava mudanças, não examina imagens e não chama a IA. O relatório substitui o anterior na tela. Os nomes dos arquivos TXT incluem data e hora UTC.

## Revisão automática

Resolver pendências automaticamente continua aplicando alterações e pode chamar a IA configurada. Salve um backup JSON atualizado antes de executar. Propostas de ruído com uma mesma chave de região são avaliadas juntas. As regiões já ignoradas mantêm a decisão anterior. O app protege traduções, marcações manuais, textos reconhecíveis, possíveis onomatopeias e regiões com separação pendente. Confira os casos incertos no recorte da revisão assistida.

Para candidatos sem proteção, o app só considera vazia uma área clara e praticamente uniforme após verificar os pixels originais. Nos demais casos é necessária confirmação visual pela IA ou pelo usuário. O app mantém os registros ignorados para que seja possível reativá-los. O diagnóstico é conservador e pode manter ruído na fila de revisão.

O formato dos backups e o mecanismo de separação da 0.9.47 permanecem compatíveis.

# BabelInk 0.9.47 — Recuperação e teste sem gravação

Para diagnosticar a separação sem aplicar alterações, informe o número da página e toque em **Testar separação sem salvar**. O teste usa as propostas já disponíveis e executa cada grupo isoladamente em uma cópia. Não reconstrói grupos pela API nem altera a prévia, os registros ou os checkpoints. Baixe o TXT para conferir o estado da recuperação e os resultados simulados.

A revisão normal indica o motivo do bloqueio e direciona à recuperação quando necessário. A confirmação verifica a leitura do progresso gravado e da cópia protegida no armazenamento independente. A reserva mantém a versão anterior. Se a confirmação falhar, confira a mensagem e os checkpoints antes de prosseguir. Salve um backup JSON antes de atualizar.

# BabelInk 0.9.46 — Connected Balloon Detection

A revisão automática procura dois balões interligados, um acima do outro, antes de tentar separar os contornos individualmente. Compara os contornos em diferentes níveis de luminosidade, verifica a presença de texto e fundo claro e deixa a ligação fora das máscaras. As duas traduções precisam caber e passar nas verificações de conflito para que o grupo seja substituído. A ordem das propostas pode estar invertida.

O detector novo cobre pares verticais com estreitamento claro. Pares horizontais, grupos maiores ou formas sem evidência suficiente seguem a análise individual anterior. Uma falha na validação do fundo ou do texto da dupla deixa o grupo pendente. A revisão continua em Worker com pausa e limite de tempo. O formato dos backups permanece igual.

## Teste no Safari

Confirme a versão no rodapé e mantenha um backup JSON atualizado. Informe 22 em Página de teste e toque em Resolver pendências automaticamente. Se o detector novo concluir a divisão, procure “Balões interligados separados” no TXT. Confira a ordem, as bordas, a ligação e o encaixe das duas falas na prévia traduzida antes de avançar.

# BabelInk 0.9.45 — Split Engine Optimization

A revisão automática avalia cada grupo de separação uma vez por página e execução. O TXT mantém uma linha por fala e informa a etapa em caso de tempo limite. A pausa interrompe o Worker e mantém as propostas pendentes.

A busca de caixas reutiliza contagens de pixels, descarta pares de bordas com pontuação insuficiente e guarda os oito melhores resultados. Uma busca excessivamente ambígua é interrompida sem aplicar contornos parciais. O encaixe de texto usa busca binária em contornos com laterais ordenadas. A revisão testa os novos balões e mantém a validação final da página no Worker. O limite permanece em 30 segundos por operação. O formato dos backups permanece igual.

## Teste no Safari

1. Guarde o backup JSON e confirme a versão no rodapé.
2. Informe 22 em Página de teste e toque em Resolver pendências automaticamente.
3. Confira o TXT e a prévia das falas. Se o grupo continuar pendente, observe o motivo antes de repetir. Para testar a pausa, interrompa durante a análise e verifique se a interface volta a aceitar comandos.

## Histórico

# BabelInk 0.9.14 — Adaptive Balloon Text Fitting

Máscaras de divisão limitadas à interseção da proposta e do contorno original; validação de fundo e renderização antes de substituir o grupo. Teste no Safari ainda necessário.

# BabelInk 0.9.6 — Intelligent Region Recovery & Visual Review

Recuperação local orientada pelas propostas, revisão manual, identificação da página e reaproveitamento das propostas salvas. Falsos positivos exigem confirmação manual.

# BabelInk 0.2.2 — Smart OCR

Importação CBZ e CBR experimental. OCR local Tesseract 5.1.1. Detecção heurística de regiões claras, recorte e contraste, OCR por região (PSM 6). Marcação manual por arraste; limpar regiões para voltar ao automático. Resultados editáveis e descartáveis. Detecção não é um modelo treinado e pode omitir balões ou confundir arte. Tradução ainda não implementada. Requer internet para carregar dependências. Testar no Safari.

0.2.2: versioned script URL and explicit OCR panel visibility after page decode.

## 0.5.0 — Gemini
Teste pessoal: crie uma chave em https://aistudio.google.com/apikey, informe no painel Gemini, liste modelos e escolha um Flash. A chave não é persistida nem incluída no código; permanece no navegador durante a sessão. Não é uma arquitetura segura para produção: use backend autenticado antes de distribuir. Textos OCR são enviados ao Google, sujeitos aos termos e limites da API. Traduções ficam na memória enquanto o quadrinho estiver aberto. Não há exportação traduzida nesta versão.

### 0.5.0
Modelo preferencial Gemini 3.5 Flash Lite, três tentativas para falhas temporárias, cancelamento, mensagens em português, campos expansíveis e instrução conservadora de correção OCR. Sem troca automática de modelo ou migração de API.

## 0.5.0
Contornos aproximados por componentes claros, classificação heurística, numeração, seleção, redefinição manual, prévia de máscaras e ajuste de altura dos textos. Máscaras não removem texto; contornos podem incluir arte. Ordem de leitura aproximada.

## 0.5.0 — Text Replacement
Prévia local não destrutiva: Original / Ver traduzida. Usa contornos detectados, cor clara estimada e ajuste de texto. Regiões manuais sem contorno, irregulares ou sem espaço suficiente são preservadas. A ordem de leitura agrupa regiões com sobreposição vertical. Não exporta imagens traduzidas. Teste visual em Safari ainda necessário.

## 0.7.0 — Editorial Quality
Estilos de lettering com fontes do dispositivo (fallback Arial), caixa alta opcional, limite de tamanho global e por região, entrelinha compacta e prompt de fidelidade semântica. O ajuste nunca força texto fora do contorno. A fonte especializada depende do dispositivo; nenhuma fonte é distribuída. Exportação ainda não implementada.

## 0.7.0 — Batch Translation
Processamento sequencial por intervalo, pausa após página, cancelamento, retomada por reimportação do mesmo arquivo e cache local de OCR/traduções. A chave Gemini não é salva. Páginas sem texto confiável exigem revisão. Mantenha o Safari em primeiro plano; armazenamento local pode ser removido pelo navegador.

## 0.9.2 — Translation resilience
Structured JSON, partial results, smaller fallback groups, diagnostic messages and batch continuation. Existing translations are preserved. Authentication, quota and incompatible model errors stop the batch.

### 0.9.2
Status por página, diagnóstico de regiões, prévia no lote e ajuste de layout para balões com cauda. Sem texto detectado não significa ausência confirmada de texto. Máscaras continuam experimentais.

## 0.9.2
Exportação CBZ com páginas numeradas, originais intactos quando não substituídos, PNG na resolução original para páginas alteradas. Seletor Original/Traduzida com estado ativo. Exportação usa memória do navegador; arquivos grandes podem exceder limites do iOS.

## Revisão 0.9.2
Revisão seletiva multimodal de OCR, perfis de tradução e contexto das quatro páginas anteriores. Confirmações por IA não equivalem a validação humana. Recortes são enviados ao Gemini.

## 0.9.2
Screen Wake Lock durante lote, revisão e exportação; histórico local por quadrinho com checkpoints, pendências antes/depois e resultados por região. Retomada manual após suspensão; exportação reinicia se interrompida. Histórico limitado a 30 execuções.

### 0.9.2
Armazenamento opcional da chave e modelo no navegador (sem criptografia); revisão inclui falhas de máscara, tentativa conservadora de redetecção de contorno e recorte com contraste adicional. Diagnóstico por região no status por página. Não garante recuperação de todos os balões.

## 0.9.5 — Smart Lettering & Recovery
Quebras balanceadas por largura de cada linha; revalidação antes de chamar Gemini; recorte original e alternativa com contraste; tradução concisa para regiões sem espaço; diagnóstico por região. Teste no Safari necessário.

## 0.9.5
Classificação visual conservadora de regiões pendentes com OCR baixo; regiões ignoradas são reversíveis e excluídas das pendências e renderização. Preservação manual de páginas inteiras, inclusive capas. O estilo Clássico itálico permanece disponível nos ajustes de lettering. Não há detecção automática de estilo tipográfico.

## 0.9.9
Máscaras retangulares internas orientadas por pixels escuros, validação de fundo e diagnóstico por proposta. Separação continua atômica. Teste Safari pendente.

### 0.9.9 — Adaptive Text Masking
Interior por linhas, com erosão do contorno e validação de fundo; limpeza seletiva de pixels escuros e lettering adaptado ao polígono. Mantém validação conjunta das propostas.

## 0.9.10
Independent row spans, verified short-gap bridging and text coverage validation. Saved proposals remain compatible.

## 0.9.11
- Actual contour overlap validation with conservative rectangle fallback.
- Explicit group conflict diagnostics and immediate translated preview refresh.

## 0.9.12
Partition shared contours by proposal centers in pixel space, with a safety gap and existing mask validation.

## 0.9.14
Fallback lettering for adaptive coverage masks: polygon row spans, independent line centers, vertical offsets and a bounded smaller font. Original translations and mask safety checks retained.

## 0.9.14 — State Recovery & Rendering Stability
- Validação do estado salvo antes de restaurar; bloqueio de gravação em caso de falha.
- Mensagens explícitas para ausência de estado ou auditoria e isolamento da interface de propostas.
- Restauração do idioma da página quando disponível.

## 0.9.15 — Spatial Balloon Mapping & Recovery
Independent contour matching; legacy adaptive masks disabled until manually repositioned.

## 0.9.16 — State Recovery & Persistence Fix
- Recuperação individual de registros válidos e diagnóstico de assinatura.
- Bloqueio de gravação durante restauração ou quando páginas anteriores estão ausentes.
- Nenhuma alteração na segmentação.

## 0.9.17
Editor de precisão para traduções recuperadas: recorte ampliado, zoom, deslocamento, alças, prévia e confirmação. Persistência mantida.

## 0.9.18
- Interface em três etapas; opções técnicas recolhidas em seções expansíveis.
- Separação experimental: tenta partição geométrica quando não encontra contornos independentes; mantém validação de pixels, renderização e sobreposição.
- Persistência e editor manual mantidos.


## 0.9.19 — Smart Review Center
Central de progresso e fila de páginas com pendências, propostas ou reposicionamentos. Atalhos para tradução, revisão e exportação. Cobertura auditada separada da conclusão da tradução. Motor e armazenamento mantidos.

## 0.9.22
Revisão guiada, feedback de ações e zoom independente do leitor. Mantém armazenamento anterior.

## 0.9.22 — Progress Recovery
Checkpoint independente em IndexedDB, exportação/importação JSON vinculada à assinatura do arquivo e confirmação explícita antes de gravar após abertura. Não recupera dados já ausentes de todos os checkpoints.

## 0.9.25 — Guided Review
Revisão assistida em destaque, ações claras, ferramentas de cobertura recolhidas e aviso de aplicação insegura. Ajuste manual mantém a prévia existente e verifica conflitos com regiões ativas. Persistência mantida.

## 0.9.26
Experimental touch-based contour selection, automatic preview and expanded precision editor. Manual fallback retained.

## 0.9.27
Adaptive local balloon selection: multiple brightness thresholds, row contour, tolerant touch and automatic preview. Existing persistence unchanged. Manual fallback retained.

## 0.9.28 — Protected recovery
- Additional protected checkpoints in localStorage and IndexedDB, using the existing book fingerprint.
- Recovery prioritizes translated records, then registered pages and timestamp. Existing downgrade guard and JSON format retained.
- Service worker registration and cache version aligned.
- Browser migration requires device validation; missing checkpoints cannot be reconstructed automatically.

## 0.9.29
Expanded balloon search, contiguous body selection, tolerant touch, deferred feedback, compact editor and original preview reset. Persistence logic unchanged.

## 0.9.30
- Detecção de caixas retangulares por bordas e fundo claro na imagem original, independente do zoom. Mantém seleção de balões como fallback.
- Sem alterações no armazenamento.

## 0.9.31
- Prévia de precisão renderiza a página completa com a geometria candidata; confirmação mantém o polígono.
- Revisão guiada exige prévia para propostas textuais. Regiões já traduzidas podem ser reparadas nas ferramentas avançadas.
- Renderização em resolução original também na prévia, para alinhar com exportação. Pode aumentar consumo de memória.
- Botões e seções expansíveis com contornos explícitos. Formato de backup inalterado.

## 0.9.33
Editor inicia no original; seleção explícita de balão ou caixa, contorno verde antes da prévia e máscara oval manual com validação de margem. Backup e armazenamento mantidos.

### 0.9.33 — Geometry persistence
Confirmation waits for checkpoint writes and verifies the approved polygon and spatial validation in local, independent and reserve storage. Detection unchanged.

## 0.9.34 — Geometry Persistence Diagnostics
Read-only comparison of current page geometry, restored checkpoint, renderer input and stored checkpoints. Last repair stage is recorded separately in local storage. Download a TXT report. Detection and checkpoint selection unchanged.

## 0.9.35 — Caption Detection & Touch Improvements

- Conservative caption fallback with stronger interior brightness requirement.
- Prevent native text selection and context menus inside precision editor.
- Fit detected captions to viewport and indicate active editing mode.
- Preserve oval detection and checkpoint logic.

## 0.9.36 — Backup versionado

- Nome do JSON inclui título da obra, data e hora locais, segundos e milissegundos.
- Formato interno e restauração de backups anteriores permanecem inalterados.

## 0.9.37
- Atalho para auditar páginas restantes, preservando auditorias anteriores.
- Fallback conservador de contornos para propostas de texto ausente confirmadas pela IA; conflitos continuam pendentes.
- Verificação de gravação por página e progresso da auditoria.

## 0.9.38
- Auditoria: mensagens de bloqueio, configuração e progresso no painel principal; acionamento direto e retomada por páginas não auditadas.
- Recuperação: timestamp monotônico e sincronização da reserva após confirmação explícita.
- Mantém motor de OCR, tradução e renderização.

## 0.9.39
Revisão manual de balões compostos em duas etapas: contornos individuais persistidos, substituição conjunta após validação de todos os membros. A máscara original permanece até a conclusão.

## 0.9.40
Revisão automática local das propostas existentes, sem repetir a auditoria Gemini. Duplicatas exigem texto idêntico e forte sobreposição; regiões compostas exigem correspondência integral do texto, contornos independentes e renderização válida. Falsos positivos só são descartados em condições extremamente restritas. Casos ambíguos permanecem para revisão manual. Máscaras aprovadas não são substituídas pelo separador automático. Teste em Safari e exportação ainda necessários.

## 0.9.41
Diagnóstico por proposta, relatório TXT, progresso e pausa entre páginas. Ignora regiões já descartadas na verificação de conflito e testa também contornos ovais em regiões largas. Não faz novas chamadas Gemini nesta versão.

## 0.9.42
- Corrige validação espacial de novas máscaras antes do teste de renderização.
- Segunda busca de contornos com sementes alternativas e caixas de contraste relaxado.
- Comparação OCR normalizada com tolerância limitada; reconstrução de grupos via Gemini e classificação visual de regiões não protegidas quando conectado.
- Mantém renderizador, checkpoints e exportação.

## 0.9.43 — Stability & Recovery
Revisão automática: cancelamento de requisições, limites de 25 s para carregar página, 60 s para reconstrução e 45 s para classificação; páginas com falha de carregamento são puladas e registradas. Feedback por proposta, pausa entre propostas e checkpoint ao sair da página. Operações síncronas de canvas e armazenamento ainda dependem do navegador; não há preempção de código síncrono.

## 0.9.44 — Worker Isolation
Automatic split, missing-region masks and rendering validation run in a dedicated terminable worker (30 s per operation). Optional single-page test. No synchronous fallback if OffscreenCanvas is unavailable. Existing storage schema unchanged. Worker font metrics may differ from the main renderer; verify exported results.
