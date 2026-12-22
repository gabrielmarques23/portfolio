# Gabriel Marques · Portfólio

**Desenvolvimento fullstack e interfaces digitais.**

Reuni meus projetos e estudos de caso neste portfólio interativo, com animações que acompanham a rolagem.

![Página inicial do portfólio com título, retrato e estudos de interface](docs/media/hero.png)

## A experiência

A página usa tipografia editorial e superfícies translúcidas. Na abertura, o título e os estudos de interface se deslocam conforme a página rola.

### Movimento na rolagem

![Elementos da abertura se deslocam durante a rolagem](docs/media/hero-scroll.gif)

### Retrato interativo

![O cursor revela partes da foto sobre o avatar](docs/media/portrait-reveal.gif)

Ao mover o mouse sobre o avatar, o cursor revela a foto. Uma máscara SVG controla essa transição.

### Exploração de projetos

![Seleção de projetos e mudança da cena em destaque](docs/media/projetos.gif)

Ao selecionar um projeto, o fundo, a descrição e o botão de acesso ao estudo de caso mudam. Os estudos apresentam o contexto do projeto em capítulos visuais.

## Projetos em destaque

### AutoStore

Catálogo de veículos com busca, filtros e páginas de detalhes. O assistente de IA usa os dados do catálogo para responder às perguntas.

![Capítulo do estudo de caso AutoStore com o catálogo de veículos](docs/media/autostore-case.png)

[Ver código do AutoStore](https://github.com/gabrielmarques23/AutoStore)

### Pronto pra Vaga

Plataforma em desenvolvimento para apoiar atendentes municipais na elaboração e revisão de currículos.

[Ver código do Pronto pra Vaga](https://github.com/gabrielmarques23/pronto-pra-vaga)

### Orbit Workspace e Nexo Studio

São dois conceitos fictícios. Orbit Workspace propõe um espaço de trabalho em equipe, enquanto Nexo Studio explora a apresentação editorial dos projetos de um estúdio criativo.

## Tecnologias e decisões

| Recurso | Aplicação no portfólio |
| --- | --- |
| React | Componentes reutilizáveis, estado e gerenciamento de foco |
| JavaScript | Interações, seleção de projetos e acompanhamento da rolagem |
| styled-components | Estilos por componente, tema e adaptações de layout |
| Vite | Desenvolvimento, build e metadados do HTML |
| Web Animations API | Animações de entrada e transições |

Os textos e os capítulos dos projetos ficam em `src/data/portfolio.js`. Um mesmo componente monta os estudos de caso a partir desses dados.

A interface inclui navegação por teclado, indicação de foco, textos alternativos e suporte à preferência por movimento reduzido.

## Contato

[LinkedIn](https://www.linkedin.com/in/gabriel-marques23) · [GitHub](https://github.com/gabrielmarques23) · [E-mail](mailto:gaab23.outlook@gmail.com)
