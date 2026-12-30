# ShinarInk · Histórico de alterações

## 0.10.8 · Identidade ShinarInk

Assinatura B2.2 nos dois temas, abertura integrada de 5,8 segundos e selo Narrative Engine 02.2. A instalação existente mantém a biblioteca e a compatibilidade com backups anteriores.

## 0.10.7 · 30/12/2026

- Biblioteca com total de arquivos, estimativa de cota, filtros de disponibilidade e ordenação por tamanho.
- Liberar espaço mantém a ficha e a capa personalizada. Reimportar confere a identidade da obra e recupera o arquivo sem trocar a leitura ativa ou iniciar uma tradução.

As versões aparecem da mais recente para a mais antiga. Os números identificam pacotes de desenvolvimento. O [roadmap](ROADMAP.md) reúne o trabalho futuro.

## 0.10.6 · Colagem e recorte de capas

Colagem pelo botão ou pelo campo nativo, recorte por toque, zoom automático, edição da capa salva e confirmação antes de substituir.

## 0.10.5 · Capas personalizadas

Aviso de baixa resolução, favoritos fora da arte, busca opcional, comparação, escolha de foto ou página, restauração e substituição opcional da primeira página no CBZ exportado.

## 0.10.4 · Estante visual

Miniaturas locais, dimensões da capa, busca por título, favoritos, filtros, ordenação e indicadores separados de leitura e tradução.

## 0.10.3 · Biblioteca pessoal

Importação com cópia local, acesso por ordem de uso, retomada opcional da última obra, troca pelo cabeçalho e remoção da cópia sem apagar o projeto.

## 0.10.2 · Painel unificado da obra

- Nove atalhos, progresso compacto, contadores de referências e páginas pendentes, ajuda recolhível e retorno às ferramentas.
- Painéis sobrepostos com página ativa e acesso direto aos ajustes. O editor permanece junto à imagem.
- Leitor e editor compartilham a posição na navegação manual. Revisões começam na página ativa. O intervalo de processamento em lote continua independente.
- A atualização mantém o formato do backup, os modelos e as regras de tradução e revisão.

## 0.10.1 · Auditoria de grafias confirmadas

- A conferência de nomes reconhece grafias aprovadas no glossário e no cadastro de personagens, inclusive variantes do original.
- O cartão e o TXT registram a resolução de alertas de memória quando a proposta atende à escolha. Outros alertas permanecem independentes.
- Identificação visual e textual para memória e linguagem. Ajuste do singular em contagens de referências e indícios.
- Validação local das 24 regiões das páginas 40–42 com respostas gravadas na 0.10.0. Nenhuma chamada adicional à API.

## 0.10.0 · Memória narrativa por obra

- Cadastro local de personagens, variantes, termos, tratamentos e traduções confirmadas com origem.
- Busca, edição, exclusão e restauração pelo backup JSON, com leitura de projetos anteriores.
- Seleção de referências para tradução e revisão, prévia do contexto, estimativa do acréscimo e controle de envio.
- Alertas locais de divergência e registro da quantidade de referências no TXT da revisão.

## 0.9.94 · Otimização e estabilização

- Modo econômico experimental no Gemini 3.8 Flash e síntese com instruções mais curtas.
- Eliminação de avisos locais repetidos no TXT, com preservação dos estados de conferência.
- Projeções pelo histórico local por obra, modelo, modo e seleção. Detalhes de consumo com identificação do modo nas novas revisões.
- Mantidos o padrão baixo/médio e o formato do progresso da obra.

## 0.9.93 · Consolidação editorial

- Orientações de fidelidade nas duas etapas e conferência local de possíveis mudanças de tempo narrativo e perda de metáforas em francês.
- Acompanhamento por alerta desde o início até a decisão, com filtro de alertas em aberto, confirmação, descarte e reabertura.
- TXT com avaliação inicial, síntese, estado do campo ou decisão. Mesmo formato de progresso e histórico de consumo da v92.

## 0.9.92 · Conferência e consumo

- Conferência local, seleção de trechos e alertas sobre nomes, tratamento e possíveis alterações de sentido.
- Orientações de fidelidade na síntese e padrão baixo/médio na revisão com Gemini 3.8 Flash.
- Estimativas em dólar para o Flash 3.8, câmbio opcional, tarifas manuais por modelo e histórico local das últimas 200 chamadas por obra.

## 0.9.91 · Sequência e origem

- Ordenação espacial por faixas e por grupo de origem na tradução, no contexto e na revisão em duas etapas.
- Ancestralidade das novas divisões e letras para inclusões independentes. As regiões antigas recebem referências por posição de armazenamento quando necessário.
- Direção por obra, prévia local, identificadores no editor, na revisão e no TXT.
- Sem novas chamadas à API. Os controles de raciocínio da 0.9.90 continuam disponíveis.

## 0.9.90 · Fidelidade editorial e relatório

- Síntese completa com as orientações editoriais da 0.9.88 e interface compacta da 0.9.89.
- Ajustes para restrições, expressões francesas, OCR e destaques de capitalização.
- Medição por etapa e opção experimental de raciocínio para Gemini 3.8 Flash.
- Exportação local do relatório de revisão em TXT.

## 0.9.89 · Revisão por prioridade

- Cartões recolhidos com prévia, filtros e navegação entre pendências.
- Propostas, edições e decisões disponíveis ao trocar de página com o álbum aberto.
- Alertas de fidelidade e validação do contexto antes da aplicação manual.
- Projeção de tokens por modelo com tarifas configuráveis e contagem separada do raciocínio informado.
- Referências curtas às traduções existentes na síntese e justificativas mais breves.

## 0.9.88 · Revisão em bloco

- Uma a três páginas por par de consultas. Seleção local opcional de regiões com sinais de problema e modelo próprio para revisão.
- Temporizador, cancelamento, tokens, tarifas editáveis e estimativas. Erro de pagamento em português e retomada da síntese na sessão.
- Validação dos IDs e do contexto antes de gravar cada escolha. Sem migração do banco de álbuns.

## 0.9.87 · Síntese editorial

- A segunda consulta produz uma versão final por região. O BabelInk determina localmente se ela coincide com a atual, com a independente ou difere de ambas.
- A justificativa pode comparar expressões. Um trecho de apoio ausente na síntese ainda exige conferência.
- Orientações para interpretar falas consecutivas e distinguir as vozes da cena. Aplicação manual e duas etapas mantidas.

## 0.9.86 · Revisão em português brasileiro

- A tradução e a revisão priorizam fidelidade, subtexto, naturalidade, coerência das vozes, época e concisão, nessa ordem. O editor recebe orientações para evitar sinônimos gratuitos e reformular quando ambas as versões falham.
- Comparação com destaques locais e títulos curtos. A opção já selecionada fica oculta. Em caso de divergência, o texto devolvido também pode ser selecionado para edição. A aplicação continua manual.
- O perfil oculta ações fora da edição e evita repetir as páginas da amostra. Sem migração de dados ou consulta adicional.

## 0.9.85 · Escolhas editoriais explícitas

- KEEP_CURRENT, USE_INDEPENDENT e REWRITE vinculam a decisão a uma versão e a um trecho de apoio.
- Alertas de inconsistência por região, sem pré-seleção em caso de conflito.
- Seleção e edição manual da alternativa mesmo quando a recomendação favorece a tradução salva.
- Opção de análise na importação com descrição mais clara. Mesmas duas etapas de revisão.
- Testes locais com respostas simuladas. A avaliação de qualidade com Gemini no iPhone continua pendente.

## 0.9.84 · Perfil editorial da obra

- Análise visual opcional ao importar ou sob demanda. Dez campos editáveis com prioridade para personalizações.
- Perfil aceito incluído no progresso do álbum, no backup, nas traduções e nas duas etapas da revisão.
- Pistas de geometria para distinguir caixas e balões. Filtragem de travessões iniciais indevidos e de sugestões que só alteram espaços e traços.
- Ajuste automático da altura das sugestões. A validação visual no iPhone e a qualidade das inferências do Gemini dependem do teste com a obra.

## 0.9.83 · Revisão editorial em duas etapas

- A tradução independente precede a comparação editorial. O painel exibe a alternativa, o critério principal e a justificativa. A aplicação continua manual.
- Respostas incompletas, repetidas ou com IDs desconhecidos interrompem a revisão. A troca de página invalida resultados pendentes.
- O leitor sincroniza a página com o editor. Os atalhos Revisar abrem a revisão linguística numerada. A revisão em lote mantém sua seção própria.
- Testes locais com respostas simuladas. Pendente de avaliação editorial com o Gemini e de validação visual no iPhone.

## 0.9.82 · Revisão linguística e abertura

- A abertura conserva a animação da pena, acrescenta o slogan sob a marca principal e usa somente o logotipo do motor como assinatura. A identificação da prévia de desenvolvimento permanece no rodapé.
- A tradução de pendências considera as demais regiões da página, inclusive durante novas tentativas. As instruções orientam o modelo a resolver referências, tratamento e expressões idiomáticas.
- A revisão linguística opcional compara OCR e tradução com contexto anterior. Exibe justificativas e permite editar e aplicar cada proposta. O usuário pode manter a tradução anterior. Uma alteração aceita invalida o CBZ preparado.
- Testes locais com respostas simuladas cobriram sugestões duplicadas ou inválidas, cancelamento, mudança de página, edição concorrente e bloqueio de recuperação. A avaliação editorial com o modelo real continua pendente.

## 0.9.81 · Verificação da versão do exportador

- A tela inicial verifica a integridade do módulo principal. Se o carregamento falhar, oferece uma nova tentativa.
- O service worker verifica os scripts da aplicação e da revisão durante a instalação e prioriza as cópias verificadas da versão ativa.
- O próprio módulo informa sua versão no rodapé. Ao preparar o CBZ, a tela exibe o nome usado para baixar e compartilhar.
- A composição dos balões e o formato dos dados salvos permanecem iguais aos da 0.9.80.

## 0.9.80 · Balões longos e exportação para leitores de CBZ

- O leitor, a revisão e a exportação usam a largura disponível em cada linha de balões irregulares com pelo menos 180 caracteres na fonte própria. O ajuste limita o deslocamento em direção à ponta e só substitui a composição anterior quando consegue ampliar a letra. Balões diagonais e legendas mantêm a composição anterior.
- O arquivo passa a usar o sufixo (PTBR). A exportação gera ComicInfo.xml na raiz com título e série derivados do nome do arquivo, idioma pt-BR e total de páginas. Campos adicionais de eventuais metadados de origem não são copiados.
- Com o texto e o contorno da página 58 em tela de teste de 923 × 1300, a fonte passou de 10 para 12 px e a fala ocupou 12 linhas. O teste sem recorte preservou a fala e não detectou tinta fora do contorno.

## 0.9.79 · Atualização do app instalado

- A instalação busca o HTML com a versão na URL e verifica a referência ao app.js antes de ativar o novo cache. Uma página de outra versão interrompe essa instalação.
- A abertura pelo endereço padrão usa o HTML conferido pelo service worker ativo. A consulta de versão usa um endereço separado e não substitui a tela durante a leitura.
- O rodapé permite verificar a publicação e abrir uma versão mais nova após confirmação, com o álbum fechado. A consulta não envia o quadrinho nem o progresso.
- A limpeza automática de caches antigos fica restrita ao padrão de versões numéricas do BabelInk.

## 0.9.78 · Abertura e tela inicial

- A abertura e o rodapé reservam a proporção de 3 para 1 do logo. O nome da marca fica visível até a imagem estar pronta. Se o carregamento falhar, o app tenta mais uma vez com o endereço da versão.
- O cache prioriza a imagem local da versão instalada. Uma falha ao baixar o logo durante a instalação permite concluir a atualização dos demais arquivos.
- O ícone da abertura ganhou recorte arredondado. A tela inicial separa o link de recuperação do aviso sobre o arquivo original.

## 0.9.77 · Transferência entre navegador e app instalado · 24/12/2026

- O cabeçalho e a busca de cópias indicam o modo de abertura. A busca integrada mantém o quadrinho aberto e consulta o armazenamento do ambiente atual.
- A seção de recuperação explica como levar o progresso de um ambiente para outro. A comparação mostra origem e destino e permite carregar o JSON já conferido. O resultado anterior é limpo ao carregar o projeto.
- Backups do projeto, snapshots baixados e cópias recuperadas registram ambiente, versão, horário e tipo de exportação. Arquivos anteriores continuam compatíveis e aparecem com origem desconhecida.
- A confirmação identifica onde o progresso será substituído. A transferência permanece manual. A versão mantém as validações de álbum e de perda de auditorias.

## 0.9.76 · Busca de cópias em modo de leitura

- A página de recuperação lista cópias locais, independentes, proteções, reservas e snapshots, inclusive os que perderam a referência no índice. Cada entrada mostra o prefixo do identificador, a data e os totais do progresso.
- É possível identificar um arquivo sem importar o álbum e baixar um JSON com a chave original. A página verifica se a cópia mudou desde a busca.
- Gravações que mudam apenas o horário preservam uma reserva existente. Ajuste de singular no resumo de separações.
- Diagnóstico em aberto no Safari. O backup analisado continha 428 registros e 3 páginas auditadas. A disponibilidade da versão com 60 auditorias ainda precisa ser confirmada.

## 0.9.75 · Narração, OCR e balões conjugados

- A revisão local reconhece caixas narrativas largas e sugere manter o texto em uma única região. O usuário confere a seleção antes de salvar.
- A correção de OCR nas narrações preserva o texto em português e o contorno. A revisão compara os trechos reunidos e verifica possíveis divergências numéricas.
- A prévia de balões ligados considera passagens estreitas e limita a área de pintura perto da cauda. A divisão exige confirmação individual.
- O histórico aberto se atualiza após salvar. O aviso de armazenamento informa quando a cópia local adicional excede a cota.
- A revisão documental do pacote acrescenta este histórico e o roadmap. O código permanece igual ao da primeira distribuição da 0.9.75.

**Validação em aberto.** Os testes com capturas das páginas 40, 41 e 50 usaram coordenadas estimadas. A conferência no Safari com o CBZ original continua pendente.

## 0.9.74 · Snapshots automáticos

- Cada mudança salva pode guardar o estado anterior do quadrinho. A digitação contínua no mesmo campo é agrupada.
- O histórico mantém até 20 versões por quadrinho, com limite estimado de 32 MiB e retenção da versão mais recente.
- É possível comparar versões, baixar o JSON e restaurar o progresso do álbum inteiro. A restauração guarda o estado anterior para permitir o retorno.
- O histórico fica no navegador. Apagar os dados do site também apaga os snapshots.

## 0.9.73 · Prévia da divisão em dois balões

- A revisão compara o OCR combinado, os números e os contornos de duas propostas associadas à mesma região.
- A prévia permite conferir a ordem e o encaixe das falas antes de confirmar a divisão.
- O diagnóstico TXT registra as coordenadas e o resultado da tentativa.

## 0.9.72 a 0.9.45 · Histórico por versão

- **0.9.72** · Corrigir uma fala no balão existente
- **0.9.71** · Conferência de regiões sobrepostas e balões na margem
- **0.9.70** · Proteção da cobertura auditada
- **0.9.69** · Balões próximos e inscrições originais
- **0.9.68** · Verificação local de prévias pendentes
- **0.9.67** · Recuperação de leitura
- **0.9.66** · Fragmentos nas margens do OCR
- **0.9.65** · Gravação da revisão
- **0.9.64** · Conferência de ruído no OCR
- **0.9.63** · Corrigir a fala sem dividir o balão
- **0.9.62** · Revisão local do álbum
- **0.9.61** · Legendas e recuperação assistida
- **0.9.60** · Traço e revisão em lote
- **0.9.59.1** · Navegação no leitor
- **0.9.59** · Modo de leitura
- **0.9.58.1** · Legibilidade do nome
- **0.9.58** · Abertura e edição de prévias
- **0.9.57** · Revisão de textos fora de posição
- **0.9.56-marca** · Identidade visual do BabelInk Narrative Engine
- **0.9.56** · Posição das legendas e balões com várias linhas
- **0.9.55** · Revisão em lote por categoria
- **0.9.54** · Recuperação de textos ausentes
- **0.9.53** · Revisão em lote
- **0.9.52** · Separação de balões em lote
- **0.9.51** · Revisão por região
- **0.9.50** · Revisão de ruídos por recorte
- **0.9.49** · Balões diagonais e limpeza de alertas
- **0.9.48** · Intelligent Review & False Positive Detection
- **0.9.47** · Recuperação e teste sem gravação
- **0.9.46** · Connected Balloon Detection
- **0.9.45** · Split Engine Optimization

## Marcos anteriores documentados

| Versão | Mudança |
|---|---|
| 0.9.44 | Isolamento do processamento em segundo plano |
| 0.9.43 | Estabilidade e recuperação do progresso |
| 0.9.36 | Backup com identificação da versão |
| 0.9.35 | Detecção de legendas e ajustes de toque |
| 0.9.33–0.9.34 | Persistência e diagnóstico das posições das regiões |
| 0.9.25 | Revisão guiada |
| 0.9.19 | Central de revisão |
| 0.9.15 | Mapeamento espacial dos balões |
| 0.9.14 | Ajuste do texto ao balão e recuperação do estado |
| 0.9.9 | Máscaras adaptativas |
| 0.7.0 | Tradução em lote e qualidade editorial |
| 0.5.0 | Integração com Gemini e substituição de texto |
| 0.2.2 | Reconhecimento de texto por OCR |

O [README](README.md) conserva os detalhes e as instruções históricas disponíveis. A lista de marcos anteriores é parcial.
