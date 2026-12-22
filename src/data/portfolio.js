export const portfolioData = {
  site: {
    title: "Gabriel Marques | Desenvolvimento fullstack e UI/UX",
    description: "Portfólio de Gabriel Marques, desenvolvedor fullstack e UI/UX em São Paulo. Conheça o AutoStore e seu estudo de caso.",
    monogram: "GM",
    brandSubtitle: "Fullstack e interfaces",
    professionalLabel: "Desenvolvimento fullstack e interfaces",
    headerLabel: "PORTFÓLIO",
    headerCta: { label: "LinkedIn", href: "https://www.linkedin.com/in/gabriel-marques23" },
    skipLink: { label: "Pular para os projetos", href: "#projects" },
  },

  about: {
    label: "Sobre & habilidades",
    title: "Engenharia e interfaces com identidade.",
    description: "Neste portfólio, apresento o AutoStore e as interfaces do catálogo, da busca e do atendimento.",
    link: { label: "Conheça os projetos", href: "#projects" },
  },

  contact: {
    label: "Contato",
    title: "Vamos construir algo juntos?",
    email: "gaab23.outlook@gmail.com",
    introduction: "Escreva para",
    invitation: "e me conte sobre a oportunidade ou o projeto.",
    actionLabel: "Enviar e-mail",
  },

  footer: {
    link: { label: "GitHub", href: "https://github.com/gabrielmarques23" },
  },

  profile: {
    name: "Gabriel Marques",
    role: "Desenvolvedor fullstack & UI/UX",
    statusText: "Disponível para novas oportunidades",
    available: true,
    location: "São Paulo, Brasil"
  },

  hero: {
    titlePrefix: "CÓDIGO COM",
    titleSerif: "intenção.",
    titleSuffix: "EXPERIÊNCIAS COM IDENTIDADE",
    description:
      "Desenvolvo aplicações web, do backend à interface."
  },

  metrics: [
    { label: "Estudos acadêmicos e projetos pessoais", value: "2 anos" },
    { label: "Backend e interfaces", value: "Fullstack" }
  ],

  stack: [
    "Git",
    "Java",
    "JavaScript",
    "Node.js",
    "React",
    "Styled Components",
    "TypeScript",
    "UI / UX Design"
  ],

  navigation: [
    { id: "home", label: "Início", icon: "Home", href: "#home" },
    { id: "skills", label: "Habilidades", icon: "Code", href: "#skills" },
    { id: "projects", label: "Projetos", icon: "Folder", href: "#projects" },
    { id: "contact", label: "Contato", icon: "Mail", href: "#contact" }
  ],

  projects: [
    {
      id: "autostore",
      title: "AutoStore",
      featured: {
        actionLabel: "Explorar o AutoStore",
        caption: "Captura real do catálogo.",
        evidenceLabel: "Atendimento com contexto",
      },
      category: "Aplicação full-stack · IA",
      demonstration: false,
      description: "Catálogo de veículos com busca e filtros, páginas de detalhes, assistente de IA baseado nos dados do catálogo e formulário de interesse.",
      art: "aura",
      image: "/images/autostore/catalog.jpg",
      sceneImage: {
        src: "/images/autostore/brand-scene.jpeg",
        fit: "contain",
        position: "50% 50%",
        background: "#000000",
      },
      caseStudy: {
        id: "autostore-case",
        label: "AutoStore · estudo de caso",
        title: "Do catálogo ao interesse.",
        description: "Busca, informação e atendimento em uma jornada de escolha de veículos.",
        logo: { src: "/images/autostore/logo.png", alt: "AutoStore", width: 732, height: 258 },
        chapters: [
          {
            id: "catalog", layout: "overview", label: "Explorar", title: "A escolha começa com clareza.",
            description: "Os cartões apresentam a foto de cada veículo, seu modelo, categoria e preço inicial. A busca e o filtro ficam acima da lista.",
            detail: "Catálogo de veículos",
            image: { src: "/images/autostore/catalog.jpg", width: 1600, height: 759, alt: "Catálogo AutoStore com busca, categorias e cartões de Corolla, Corolla Cross e Hilux." },
          },
          {
            id: "filter", layout: "overview", label: "Encontrar", title: "Menos ruído. Opções relevantes.",
            description: "Com a categoria Sedan selecionada, a lista mostra Corolla, Virtus e HB20S. A busca por modelo permite refinar a seleção.",
            detail: "Busca e categorias",
            image: { src: "/images/autostore/filter.jpg", width: 1600, height: 701, alt: "Filtro Sedan selecionado, exibindo os modelos Corolla, Virtus e HB20S." },
          },
          {
            id: "assistant", layout: "focus", emphasis: true, label: "Conversar", title: "O catálogo também responde.",
            description: "O assistente de IA usa os dados do catálogo para contextualizar a conversa. Na captura, ele responde à pergunta sobre o Corolla com disponibilidade, ano e preço.",
            detail: "Assistente com contexto",
            image: { src: "/images/autostore/assistant.jpg", width: 1600, height: 857, alt: "Busca por Corolla ao lado do assistente AutoStore, que responde uma pergunta sobre o veículo." },
            closeup: { src: "/images/autostore/conversation.jpg", width: 768, height: 435, alt: "Detalhe da conversa: o assistente informa que há um Toyota Corolla 2026 a partir de 160 mil reais." },
          },
          {
            id: "interest", layout: "detail", label: "Avançar", title: "Da informação ao próximo passo.",
            description: "A página do Corolla reúne especificações e um formulário de interesse, com campos para nome, e-mail ou telefone e uma mensagem opcional.",
            detail: "Detalhes e interesse",
            image: { src: "/images/autostore/details.jpg", width: 1260, height: 1280, alt: "Página do Corolla com foto, especificações e formulário para registrar interesse." },
            closeup: { src: "/images/autostore/interest.jpg", width: 540, height: 380, alt: "Detalhe do formulário com nome, e-mail ou telefone, mensagem opcional e botão Enviar interesse." },
          },
        ],
        footer: { title: "Interface e engenharia na mesma jornada.", linkLabel: "Explorar o código" },
      },
      challenge: "Desenvolver uma jornada de venda de veículos para um desafio técnico de hackathon, reunindo catálogo, atendimento e captura de leads.",
      solution: "Aplicação Next.js com consultas via Prisma, endpoints de chat e leads persistidos em PostgreSQL. O assistente combina recuperação por embeddings e similaridade com Google Gemini para contextualizar as respostas nos dados do catálogo.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Google Gemini"],
      links: [{ label: "Código no GitHub", href: "https://github.com/gabrielmarques23/AutoStore" }]
    },
    {
      id: "pronto-pra-vaga",
      title: "Pronto pra Vaga",
      featured: {
        actionLabel: "Explorar o Pronto pra Vaga",
        caption: "Captura da interface em desenvolvimento.",
        evidenceLabel: "Revisão assistida de currículos",
      },
      category: "Atendimento municipal · Em desenvolvimento",
      demonstration: false,
      description: "Ferramenta em desenvolvimento para apoiar o atendimento municipal na elaboração, revisão e entrega de currículos.",
      art: "aura",
      image: "/images/pronto-pra-vaga/amostra.webp",
      sceneImage: {
        src: "/images/pronto-pra-vaga/amostra.webp",
        fit: "cover",
        opacity: 0.42,
        position: "50% 50%",
      },
      caseStudy: {
        id: "pronto-pra-vaga-case",
        label: "Pronto pra Vaga · estudo de caso",
        title: "Currículos para o próximo passo.",
        description: "Uma plataforma em desenvolvimento para apoiar atendentes municipais na elaboração e revisão de currículos.",
        logo: { src: "/images/pronto-pra-vaga/logo.png", alt: "Pronto pra Vaga", width: 2048, height: 2048 },
        chapters: [
          {
            id: "platform", layout: "overview", label: "Apresentação", title: "Uma página para organizar o currículo.",
            description: "A amostra conceitual apresenta a interface de preenchimento e a prévia do currículo. A proposta inclui revisar as informações com o munícipe antes de imprimir, salvar em PDF ou copiar o texto.",
            detail: "Amostra conceitual da plataforma",
            image: { src: "/images/pronto-pra-vaga/amostra.webp", width: 1344, height: 756, alt: "Amostra conceitual do Pronto pra Vaga com a interface de preenchimento e prévia do currículo." },
          },
        ],
        footer: { title: "Uma ferramenta em desenvolvimento.", linkLabel: "Explorar o código" },
      },
      challenge: "Apoiar atendentes municipais na organização das informações profissionais de munícipes que procuram emprego.",
      solution: "Aplicação Next.js com React, TypeScript e Google Gemini para organizar as informações em um currículo, revisado pelo atendente junto ao munícipe antes da impressão, salvamento em PDF ou cópia como texto. Projeto em desenvolvimento.",
      technologies: ["Next.js", "React", "TypeScript", "Google Gemini"],
      links: [{ label: "Código no GitHub", href: "https://github.com/gabrielmarques23/pronto-pra-vaga" }],
    },
    {
      id: "orbit-workspace",
      title: "Orbit Workspace",
      featured: { actionLabel: "Explorar o Orbit Workspace" },
      category: "Produto digital",
      demonstration: true,
      description: "Um espaço de trabalho para organizar tarefas, conectar pessoas e acompanhar ideias.",
      art: "orbit",
      image: null,
      caseStudy: {
        id: "orbit-workspace-case",
        label: "Orbit Workspace · conceito fictício",
        title: "Um espaço para organizar o trabalho.",
        description: "Conceito de produto digital voltado à organização de tarefas e ideias em equipe.",
        chapters: [
          {
            id: "workspace", layout: "overview", art: "orbit", label: "Conceito", title: "Prioridades em um só lugar.",
            description: "A proposta reúne tarefas, pessoas e ideias em uma navegação direta, com prioridades visíveis para acompanhar o trabalho da equipe.",
            detail: "Identidade visual conceitual do Orbit Workspace",
          },
        ],
        footer: { title: "Conceito de produto digital." },
      },
      challenge: "Organizar tarefas e informações sem sobrecarregar a experiência de quem trabalha.",
      solution: "Navegação direta, prioridades visíveis e uma estrutura que acompanha o fluxo da equipe.",
      technologies: ["React", "TypeScript", "Node.js"],
      links: []
    },
    {
      id: "nexo-studio",
      title: "Nexo Studio",
      featured: { actionLabel: "Explorar o Nexo Studio" },
      category: "Experiência web",
      demonstration: true,
      description: "Uma presença digital editorial para um estúdio criativo, com foco em projetos e identidade.",
      art: "nexo",
      image: null,
      caseStudy: {
        id: "nexo-studio-case",
        label: "Nexo Studio · conceito fictício",
        title: "Uma vitrine para o estúdio criativo.",
        description: "Conceito de experiência web editorial com foco em projetos e identidade visual.",
        chapters: [
          {
            id: "editorial", layout: "overview", art: "nexo", label: "Conceito", title: "Cada projeto com seu espaço.",
            description: "A proposta usa composição editorial e imagens amplas para apresentar trabalhos criativos com identidade própria.",
            detail: "Identidade visual conceitual do Nexo Studio",
          },
        ],
        footer: { title: "Conceito de experiência web." },
      },
      challenge: "Apresentar trabalhos criativos com personalidade e espaço para cada história.",
      solution: "Composição editorial, imagens amplas e detalhes que se revelam conforme a exploração.",
      technologies: ["React", "Vite", "UI / UX"],
      links: []
    }
  ]
};
