# Guia Litúrgico e Pastoral do Batismo das Crianças

Página responsiva com roteiro litúrgico, encontros de preparação, símbolos batismais, requisitos pastorais e informações da paróquia.

## Estrutura

- `index.html`: preparação pastoral, informações da paróquia, encontros e símbolos.
- `celebracao.html`: roteiro passo a passo do dia da celebração.
- `css/styles.css`: temas claro e escuro, tipografia, espaçamento e layouts responsivos.
- `js/main.js`: personalização, navegação, checklist, símbolos e estados da interface.
- `images/`: imagens da paróquia, da diocese e futuros recursos visuais.
- `README.md`: instruções de uso e manutenção.

O projeto não depende de processo de compilação. A página pode ser aberta diretamente no navegador ou publicada pelo GitHub Pages.

## Layout

Os estilos partem de uma base para celular. Os layouts em duas colunas e os recursos mais amplos são ativados a partir de `820px`.

A página oferece:

- navegação fixa na parte inferior em telas menores;
- navegação superior em telas maiores;
- checklist interativo durante a sessão;
- personalização dos dados desativada para preservar o uso como landing page.

## Imagens

Coloque os arquivos em `images/` e use nomes descritivos em letras minúsculas, por exemplo:

- `diocese-logo.svg`;
- `paroquia-logo.png`;
- `batismo-agua.webp`;
- `cirio-pascal.webp`.

Use `SVG` para logotipos e `WebP` ou `JPEG` para fotografias. Preserve proporções originais e forneça texto alternativo em `alt`.

Os espaços superiores já reservados no cabeçalho são os logotipos da Diocese e da Paróquia.

## Alterar a ordem das seções

Esta etapa foi deliberadamente separada de outra mudança no projeto.

O Dia da Celebração está em `celebracao.html` para facilitar o uso durante o rito.

As seções de preparação ficam em `index.html`, dentro de `<main>`. Para reorganizá-las no futuro:

1. identifique a seção pelo atributo `id`;
2. mova todo o bloco `<section>...</section>`;
3. atualize os links dos menus superior e móvel;
4. confirme os resultados no celular e no desktop.

Não altere o conteúdo de uma seção para reorganizá-la.

## Publicação

1. Envie `index.html`, `css/styles.css`, `js/main.js` e `images/` ao repositório.
2. No GitHub, abra **Settings** > **Pages**.
3. Selecione a branch principal em **Build and deployment**.
4. Aguarde a publicação do endereço fornecido pelo GitHub.
