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
