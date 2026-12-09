# Projetos: reprodução da composição Globe Express

## Escopo e evidências

Missão: reproduzir na seção Projetos a composição e a troca de cartões da referência, preservando conteúdo do portfólio e abertura dos estudos de caso. Não reproduzir navegação, marca, textos ou fotografias de turismo. Este documento não implementa o componente.

- **Verificado:** site https://globe-express.netlify.app/ observado em Brave headless/Playwright em 07/12/2026, viewports CSS 1280×645, 2560×1290 e 390×844. Foram acionadas setas e lidos retângulos/CSS computado.
- **Verificado:** `/Users/gabmarques/Documents/Projetos/inspiracoes/globe-express-print.png`, 2560×1290 pixels, mostra Japão ativo; captura complementar `codex-clipboard-d9e98f6d-a241-42df-b9aa-b5c90e92c712.png`, 1218×558, determina conteúdo e CTA AutoStore a preservar.
- **Verificado:** imagens de evidência temporárias em `/tmp/globe-before.png`, `/tmp/globe-middle.png`, `/tmp/globe-after.png`, `/tmp/globe-mobile.png`. Caminhos temporários são apoio desta sessão, não dependências do produto.
- **Limitação:** a captura grande corresponde geometricamente a 2× os valores CSS observados em 1280×645, mas isso não comprova seu devicePixelRatio original. Na viewport CSS 2560 o site mantém cartão 230×350; não duplicar dimensões CSS por causa da resolução do arquivo.
- **Indisponível:** breakpoint exato de todas as media queries, autoplay, swipe e ação por wheel não foram comprovados. Não apresentá-los como comportamento da referência.

## Estrutura e geometria

**Verificado em 1280×645:** fundo preenche viewport; conteúdo principal x65, y60, largura1150 e altura549. Bloco de texto ocupa esquerda. Fila começa visualmente x565, y125. Cada cartão mede230×350px, raio20px, distância horizontal40px; passo270px. Segundo cartão x835, terceiro x1105, parcialmente cortado pelo limite direito. Proporção230/350 = 0,657. Controle de setas fica abaixo da fila e alinhado ao seu início; barra e número seguem à direita. Título principal branco, pesado, em caixa alta; texto branco em sans. Fonte computada Helvetica Neue/Helvetica/Arial, base16px. Caption e título do cartão ficam no rodapé sobre a imagem.

**Verificado na captura 2560×1290:** correspondentes em pixels da imagem: cartão460×700, raio aproximadamente40, gap80, primeiro cartão x1130/y250; texto x130, controles y1085 aproximadamente. Não confundir estes pixels de imagem com CSS.

**Proposto para implementação no portfólio:** seção full-bleed, isolada do restante do documento, com a cena como fundo e conteúdo esquerda/fila direita. Usar 230×350 CSS como referência de cartão em1280, gap40 e raio20. À esquerda manter categoria, AutoStore, descrição completa, tecnologias e CTA existente; título entre48–64px no desktop, texto16–18px/1,6, tecnologias14px. Reutilizar Creato Display e cores do portfólio: fundo #0c0c0e, branco #f4f4f6, secundário #b8b8c2 e azul #70B8FF. São substituições autorizadas pelo conteúdo solicitado, não cores extraídas da fotografia Globe.

Manter margem esquerda pelo menos espaço do dock +24px; em1280 o x65 da referência pode coincidir com o dock atual. Posicionamento final deve preservar leitura e clique, não encobrir dock. Container da fila pode cortar o terceiro cartão à direita; o documento não pode ganhar scroll horizontal. Não envolver tudo em um cartão de vidro adicional: a referência usa cena ampla com cartões separados. CTA continua botão azul pill, texto “Explorar o AutoStore” e seta sem quebra; nomes dinâmicos dos outros projetos usam dados existentes.

## Mecânica verificada e reprodução

- **Verificado:** clicar Próximo muda o texto da esquerda de Suíça para Japão, muda o fundo para Japão e desloca a fila um passo para esquerda. O cartão promovido sai da área visível da fila; os seguintes avançam. Não foi observado cartão crescendo até ocupar o fundo; não implementar morph como se fosse evidência.
- **Verificado por CSS computado:** wrapper usa `transform 0.3s 0.01s`; fundo usa `background 0.4s 0.1s`; sombra de cartão usa `box-shadow 0.2s 0.015s`. A leitura inicial/média/final confirma posições x565→295 do item promovido e x835→565 do seguinte. Easing computado não foi detalhado; não afirmar curva exata.
- **Proposto:** reproduzir deslocamento300ms com10ms de atraso e fundo com crossfade400ms após100ms, usando duas camadas de imagem/opacity em vez de depender da interpolação de `background-image`. Curva `ease` como aproximação explícita. Texto atualiza com seleção, sem entrada extra lenta ou stagger inventado. Não acrescentar tilt, pin de scroll vertical ou zoom permanente.
- **Proposto:** setas Anterior/Próximo controlam índice único; clique do cartão seleciona, CTA abre detalhes/case e não avança. O índice define fundo, texto, tecnologias e CTA juntos, sem conteúdo de projetos diferentes misturado. Ciclo de projetos deve ser decidido e documentado pelo Doutor Estranho; não duplicar conceitos para preencher artificialmente a fila.
- **Proposto:** barra indica posição na seleção, não tempo/autoplay. Sem autoplay e sem capturar wheel. Rotulagem acessível “Projeto 1 de 3”, ainda que visual mostre01.

## Assets e honestidade

AutoStore usa capturas existentes em `public/images/autostore`: catálogo para cena/primeiro enquadramento; conversa ou assistente para cartão de evidência. Imagens são capturas estáticas, não demo funcional. Fundo pode usar recorte ampliado e tratamento escuro localizado sob texto; captura completa continua disponível no case. Não exigir leitura de interface inteira dentro de230px. Para conceitos sem imagem, manter arte CSS própria e rótulo “Conceito fictício”, não inventar interface entregue, cliente, números ou tecnologias. O inventário e os limites estão em `prompts-imagens.md`.

## Responsividade e acessibilidade

**Verificado em390×844:** referência oculta toda a fila de cartões, centraliza título/descrição/CTA, mantém foto de fundo, duas setas e número. Não foi medido o breakpoint exato.

**Proposto:** abaixo de900px ou quando duas colunas deixam texto/CTA apertados, usar composição vertical/centrada equivalente, sem cartões, mas seleção continua nas setas. Em798px validar explicitamente. Não reduzir a fonte para forçar desktop. Se descrição exigir altura maior, seção cresce em fluxo; não cortar tecnologias nem CTA por altura fixa. Considerar safe-area e dock inferior, deixando pelo menos96px livres ao final de conteúdo/controles.

Botões nativos, rótulos acessíveis e área mínima44×44; foco visível, setas SVG decorativas. Projeto atual anunciado de modo breve com aria-live, sem anunciar descrição longa a cada frame. Caso preserve seleção por teclado, movimento deve ser instantâneo para essa modalidade. `prefers-reduced-motion` elimina translação/crossfade e mantém seleção/case completos. Não depender de hover para acesso. Preservar contrato atual `onCaseStudyChange`, ref de retorno ao trigger, hash e Escape dos cases.

## Critérios para Thor e Visão

1. Em1280×645, cartão aproximadamente230×350, gap40, composição esquerda + fila à direita e clipping do excedente; nenhuma expansão da página horizontal.
2. Capturas de abertura, ~150ms e fim após seta mostram avanço de uma posição, fundo e conteúdo correspondentes ao mesmo projeto. Não aceitar apenas teste de build como prova visual.
3. AutoStore mantém categoria, descrição factual, tecnologias e CTA que abre seu case real; outros projetos preservam suas próprias ações/labels.
4. Conceitos continuam identificados como fictícios em texto visível. Não atribuir capturas AutoStore a outro projeto.
5. Em798 e390, controles/CTA sem colisão, texto legível, dock sem sobreposição funcional; no estado sem movimento seleção é imediata e completa.
6. Setas, teclado, CTA, fechar, foco de retorno e deep link do case funcionam. Trocas rápidas não deixam fundo ou título atrasados.
7. Não introduzir autoplay/swipe/scrolljacking nem alterar hero, retrato ribbon, Sobre, Skills ou Contato nesta missão.
