# Corinthians Mundo Eterno — PWA V61.3 corrigido

Substitua os arquivos do repositório pelos arquivos deste pacote, mantendo a estrutura:

- `index.html` (raiz)
- `manifest.webmanifest` (raiz)
- `sw.js` (raiz)
- `icons/corinthians.svg`
- `icons/icon-192.png`
- `icons/icon-512.png`

O `index.html` foi reconstruído a partir do arquivo V61.3 original enviado na conversa. A declaração original `meta viewport` foi preservada literalmente; os metadados PWA foram inseridos depois dela e o registro do Service Worker foi inserido antes de `</body>`.

Após o commit, aguarde o workflow `pages build and deployment` terminar com sucesso. Abra o site no Chrome atualizado. Se já tiver visitado versões anteriores, use Configurações > Configurações do site > Armazenamento > Limpar dados para este domínio, feche todas as abas do site e abra novamente.

O PWA abre em modo standalone. A experiência 3D continua dependendo da internet para carregar bibliotecas externas por CDN; este pacote não promete uso 3D integral offline.
