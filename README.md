# BabelInk 0.2.2 — Smart OCR

Importação CBZ e CBR experimental. OCR local Tesseract 5.1.1. Detecção heurística de regiões claras, recorte e contraste, OCR por região (PSM 6). Marcação manual por arraste; limpar regiões para voltar ao automático. Resultados editáveis e descartáveis. Detecção não é um modelo treinado e pode omitir balões ou confundir arte. Tradução ainda não implementada. Requer internet para carregar dependências. Testar no Safari.

0.2.2: versioned script URL and explicit OCR panel visibility after page decode.

## 0.3.1 — Gemini
Teste pessoal: crie uma chave em https://aistudio.google.com/apikey, informe no painel Gemini, liste modelos e escolha um Flash. A chave não é persistida nem incluída no código; permanece no navegador durante a sessão. Não é uma arquitetura segura para produção: use backend autenticado antes de distribuir. Textos OCR são enviados ao Google, sujeitos aos termos e limites da API. Traduções ficam na memória enquanto o quadrinho estiver aberto. Não há exportação traduzida nesta versão.

### 0.3.1
Modelo preferencial Gemini 3.5 Flash Lite, três tentativas para falhas temporárias, cancelamento, mensagens em português, campos expansíveis e instrução conservadora de correção OCR. Sem troca automática de modelo ou migração de API.
