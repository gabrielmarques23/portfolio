# Portfólio · Gabriel Marques

Portfólio pessoal em React 18, Vite e styled-components. Interface editorial com seções claras e escuras, cards de vidro e navegação por âncoras que acompanha a rolagem.

## Desenvolvimento

```sh
npm install
npm run dev
```

## Verificações

```sh
npm run lint
npm run build
npm run preview
```

## Organização

- `src/pages/Details`: composição da página.
- `src/components`: componentes e estilos locais.
- `src/data/portfolio.js`: perfil, conteúdo de site/sobre/contato/rodapé, tecnologias, navegação e projetos com seus estudos de caso.
- `src/components/ProjectCaseStudy`: apresentação compartilhada dos estudos de caso, incluindo abertura, foco e capítulos por rolagem.
- `src/styles`: tema, estilos globais e superfície compartilhada dos cards.
- `imagens`: retratos WebP com transparência, foto de perfil e favicon.
- `public/images/autostore`: capturas reais usadas no estudo de caso.

Projetos usa uma cena ampla com texto à esquerda e cartões verticais à direita. AutoStore abre a seleção com a imagem de marca `brand-scene.jpeg` centralizada ao fundo; **Explorar o AutoStore** abre o estudo de caso completo, com desafio, solução, tecnologias e capítulos visuais. As capturas são imagens estáticas. Orbit Workspace e Nexo Studio usam artes CSS e continuam identificados como conceitos fictícios.

As setas percorrem os três projetos em ciclo. O fundo, texto, tecnologias e ação correspondem ao projeto selecionado; os dois restantes aparecem na fila. Clicar em um cartão apenas seleciona o projeto. A abertura de detalhes ou estudo de caso acontece pelo CTA. A barra indica a posição na seleção, sem autoplay. Não há navegação por wheel, captura de swipe ou alteração da rolagem vertical nativa.

Até 900px, a fila é ocultada e texto, CTA e controles ficam centralizados, com espaço inferior reservado ao Dock. Seleção por teclado e com movimento reduzido é instantânea. No desktop, a fila desloca 270px em 300ms após 10ms; o fundo usa crossfade de 400ms após 100ms. Cliques durante a troca atualizam a seleção e interrompem a animação anterior.

As interações de rolagem usam APIs nativas do navegador e respeitam a preferência por movimento reduzido. O retrato alterna avatar e foto pelo cursor em dispositivos compatíveis. Não há dependência de GSAP nem publicação automática.

O perfil informa dois anos de estudos acadêmicos e projetos pessoais, conforme confirmação do proprietário. O destaque fullstack descreve o foco em backend e interfaces; não representa uma contagem de entregas profissionais.

## Conteúdo e estudos de caso

Textos, e-mail e links ficam em `src/data/portfolio.js`. Os metadados de `site` também preenchem o HTML no desenvolvimento e no build pelo plugin local em `vite.config.js`.

Para adicionar um estudo de caso, inclua `caseStudy` no projeto. O objeto define um `id` único (usado na âncora), textos do cabeçalho, logo opcional, capítulos e textos do rodapé. Os dados de cada imagem incluem `src`, `alt`, `width` e `height`. Desafio, solução, tecnologias e links usam os campos do próprio projeto.

O fundo usa `sceneImage` quando configurado, com enquadramento e cor próprios; nos demais projetos, usa a imagem do projeto ou sua arte CSS. O cartão mantém a imagem do projeto ou sua arte CSS. A ação pode ser personalizada em `featured.actionLabel`; os destinos dos estudos de caso continuam definidos por `caseStudy.id`. A seleção é compartilhada com a página para manter âncoras e retorno de foco corretos, inclusive quando um case é aberto diretamente pela URL.

Cada capítulo aceita `layout: "overview"`, `"focus"` ou `"detail"`, um `closeup` opcional e `emphasis: true` para receber mais espaço na rolagem. O progresso do detalhe acompanha o capítulo `focus`, sem depender de seu nome ou posição. Casos sem capítulo `focus` também funcionam. Novos projetos com esse objeto recebem o mesmo botão, fechamento e suporte à âncora, sem condições específicas no componente.

A página tem um único `main`, com hero, Sobre, Projetos, estudos de caso e Contato. Cabeçalho, navegação e rodapé global ficam fora dele. O cabeçalho mantém seu espaço original no hero para preservar a composição visual.
