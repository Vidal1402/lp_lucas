export const brand = {
  name: "LUCA",
  legalName: "Luca",
  tagline: "Sua multa analisada. Seu recurso preparado.",
  description:
    "Plataforma digital para analisar multas de trânsito e preparar recursos administrativos com mais clareza e menos burocracia.",
  email: "dev.united.vidal@gmail.com",
  phone: "+55 (21) 97083-3843",
  phoneHref: "tel:+5521970833843",
  address: "Rua Visconde de Pirajá, 550, sala 802, Ipanema, Rio de Janeiro, RJ 22410-003",
  hours: "Segunda a sexta, 9h às 18h",
};

export const navLinks = [
  { label: "Serviços", href: "/servicos" },
  { label: "Por que a Luca", href: "/sobre" },
  { label: "Planos", href: "/precos" },
  { label: "Como funciona", href: "/processo" },
  { label: "Recursos", href: "/equipe" },
  { label: "Contato", href: "/contato" },
];

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
];

export const services = [
  {
    slug: "leitura",
    title: "Leitura da notificação",
    summary: "Envie a notificação da multa e a plataforma organiza os dados principais da infração para análise.",
    lead: "Transforme o papel da multa em informação clara para o próximo passo.",
    included: ["Upload da notificação", "Extração dos dados da infração", "Organização das informações", "Resumo objetivo do caso"],
    image: "/images/service-strategy.jpg",
    imageAlt: "Pessoa revisando documentos e informações em um tablet",
  },
  {
    slug: "analise",
    title: "Análise automatizada",
    summary: "A plataforma cruza as informações da multa para ajudar a enxergar pontos que merecem atenção na contestação.",
    lead: "Antes de pagar, entenda o que a notificação realmente mostra.",
    included: ["Leitura estruturada da infração", "Checagem de inconsistências aparentes", "Organização dos pontos relevantes", "Base para decisão informada"],
    image: "/images/service-operations.jpg",
    imageAlt: "Tela com análise de informações e anotações",
  },
  {
    slug: "fundamentos",
    title: "Fundamentos para contestar",
    summary: "Quando houver elementos úteis, a plataforma aponta possíveis caminhos de defesa administrativa com linguagem acessível.",
    lead: "Veja com mais clareza se existem motivos para recorrer da multa.",
    included: ["Indicação de pontos de atenção", "Orientação em linguagem simples", "Contexto da defesa prévia e do recurso", "Sugestões para revisão do motorista"],
    image: "/images/service-research.jpg",
    imageAlt: "Pessoa analisando detalhes de um documento impresso",
  },
  {
    slug: "recurso",
    title: "Elaboração do recurso",
    summary: "Com base na análise, a plataforma ajuda a montar um recurso administrativo personalizado para você revisar e usar.",
    lead: "Menos burocracia na hora de preparar a contestação da multa.",
    included: ["Estrutura do recurso administrativo", "Texto personalizado ao caso", "Checklist de documentos", "Arquivo pronto para sua revisão"],
    image: "/images/service-digital.jpg",
    imageAlt: "Notebook aberto com documento sendo revisado",
  },
];

/** Pilares da plataforma — não são perfis de equipe reais. */
export const team = [
  {
    name: "Leitura inteligente",
    role: "Notificação",
    image: "/images/team-1.jpg",
    bio: "Organiza os dados da multa a partir da notificação enviada pelo motorista.",
  },
  {
    name: "Análise objetiva",
    role: "Inconsistências",
    image: "/images/team-2.jpg",
    bio: "Ajuda a identificar informações e possíveis fundamentos para contestação.",
  },
  {
    name: "Recurso estruturado",
    role: "Defesa administrativa",
    image: "/images/team-3.jpg",
    bio: "Prepara um rascunho de recurso administrativo para você revisar antes de usar.",
  },
  {
    name: "Processo simples",
    role: "Experiência do motorista",
    image: "/images/team-4.jpg",
    bio: "Simplifica etapas que costumam ser confusas para quem não tem conhecimento jurídico.",
  },
];

export const industries = [
  "Radar e velocidade",
  "Estacionamento",
  "Faixa exclusiva",
  "Semáforo",
  "Cinto de segurança",
  "Uso de celular",
  "Documentação",
  "Outras infrações",
];

export const serviceOptions = [
  { value: "leitura", label: "Análise da notificação" },
  { value: "analise", label: "Análise de inconsistências" },
  { value: "fundamentos", label: "Fundamentos para contestar" },
  { value: "recurso", label: "Elaboração de recurso" },
  { value: "duvida", label: "Dúvida sobre prazo ou documentos" },
  { value: "outro", label: "Outro" },
];

export const home = {
  hero: {
    eyebrow: "Análise de multas e recursos de trânsito",
    title: "Recebeu uma multa?",
    accent: "Não aceite sem analisar.",
    body: "A Luca ajuda motoristas a analisar notificações de multa, identificar possíveis fundamentos para contestação e preparar recursos administrativos com mais clareza e menos burocracia.",
    primary: { label: "Analisar minha multa", href: "/contato" },
    secondary: { label: "Entenda como funciona", href: "/processo" },
    trust: "Análise objetiva. Recurso estruturado. Você no controle.",
    focusCard: { label: "Fluxo da análise", value: "4 etapas" },
    progressCard: { label: "Pronto para revisar", value: "100%", caption: "Recurso gerado para sua conferência" },
  },
  trusted: {
    title: "Feita para quem quer entender a multa antes de pagar",
    body: "Se você recebeu uma notificação e quer saber se existem motivos para recorrer, a Luca organiza a análise e simplifica a preparação do recurso.",
  },
  why: {
    eyebrow: "Por que a Luca",
    title: "Menos burocracia.",
    accent: "Mais clareza para recorrer.",
    intro: "Contestação de multa não precisa ser um labirinto. A plataforma automatiza a leitura da notificação e ajuda a transformar informação em um recurso administrativo revisável.",
    badge: { value: "4", label: "Etapas claras até o recurso" },
    image: "/images/why-burocracia-v2.jpg",
    imageAlt: "Profissional cercado por papéis e documentos voando em um escritório caótico",
    items: [
      { title: "Análise antes do pagamento", body: "Entenda a notificação e veja se há pontos relevantes para uma contestação administrativa." },
      { title: "Automação com linguagem simples", body: "A plataforma lê e organiza os dados da infração sem exigir conhecimento técnico ou jurídico." },
      { title: "Fundamentos possíveis em destaque", body: "Quando houver elementos úteis, você vê indicações claras para avaliar a defesa da multa." },
      { title: "Recurso pronto para revisar", body: "O texto sai estruturado para você conferir, ajustar se quiser e seguir com o protocolo no órgão competente." },
    ],
  },
  services: {
    eyebrow: "O que a plataforma faz",
    title: "Da notificação",
    accent: "ao recurso administrativo.",
    intro: "Quatro frentes conectadas para analisar a multa e preparar a contestação com mais praticidade.",
    cta: { label: "Ver todos os serviços", href: "/servicos" },
  },
  testimonials: {
    eyebrow: "Situações comuns",
    title: "Antes de pagar,",
    accent: "vale analisar.",
    intro: "Exemplos de momentos em que motoristas buscam clareza sobre a multa e o recurso. Não são depoimentos de clientes.",
    items: [
      {
        quote:
          "“Recebi a notificação e não sabia se havia erro nos dados ou prazo para a defesa prévia. Queria entender antes de pagar.”",
        name: "Situação típica",
        role: "Notificação recente",
        image: "/images/client-1.jpg",
      },
      {
        quote:
          "“Achei a multa indevida, mas não sabia por onde começar o recurso à JARI nem quais documentos reunir.”",
        name: "Situação típica",
        role: "Dúvida sobre recurso",
        image: "/images/client-2.jpg",
      },
      {
        quote:
          "“Queria um texto de contestação organizado, em linguagem clara, para revisar e protocolar no órgão certo.”",
        name: "Situação típica",
        role: "Preparação do recurso",
        image: "/images/client-3.jpg",
      },
    ],
  },
  expect: {
    eyebrow: "O que esperar",
    title: "Um fluxo simples,",
    accent: "do envio ao recurso.",
    intro: "A Luca foi pensada para motoristas que querem praticidade na análise e na elaboração da contestação.",
    items: [
      { title: "Envio da notificação", body: "Você compartilha a multa que recebeu para a plataforma iniciar a leitura." },
      { title: "Análise das informações", body: "Os dados da infração são organizados para facilitar a compreensão do caso." },
      { title: "Pontos de atenção", body: "A plataforma destaca possíveis inconsistências e fundamentos úteis para contestar." },
      { title: "Recurso personalizado", body: "Um texto administrativo estruturado é preparado para a sua revisão." },
      { title: "Você decide o próximo passo", body: "A decisão de protocolar e o julgamento continuam com você e com o órgão responsável." },
      { title: "Linguagem acessível", body: "Sem juridiquês desnecessário: o foco é clareza para o motorista." },
    ],
  },
  process: {
    eyebrow: "Como funciona",
    title: "Da notificação",
    accent: "ao recurso pronto para revisar.",
    steps: [
      {
        title: "Envie sua notificação",
        body: "Compartilhe a multa recebida. Quanto mais completa a informação, mais clara fica a análise.",
      },
      {
        title: "A plataforma analisa",
        body: "Os dados da infração são lidos e organizados para identificar pontos relevantes à contestação.",
      },
      {
        title: "Revise o recurso",
        body: "Você recebe um recurso administrativo estruturado para conferir e utilizar no processo administrativo.",
      },
    ],
    primary: { label: "Começar análise", href: "/contato" },
    secondary: { label: "Ver o processo completo", href: "/processo" },
  },
  impact: {
    eyebrow: "Clareza no processo",
    title: "Recorrer de multa",
    accent: "com mais inteligência.",
    intro: "Quatro etapas objetivas para transformar uma notificação em um recurso administrativo revisável.",
    stats: [
      { value: "1", progress: 0.7, title: "Envio da multa", body: "Você compartilha a notificação para iniciar a análise." },
      { value: "2", progress: 0.75, title: "Análise automatizada", body: "A plataforma organiza os dados e aponta pontos de atenção." },
      { value: "3", progress: 0.8, title: "Fundamentos possíveis", body: "Quando houver base, os caminhos de contestação ficam mais claros." },
      { value: "4", progress: 0.85, title: "Recurso preparado", body: "O texto sai estruturado para sua revisão antes de qualquer protocolo." },
    ],
  },
  team: {
    eyebrow: "Recursos da plataforma",
    title: "Ferramentas claras.",
    accent: "Foco no motorista.",
    intro: "Conheça os pilares que sustentam a análise da multa e a preparação do recurso administrativo.",
    cta: { label: "Ver os recursos", href: "/equipe" },
  },
  faq: {
    eyebrow: "FAQ",
    title: "Dúvidas sobre",
    accent: "recorrer de multa.",
    intro: "Respostas objetivas sobre análise, prazos, documentos e o papel da plataforma. Sem promessa de cancelamento.",
    image: "/images/faq.jpg",
    imageAlt: "Pessoa lendo com atenção um documento de notificação",
    cta: { label: "Analisar minha multa", href: "/contato" },
    items: [
      {
        q: "Qualquer multa pode ser contestada?",
        a: "Em tese, o motorista pode apresentar defesa ou recurso no processo administrativo, observados os prazos e as regras do órgão autuador. Nem toda contestação resulta em cancelamento. A Luca ajuda a analisar a notificação e a preparar o recurso; o julgamento é do órgão competente.",
      },
      {
        q: "Como funciona o processo de recurso?",
        a: "Em geral há etapas como notificação da autuação, defesa prévia (quando cabível), lavratura do auto e, depois, recurso a órgãos como a JARI e, em alguns casos, instância seguinte. Prazos e nomes podem variar conforme o órgão. A plataforma organiza a análise e a redação do recurso para você revisar.",
      },
      {
        q: "Quanto tempo tenho para recorrer?",
        a: "O prazo costuma vir indicado na própria notificação ou nas comunicações do órgão autuador. Ele varia por etapa e por órgão. Confira sempre a data e as instruções do documento que você recebeu.",
      },
      {
        q: "Quais documentos preciso apresentar?",
        a: "Em regra: notificação ou auto de infração, documento do veículo, documento do condutor e, quando fizer sentido, provas que sustentem a contestação (fotos, comprovantes, etc.). A lista exata depende do caso e do órgão.",
      },
      {
        q: "Preciso de advogado para recorrer?",
        a: "A defesa administrativa em geral pode ser feita pelo próprio interessado. Em casos complexos, orientação jurídica profissional pode ser útil. A Luca não substitui advogado: ela automatiza análise e elaboração de recurso para sua revisão.",
      },
      {
        q: "O recurso garante o cancelamento da multa?",
        a: "Não. Nenhum recurso garante cancelamento. A plataforma auxilia na análise e na preparação do texto; a decisão final cabe ao órgão que julga o processo administrativo.",
      },
    ],
  },
  cta: {
    title: "Antes de pagar,",
    accent: "analise sua multa.",
    body: "Envie a notificação, entenda possíveis fundamentos e prepare um recurso administrativo com mais clareza.",
    button: { label: "Quero contestar minha multa", href: "/contato" },
  },
  contact: {
    eyebrow: "Comece agora",
    title: "Analise sua",
    accent: "multa com a Luca.",
    intro: "Conte o que aconteceu e envie os dados da notificação. Retornamos para orientar o próximo passo da análise.",
    formTitle: "Quero analisar minha multa",
  },
};

export const servicesPage = {
  meta: {
    title: "Serviços de análise e recurso de multa",
    description:
      "Leitura da notificação, análise automatizada, fundamentos para contestar e elaboração de recurso administrativo de trânsito com a Luca.",
  },
  hero: {
    eyebrow: "Nossos serviços",
    title: "Tudo o que você precisa",
    accent: "para analisar e recorrer.",
    body: "Da leitura da notificação à preparação do recurso administrativo: um fluxo pensado para motoristas que querem clareza antes de pagar a multa.",
    cta: { label: "Começar análise", href: "/contato" },
    chip: "Análise. Fundamentos. Recurso.",
    image: "/images/services-hero.jpg",
    imageAlt: "Duas pessoas revisando informações em um quadro e em documentos",
  },
  header: {
    eyebrow: "O que fazemos",
    title: "Quatro frentes para",
    accent: "contestar com mais clareza.",
    intro: "Cada etapa da plataforma existe para simplificar a contestação de multas de trânsito.",
  },
  cta: {
    title: "Não sabe por onde",
    accent: "começar a contestação?",
    body: "Comece pela análise da notificação. Ajudamos a organizar o caso e a preparar o recurso para a sua revisão.",
    button: { label: "Analisar minha multa", href: "/contato" },
  },
};

export const aboutPage = {
  meta: {
    title: "Sobre a Luca — análise de multas",
    description:
      "Conheça a missão da Luca: simplificar a análise de multas de trânsito e a elaboração de recursos administrativos para motoristas.",
  },
  hero: {
    eyebrow: "Sobre a Luca",
    title: "Recorrer de multa",
    accent: "não precisa ser complicado.",
    body: "Criamos a Luca para motoristas que receberam uma multa e querem entender, com linguagem simples, se existem motivos para contestar — e como preparar o recurso.",
    cta: { label: "Conhecer a plataforma", href: "/contato" },
    chip: "Clareza. Automação. Controle.",
    image: "/images/sobre-hero.jpg",
    imageAlt: "Pessoas conversando sobre documentos em uma mesa de trabalho",
  },
  mission: {
    eyebrow: "Nossa missão",
    statement:
      "Tornar a análise de multas e a preparação de recursos administrativos mais acessíveis, claras e práticas para o motorista.",
  },
  approach: {
    eyebrow: "Nossa abordagem",
    steps: [
      "Partir da notificação real do motorista.",
      "Organizar os dados da infração.",
      "Destacar possíveis fundamentos de contestação.",
      "Preparar um recurso revisável.",
      "Deixar a decisão final com o motorista e o órgão julgador.",
    ],
  },
  values: {
    eyebrow: "Nossos princípios",
    title: "O que guia",
    accent: "cada análise.",
    intro: "Quatro princípios que orientam a comunicação e o produto — sem promessas de resultado jurídico.",
    items: [
      { title: "Clareza", body: "Explicamos o essencial da multa e do recurso em linguagem que o motorista entende." },
      { title: "Transparência", body: "Não prometemos cancelamento. Mostramos o que a análise encontrou e o que cabe a você decidir." },
      { title: "Praticidade", body: "Automatizamos etapas chatas para reduzir burocracia na contestação." },
      { title: "Responsabilidade", body: "O recurso é uma ferramenta de apoio; o julgamento permanece com o órgão competente." },
    ],
  },
  impact: {
    eyebrow: "O valor da análise",
    title: "Entender a multa",
    accent: "antes de pagar.",
    intro: "Um retrato do fluxo que a plataforma oferece a cada notificação enviada.",
  },
  cta: {
    title: "Pronto para analisar",
    accent: "sua multa?",
    body: "Veja os recursos da plataforma e comece pela leitura da sua notificação.",
    button: { label: "Ver os recursos", href: "/equipe" },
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
    title: "Planos para analisar e recorrer de multa",
    description:
      "Formatos de uso da Luca para análise de multa e preparação de recurso administrativo. Valores sob consulta — fale conosco.",
  },
  hero: {
    eyebrow: "Formatos de uso",
    title: "Escolha como começar",
    accent: "a análise da sua multa.",
    body: "Preserve a praticidade: comece pela análise pontual ou combine etapas até a elaboração do recurso. Valores e condições são confirmados no contato — não listamos preços inventados.",
    cta: { label: "Falar sobre meu caso", href: "/contato" },
    chip: "Sob consulta. Sem surpresa na página.",
    image: "/images/pricing-hero.jpg",
    imageAlt: "Pessoas revisando um documento e alinhando o próximo passo",
  },
  plans: {
    eyebrow: "Formas simples de começar",
    title: "Do envio da multa",
    accent: "ao recurso revisável.",
    featured: 1,
    items: [
      {
        name: "Análise da multa",
        description: "Leitura da notificação e organização das informações da infração para você entender o caso.",
        price: "Sob consulta",
        unit: "Condições no contato",
        features: ["Envio da notificação", "Organização dos dados", "Resumo objetivo", "Orientação do próximo passo"],
        cta: { label: "Quero analisar", href: "/contato" },
      },
      {
        name: "Análise + recurso",
        badge: "Mais completo",
        description: "Análise das informações e preparação de um recurso administrativo personalizado para revisão.",
        price: "Sob consulta",
        unit: "Condições no contato",
        features: ["Tudo da análise", "Pontos de atenção", "Texto de recurso estruturado", "Checklist de documentos"],
        cta: { label: "Quero contestar", href: "/contato" },
      },
      {
        name: "Suporte ao processo",
        description: "Apoio adicional para dúvidas sobre prazos, documentos e etapas administrativas do seu caso.",
        price: "Sob consulta",
        unit: "Condições no contato",
        features: ["Esclarecimento de etapas", "Revisão de dúvidas do motorista", "Alinhamento de documentos", "Encaminhamento objetivo"],
        cta: { label: "Falar com a Luca", href: "/contato" },
      },
    ] satisfies Plan[],
    note: "Não publicamos valores fixos nesta página. Condições comerciais são confirmadas no contato, de acordo com o tipo de multa e o escopo desejado. A Luca não garante cancelamento de multa.",
  },
  faq: {
    eyebrow: "Dúvidas sobre planos",
    title: "Antes de começar",
    accent: "a análise.",
    intro: "Transparência sobre o que está incluso e o que a plataforma não promete.",
    cta: { label: "Tirar dúvida no contato", href: "/contato" },
    items: [
      {
        q: "Os planos têm preço nesta página?",
        a: "Não. Mantemos os formatos visíveis e confirmamos valores e condições no contato, para não inventar preços.",
      },
      {
        q: "Posso pedir só a análise, sem recurso?",
        a: "Sim. Você pode começar pela análise da notificação e, se fizer sentido, avançar para a elaboração do recurso.",
      },
      {
        q: "O plano garante o cancelamento?",
        a: "Não. Nenhum formato garante cancelamento. A decisão é sempre do órgão que julga o recurso administrativo.",
      },
    ],
  },
  cta: {
    title: "Quer condições para",
    accent: "o seu caso?",
    body: "Conte o tipo de multa e o que você precisa: análise, recurso ou os dois. Retornamos com o encaminhamento.",
    button: { label: "Descobrir minhas possibilidades", href: "/contato" },
  },
};

export const processPage = {
  meta: {
    title: "Como funciona a análise e o recurso de multa",
    description:
      "Envie a notificação, receba a análise automatizada e revise o recurso administrativo preparado pela Luca.",
  },
  hero: {
    eyebrow: "Como funciona",
    title: "Um caminho claro",
    accent: "para contestar sua multa.",
    body: "Do envio da notificação à preparação do recurso: etapas simples, com você no controle do que será protocolado.",
    cta: { label: "Começar análise", href: "/contato" },
    chip: "Enviar. Analisar. Revisar.",
    image: "/images/process-hero.jpg",
    imageAlt: "Duas pessoas organizando etapas de um processo em um quadro",
  },
  phases: {
    eyebrow: "Três fases claras",
    title: "Da notificação",
    accent: "ao recurso.",
    intro: "O mesmo fluxo para cada multa enviada, ajustado às informações do seu caso.",
    steps: [
      { title: "Enviar", body: "Você envia a notificação da multa e os dados necessários para a leitura." },
      { title: "Analisar", body: "A plataforma organiza as informações e destaca possíveis fundamentos para contestação." },
      { title: "Preparar", body: "Um recurso administrativo personalizado é gerado para você revisar antes de qualquer protocolo." },
    ],
  },
  expect: {
    eyebrow: "O que você pode esperar",
    title: "Transparência em",
    accent: "cada etapa.",
    intro: "Compromissos claros sobre o que a plataforma faz — e o que fica fora do escopo.",
    items: [
      { title: "Linguagem acessível", body: "Explicações diretas, sem juridiquês desnecessário." },
      { title: "Análise baseada na notificação", body: "O ponto de partida é o documento e as informações que você envia." },
      { title: "Recurso revisável", body: "Você confere o texto antes de usar no processo administrativo." },
      { title: "Sem garantia de resultado", body: "Não prometemos cancelamento; o julgamento é do órgão competente." },
      { title: "Você no controle", body: "A decisão de protocolar e acompanhar o processo continua sendo sua." },
    ],
  },
  cta: {
    title: "Pronto para enviar",
    accent: "sua notificação?",
    body: "Comece pela análise. Em seguida, se fizer sentido, prepare o recurso com a Luca.",
    button: { label: "Analisar minha multa", href: "/contato" },
  },
};

export const teamPage = {
  meta: {
    title: "Recursos da plataforma Luca",
    description:
      "Leitura da notificação, análise de inconsistências, elaboração de recurso e experiência pensada para o motorista.",
  },
  hero: {
    eyebrow: "Recursos",
    title: "Ferramentas para",
    accent: "analisar e recorrer.",
    body: "Pilares da plataforma que sustentam a análise da multa e a preparação do recurso administrativo.",
    cta: { label: "Quero usar a Luca", href: "/contato" },
    chip: "Análise. Fundamentos. Recurso.",
    image: "/images/team-hero.jpg",
    imageAlt: "Grupo revisando informações em um laptop sobre a mesa",
  },
  profiles: {
    eyebrow: "Pilares da plataforma",
    title: "O que sustenta",
    accent: "cada contestação.",
    intro: "Cada recurso abaixo representa uma capacidade da Luca — não perfis de pessoas da equipe.",
  },
  values: {
    eyebrow: "Como trabalhamos",
    title: "Princípios claros,",
    accent: "sem promessas vazias.",
    intro: "Independentemente do formato escolhido, a comunicação e o produto seguem os mesmos cuidados.",
  },
  cta: {
    title: "Tem uma multa",
    accent: "para analisar?",
    body: "Envie a notificação e descubra como a plataforma pode ajudar na contestação.",
    button: { label: "Começar análise", href: "/contato" },
  },
};

export const budgetOptions = [
  { value: "nao-sei", label: "Ainda não sei o prazo" },
  { value: "urgente", label: "Prazo perto de vencer" },
  { value: "esta-semana", label: "Quero resolver esta semana" },
  { value: "posso-aguardar", label: "Posso aguardar o retorno" },
  { value: "so-duvida", label: "Só tenho uma dúvida" },
];

export const contactPage = {
  meta: {
    title: "Contato — analisar minha multa",
    description:
      "Fale com a Luca para analisar sua multa de trânsito e preparar um recurso administrativo. E-mail, telefone ou formulário.",
  },
  hero: {
    eyebrow: "Fale com a gente",
    title: "Vamos analisar",
    accent: "a sua notificação.",
    body: "Conte o tipo de multa e o que você precisa. Retornamos para orientar a análise e os próximos passos do recurso.",
    chip: "Resposta em até um dia útil",
    image: "/images/contact-hero.jpg",
    imageAlt: "Aperto de mãos após alinhar os próximos passos de um processo",
  },
  details: {
    eyebrow: "Canais de contato",
    title: "Escolha como",
    accent: "falar com a Luca.",
    intro: "Prefere e-mail ou telefone? Use os canais abaixo ou envie a notificação pelo formulário.",
  },
  form: {
    title: "Quero analisar minha multa",
  },
  office: {
    eyebrow: "Localização",
    title: "Nosso endereço",
    accent: "de referência.",
    intro: "Atendimento principalmente digital. Se precisar de encontro presencial, combine um horário antes.",
    cta: { label: "Ir para o formulário", href: "#formulario" },
    image: "/images/office.jpg",
    imageAlt: "Ambiente de trabalho com mesa e vista urbana",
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
  accent: "tomou outro caminho.",
  intro: "O endereço pode ter mudado ou não existir mais. Volte ao início ou fale conosco para analisar sua multa.",
  primary: { label: "Voltar ao início", href: "/" },
  secondary: { label: "Analisar minha multa", href: "/contato" },
};
