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

Os estilos partem de uma base para celular. Os layouts em duas colunas e os recursos mais amplos são ativados a partir de `820px`; cabeçalhos, áreas seguras do aparelho e navegação se adaptam a celulares, tablets e computadores.

A página oferece:

- navegação fixa na parte inferior em telas menores;
- navegação superior em telas maiores;
- checklist interativo durante a sessão;
- orientações pastorais em acordeões nativos, linha do tempo e encaminhamento para o atendimento paroquial;
- quatro roteiros prontos na página da celebração (uma ou várias crianças, fora ou dentro da Missa);
- personalização dos dados desativada para preservar o uso como landing page.

## Manutenção do roteiro da celebração

Em `index.html`, a seção `#pastoral` mantém as orientações canônicas separadas dos percursos e prazos locais; confirme estes últimos com a secretaria paroquial antes de atualizá-los. Em `celebracao.html`, procure os comentários `ROTEIRO 1/4` a `ROTEIRO 4/4`: cada bloco contém um texto completo e independente para a combinação escolhida (uma ou várias crianças, fora ou dentro da Missa). Edite diretamente o roteiro correspondente e preserve os atributos `data-rite-index`, usados pela navegação dos seis momentos.

Em `js/main.js`, `setRiteFormat` apenas seleciona o bloco HTML e as orientações correspondentes; não compõe nem altera as orações. O material é um roteiro de apoio e deve ser conferido com o Ritual aprovado e a equipe celebrativa.

## Imagens

Os cabeçalhos das duas páginas usam atualmente os arquivos:

- `images/brasao-diocese.png`;
- `images/logo-catedral.png`.

As imagens usam transparência real (canal alfa), e o CSS aplica um contorno branco ao redor da parte visível dos PNGs.

Como os logos aparecem em espaços de 64 × 64 px, use PNGs com cerca de 512 px no lado maior para boa nitidez em telas de alta densidade. Mantendo as proporções aproximadas das imagens atuais, os tamanhos são 512 × 606 px para o brasão da Diocese e 512 × 485 px para o logo da Catedral. Deixe uma margem transparente discreta, cerca de 8% em cada lado, e preserve a proporção oficial do desenho. O texto alternativo deve continuar descrevendo cada marca.

Para novos recursos, use nomes descritivos em letras minúsculas, por exemplo:

- `batismo-agua.webp`;
- `cirio-pascal.webp`.

Prefira `SVG` para logotipos vetoriais e `WebP` ou `JPEG` para fotografias. As imagens dos cabeçalhos usam `object-fit: contain` para não cortar brasões ou marcas.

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
