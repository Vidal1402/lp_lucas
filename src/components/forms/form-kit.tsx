"use client";

import { useState, type FormEvent, type ReactNode, type SelectHTMLAttributes } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import type { FormKind } from "@/lib/lead";
import { brand } from "@/content/site";
import { HONEYPOT_FIELD } from "@/lib/honeypot";

type Status = "idle" | "loading" | "success" | "error";

export const fieldClass =
  "w-full rounded-[14px] border border-transparent bg-cream px-4 py-3.5 text-[15px] text-ink placeholder:text-mist outline-none transition-colors focus:border-graphite focus:bg-white";

export function useLeadSubmit(kind: FormKind) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, form: kind }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "Não foi possível enviar agora.");
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível enviar agora.");
      setStatus("error");
    }
  }

  return {
    status,
    error,
    submit,
    reset: () => setStatus("idle"),
    clearError: () => {
      if (status === "error") setStatus("idle");
    },
  };
}

export function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}

export function Select({ children, className = "", ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select {...props} className={`${fieldClass} h-[52px] appearance-none pr-11 ${className}`}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" />
    </div>
  );
}

export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px]">
      <label>
        Não preencha
        <input name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function FormError({ show, message }: { show: boolean; message: string }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.p
          role="alert"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="rounded-[14px] bg-danger/10 px-4 py-3 text-sm text-danger"
        >
          {message} Tente novamente ou escreva para {brand.email}.
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function SubmitButton({ ready, loading, label }: { ready: boolean; loading: boolean; label: string }) {
  return (
    <button
      type="submit"
      disabled={loading}
      aria-busy={loading}
      className={`text-button flex h-[51px] w-full items-center justify-center gap-2.5 rounded-full px-7 transition-colors duration-300 ${
        ready ? "bg-graphite text-white hover:bg-graphite-deep" : "bg-mist text-white"
      } disabled:cursor-wait disabled:opacity-80`}
    >
      {loading ? (
        <>
          <Loader2 className="size-4 animate-spin" />
          Enviando…
        </>
      ) : (
        <>
          <span className="size-2 rounded-full bg-orange" />
          {label}
        </>
      )}
    </button>
  );
}

export function FormSuccess({ onReset, className = "" }: { onReset: () => void; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      role="status"
      className={`flex flex-col items-start gap-4 rounded-[28px] bg-white p-7 md:p-9 ${className}`}
    >
      <CheckCircle2 className="size-11 text-graphite" />
      <h3 className="text-h3 text-ink">Mensagem recebida!</h3>
      <p className="text-[15px] leading-[1.6] text-muted">
        Obrigado por escrever. Respondemos em até um dia útil no e-mail informado.
      </p>
      <button type="button" onClick={onReset} className="text-button mt-2 text-graphite underline underline-offset-4">
        Enviar outra mensagem
      </button>
    </motion.div>
  );
}
