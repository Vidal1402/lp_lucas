import { brand } from "./site";

export type LegalDoc = {
  meta: { title: string; description: string };
  title: string;
  accent: string;
  updated: string;
  sections: { title: string; body: string }[];
};

export const privacyPolicy: LegalDoc = {
  meta: {
    title: "Política de Privacidade",
    description: "Como a Luca trata dados pessoais enviados para análise de multas e contato pelo site.",
  },
  title: "Política de",
  accent: "Privacidade",
  updated: "15 de dezembro de 2026",
  sections: [
    {
      title: "Quem somos",
      body: `A ${brand.legalName} disponibiliza esta plataforma digital para análise de multas de trânsito e preparação de recursos administrativos. Esta política explica como tratamos dados pessoais quando você visita o site ou fala com a gente.`,
    },
    {
      title: "Dados que coletamos",
      body: "Quando você envia um formulário, podemos receber nome, e-mail, telefone, placa ou identificação do veículo, dados da notificação de multa e a mensagem que você escrever. A hospedagem do site também pode registrar dados técnicos, como tipo de navegador e páginas visitadas, para manter o site seguro e funcionando.",
    },
    {
      title: "Como usamos seus dados",
      body: "Usamos seus dados para responder contatos, analisar informações da multa quando você solicita, preparar materiais de recurso para sua revisão e melhorar a experiência da plataforma. Não vendemos dados pessoais.",
    },
    {
      title: "Por quanto tempo guardamos",
      body: "Guardamos os registros pelo tempo necessário para atender a solicitação e manter um histórico razoável do atendimento, salvo quando a lei exigir prazo maior.",
    },
    {
      title: "Seus direitos",
      body: `Pela LGPD, você pode pedir acesso, correção ou exclusão dos seus dados pessoais a qualquer momento, escrevendo para ${brand.email}.`,
    },
    {
      title: "Contato",
      body: `Dúvidas sobre esta política podem ser enviadas para ${brand.email} ou pelo telefone ${brand.phone}.`,
    },
  ],
};

export const termsOfUse: LegalDoc = {
  meta: {
    title: "Termos e Condições",
    description: "Condições de uso do site e da plataforma Luca para análise de multas e recursos administrativos.",
  },
  title: "Termos e",
  accent: "Condições",
  updated: "15 de dezembro de 2026",
  sections: [
    {
      title: "Uso deste site",
      body: "Ao acessar este site, você concorda com estes termos. O conteúdo é informativo sobre a plataforma Luca e não substitui orientação jurídica personalizada nem decide o resultado de um recurso administrativo.",
    },
    {
      title: "Serviços da plataforma",
      body: "A Luca auxilia na análise de notificações de multa e na elaboração de recursos administrativos para revisão do usuário. A decisão de protocolar e o julgamento cabem ao motorista e ao órgão competente. Não há garantia de cancelamento de multa.",
    },
    {
      title: "Planos e condições",
      body: "Formatos de uso descritos no site são referenciais. Valores e condições comerciais, quando aplicáveis, são confirmados no contato antes do início do atendimento.",
    },
    {
      title: "Propriedade intelectual",
      body: `Textos, marca e elementos do site pertencem à ${brand.legalName}, salvo indicação em contrário. Não os reutilize sem autorização.`,
    },
    {
      title: "Limitação de responsabilidade",
      body: "Cuidamos para manter as informações corretas, mas não garantimos que estejam sempre completas ou atualizadas. Resultados de recursos dependem do órgão julgador e das circunstâncias de cada caso.",
    },
    {
      title: "Contato",
      body: `Dúvidas sobre estes termos: ${brand.email}.`,
    },
  ],
};
