# 🕊️ Guia Litúrgico e Pastoral do Batismo das Crianças

Este repositório contém o código-fonte completo e modular do **Site Interativo do Batismo das Crianças**.

## 📁 Estrutura de Arquivos

- `index.html`: Página principal (HTML5 semântico)
- `css/styles.css`: Estilos visuais, variáveis de cores e layouts responsivos
- `js/main.js`: Interatividade (abas, modais e navegação móvel)
- `images/`: Pasta para imagens (logotipos da paróquia e diocese)
- `README.md`: Instruções de publicação e personalização

---

## 🔀 Como Alterar a Ordem das Seções

Caso queira alterar a sequência em que os conteúdos aparecem (por exemplo, colocar os **Símbolos** antes do **Ritual**):

1. Abra o arquivo `index.html` em qualquer editor de código (VS Code, Notepad++, etc.).
2. Localize os blocos de seção claramente identificados com comentários:
   - `<!-- SEÇÃO: RITUAL LITÚRGICO -->` (`<section id="ritual">`)
   - `<!-- SEÇÃO: TEOLOGIA DOS SÍMBOLOS -->` (`<section id="simbolos">`)
   - `<!-- SEÇÃO: PAIS E PADRINHOS -->` (`<section id="guia-coracao">`)
   - `<!-- SEÇÃO: INFORMAÇÕES PAROQUIAIS -->` (`<section id="pastoral">`)
3. Recorte todo o bloco `<section ...> ... </section>` que deseja mover e cole na nova posição dentro da tag `<main>`.
4. Em seguida, reordene os links no **menu superior** (`<nav class="chapter-nav">`) e no **menu fixo de celular** (`<nav class="mobile-bottom-bar">`) para corresponder à nova ordem.

---

## 🏛️ Como Personalizar os Dados da Paróquia

No final de `index.html`, na seção `<section id="pastoral">`:
- Altere o nome da Paróquia e da Diocese.
- Atualize os horários das Missas, Batismos e Atendimento da Secretaria.
- Atualize os telefones, e-mail e endereço.
- Para inserir as logomarcas, coloque os arquivos de imagem na pasta `images/` e atualize as tags `<img>` correspondentes.

---

## 🌐 Como Publicar no GitHub Pages (Passo a Passo)

1. Crie um repositório no seu GitHub (ex: `guia-batismo`).
2. Envie todos os arquivos (`index.html`, pasta `css/`, pasta `js/`, pasta `images/`).
3. No GitHub, vá em **Settings** > **Pages**.
4. Em **Build and deployment** > **Branch**, selecione `main` (ou `master`) e salve.
5. Em instantes, seu site estará no ar gratuitamente no link fornecido pelo GitHub!
