"use client";

import { useState } from "react";
import { home, serviceOptions } from "@/content/site";
import { Field, FormError, FormSuccess, Honeypot, Select, SubmitButton, fieldClass, useLeadSubmit } from "@/components/forms/form-kit";

const required = ["name", "email", "company", "service", "message"] as const;

export function LeadForm() {
  const [values, setValues] = useState<Record<string, string>>({});
  const { status, error, submit, reset, clearError } = useLeadSubmit("inquiry");

  const ready = required.every((k) => values[k]?.trim());

  const update = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    clearError();
  };

  if (status === "success") {
    return (
      <FormSuccess
        onReset={() => {
          setValues({});
          reset();
        }}
      />
    );
  }

  return (
    <form onSubmit={submit} className="relative flex flex-col gap-[18px] rounded-[28px] border border-line bg-white p-6 md:p-9">
      <div className="flex flex-col gap-1.5">
        <h3 className="text-h3 text-ink">{home.contact.formTitle}</h3>
        <p className="text-sm text-muted">Campos com * são obrigatórios.</p>
      </div>

      <div className="grid gap-[18px] md:grid-cols-2">
        <Field label="Nome completo *" htmlFor="lead-name">
          <input id="lead-name" name="name" required autoComplete="name" placeholder="Seu nome" className={`${fieldClass} h-[52px]`} value={values.name ?? ""} onChange={(e) => update("name", e.target.value)} />
        </Field>
        <Field label="E-mail *" htmlFor="lead-email">
          <input id="lead-email" name="email" type="email" required autoComplete="email" placeholder="voce@email.com" className={`${fieldClass} h-[52px]`} value={values.email ?? ""} onChange={(e) => update("email", e.target.value)} />
        </Field>
      </div>

      <div className="grid gap-[18px] md:grid-cols-2">
        <Field label="Placa do veículo *" htmlFor="lead-company">
          <input id="lead-company" name="company" required autoComplete="off" placeholder="ABC1D23" className={`${fieldClass} h-[52px]`} value={values.company ?? ""} onChange={(e) => update("company", e.target.value)} />
        </Field>
        <Field label="Órgão autuador (opcional)" htmlFor="lead-site">
          <input id="lead-site" name="site" autoComplete="off" placeholder="Ex.: DETRAN, município, PRF…" className={`${fieldClass} h-[52px]`} value={values.site ?? ""} onChange={(e) => update("site", e.target.value)} />
        </Field>
      </div>

      <Field label="O que você precisa? *" htmlFor="lead-service">
        <Select id="lead-service" name="service" required value={values.service ?? ""} onChange={(e) => update("service", e.target.value)}>
          <option value="" disabled>
            Selecione uma opção
          </option>
          {serviceOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </Select>
      </Field>

      <Field label="Sobre a multa *" htmlFor="lead-message">
        <textarea id="lead-message" name="message" required minLength={10} placeholder="Qual foi a infração, quando recebeu a notificação e o que quer analisar?" className={`${fieldClass} h-[140px] resize-none`} value={values.message ?? ""} onChange={(e) => update("message", e.target.value)} />
      </Field>

      <Honeypot />
      <FormError show={status === "error"} message={error} />
      <SubmitButton ready={ready} loading={status === "loading"} label="Começar análise" />
    </form>
  );
}
