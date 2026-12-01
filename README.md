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
- `src/data/portfolio.js`: conteúdo, tecnologias e navegação.
- `src/styles`: tema, estilos globais e superfície compartilhada dos cards.
- `imagens`: retratos WebP com transparência, foto de perfil e favicon.
- `public/images/autostore`: capturas reais usadas no estudo de caso.

AutoStore é o projeto real em destaque, com link para o repositório e capturas do catálogo, filtros, assistente de IA e formulário de interesse. O botão **Mais informações** abre o estudo de caso completo, com desafio, solução, tecnologias e capítulos visuais. As capturas são imagens estáticas. Orbit Workspace e Nexo Studio estão identificados como projetos demonstrativos.

As interações de rolagem usam APIs nativas do navegador e respeitam a preferência por movimento reduzido. O retrato alterna avatar e foto pelo cursor em dispositivos compatíveis. Não há dependência de GSAP nem publicação automática.

O perfil informa dois anos de estudos acadêmicos e projetos pessoais, conforme confirmação do proprietário. O destaque fullstack descreve o foco em backend e interfaces; não representa uma contagem de entregas profissionais.
