# Assets e prompts: Projetos Globe

## Direção e decisão

Não há geração necessária nesta missão. Reutilizar capturas AutoStore e arte CSS existente dos conceitos. Nunca usar fotografias de turismo como se fossem evidência de um projeto do Gabriel. Não converter a interface inteira de referência em imagem de fundo com textos embutidos. Logos, setas e indicadores permanecem HTML/SVG/CSS.

Prompt base apenas para eventual geração futura expressamente autorizada: “Crie uma imagem decorativa para portfólio de desenvolvimento, com composição editorial vertical, paleta azul fria e fundo escuro, iluminação discreta e área inferior sem detalhes para uma legenda em HTML. Sem palavras, logos, marcas, métricas, dashboards ou interfaces inventadas. A imagem deve ser identificada como ilustração e não como captura de produto. Não copie as fotografias da referência.” Nenhum prompt abaixo deve ser executado nesta missão; fidelidade por geração nunca é garantida.

## Inventário separado da referência Globe

| ID | Conteúdo e URL | Composição, função e limites |
|---|---|---|
| G1 | `https://globe-express.netlify.app/assets/images/large/saint-antonien-2000w.webp` | Alpes suíços, fundo da abertura do site vivo. Paisagem fria. Cenário amplo atrás de texto e fila. Não reutilizar no portfólio. |
| G2 | `https://globe-express.netlify.app/assets/images/large/japan-alps-2000w.webp` e `assets/images/small/japan-alps.webp` | Macaco japonês na água, retrato frontal central/direita, cinza frio e pele avermelhada. Fundo da captura fornecida e cartão no estado inicial. Recortes distintos, não duas imagens novas a gerar. |
| G3 | `https://globe-express.netlify.app/assets/images/small/morocco.webp` | Caravana horizontal no terço inferior, dunas laranja e céu azul com ampla área vazia superior; cartão vertical230×350. |
| G4 | `https://globe-express.netlify.app/assets/images/small/yosemite.webp` | Pessoa de costas, braços abertos, montanhas, cinza/azul; sujeito central, perspectiva distante; cartão vertical. |
| G5 | `https://globe-express.netlify.app/assets/images/small/los-lances.webp` | Praticante de esporte aquático à direita, equipamentos e mar, azul/cinza; enquadramento cortado à direita na captura. |
| G6 | `https://globe-express.netlify.app/assets/images/small/cappadocia.webp` | Destino Cappadocia, asset identificado no DOM, mas composição não examinada visualmente nesta sessão. Não inventar detalhes. |

Imagens G1–G6 são referência de enquadramento apenas. Não há prompt de reprodução fotográfica idêntica porque não serão produzidas nem utilizadas. A captura de2560×1290 não comprova resolução nativa dos assets. Ícone do globo, busca, download, bookmark, setas e redes são vetores; não gerar raster. Os cabeçalhos/rodapés do site vivo não pertencem ao escopo a reproduzir.

## Recursos disponíveis no portfólio

- **A1 catálogo:** `public/images/autostore/catalog.jpg`, captura de interface,1600×759 segundo metadados do componente. Fundo amplo e/ou cartão do AutoStore. Preservar enquadramento coerente; no cartão vertical, recortar intencionalmente um veículo e contexto de busca, sem fingir que a captura é vertical nativa.
- **A2 assistente:** `assistant.jpg`,1600×857; mostra catálogo/Corolla e chat. Alternativa para cena/preview; escala larga torna mensagens pequenas. Não usar como única prova legível de IA.
- **A3 conversa:** `conversation.jpg`,768×435; recorte real da conversa, reutilizar no case/preview próximo, sem gerar resposta nova.
- **A4 filtros:** `filter.jpg`,1600×701; seleção Sedan e veículos. Usado pelo case; não precisa novo asset para esta seção.
- **A5 detalhes:** `details.jpg`,1260×1280; captura alta de Corolla e formulário, melhor proporção natural para cartão, mas deve ser identificada como detalhe do AutoStore e não novo projeto.
- **A6 interesse:** `interest.jpg`,540×380; recorte do formulário, sem dados pessoais enviados; não tornar os campos da imagem interativos.
- **A7 logo:** `logo.png`,732×258; fundo escuro já incorporado. Não presumir transparência. Logo não substitui fotografia/captura como fundo fullbleed.
- **C1/C2 conceitos:** sem capturas próprias. Reutilizar arte CSS definida nos cartões e rótulos de conceito. Nenhum mockup inventado necessário.

Dimensões A1–A7 acima são verificadas na declaração atual dos componentes, não uma inspeção binária nova. Thor deve preservar aspect-ratio e confirmar arquivos antes de otimização. Imagens da seção com cover para efeito de cena são decorativas, alt vazio; a descrição factual fica no HTML e capturas completas no case.

## Prompts opcionais completos, fora da implementação atual

**C1 Orbit, somente se futuramente autorizada ilustração:** “Crie uma ilustração abstrata editorial vertical230:350 para um conceito fictício chamado Orbit, sem escrever o nome. Use geometria orbital em azul frio sobre preto azulado, materiais discretos e iluminação suave. Deixe o quarto inferior visualmente simples para legenda HTML. Não desenhe dashboard, tarefas, métricas, logo ou interface de aplicação. Não use fotografias turísticas. Exportação sugerida920×1400, sem transparência. Deve parecer ilustração de conceito, não produto implementado.” Referência a anexar: arte CSS atual capturada do cartão Orbit; nenhuma fotografia Globe necessária.

**C2 Nexo, somente se futuramente autorizada ilustração:** “Crie uma ilustração abstrata editorial vertical230:350 para um conceito fictício de estúdio, sem texto. Trabalhe planos arquitetônicos diagonais e recortes gráficos com azul escuro, azul frio e cinza, iluminação suave e composição limpa. Reserve quarto inferior para legenda HTML. Não desenhe website, dashboard, marca, cliente ou resultado de projeto. Não copie imagens de turismo da referência. Exportação sugerida920×1400, sem transparência. A imagem representa um estudo visual fictício.” Referência a anexar: arte CSS atual capturada do cartão Nexo. Geração futura pode demandar ajustes; não promete cópia exata.

Não há prompts para recriar A1–A7: são registros reais já disponíveis. Recorte, compressão e contraste localizado são operações de apresentação; regenerá-los destruiria sua função de evidência.
