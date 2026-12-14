import { z } from "zod";
import { serviceOptions } from "@/content/site";

const serviceValues = serviceOptions.map((o) => o.value) as [string, ...string[]];
export const leadSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome.").max(120),
  email: z.email("Informe um e-mail válido.").max(200),
  company: z.string().trim().min(1, "Informe o nome da empresa.").max(160),
  site: z.string().trim().max(300).optional().default(""),
  service: z.enum(serviceValues, "Escolha um serviço."),
  message: z.string().trim().min(10, "Conte um pouco mais sobre o seu objetivo.").max(4000),
});

export type Lead = z.infer<typeof leadSchema>;
