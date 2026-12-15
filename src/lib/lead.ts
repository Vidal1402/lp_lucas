import { z } from "zod";
import { budgetOptions, serviceOptions } from "@/content/site";

const serviceValues = serviceOptions.map((o) => o.value) as [string, ...string[]];
const budgetValues = budgetOptions.map((o) => o.value) as [string, ...string[]];

const name = z.string("Informe seu nome.").trim().min(2, "Informe seu nome.").max(120);
const email = z.email("Informe um e-mail válido.").max(200);
const message = z.string("Escreva sua mensagem.").trim().min(10, "Conte um pouco mais sobre a multa ou a sua dúvida.").max(4000);
const service = z.enum(serviceValues, "Escolha uma opção.");

export const leadSchema = z.object({
  name,
  email,
  company: z.string("Informe a placa do veículo.").trim().min(1, "Informe a placa do veículo.").max(160),
  site: z.string().trim().max(300).optional().default(""),
  service,
  message,
});

export const contactSchema = z.object({
  name,
  email,
  company: z.string().trim().max(160).optional().default(""),
  phone: z.string().trim().max(40).optional().default(""),
  service,
  budget: z.enum(budgetValues, "Informe a urgência do prazo."),
  message,
  consent: z.literal("on", "Aceite a Política de Privacidade para enviar."),
});

export type FormKind = "inquiry" | "contact";

export function schemaFor(kind: unknown) {
  return kind === "contact" ? contactSchema : leadSchema;
}
