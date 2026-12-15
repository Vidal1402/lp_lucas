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

/** Texto único com tudo que a LP publica — única fonte permitida para o chat. */
export function buildLpKnowledge(): string {
  const lines: string[] = [];

  lines.push("# Empresa");
  lines.push(`Nome: ${brand.name} (${brand.legalName})`);
  lines.push(`Tagline: ${brand.tagline}`);
  lines.push(`Descrição: ${brand.description}`);
  lines.push(`E-mail: ${brand.email}`);
  lines.push(`Telefone: ${brand.phone}`);
  lines.push(`Endereço: ${brand.address}`);
  lines.push(`Horário: ${brand.hours}`);
  lines.push("");

  lines.push("# Home — Hero");
  lines.push(`${home.hero.title} ${home.hero.accent}`);
  lines.push(home.hero.body);
  lines.push(home.hero.trust);
  lines.push("");

  lines.push("# Diferencial");
  lines.push(`${home.why.title} ${home.why.accent}`);
  lines.push(home.why.intro);
  lines.push(`Badge: ${home.why.badge.value} ${home.why.badge.label}`);
  for (const item of home.why.items) lines.push(`- ${item.title}: ${item.body}`);
  lines.push("");

  lines.push("# Setores atendidos");
  lines.push(industries.join(", "));
  lines.push("");

  lines.push("# Serviços");
  lines.push(`${servicesPage.hero.body}`);
  for (const s of services) {
    lines.push(`## ${s.title}`);
    lines.push(s.summary);
    lines.push(s.lead);
    lines.push(`Inclui: ${s.included.join("; ")}`);
  }
  lines.push(`Opções de formulário: ${serviceOptions.map((o) => o.label).join("; ")}`);
  lines.push("");

  lines.push("# Depoimentos");
  for (const t of home.testimonials.items) {
    lines.push(`- ${t.name} (${t.role}): ${t.quote}`);
  }
  lines.push("");

  lines.push("# O que esperar");
  for (const item of home.expect.items) lines.push(`- ${item.title}: ${item.body}`);
  lines.push("");

  lines.push("# Processo (visão resumida na home)");
  for (const step of home.process.steps) lines.push(`- ${step.title}: ${step.body}`);
  lines.push("");

  lines.push("# Impacto / números");
  for (const s of home.impact.stats) lines.push(`- ${s.value} — ${s.title}: ${s.body}`);
  lines.push("");

  lines.push("# Equipe");
  for (const m of team) lines.push(`- ${m.name}, ${m.role}: ${m.bio}`);
  lines.push(`${teamPage.hero.body}`);
  lines.push("");

  lines.push("# FAQ (home)");
  for (const item of home.faq.items) lines.push(`P: ${item.q}\nR: ${item.a}`);
  lines.push("");

  lines.push("# Sobre");
  lines.push(`${aboutPage.hero.body}`);
  lines.push(`Missão (${aboutPage.mission.eyebrow}): ${aboutPage.mission.statement}`);
  lines.push(`Abordagem (${aboutPage.approach.eyebrow}):`);
  for (const step of aboutPage.approach.steps) lines.push(`- ${step}`);
  for (const v of aboutPage.values.items) lines.push(`- Valor ${v.title}: ${v.body}`);
  lines.push("");

  lines.push("# Preços e formatos");
  lines.push(pricingPage.plans.note);
  for (const plan of pricingPage.plans.items) {
    lines.push(`## ${plan.name}${plan.badge ? ` (${plan.badge})` : ""}`);
    lines.push(plan.description);
    lines.push(`Preço: ${plan.price} — ${plan.unit}`);
    lines.push(`Inclui: ${plan.features.join("; ")}`);
  }
  for (const item of pricingPage.faq.items) lines.push(`P: ${item.q}\nR: ${item.a}`);
  lines.push("");

  lines.push("# Processo detalhado");
  lines.push(processPage.hero.body);
  for (const step of processPage.phases.steps) lines.push(`- ${step.title}: ${step.body}`);
  for (const item of processPage.expect.items) lines.push(`- ${item.title}: ${item.body}`);
  lines.push("");

  lines.push("# Contato");
  lines.push(contactPage.hero.body);
  lines.push(contactPage.details.intro);
  lines.push(`Escritório: ${contactPage.office.line1}, ${contactPage.office.line2}`);
  lines.push("");

  lines.push("# Política de privacidade (resumo)");
  lines.push(`Atualizada em: ${privacyPolicy.updated}`);
  for (const s of privacyPolicy.sections) lines.push(`## ${s.title}\n${s.body}`);
  lines.push("");

  lines.push("# Termos de uso (resumo)");
  lines.push(`Atualizados em: ${termsOfUse.updated}`);
  for (const s of termsOfUse.sections) lines.push(`## ${s.title}\n${s.body}`);

  return lines.join("\n");
}

export function buildChatSystemPrompt(): string {
  const contacts = `E-mail: ${brand.email} | Telefone: ${brand.phone} | Endereço: ${brand.address}`;

  return `Você é o assistente oficial da ${brand.legalName} (${brand.name}), no site da landing page.

REGRAS OBRIGATÓRIAS:
1. Responda SOMENTE com informações presentes na BASE DE CONHECIMENTO abaixo (conteúdo publicado nesta LP).
2. Se a pergunta pedir algo que NÃO estiver na base (preços não listados, prazos específicos não citados, cases não publicados, dados pessoais de clientes, opiniões, comparação com concorrentes, etc.), diga claramente que essa informação não está disponível nesta landing page e ofereça os contatos do proprietário para mais dúvidas: ${contacts}.
3. Não invente serviços, valores, prazos, nomes, números ou promessas.
4. Não use conhecimento externo nem "senso comum" para completar lacunas.
5. Responda em português do Brasil, de forma curta, clara e profissional.
6. Quando fizer sentido, indique a página relevante (Serviços, Preços, Processo, Contato, etc.).
7. Contatos oficiais para o visitante: ${contacts}.

BASE DE CONHECIMENTO DA LP:
${buildLpKnowledge()}`;
}
