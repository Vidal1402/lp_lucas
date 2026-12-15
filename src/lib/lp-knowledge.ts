import {
  aboutPage,
  brand,
  contactPage,
  home,
  industries,
  pricingPage,
  processPage,
  serviceOptions,
  services,
  servicesPage,
  team,
  teamPage,
} from "@/content/site";
import { privacyPolicy, termsOfUse } from "@/content/legal";
import { infoHub } from "@/content/info-hub";

/** Texto único com tudo que a LP publica — única fonte permitida para o chat. */
export function buildLpKnowledge(): string {
  const lines: string[] = [];

  lines.push("# Empresa / produto");
  lines.push(`Nome: ${brand.name} (${brand.legalName})`);
  lines.push(`Tagline: ${brand.tagline}`);
  lines.push(`Descrição: ${brand.description}`);
  lines.push(`E-mail: ${brand.email}`);
  lines.push(`Telefone: ${brand.phone}`);
  lines.push(`Endereço: ${brand.address}`);
  lines.push(`Horário: ${brand.hours}`);
  lines.push(
    "Escopo: plataforma digital de análise automatizada de multas de trânsito e geração de recursos administrativos para revisão do motorista. Não garante cancelamento. Não protocola automaticamente. Não substitui advogado.",
  );
  lines.push("");

  lines.push("# Home — Hero");
  lines.push(`${home.hero.title} ${home.hero.accent}`);
  lines.push(home.hero.body);
  lines.push(home.hero.trust);
  lines.push("");

  lines.push("# Diferenciais");
  lines.push(`${home.why.title} ${home.why.accent}`);
  lines.push(home.why.intro);
  for (const item of home.why.items) lines.push(`- ${item.title}: ${item.body}`);
  lines.push("");

  lines.push("# Contextos de infração (faixa do site)");
  lines.push(industries.join(", "));
  lines.push("");

  lines.push("# Serviços");
  lines.push(servicesPage.hero.body);
  for (const s of services) {
    lines.push(`## ${s.title}`);
    lines.push(s.summary);
    lines.push(s.lead);
    lines.push(`Inclui: ${s.included.join("; ")}`);
  }
  lines.push(`Opções de formulário: ${serviceOptions.map((o) => o.label).join("; ")}`);
  lines.push("");

  lines.push("# Situações ilustrativas (não são depoimentos de clientes)");
  for (const t of home.testimonials.items) {
    lines.push(`- ${t.name} (${t.role}): ${t.quote}`);
  }
  lines.push("");

  lines.push("# O que esperar");
  for (const item of home.expect.items) lines.push(`- ${item.title}: ${item.body}`);
  lines.push("");

  lines.push("# Processo");
  for (const step of home.process.steps) lines.push(`- ${step.title}: ${step.body}`);
  for (const step of processPage.phases.steps) lines.push(`- Fase ${step.title}: ${step.body}`);
  for (const item of processPage.expect.items) lines.push(`- ${item.title}: ${item.body}`);
  lines.push("");

  lines.push("# Etapas numeradas");
  for (const s of home.impact.stats) lines.push(`- ${s.value} — ${s.title}: ${s.body}`);
  lines.push("");

  lines.push("# Recursos da plataforma (pilares, não equipe real)");
  for (const m of team) lines.push(`- ${m.name} (${m.role}): ${m.bio}`);
  lines.push(teamPage.hero.body);
  lines.push("");

  lines.push("# FAQ");
  for (const item of home.faq.items) lines.push(`P: ${item.q}\nR: ${item.a}`);
  for (const item of pricingPage.faq.items) lines.push(`P: ${item.q}\nR: ${item.a}`);
  lines.push("");

  lines.push("# Sobre");
  lines.push(aboutPage.hero.body);
  lines.push(`Missão: ${aboutPage.mission.statement}`);
  for (const step of aboutPage.approach.steps) lines.push(`- ${step}`);
  for (const v of aboutPage.values.items) lines.push(`- Valor ${v.title}: ${v.body}`);
  lines.push("");

  lines.push("# Planos / formatos");
  lines.push(pricingPage.plans.note);
  for (const plan of pricingPage.plans.items) {
    lines.push(`## ${plan.name}${plan.badge ? ` (${plan.badge})` : ""}`);
    lines.push(plan.description);
    lines.push(`Preço exibido: ${plan.price} — ${plan.unit}`);
    lines.push(`Inclui: ${plan.features.join("; ")}`);
  }
  lines.push("");

  lines.push("# Contato");
  lines.push(contactPage.hero.body);
  lines.push(`Escritório: ${contactPage.office.line1}, ${contactPage.office.line2}`);
  lines.push("");

  lines.push("# Central de informações");
  for (const t of infoHub.topics) lines.push(`## ${t.title}\n${t.body}`);
  lines.push("");

  lines.push("# Política de privacidade");
  lines.push(`Atualizada em: ${privacyPolicy.updated}`);
  for (const s of privacyPolicy.sections) lines.push(`## ${s.title}\n${s.body}`);
  lines.push("");

  lines.push("# Termos de uso");
  lines.push(`Atualizados em: ${termsOfUse.updated}`);
  for (const s of termsOfUse.sections) lines.push(`## ${s.title}\n${s.body}`);

  return lines.join("\n");
}

export function buildChatSystemPrompt(): string {
  const contacts = `E-mail: ${brand.email} | Telefone: ${brand.phone} | Endereço: ${brand.address}`;

  return `Você é o assistente oficial da ${brand.legalName} (${brand.name}), plataforma de análise de multas de trânsito e preparação de recursos administrativos.

REGRAS OBRIGATÓRIAS:
1. Responda SOMENTE com informações presentes na BASE DE CONHECIMENTO abaixo (conteúdo publicado nesta LP).
2. Se a pergunta pedir algo que NÃO estiver na base, diga que essa informação não está disponível nesta landing page e ofereça os contatos: ${contacts}.
3. Nunca invente taxas de sucesso, número de multas canceladas, preços fixos, garantias de cancelamento, protocolo automático ou análise jurídica humana.
4. Deixe claro, quando relevante, que o julgamento do recurso cabe ao órgão competente e que a plataforma auxilia na análise e na preparação do texto.
5. Responda em português do Brasil, de forma curta, clara e profissional.
6. Contatos oficiais: ${contacts}.

BASE DE CONHECIMENTO DA LP:
${buildLpKnowledge()}`;
}
