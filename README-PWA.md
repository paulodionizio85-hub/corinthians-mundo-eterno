# Corinthians Mundo Eterno — PWA V61.3

Este pacote já contém o `index.html` consolidado com os metadados de instalação e o registro do Service Worker.

## Publicação no GitHub Pages

Envie/substitua os arquivos mantendo esta estrutura na raiz da branch `main`:

- `index.html`
- `manifest.webmanifest`
- `sw.js`
- `icons/corinthians.svg`
- `icons/icon-192.png`
- `icons/icon-512.png`

Não renomeie `index.html`: o GitHub Pages usa esse nome como página inicial.

## Instalação

Depois que o GitHub Pages concluir a publicação:
1. Abra `https://paulodionizio85-hub.github.io/corinthians-mundo-eterno/` no Chrome.
2. Atualize a página. Se necessário, feche a aba e abra novamente.
3. Abra o menu ⋮ do Chrome e procure **Instalar app** ou **Adicionar à tela inicial**.

Se o site já tiver sido aberto antes, pode ser necessário limpar os dados/cache do site ou aguardar a atualização do Service Worker.

## Limite importante

A instalação cria uma experiência em tela independente, como aplicativo. O mundo 3D ainda carrega bibliotecas externas (CDN), então a experiência completa continua exigindo internet. O cache do Service Worker cobre a estrutura local, não transforma o projeto em um app 3D totalmente offline.
