# Carp Trader

Aplicação web para explorar pontos de comércio em mapas, consultar os produtos comprados e vendidos em cada local e visualizar conexões entre vendedores e compradores.

Acesse a aplicação em [carp.lucsdsm.com.br](https://carp.lucsdsm.com.br/).

## Funcionalidades

- Explore os mapas Utah, East Coast e West Coast com zoom e movimentação.
- Selecione um ponto para ver o que ele compra de você e o que vende para você.
- Passe o cursor, selecione ou foque em um produto para destacar os pontos correspondentes e suas conexões no mapa atual.
- Avalie produtos comprados por cada ponto como “Worth it”, “It depends” ou “Not worth it”. As avaliações ficam salvas no armazenamento local do navegador.
- Clique no mapa para visualizar coordenadas e clique no resultado para copiá-las.

## Tecnologias

React, TypeScript e Vite, com Leaflet e React Leaflet para os mapas e Lucide para os ícones. Os dados dos mapas, produtos e pontos de comércio estão no próprio projeto.

## Como executar

É necessário ter Node.js e npm instalados. O fluxo de deploy utiliza Node.js 24.

```bash
npm ci
npm run dev
```

Abra no navegador o endereço exibido pelo Vite no terminal.

Outros comandos disponíveis:

```bash
npm run build    # Verifica os tipos e gera a versão de produção em dist/
npm run preview  # Visualiza localmente a versão compilada
npm run lint     # Executa o ESLint
```

## Organização do projeto

- `src/data/maps.ts`: definição dos mapas e suas imagens.
- `src/data/products.ts`: catálogo de produtos e ícones.
- `src/data/tradePoints.ts`: pontos de comércio, posições e listas de produtos.
- `src/types/trade.ts`: tipos usados pelos dados de comércio.
- `src/components/`: mapa, marcadores, painel de comércio e demais componentes.
- `src/assets/maps/`: imagens dos mapas.

Para adicionar ou corrigir um ponto, atualize `src/data/tradePoints.ts` com o mapa, a posição e os IDs dos produtos em `buys` e `sells`. Os IDs devem corresponder ao catálogo em `src/data/products.ts`. Pontos sem posição não são exibidos no mapa. As posições cadastradas usam uma referência de 2048 × 2048; o seletor mostra coordenadas em pixels da imagem exibida, então ajuste-as proporcionalmente se a imagem tiver outras dimensões.

## Deploy

O workflow em `.github/workflows/deploy.yml` é executado em pushes para `main` ou manualmente pelo GitHub Actions. Ele instala as dependências, compila a aplicação, envia `dist/` por SSH para o servidor e verifica a disponibilidade do site. O workflow depende dos secrets `SSH_PRIVATE_KEY`, `SSH_KNOWN_HOSTS`, `SSH_HOST`, `SSH_USER` e `SSH_PORT` configurados no repositório.
