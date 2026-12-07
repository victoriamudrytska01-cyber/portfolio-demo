"use client";

import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import { sendContact } from "@/app/actions/contact";
import { Button } from "@/components/Button/Button";
import { FormField } from "@/components/FormField/FormField";
import type { home, Language } from "@/content/home";
import "./Contacts.css";

type ContactFormProps = {
  /** Тексти поточної мови (`home.ts`: розділ `contactSection`). */
  t: (typeof home)[Language];
  /** Поточна мова: сервер бере з неї тексти помилок. */
  language: Language;
  /** Класи обгортки форми (поява при прокрутці, відступи); розкладку задає сторінка. */
  className?: string;
  /** Порядковий номер появи при прокрутці (затримка `--i`). */
  revealIndex?: number;
};

/**
 * Форма заявки, спільна для головної (секція «Контакти») і сторінки `/contact`: перевірка на кліку
 * «Send» без браузерних підказок (noValidate), підсумок помилок над формою, пастка для ботів,
 * захист від подвійного сабміту. Відправка: Server Action `sendContact` (src/app/actions/contact.ts,
 * Resend). Правила й тексти описані в CLAUDE.md, розділ «Форма заявки».
 */

const MESSAGE_MAX = 1000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldName = "name" | "email" | "message";
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "success" | "failed";

export function ContactForm({ t, language, className, revealIndex = 0 }: ContactFormProps) {
  const c = t.contactSection;
  const f = c.form;

  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  // Подвійне натискання: другий сабміт блокується також у коді, не лише вимкненою кнопкою.
  const submitting = useRef(false);
  const trap = useRef<HTMLInputElement>(null);

  const ids: Record<FieldName, string> = {
    name: "contact-name",
    email: "contact-email",
    message: "contact-message",
  };

  const validate = (v: typeof values): Errors => {
    const next: Errors = {};
    if (!v.name.trim()) next.name = f.errors.name;
    if (!EMAIL_RE.test(v.email.trim())) next.email = f.errors.email;
    if (!v.message.trim()) next.message = f.errors.message;
    else if (v.message.length > MESSAGE_MAX) next.message = f.errors.tooLong;
    return next;
  };

  const onChange = (field: FieldName) => (event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = event.currentTarget.value;
    setValues((prev) => ({ ...prev, [field]: value }));
    // Помилка поля зникає, коли його змінюють; решта лишається до наступного натискання.
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const { [field]: _removed, ...rest } = prev;
      void _removed;
      return rest;
    });
    if (status === "success" || status === "failed") setStatus("idle");
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current) return;

    const found = validate(values);
    setErrors(found);
    const first = (Object.keys(ids) as FieldName[]).find((k) => found[k]);
    if (first) {
      setStatus("idle");
      document.getElementById(ids[first])?.focus();
      return;
    }

    submitting.current = true;
    setStatus("sending");
    try {
      // Один ключ на одне натискання: сервер не відправить другий лист з тим самим ключем.
      const result = await sendContact({
        ...values,
        website: trap.current?.value ?? "",
        token: crypto.randomUUID(),
        language,
      });
      if (result.status === "success") {
        setValues({ name: "", email: "", message: "" });
        setStatus("success");
      } else if (result.status === "invalid") {
        // Сервер не погодився з даними: показуємо його помилки, введене лишається.
        setErrors(result.errors);
        setStatus("idle");
        const firstServer = (Object.keys(ids) as FieldName[]).find((k) => result.errors[k]);
        if (firstServer) document.getElementById(ids[firstServer])?.focus();
      } else {
        // Збій відправки: введене лишається, показується повідомлення про збій із запасною поштою.
        setStatus("failed");
      }
    } catch {
      setStatus("failed");
    } finally {
      submitting.current = false;
    }
  };

  const errorCount = Object.keys(errors).length;

  return (
    <form
      data-reveal
      style={{ "--i": revealIndex } as CSSProperties}
      // Перевірка на кліку «Send», без вбудованих підказок браузера.
      noValidate
      onSubmit={onSubmit}
      className={className}
    >
      {/* Підсумок над формою: з'являється, коли є помилки, і одразу озвучується. */}
      {errorCount > 0 && (
        <p role="alert" className="font-sans text-caption text-danger">
          {f.summary}
        </p>
      )}

      <FormField
        id={ids.name}
        label={f.name.label}
        name="name"
        autoComplete="name"
        placeholder={f.name.placeholder}
        value={values.name}
        onChange={onChange("name")}
        invalid={Boolean(errors.name)}
        errorMessage={errors.name}
      />
      <FormField
        id={ids.email}
        label={f.email.label}
        name="email"
        type="email"
        autoComplete="email"
        placeholder={f.email.placeholder}
        value={values.email}
        onChange={onChange("email")}
        invalid={Boolean(errors.email)}
        errorMessage={errors.email}
      />
      <FormField
        id={ids.message}
        label={f.message.label}
        name="message"
        multiline
        maxLength={MESSAGE_MAX}
        placeholder={f.message.placeholder}
        hint={f.message.hint}
        value={values.message}
        onChange={onChange("message")}
        invalid={Boolean(errors.message)}
        errorMessage={errors.message}
      />

      {/* Пастка для ботів: приховане поле поза екраном, людина його не бачить і не заповнює. */}
      <div aria-hidden="true" className="contacts__trap">
        <input ref={trap} type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          withArrow
          arrowAtEdge
          fullWidth
          disabled={status === "sending"}
          disabledReason=""
        >
          {status === "sending" ? f.sending : f.send}
        </Button>
        {/* Результат відправки: одразу під кнопкою, оголошується скрінрідером. */}
        <p
          role="status"
          aria-live="polite"
          className={`font-sans text-caption ${status === "failed" ? "text-danger" : "text-ink"}`}
        >
          {status === "success" && f.success}
          {status === "failed" && f.failed.replace("{email}", c.email)}
        </p>
        <p className="font-sans text-caption text-ink-muted">{f.reply}</p>
      </div>
    </form>
  );
}
