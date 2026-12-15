export const brand = {
  name: "VÉRTICE",
  legalName: "Vértice Consultoria",
  tagline: "Estratégia que faz a empresa avançar.",
  description: "Ajudamos empresas ambiciosas a ganhar clareza, melhorar o desempenho e crescer de forma sustentável.",
  email: "dev.united.vidal@gmail.com",
  phone: "+55 (21) 97083-3843",
  phoneHref: "tel:+5521970833843",
  address: "Rua Visconde de Pirajá, 550, sala 802, Ipanema, Rio de Janeiro, RJ 22410-003",
  hours: "Segunda a sexta, 9h às 18h",
};

export const navLinks = [
  { label: "Serviços", href: "/servicos" },
  { label: "Por que a Vértice", href: "/sobre" },
  { label: "Preços", href: "/precos" },
  { label: "Nosso processo", href: "/processo" },
  { label: "Equipe", href: "/equipe" },
  { label: "Contato", href: "/contato" },
];

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
];

export const services = [
  {
    slug: "estrategia",
    title: "Estratégia de negócio",
    summary: "Defina uma direção clara, encontre oportunidades de crescimento e alinhe a empresa ao que realmente importa.",
    lead: "Construa uma direção que as pessoas entendem e que o negócio consegue executar.",
    included: ["Diagnóstico do negócio", "Prioridades estratégicas", "Mapa de oportunidades", "Roteiro de ação"],
    image: "/images/service-strategy.jpg",
    imageAlt: "Reunião de estratégia em volta de uma mesa",
  },
  {
    slug: "operacoes",
    title: "Excelência operacional",
    summary: "Melhore processos, reduza atritos e crie formas mais eficientes de as pessoas e os times trabalharem.",
    lead: "Torne a empresa mais eficiente melhorando os sistemas e processos por trás do trabalho.",
    included: ["Revisão de processos", "Melhoria de fluxos", "Recomendações de modelo operacional", "Indicadores de desempenho"],
    image: "/images/service-operations.jpg",
    imageAlt: "Equipe trabalhando com notebooks em um escritório",
  },
  {
    slug: "mercado",
    title: "Pesquisa e inteligência de mercado",
    summary: "Entenda clientes, concorrentes e o mercado para decidir com mais segurança.",
    lead: "Decida com mais segurança entendendo melhor clientes, concorrentes e movimentos do mercado.",
    included: ["Panorama do mercado", "Análise de concorrentes", "Visão do cliente", "Avaliação de oportunidades"],
    image: "/images/service-research.jpg",
    imageAlt: "Pessoa analisando gráficos em um tablet",
  },
  {
    slug: "digital",
    title: "Transformação digital",
    summary: "Faça a tecnologia trabalhar a favor do negócio com planejamento, processos e adoção prática.",
    lead: "Planeje e adote formas digitais de trabalhar que geram resultado real para o negócio.",
    included: ["Diagnóstico de maturidade digital", "Mapa de oportunidades em tecnologia", "Planejamento da mudança", "Roteiro de adoção"],
    image: "/images/service-digital.jpg",
    imageAlt: "Mesa vista de cima com notebook e acessórios",
  },
];

export const team = [
  {
    name: "Rafael Moreira",
    role: "Sócio-diretor",
    image: "/images/team-1.jpg",
    bio: "Rafael trabalha com lideranças para esclarecer a estratégia, alinhar prioridades e montar planos de crescimento sustentável.",
  },
  {
    name: "Camila Duarte",
    role: "Diretora de estratégia",
    image: "/images/team-2.jpg",
    bio: "Camila ajuda empresas a entender oportunidades de mercado e a transformar análises em decisões estratégicas focadas.",
  },
  {
    name: "André Nogueira",
    role: "Consultor de operações",
    image: "/images/team-3.jpg",
    bio: "André cuida de modelos operacionais, melhoria de processos e sistemas que ajudam os times a trabalhar melhor.",
  },
  {
    name: "Juliana Prado",
    role: "Líder de transformação digital",
    image: "/images/team-4.jpg",
    bio: "Juliana ajuda organizações a planejar a mudança digital com foco em resultado, adoção e entrega prática.",
  },
];

export const industries = [
  "Serviços profissionais",
  "Varejo e consumo",
  "Logística",
  "Tecnologia",
  "Saúde",
  "Hotelaria",
  "Indústria",
  "Serviços financeiros",
];

export const serviceOptions = [
  { value: "estrategia", label: "Estratégia de negócio" },
  { value: "operacoes", label: "Operações" },
  { value: "mercado", label: "Pesquisa de mercado" },
  { value: "digital", label: "Transformação digital" },
  { value: "consultoria-continua", label: "Consultoria contínua" },
  { value: "outro", label: "Outro" },
];

export const home = {
  hero: {
    eyebrow: "Consultoria empresarial e de gestão",
    title: "Fortaleça sua empresa.",
    accent: "Avance com confiança.",
    body: "A Vértice ajuda times ambiciosos a transformar desafios complexos em estratégias claras e práticas. De operações mais inteligentes ao crescimento sustentável, trazemos a visão e a direção para o seu próximo passo valer a pena.",
    primary: { label: "Agendar consultoria", href: "/contato" },
    secondary: { label: "Entenda como funciona", href: "/processo" },
    trust: "Experiência prática. Direção clara. Progresso mensurável.",
    focusCard: { label: "Foco do trimestre", value: "4 prioridades" },
    progressCard: { label: "Avanço do plano", value: "76%", caption: "Marcos em dia neste trimestre" },
  },
  trusted: {
    title: "A escolha de quem está construindo o próximo passo",
    body: "Trabalhamos lado a lado com fundadores, lideranças e empresas em crescimento para gerar progresso duradouro.",
  },
  why: {
    eyebrow: "O diferencial Vértice",
    title: "Mais do que conselhos.",
    accent: "Parceria no progresso.",
    intro: "A estratégia certa precisa ir além do papel. Conectamos a visão de longo prazo aos passos práticos que fazem o negócio avançar.",
    badge: { value: "15+", label: "Anos de experiência somada" },
    image: "/images/about.jpg",
    imageAlt: "Equipe reunida em um escritório iluminado",
    items: [
      { title: "Estratégia feita para você", body: "Seu negócio tem objetivos, pessoas e desafios próprios. Montamos recomendações para a sua realidade, não um manual genérico." },
      { title: "Direção clara e acionável", body: "Transformamos questões complexas em prioridades, roteiros práticos e decisões que o time consegue executar." },
      { title: "Olhar experiente", body: "Uma visão de fora, raciocínio estruturado e orientação para a liderança enxergar riscos e oportunidades com clareza." },
      { title: "Progresso que dá para medir", body: "Definimos resultados e marcos claros para você entender o que está mudando e onde focar em seguida." },
    ],
  },
  services: {
    eyebrow: "O que fazemos",
    title: "A experiência certa para",
    accent: "o próximo desafio do seu negócio.",
    intro: "Seja para revisar a direção ou melhorar a forma de trabalhar, a Vértice traz estrutura e visão para o próximo passo.",
    cta: { label: "Ver todos os serviços", href: "/servicos" },
  },
  testimonials: {
    eyebrow: "O que dizem os clientes",
    title: "Decisões melhores.",
    accent: "Mais tração.",
    intro: "A melhor medida do nosso trabalho é o progresso que nossos clientes conquistam.",
    items: [
      { quote: "“A Vértice nos ajudou a dar um passo atrás, focar nas prioridades certas e transformar planos em um roteiro que o time inteiro entendeu.”", name: "Marcelo Antunes", role: "Diretor-geral, Grupo Ponteira", image: "/images/client-1.jpg" },
      { quote: "“O diagnóstico de operações trouxe três mudanças claras. Seis meses depois, o time gasta menos tempo em repasses e mais tempo com clientes.”", name: "Beatriz Lemos", role: "COO, Rota Sul Logística", image: "/images/client-2.jpg" },
      { quote: "“Eles fizeram perguntas melhores do que as que fazíamos a nós mesmos. Saímos de cada sessão com decisões, responsáveis e um próximo passo.”", name: "Helena Vasques", role: "Fundadora, Lume & Co.", image: "/images/client-3.jpg" },
    ],
  },
  expect: {
    eyebrow: "O que esperar",
    title: "Apoio cuidadoso,",
    accent: "da primeira conversa ao plano final.",
    intro: "Todo projeto segue os mesmos pilares: foco, clareza e resultados práticos que o seu time consegue assumir.",
    items: [
      { title: "Sessões de consultoria focadas", body: "Conversas estruturadas que vão direto às questões mais importantes do negócio." },
      { title: "Recomendações sob medida", body: "Orientação pensada para seus objetivos, recursos e contexto de operação." },
      { title: "Raciocínio baseado em dados", body: "Uma visão equilibrada entre evidências, experiência e contexto comercial." },
      { title: "Plano de ação prático", body: "Próximos passos, responsáveis e marcos claros, não apenas uma apresentação." },
      { title: "Entrega colaborativa", body: "Trabalhamos com o seu time para construir entendimento, alinhamento e ritmo." },
      { title: "Acompanhamento contínuo", body: "Mantenha o foco enquanto as prioridades mudam e novos desafios surgem." },
    ],
  },
  process: {
    eyebrow: "Um caminho claro",
    title: "Da primeira conversa",
    accent: "ao progresso real.",
    steps: [
      { title: "Comece com uma conversa", body: "Conte onde você está, o que está travando e aonde quer chegar. Primeiro ouvimos, depois fazemos as perguntas certas." },
      { title: "Desenhe a estratégia certa", body: "Avaliamos o cenário, identificamos as oportunidades de maior valor e montamos um plano prático para seus objetivos." },
      { title: "Coloque o plano em ação", body: "Ajudamos o time a ir da decisão à entrega, revisar o progresso e ajustar a rota conforme o negócio evolui." },
    ],
    primary: { label: "Começar uma conversa", href: "/contato" },
    secondary: { label: "Conheça o processo", href: "/processo" },
  },
  impact: {
    eyebrow: "O valor da clareza",
    title: "O progresso começa",
    accent: "pelo foco certo.",
    intro: "Acreditamos que consultoria precisa gerar avanço visível. Veja a experiência por trás de cada projeto da Vértice.",
    stats: [
      { value: "15+", progress: 0.72, title: "Anos de experiência somada", body: "Em estratégia, operações, pesquisa e mudança digital." },
      { value: "30+", progress: 0.72, title: "Workshops de estratégia realizados", body: "Sessões conduzidas com fundadores e lideranças." },
      { value: "12", progress: 0.72, title: "Setores atendidos", body: "De serviços profissionais a varejo, logística e tecnologia." },
      { value: "90%", progress: 0.8, title: "Satisfação dos clientes", body: "Com base na avaliação dos times ao fim de cada projeto." },
    ],
  },
  team: {
    eyebrow: "As pessoas por trás da visão",
    title: "Pessoas atentas.",
    accent: "Experiência prática.",
    intro: "Conheça os consultores que trazem um novo olhar, raciocínio estruturado e compromisso em fazer o seu negócio avançar.",
    cta: { label: "Conheça a equipe", href: "/equipe" },
  },
  faq: {
    eyebrow: "FAQ",
    title: "Perguntas,",
    accent: "respondidas.",
    intro: "Tudo o que você precisa saber antes de começar. Não encontrou o que procurava? Nosso time responde com prazer.",
    image: "/images/faq.jpg",
    imageAlt: "Consultores conversando em volta de uma mesa",
    cta: { label: "Fale com a gente", href: "/contato" },
    items: [
      { q: "Com que tipo de empresa vocês trabalham?", a: "Atendemos startups, pequenas e médias empresas e times consolidados que estão lidando com crescimento, mudança ou desafios operacionais." },
      { q: "Em quais setores vocês são especialistas?", a: "Nossa abordagem se adapta a diferentes setores. Começamos entendendo o mercado, o modelo de negócio e o contexto operacional antes de recomendar uma direção." },
      { q: "Quanto tempo dura um projeto de consultoria?", a: "Depende do escopo. Uma sessão estratégica acontece em uma semana; um roteiro de crescimento costuma levar de 4 a 8 semanas." },
      { q: "As recomendações serão feitas para o nosso negócio?", a: "Sim. Cada recomendação parte dos seus objetivos, recursos e restrições. Não trabalhamos com modelos prontos." },
      { q: "Podemos trabalhar com a Vértice de forma contínua?", a: "Sim. Muitos clientes seguem com um acompanhamento mensal depois do primeiro projeto para manter o ritmo de execução." },
      { q: "Como começamos?", a: "Envie uma mensagem pelo formulário. Respondemos em até um dia útil para agendar uma primeira conversa sem custo." },
    ],
  },
  cta: {
    title: "Pronto para dar",
    accent: "o próximo passo?",
    body: "Conte o que você quer alcançar. Vamos ajudar a identificar o primeiro passo certo.",
    button: { label: "Vamos conversar", href: "/contato" },
  },
  contact: {
    eyebrow: "Fale com a gente",
    title: "Comece uma",
    accent: "conversa.",
    intro: "Conte um pouco sobre o seu negócio e seus objetivos. Lemos cada mensagem pessoalmente e respondemos em até um dia útil.",
    formTitle: "Comece uma conversa",
  },
};

export const servicesPage = {
  meta: {
    title: "Serviços de consultoria empresarial",
    description:
      "Estratégia, operações, pesquisa de mercado e transformação digital. Veja como a Vértice transforma desafios de negócio em planos práticos.",
  },
  hero: {
    eyebrow: "Nossos serviços",
    title: "Clareza para",
    accent: "desafios complexos de negócio.",
    body: "Cada fase da empresa traz novas perguntas. A Vértice ajuda você a encontrar as respostas, definir prioridades e transformar oportunidades em ação prática.",
    cta: { label: "Fale com um consultor", href: "/contato" },
    chip: "Quatro frentes. Um plano.",
    image: "/images/services-hero.jpg",
    imageAlt: "Dois consultores discutindo ideias em frente a um quadro branco",
  },
  header: {
    eyebrow: "O que fazemos",
    title: "Experiência que transforma",
    accent: "análise em ação.",
    intro: "Cada projeto parte dos seus objetivos. Veja como ajudamos lideranças a avançar em quatro frentes principais.",
  },
  cta: {
    title: "Não sabe do que sua empresa",
    accent: "precisa agora?",
    body: "Comece com uma conversa. Ajudamos a definir o desafio e a identificar o próximo passo mais útil.",
    button: { label: "Agendar conversa inicial", href: "/contato" },
  },
};

export const aboutPage = {
  meta: {
    title: "Sobre a consultoria Vértice",
    description:
      "Missão, abordagem e valores da Vértice: consultoria empresarial que transforma desafios complexos em prioridades claras e ação.",
  },
  hero: {
    eyebrow: "Sobre a Vértice",
    title: "Toda boa estratégia começa",
    accent: "entendendo o seu negócio.",
    body: "Acreditamos que a melhor consultoria é colaborativa, clara e prática. Por isso cada projeto começa ouvindo de verdade as pessoas, os desafios e as metas.",
    cta: { label: "Trabalhe com a gente", href: "/contato" },
    chip: "Clareza. Calma. Real.",
    image: "/images/sobre-hero.jpg",
    imageAlt: "Equipe reunida em volta de uma mesa de reuniões com laptops",
  },
  mission: {
    eyebrow: "Nossa missão",
    statement: "Tornar o progresso das empresas mais alcançável, transformando desafios complexos em prioridades claras e ação prática.",
  },
  approach: {
    eyebrow: "Nossa abordagem",
    steps: [
      "Ouvir com atenção.",
      "Entender o contexto.",
      "Questionar suposições.",
      "Focar no que importa.",
      "Montar um plano que o time consegue executar.",
    ],
  },
  values: {
    eyebrow: "Nossos valores",
    title: "O que guia",
    accent: "cada projeto.",
    intro: "Quatro princípios definem como pensamos, como trabalhamos com o seu time e como medimos o sucesso.",
    items: [
      { title: "Clareza", body: "Tornamos ideias complexas mais fáceis de entender e de colocar em prática." },
      { title: "Integridade", body: "Falamos com franqueza, protegemos a confiança e defendemos o que é certo para o cliente." },
      { title: "Parceria", body: "Trabalhamos junto com as suas pessoas, não por cima delas." },
      { title: "Progresso", body: "Valorizamos resultados que fazem diferença, não atividade por si só." },
    ],
  },
  impact: {
    eyebrow: "O valor da clareza",
    title: "Experiência por trás",
    accent: "de cada recomendação.",
    intro: "Um retrato da visão que o nosso time leva para cada projeto.",
  },
  cta: {
    title: "Vamos avançar,",
    accent: "juntos.",
    body: "Conheça as pessoas por trás da Vértice e veja como o nosso time pode apoiar o próximo passo do seu negócio.",
    button: { label: "Conheça a equipe", href: "/equipe" },
  },
};

export type Plan = {
  name: string;
  description: string;
  price: string;
  unit: string;
  features: string[];
  cta: { label: string; href: string };
  badge?: string;
};

export const pricingPage = {
  meta: {
    title: "Preços de consultoria e formatos",
    description:
      "Sessão estratégica, rota de avanço ou acompanhamento contínuo. Valores iniciais e formatos de consultoria da Vértice, com proposta escrita.",
  },
  hero: {
    eyebrow: "Formatos de trabalho",
    title: "O nível certo de apoio",
    accent: "para o seu próximo passo.",
    body: "Comece com algo pontual ou construa uma parceria de longo prazo. Indicamos o formato ideal com base nas suas metas, no prazo e no escopo.",
    cta: { label: "Proposta sob medida", href: "/contato" },
    chip: "Preço claro. Proposta escrita.",
    image: "/images/pricing-hero.jpg",
    imageAlt: "Três profissionais revisando e assinando uma proposta em uma mesa",
  },
  plans: {
    eyebrow: "Formas simples de trabalhar juntos",
    title: "Escolha um ponto de partida.",
    accent: "O resto a gente ajusta.",
    featured: 1,
    items: [
      {
        name: "Sessão Estratégica",
        description: "Uma sessão de trabalho focada para esclarecer um desafio, testar uma ideia ou definir as próximas prioridades.",
        price: "R$ 1.490",
        unit: "Valor inicial · por sessão",
        features: ["Questionário prévio de diagnóstico", "Consultoria de 90 minutos", "Resumo das recomendações", "Próximos passos sugeridos"],
        cta: { label: "Agendar sessão estratégica", href: "/contato" },
      },
      {
        name: "Rota de Avanço",
        badge: "Mais popular",
        description: "Um projeto estruturado para empresas prontas para definir um caminho de crescimento mais claro.",
        price: "R$ 7.500",
        unit: "Valor inicial · por projeto",
        features: ["Análise do negócio e do mercado", "Mapa de oportunidades e prioridades", "Roteiro estratégico", "Apresentação para a liderança"],
        cta: { label: "Conversar sobre a rota", href: "/contato" },
      },
      {
        name: "Acompanhamento Contínuo",
        description: "Apoio estratégico recorrente para líderes que querem um parceiro experiente enquanto executam.",
        price: "Sob medida",
        unit: "Projeto personalizado",
        features: ["Reuniões de acompanhamento", "Revisão de progresso e prioridades", "Apoio à tomada de decisão", "Recomendações contínuas"],
        cta: { label: "Falar com o time", href: "/contato" },
      },
    ] satisfies Plan[],
    note: "Todos os valores são pontos de partida, em reais. O investimento final depende do escopo, da complexidade e do prazo. Uma proposta escrita confirma entregas e valores antes de começar.",
  },
  faq: {
    eyebrow: "Dúvidas sobre preços",
    title: "Boas perguntas",
    accent: "antes de fechar negócio.",
    intro: "Respostas claras sobre escopo, valores e como começar.",
    cta: { label: "Pedir proposta sob medida", href: "/contato" },
    items: [
      {
        q: "Posso pedir um escopo personalizado?",
        a: "Sim. Se nenhum formato encaixa exatamente, montamos uma proposta a partir dos seus objetivos, do prazo e do orçamento disponível.",
      },
      {
        q: "Os valores listados são finais?",
        a: "São pontos de partida. O valor final é confirmado em uma proposta escrita, depois de entendermos o escopo e a complexidade do projeto.",
      },
      {
        q: "Posso começar com uma única sessão?",
        a: "Pode. Muitos clientes começam pela Sessão Estratégica e só depois decidem se faz sentido avançar para um projeto maior.",
      },
    ],
  },
  cta: {
    title: "Precisa de algo",
    accent: "mais personalizado?",
    body: "Conte seus objetivos e restrições. Desenhamos um formato de trabalho e enviamos uma proposta por escrito.",
    button: { label: "Pedir proposta sob medida", href: "/contato" },
  },
};

export const processPage = {
  meta: {
    title: "Processo de consultoria",
    description:
      "Descobrir, definir e entregar: como a Vértice conduz projetos de consultoria e os compromissos com cada cliente.",
  },
  hero: {
    eyebrow: "Nosso processo",
    title: "Um método cuidadoso.",
    accent: "Um caminho prático para avançar.",
    body: "Deixamos o trabalho claro desde o início, para o seu time saber o que estamos resolvendo, por que isso importa e o que vem a seguir.",
    cta: { label: "Comece seu projeto", href: "/contato" },
    chip: "Descobrir. Definir. Entregar.",
    image: "/images/process-hero.jpg",
    imageAlt: "Duas pessoas desenhando um plano em um quadro branco",
  },
  phases: {
    eyebrow: "Três fases claras",
    title: "Da descoberta",
    accent: "à entrega.",
    intro: "Todo projeto segue a mesma estrutura, ajustada ao tamanho do seu desafio.",
    steps: [
      { title: "Descobrir", body: "Entendemos o seu negócio, as metas, os desafios e o contexto por trás das próximas decisões." },
      { title: "Definir", body: "Transformamos o que aprendemos em um conjunto focado de prioridades, recomendações e indicadores de sucesso." },
      { title: "Entregar", body: "Trabalhamos com o seu time para colocar o plano em prática, revisar o progresso e ajustar onde for preciso." },
    ],
  },
  expect: {
    eyebrow: "O que você pode esperar",
    title: "Um processo visível,",
    accent: "mensurável e confiável.",
    intro: "Cinco compromissos que assumimos com cada cliente, da primeira conversa à revisão final.",
    items: [
      { title: "Comunicação clara", body: "Você sempre sabe no que estamos trabalhando, o que aprendemos e o que vem depois." },
      { title: "Escopo e marcos combinados", body: "Confirmamos objetivos, entregas e prazos por escrito antes de o trabalho começar." },
      { title: "Sessões colaborativas", body: "Seu time participa do começo ao fim, então o raciocínio é compartilhado e o plano é de todos." },
      { title: "Entregas práticas", body: "Roteiros, recomendações e ferramentas que as suas pessoas usam já no dia seguinte." },
      { title: "Revisões de progresso", body: "Encontros agendados para medir o avanço em relação às metas e ajustar a abordagem." },
    ],
  },
  cta: {
    title: "Pronto para começar",
    accent: "o seu projeto?",
    body: "Conte onde você está hoje. Desenhamos um próximo passo claro e indicamos o formato de trabalho certo.",
    button: { label: "Comece seu projeto", href: "/contato" },
  },
};

export const teamPage = {
  meta: {
    title: "Equipe de consultores",
    description:
      "Conheça os consultores da Vértice em estratégia, operações, pesquisa de mercado e transformação digital.",
  },
  hero: {
    eyebrow: "Nossas pessoas",
    title: "Visões diferentes,",
    accent: "focadas no seu progresso.",
    body: "Nosso time une visão estratégica, curiosidade analítica e um jeito prático de resolver desafios.",
    cta: { label: "Trabalhe com o nosso time", href: "/contato" },
    chip: "Estratégia. Operações. Digital.",
    image: "/images/team-hero.jpg",
    imageAlt: "Quatro colegas sorrindo em volta de um laptop em uma mesa de trabalho",
  },
  profiles: {
    eyebrow: "Conheça a equipe",
    title: "Pessoas atentas.",
    accent: "Experiência prática.",
    intro: "Cada consultor traz uma especialidade própria, e todo projeto aproveita a visão do time inteiro.",
  },
  values: {
    eyebrow: "Como trabalhamos",
    title: "Valores compartilhados,",
    accent: "padrões consistentes.",
    intro: "Seja quem for liderar o seu projeto, você pode esperar os mesmos princípios.",
  },
  cta: {
    title: "Tem um desafio",
    accent: "para o nosso time?",
    body: "Conte no que você está trabalhando e indicamos o consultor e o formato certos para começar.",
    button: { label: "Fale com a equipe", href: "/contato" },
  },
};

export const budgetOptions = [
  { value: "nao-sei", label: "Ainda não sei" },
  { value: "ate-5k", label: "Até R$ 5 mil" },
  { value: "5k-20k", label: "R$ 5 mil a R$ 20 mil" },
  { value: "20k-50k", label: "R$ 20 mil a R$ 50 mil" },
  { value: "50k-mais", label: "Acima de R$ 50 mil" },
];

export const contactPage = {
  meta: {
    title: "Contato — agende uma consultoria",
    description:
      "Fale com a Vértice por formulário, e-mail ou telefone. Analise seu desafio e agende uma conversa. Resposta em até um dia útil.",
  },
  hero: {
    eyebrow: "Fale com a gente",
    title: "Vamos falar sobre o que vem a seguir",
    accent: "para o seu negócio.",
    body: "Conte um pouco sobre suas metas ou o desafio que você está enfrentando. Lemos a sua mensagem e respondemos em até um dia útil.",
    chip: "Resposta em até um dia útil",
    image: "/images/contact-hero.jpg",
    imageAlt: "Aperto de mãos entre duas pessoas em uma mesa de reunião",
  },
  details: {
    eyebrow: "Canais de contato",
    title: "Vai ser bom",
    accent: "falar com você.",
    intro: "Prefere e-mail ou telefone? Fale direto com o time pelos canais abaixo.",
  },
  form: {
    title: "Envie uma mensagem",
  },
  office: {
    eyebrow: "Localização",
    title: "Visite nosso",
    accent: "escritório.",
    intro: "Vai nos encontrar pessoalmente? Avise antes para combinarmos um horário.",
    cta: { label: "Agendar uma reunião", href: "#formulario" },
    image: "/images/office.jpg",
    imageAlt: "Sala de reuniões com mesa redonda e vista para a cidade",
    line1: "Rua Visconde de Pirajá, 550, sala 802",
    line2: "Ipanema, Rio de Janeiro, RJ 22410-003",
  },
};

export const notFoundPage = {
  meta: {
    title: "Página não encontrada",
    description: "O endereço que você procura pode ter mudado ou não existir mais.",
  },
  badge: "Erro 404",
  title: "Parece que esta página",
  accent: "resolveu seguir outra direção.",
  intro: "O endereço que você procura pode ter mudado ou não existir mais. Vamos te ajudar a voltar ao caminho.",
  primary: { label: "Voltar ao início", href: "/" },
  secondary: { label: "Fale conosco", href: "/contato" },
};
