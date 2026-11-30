# Guia Litúrgico e Pastoral do Batismo das Crianças

[Guia Litúrgico e pastoral](https://catedralsrn.github.io/guia.liturgico.pastoral/)

	

Site responsivo com páginas complementares: preparação para pais e padrinhos e formação dos agentes da Pastoral do Batismo, além do roteiro do dia da celebração.

## Estrutura

- `index.html`: preparação para pais e padrinhos, informações paroquiais, encontros e símbolos.
- `formacao/index.html`: formação dos agentes da Pastoral do Batismo, com roteiros para conduzir os encontros com as famílias; disponível em `/formacao`.
- `celebracao/index.html`: página temporária de construção da área da celebração; os links de início e formação retornam à página de origem.
- `celebracao/roteiro-em-revisao.html`: cópia preservada do roteiro anterior, ainda em revisão e não publicada nos menus.
- `celebracao.html`: endereço legado que encaminha para a página de construção.
- `css/styles.css`: temas, tipografia, espaçamento e layouts responsivos.
- `js/main.js`: personalização, navegação, checklist, símbolos e estados da interface.
- `images/`: imagens da paróquia, da diocese e futuros recursos visuais.
- `README.md`: instruções de uso e manutenção.

O projeto não depende de processo de compilação. A página pode ser aberta diretamente no navegador ou publicada pelo GitHub Pages.

## Layout

Os estilos partem de uma base para celular. Os layouts em duas colunas e os recursos mais amplos são ativados a partir de `820px`; cabeçalhos, áreas seguras do aparelho e navegação se adaptam a celulares, tablets e computadores nas páginas de preparação, formação e celebração.

As páginas de preparação e formação oferecem:

- navegação fixa na parte inferior em telas menores;
- navegação superior em telas maiores;
- checklist interativo durante a sessão;
- orientações pastorais em acordeões nativos, linha do tempo e encaminhamento para o atendimento paroquial;
- quatro roteiros prontos estão preservados na cópia de referência da celebração (uma ou várias crianças, fora ou dentro da Missa).

## Manutenção do roteiro da celebração

Em `index.html`, a seção `#pastoral` mantém as orientações canônicas separadas dos percursos e prazos locais; confirme estes últimos com a secretaria paroquial antes de atualizá-los. O roteiro anterior foi preservado em `celebracao/roteiro-em-revisao.html`; procure os comentários `ROTEIRO 1/4` a `ROTEIRO 4/4` para localizar cada texto completo. Ele permanece como referência, não como roteiro aprovado para uso. Quando a celebração for corrigida e aprovada, publique o conteúdo em `celebracao/index.html`.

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

O acesso público ao Dia da Celebração está temporariamente em construção em `celebracao/index.html`. O endereço antigo `celebracao.html` encaminha para essa página. Os links nas páginas inicial e de formação incluem a origem para que o botão de retorno leve ao lugar de onde a pessoa veio.

As seções de preparação ficam em `index.html`, dentro de `<main>`. Para reorganizá-las no futuro:

1. identifique a seção pelo atributo `id`;
2. mova todo o bloco `<section>...</section>`;
3. atualize os links dos menus superior e móvel;
4. confirme os resultados no celular e no desktop.

Não altere o conteúdo de uma seção para reorganizá-la.
