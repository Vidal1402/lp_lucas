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
    description: "Como a Vértice coleta, usa e protege os dados pessoais que você compartilha com a gente.",
  },
  title: "Política de",
  accent: "Privacidade",
  updated: "14 de dezembro de 2026",
  sections: [
    {
      title: "Quem somos",
      body: `A ${brand.legalName} é uma consultoria de negócios e gestão com escritório na ${brand.address}. Esta política explica como tratamos dados pessoais quando você visita o site ou fala com a gente.`,
    },
    {
      title: "Dados que coletamos",
      body: "Quando você envia um formulário, coletamos o que você informa, como nome, e-mail corporativo, empresa, telefone e mensagem. A hospedagem do site também pode registrar dados técnicos, como tipo de navegador e páginas visitadas, para manter o site seguro e funcionando.",
    },
    {
      title: "Como usamos seus dados",
      body: "Usamos seus dados para responder a contatos, agendar conversas, preparar propostas e prestar os serviços contratados. Não vendemos dados pessoais.",
    },
    {
      title: "Por quanto tempo guardamos",
      body: "Guardamos os registros de contato apenas pelo tempo necessário para responder e manter um histórico razoável da relação com o cliente, salvo quando a lei exigir um prazo maior.",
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
    description: "As condições que valem para quem usa o site da Vértice.",
  },
  title: "Termos e",
  accent: "Condições",
  updated: "14 de dezembro de 2026",
  sections: [
    {
      title: "Uso deste site",
      body: "Ao acessar este site, você concorda com estes termos. O conteúdo é oferecido apenas como informação geral sobre a Vértice e nossos serviços e não constitui consultoria profissional para a situação específica da sua empresa.",
    },
    {
      title: "Serviços e valores",
      body: "Os preços exibidos neste site são valores de referência em reais. Escopo, entregas, prazos e valores finais são confirmados em proposta por escrito antes do início do trabalho.",
    },
    {
      title: "Propriedade intelectual",
      body: "Todo o conteúdo deste site, incluindo textos, imagens e o nome e a marca Vértice, pertence à Vértice, salvo indicação em contrário. Não o reutilize sem autorização por escrito.",
    },
    {
      title: "Links de terceiros",
      body: "Links para sites externos são oferecidos por conveniência. Não nos responsabilizamos pelo conteúdo nem pelas práticas desses sites.",
    },
    {
      title: "Limitação de responsabilidade",
      body: "Cuidamos para manter as informações deste site corretas e atualizadas, mas não podemos garantir que estejam completas ou livres de erros.",
    },
    {
      title: "Contato",
      body: `Se tiver dúvidas sobre estes termos, escreva para ${brand.email}.`,
    },
  ],
};
