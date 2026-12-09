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
      category: "Aplicação full-stack · IA",
      demonstration: false,
      description: "Catálogo de veículos com busca e filtros, páginas de detalhes, assistente de IA baseado nos dados do catálogo e formulário de interesse.",
      art: "aura",
      image: "/images/autostore/catalog.jpg",
      caseStudy: "#autostore-case",
      challenge: "Desenvolver uma jornada de venda de veículos para um desafio técnico de hackathon, reunindo catálogo, atendimento e captura de leads.",
      solution: "Aplicação Next.js com consultas via Prisma, endpoints de chat e leads persistidos em PostgreSQL. O assistente combina recuperação por embeddings e similaridade com Google Gemini para contextualizar as respostas nos dados do catálogo.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Google Gemini"],
      links: [{ label: "Código no GitHub", href: "https://github.com/gabrielmarques23/AutoStore" }]
    },
    {
      id: "orbit-workspace",
      title: "Orbit Workspace",
      category: "Produto digital",
      demonstration: true,
      description: "Um espaço de trabalho para organizar tarefas, conectar pessoas e acompanhar ideias.",
      art: "orbit",
      image: null,
      challenge: "Organizar tarefas e informações sem sobrecarregar a experiência de quem trabalha.",
      solution: "Navegação direta, prioridades visíveis e uma estrutura que acompanha o fluxo da equipe.",
      technologies: ["React", "TypeScript", "Node.js"],
      links: []
    },
    {
      id: "nexo-studio",
      title: "Nexo Studio",
      category: "Experiência web",
      demonstration: true,
      description: "Uma presença digital editorial para um estúdio criativo, com foco em projetos e identidade.",
      art: "nexo",
      image: null,
      challenge: "Apresentar trabalhos criativos com personalidade e espaço para cada história.",
      solution: "Composição editorial, imagens amplas e detalhes que se revelam conforme a exploração.",
      technologies: ["React", "Vite", "UI / UX"],
      links: []
    }
  ]
};
