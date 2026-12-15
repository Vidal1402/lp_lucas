"use client";

import { useState } from "react";
import Link from "next/link";
import { budgetOptions, contactPage, serviceOptions } from "@/content/site";
import { Field, FormError, FormSuccess, Honeypot, Select, SubmitButton, fieldClass, useLeadSubmit } from "./form-kit";

const initial = { service: serviceOptions[0].value, budget: budgetOptions[0].value };

export function ContactForm() {
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [consent, setConsent] = useState(false);
  const { status, error, submit, reset, clearError } = useLeadSubmit("contact");

  const ready = Boolean(values.name?.trim() && values.email?.trim() && values.message?.trim() && consent);

  const update = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    clearError();
  };

  const card = "rounded-[28px] border border-line bg-white shadow-[0_24px_48px_-24px_rgb(56_73_89/0.18)]";

  if (status === "success") {
    return (
      <FormSuccess
        className={card}
        onReset={() => {
          setValues(initial);
          setConsent(false);
          reset();
        }}
      />
    );
  }

  return (
    <form id="formulario" onSubmit={submit} className={`relative flex scroll-mt-28 flex-col gap-[18px] p-6 md:p-10 ${card}`}>
      <div className="flex flex-col gap-1.5">
        <h2 className="text-h3 text-ink">{contactPage.form.title}</h2>
        <p className="text-sm text-muted">Campos com * são obrigatórios.</p>
      </div>

      <div className="grid gap-[18px] md:grid-cols-2">
        <Field label="Nome completo *" htmlFor="contact-name">
          <input id="contact-name" name="name" required autoComplete="name" placeholder="Seu nome" className={`${fieldClass} h-[52px]`} value={values.name ?? ""} onChange={(e) => update("name", e.target.value)} />
        </Field>
        <Field label="E-mail corporativo *" htmlFor="contact-email">
          <input id="contact-email" name="email" type="email" required autoComplete="email" placeholder="voce@empresa.com" className={`${fieldClass} h-[52px]`} value={values.email ?? ""} onChange={(e) => update("email", e.target.value)} />
        </Field>
      </div>

      <div className="grid gap-[18px] md:grid-cols-2">
        <Field label="Empresa" htmlFor="contact-company">
          <input id="contact-company" name="company" autoComplete="organization" placeholder="Empresa Ltda." className={`${fieldClass} h-[52px]`} value={values.company ?? ""} onChange={(e) => update("company", e.target.value)} />
        </Field>
        <Field label="Telefone (opcional)" htmlFor="contact-phone">
          <input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="+55 (11) 90000-0000" className={`${fieldClass} h-[52px]`} value={values.phone ?? ""} onChange={(e) => update("phone", e.target.value)} />
        </Field>
      </div>

      <div className="grid gap-[18px] md:grid-cols-2">
        <Field label="Serviço de interesse" htmlFor="contact-service">
          <Select id="contact-service" name="service" value={values.service} onChange={(e) => update("service", e.target.value)}>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Orçamento do projeto (opcional)" htmlFor="contact-budget">
          <Select id="contact-budget" name="budget" value={values.budget} onChange={(e) => update("budget", e.target.value)}>
            {budgetOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field label="Mensagem *" htmlFor="contact-message">
        <textarea id="contact-message" name="message" required minLength={10} placeholder="Conte sobre suas metas ou o desafio que você está enfrentando." className={`${fieldClass} h-[150px] resize-none`} value={values.message ?? ""} onChange={(e) => update("message", e.target.value)} />
      </Field>

      <label htmlFor="contact-consent" className="flex items-start gap-3 py-2.5 text-sm leading-[1.55] text-muted">
        <input
          id="contact-consent"
          name="consent"
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            clearError();
          }}
          className="mt-px size-5 shrink-0 cursor-pointer rounded-md accent-graphite"
        />
        <span>
          Li e concordo com a{" "}
          <Link href="/privacidade" className="text-graphite underline underline-offset-2 hover:text-graphite-deep">
            Política de Privacidade
          </Link>
          .
        </span>
      </label>

      <Honeypot />
      <FormError show={status === "error"} message={error} />
      <SubmitButton ready={ready} loading={status === "loading"} label="Enviar mensagem" />
    </form>
  );
}
