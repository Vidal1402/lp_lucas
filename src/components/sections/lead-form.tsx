"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { home, serviceOptions } from "@/content/site";
import { HONEYPOT_FIELD } from "@/lib/honeypot";

type Status = "idle" | "loading" | "success" | "error";

const required = ["name", "email", "company", "service", "message"] as const;

const fieldClass =
  "w-full rounded-[14px] border border-transparent bg-cream px-4 py-3.5 text-[15px] text-ink placeholder:text-sage outline-none transition-colors focus:border-forest focus:bg-white";

export function LeadForm() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const ready = required.every((k) => values[k]?.trim());

  const update = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (status === "error") setStatus("idle");
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "Não foi possível enviar agora.");
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível enviar agora.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        role="status"
        className="flex flex-col items-start gap-4 rounded-[28px] bg-white p-7 md:p-9"
      >
        <CheckCircle2 className="size-11 text-forest" />
        <h3 className="text-h3 text-ink">Mensagem recebida!</h3>
        <p className="text-[15px] leading-[1.6] text-muted">
          Obrigado por escrever. Respondemos em até um dia útil no e-mail informado.
        </p>
        <button
          type="button"
          onClick={() => {
            setValues({});
            setStatus("idle");
          }}
          className="text-button mt-2 text-forest underline underline-offset-4"
        >
          Enviar outra mensagem
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative flex flex-col gap-[18px] rounded-[28px] border border-line bg-white p-6 md:p-9">
      <div className="flex flex-col gap-1.5">
        <h3 className="text-h3 text-ink">{home.contact.formTitle}</h3>
        <p className="text-sm text-muted">Campos com * são obrigatórios.</p>
      </div>

      <div className="grid gap-[18px] md:grid-cols-2">
        <Field label="Nome completo *" htmlFor="lead-name">
          <input id="lead-name" name="name" required autoComplete="name" placeholder="Seu nome" className={`${fieldClass} h-[52px]`} value={values.name ?? ""} onChange={(e) => update("name", e.target.value)} />
        </Field>
        <Field label="E-mail *" htmlFor="lead-email">
          <input id="lead-email" name="email" type="email" required autoComplete="email" placeholder="voce@empresa.com" className={`${fieldClass} h-[52px]`} value={values.email ?? ""} onChange={(e) => update("email", e.target.value)} />
        </Field>
      </div>

      <div className="grid gap-[18px] md:grid-cols-2">
        <Field label="Nome da empresa *" htmlFor="lead-company">
          <input id="lead-company" name="company" required autoComplete="organization" placeholder="Empresa Ltda." className={`${fieldClass} h-[52px]`} value={values.company ?? ""} onChange={(e) => update("company", e.target.value)} />
        </Field>
        <Field label="Site (opcional)" htmlFor="lead-site">
          <input id="lead-site" name="site" autoComplete="url" placeholder="https://" className={`${fieldClass} h-[52px]`} value={values.site ?? ""} onChange={(e) => update("site", e.target.value)} />
        </Field>
      </div>

      <Field label="Em que podemos ajudar? *" htmlFor="lead-service">
        <div className="relative">
          <select id="lead-service" name="service" required className={`${fieldClass} h-[52px] appearance-none pr-11`} value={values.service ?? ""} onChange={(e) => update("service", e.target.value)}>
            <option value="" disabled>
              Selecione um serviço
            </option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" />
        </div>
      </Field>

      <Field label="Conte sobre seus objetivos *" htmlFor="lead-message">
        <textarea id="lead-message" name="message" required minLength={10} placeholder="O que vocês querem alcançar e onde estão travando?" className={`${fieldClass} h-[140px] resize-none`} value={values.message ?? ""} onChange={(e) => update("message", e.target.value)} />
      </Field>

      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Não preencha
          <input name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <AnimatePresence>
        {status === "error" && (
          <motion.p
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="rounded-[14px] bg-danger/10 px-4 py-3 text-sm text-danger"
          >
            {error} Tente novamente ou escreva para contato@vertice.exemplo.
          </motion.p>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={status === "loading"}
        aria-busy={status === "loading"}
        className={`text-button flex h-[51px] w-full items-center justify-center gap-2.5 rounded-full px-7 transition-colors duration-300 ${
          ready ? "bg-forest text-white hover:bg-forest-deep" : "bg-sage text-white"
        } disabled:cursor-wait disabled:opacity-80`}
      >
        {status === "loading" ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Enviando…
          </>
        ) : (
          <>
            <span className="size-2 rounded-full bg-lime" />
            Enviar mensagem
          </>
        )}
      </button>
    </form>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}
