# BabelInk 0.2.0
Publique todos os arquivos juntos em hospedagem estática HTTPS (por exemplo GitHub Pages). Abra a URL no Safari e use Compartilhar > Adicionar à Tela de Início. Não abra o HTML diretamente no app Arquivos. Dependências JSZip e libarchive.js são carregadas de CDN; internet necessária para importação. CBR experimental: o worker remoto pode ser bloqueado pelo navegador; CBZ é o caminho prioritário. Nenhum arquivo é enviado pelo código a um serviço de tradução. A leitura usa memória temporária; fechar ou recarregar perde o projeto. Tradução e exportação ainda não implementadas. Não testado em Safari real. Teste com CBZ pequeno primeiro. 

## 0.1.1
Seletor sem filtro de extensões, validação ZIP/RAR, atualização de cache e logotipo.

## 0.2.0
OCR local Tesseract.js 5.1.1, modelos baixados pela internet, regiões por linha, edição temporária por página, cancelamento. Automático usa cinco modelos juntos, não identifica o idioma de forma confiável. Imagem de análise limitada a 2400 px no lado maior; original intacto. Não testado em Safari real.
