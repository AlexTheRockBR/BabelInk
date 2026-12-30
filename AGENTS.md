# Publicação do ShinarInk

O código de referência está em AlexTheRockBR/BabelInk, na branch main. O GitHub Pages publica a raiz dessa branch. Mantenha o marcador legado BabelInk para atualizar instalações antigas. Preserve o endereço de instalação e as chaves de armazenamento local.

Para atualizações solicitadas pelo responsável, use a integração GitHub para entregar o código direto no repositório. O ZIP é opcional. Não solicite upload manual nem inclua tokens de publicação no aplicativo.

1. Leia a revisão atual de main, preserve mudanças de terceiros e prepare as alterações a partir dessa revisão.
2. Para uma nova versão do aplicativo, execute `node .github/release.mjs --prepare X.Y.Z` após finalizar os scripts. Atualize README, histórico e roadmap conforme a entrega.
3. Execute `node .github/release.mjs` e os testes dos fluxos afetados. Confira o diff. Mantenha fora do Git os quadrinhos, backups, chaves e dados pessoais.
4. Envie os arquivos alterados em um único commit baseado na árvore original. Atualize main somente por avanço direto, verificando a revisão de origem. Se main mudou, reconcilie as alterações e repita os testes. Respeite a proteção da branch e use pull request quando necessário.
5. Confira o commit remoto e a execução do GitHub Pages correspondente ao mesmo SHA. Informe separadamente o resultado do envio, da publicação e dos testes no dispositivo. Inclua links do commit e da publicação.
