import { HONEYPOT_FIELD } from "@/lib/honeypot";
import { schemaFor } from "@/lib/lead";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Requisição inválida." }, { status: 400 });
  }

  // Honeypot preenchido: responde sucesso sem processar.
  if ((body as Record<string, unknown> | null)?.[HONEYPOT_FIELD]) {
    return Response.json({ ok: true });
  }

  const kind = (body as Record<string, unknown> | null)?.form;
  const parsed = schemaFor(kind).safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Dados inválidos." },
      { status: 422 },
    );
  }

  // TODO: encaminhar o lead (e-mail, CRM ou planilha) antes de ir para produção.
  console.info("[lead]", { form: kind === "contact" ? "contact" : "inquiry", ...parsed.data, receivedAt: new Date().toISOString() });

  return Response.json({ ok: true });
}
