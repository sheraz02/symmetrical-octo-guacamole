"use client";

import { ArrowRight, Check, ChevronDown, CircleAlert, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { SELECT_SERVICE_EVENT } from "@/components/ui/ServiceLink";
import {
  budgetOptions,
  emptyContact,
  HONEYPOT_FIELD,
  limits,
  parseContact,
  serviceOptions,
  type ContactErrors,
  type ContactValues,
} from "@/lib/contact";
import { contactDetails } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

const newId = () =>
  typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;

function Field({
  name,
  label,
  optional,
  error,
  children,
  className = "",
}: {
  name: keyof ContactValues;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 flex justify-between gap-3 text-sm font-semibold">
        {label}
        {optional && <span className="font-normal text-stone">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(emptyContact);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const sending = useRef(false); // blocks double submits before React re-renders
  const submission = useRef({ id: "", fingerprint: "" });

  useEffect(() => {
    const onSelect = (event: Event) => {
      const service = (event as CustomEvent<string>).detail;
      setValues((current) => ({ ...current, service }));
      setErrors((current) => ({ ...current, service: undefined }));
      setStatus((current) => (current === "success" ? "idle" : current));
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus({ preventScroll: false });
  }, [status]);

  function bind(name: keyof ContactValues) {
    return {
      id: name,
      name,
      value: values[name],
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? `${name}-error` : undefined,
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setValues((current) => ({ ...current, [name]: event.target.value }));
        if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
      },
    };
  }

  function showErrors(next: ContactErrors) {
    setErrors(next);
    const first = Object.keys(emptyContact).find((key) => next[key as keyof ContactValues]);
    if (first) form.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const parsed = parseContact(values);
    if (Object.keys(parsed.errors).length > 0) {
      setStatus("idle");
      showErrors(parsed.errors);
      return;
    }

    sending.current = true;
    setErrors({});
    setStatus("submitting");

    // Same content keeps the same ID, so a retry cannot send a second email.
    const fingerprint = JSON.stringify(parsed.values);
    if (submission.current.fingerprint !== fingerprint)
      submission.current = { id: newId(), fingerprint };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.values,
          submissionId: submission.current.id,
          [HONEYPOT_FIELD]: new FormData(form.current!).get(HONEYPOT_FIELD),
        }),
        signal: AbortSignal.timeout(20_000),
      });
      const result: { ok?: boolean; error?: string; fields?: ContactErrors } = await response
        .json()
        .catch(() => ({}));

      if (response.ok && result.ok) {
        setValues(emptyContact);
        submission.current = { id: "", fingerprint: "" };
        setStatus("success");
      } else if (result.fields) {
        setStatus("idle");
        // Wait for the fields to be enabled again before focusing one.
        requestAnimationFrame(() => showErrors(result.fields!));
      } else {
        setMessage(result.error ?? "Your inquiry could not be sent. Please try again.");
        setStatus("error");
      }
    } catch {
      setMessage("We couldn’t reach the server. Check your connection and try again.");
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="success-in flex min-h-[28rem] flex-col items-start justify-center">
        <span className="grid size-16 place-items-center rounded-full bg-cobalt text-white">
          <Check aria-hidden className="size-8" />
        </span>
        <h3 className="display mt-8 text-3xl">Inquiry sent</h3>
        <p className="mt-3 max-w-md leading-relaxed text-stone">
          Thank you. Your project details are on their way to our inbox, and we will reply to the
          email address you gave.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className={`${buttonClasses("outlineDark")} mt-8`}>
          Send another inquiry
        </button>
      </div>
    );
  }

  const busy = status === "submitting";
  const chevron = (
    <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2" />
  );

  return (
    <form ref={form} onSubmit={onSubmit} noValidate aria-busy={busy}>
      <fieldset disabled={busy} className="grid gap-5 sm:grid-cols-2">
        <legend className="sr-only">Project inquiry</legend>
        <Field name="name" label="Full Name" error={errors.name}>
          <input {...bind("name")} type="text" autoComplete="name" required maxLength={limits.name} className="field" />
        </Field>
        <Field name="email" label="Email Address" error={errors.email}>
          <input {...bind("email")} type="email" autoComplete="email" required maxLength={limits.email} className="field" />
        </Field>
        <Field name="company" label="Company Name" optional error={errors.company} className="sm:col-span-2">
          <input {...bind("company")} type="text" autoComplete="organization" maxLength={limits.company} className="field" />
        </Field>
        <Field name="service" label="Service Interested In" error={errors.service}>
          <div className="relative">
            <select {...bind("service")} required className="field">
              <option value="">Choose a service</option>
              {serviceOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            {chevron}
          </div>
        </Field>
        <Field name="budget" label="Project Budget" optional error={errors.budget}>
          <div className="relative">
            <select {...bind("budget")} className="field">
              <option value="">Choose a range</option>
              {budgetOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            {chevron}
          </div>
        </Field>
        <Field name="details" label="Project Details" error={errors.details} className="sm:col-span-2">
          <textarea
            {...bind("details")}
            required
            rows={6}
            maxLength={limits.details}
            placeholder="What are you building, and what should it achieve?"
            className="field resize-y"
          />
        </Field>

        {/* Honeypot: hidden from people, tempting to bots. */}
        <div aria-hidden="true" className="absolute -left-[10000px]">
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
        </div>

        {status === "error" && (
          <div role="alert" className="flex gap-3 rounded border border-danger/40 bg-danger/8 p-4 text-danger sm:col-span-2">
            <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
            <p>
              {message} Your details are still in the form.
              {contactDetails.email && (
                <>
                  {" "}
                  You can also email{" "}
                  <a href={`mailto:${contactDetails.email}`} className="font-semibold underline">
                    {contactDetails.email}
                  </a>
                  .
                </>
              )}
            </p>
          </div>
        )}

        <div className="sm:col-span-2">
          <button type="submit" disabled={busy} className={`${buttonClasses("accent")} w-full sm:w-auto`}>
            {busy ? "Sending inquiry…" : "Send Project Inquiry"}
            {busy ? (
              <LoaderCircle aria-hidden className="size-4 animate-spin" />
            ) : (
              <ArrowRight aria-hidden className="size-4" />
            )}
          </button>
          <p className="mt-3 text-sm text-stone">
            We use these details only to reply to your inquiry.
          </p>
        </div>
      </fieldset>
    </form>
  );
}
