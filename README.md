# Venda de lote em Barão de Cocais

Página de venda do lote 43, quadra 10, Cidade Nova, Barão de Cocais/MG.

Site: https://fdbento94-code.github.io/venda_lote_barao/

## Estrutura

```
index.html      conteúdo da página (textos, tabelas, fotos)
css/style.css   aparência (cores, fontes, layout), dividida em seções numeradas
js/main.js      botões ‹ › da galeria de fotos
img/            fotos do lote, mapa e og.jpg (imagem de pré-visualização do WhatsApp, 1200×630)
```

## Como editar

- **Preço, telefone ou textos:** edite direto no `index.html`. O preço aparece no topo,
  na ficha técnica, na barra fixa do rodapé e nas tags `og:` do `<head>`.
- **Trocar ou adicionar foto:** coloque o arquivo em `img/` e copie um bloco `<figure>`
  dentro de `<div class="gal">` no `index.html`.
- **Cores:** ficam nas variáveis no topo do `css/style.css` (seção 1).

O site é publicado pelo GitHub Pages a partir da branch principal; não há etapa de build.
