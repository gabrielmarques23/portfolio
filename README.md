# Gabriel Marques · Portfólio

**Desenvolvimento fullstack e interfaces digitais.**

Um portfólio interativo que apresenta meu trabalho por meio de projetos, estudos de caso e uma experiência visual guiada pela rolagem.

![Página inicial do portfólio com título, retrato e estudos de interface](docs/media/hero.png)

## A experiência

A composição combina tipografia editorial, superfícies translúcidas e movimento para conectar identidade visual e navegação.

### Movimento na rolagem

![Elementos da abertura se deslocam durante a rolagem](docs/media/hero-scroll.gif)

### Retrato interativo

![O cursor revela partes da foto sobre o avatar](docs/media/portrait-reveal.gif)

Em dispositivos com mouse, o movimento do cursor revela a fotografia por meio de uma máscara SVG.

### Exploração de projetos

![Seleção de projetos e mudança da cena em destaque](docs/media/projetos.gif)

A seleção atualiza a cena, a descrição e a ação do projeto. Cada estudo de caso reúne contexto e capítulos visuais.

## Projetos em destaque

### AutoStore

Catálogo de veículos com busca, filtros, detalhes e assistente de IA contextualizado pelos dados do catálogo.

![Capítulo do estudo de caso AutoStore com o catálogo de veículos](docs/media/autostore-case.png)

[Ver código do AutoStore](https://github.com/gabrielmarques23/AutoStore)

### Pronto pra Vaga

Plataforma em desenvolvimento para apoiar atendentes municipais na elaboração e revisão de currículos.

[Ver código do Pronto pra Vaga](https://github.com/gabrielmarques23/pronto-pra-vaga)

### Orbit Workspace e Nexo Studio

Conceitos fictícios que exploram, respectivamente, a organização do trabalho em equipe e a apresentação editorial de um estúdio criativo.

## Tecnologias e decisões

| Recurso | Aplicação no portfólio |
| --- | --- |
| React | Componentes reutilizáveis, estado e gerenciamento de foco |
| JavaScript | Interações, seleção de projetos e acompanhamento da rolagem |
| styled-components | Estilos por componente, tema e adaptações de layout |
| Vite | Desenvolvimento, build e metadados do HTML |
| Web Animations API | Animações de entrada e transições |

Os conteúdos dos projetos ficam centralizados em `src/data/portfolio.js`. Os estudos de caso compartilham componentes e recebem seus capítulos pelos dados.

A interface inclui navegação por teclado, indicação de foco, textos alternativos e suporte à preferência por movimento reduzido.

## Contato

[LinkedIn](https://www.linkedin.com/in/gabriel-marques23) · [GitHub](https://github.com/gabrielmarques23) · [E-mail](mailto:gaab23.outlook@gmail.com)
