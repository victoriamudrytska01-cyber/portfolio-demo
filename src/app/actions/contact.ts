"use server";

import { Resend } from "resend";
import { home, type Language } from "@/content/home";

/** Дані форми, які надсилає клієнт. */
export type ContactInput = {
  name: string;
  email: string;
  message: string;
  /** Пастка для ботів: приховане поле, у людини порожнє. */
  website: string;
  /** Унікальний ключ одного натискання «Send»: повторний виклик з тим самим ключем не шле другий лист. */
  token: string;
  language: Language;
};

export type ContactResult =
  | { status: "success" }
  | { status: "invalid"; errors: Partial<Record<"name" | "email" | "message", string>> }
  | { status: "failed" };

// Ті самі правила, що у формі (Contacts.tsx).
const MESSAGE_MAX = 1000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TOKEN_TTL_MS = 10 * 60 * 1000;
// Запас на випадок зловмисних даних: у тему листа йде не більше ніж ця кількість символів імені.
const SUBJECT_NAME_MAX = 100;

// Відправник дозволений Resend без власного домену. Одержувач: змінна RESEND_TO_EMAIL, запасний
// варіант: пошта з home.ts. Значення змінної не логуються й не потрапляють у браузер.
const FROM = "onboarding@resend.dev";
const FALLBACK_TO = home.EN.contactSection.email;

// Ключі вже оброблених натискань (пам'ять процесу): один сабміт дає один лист.
const seenTokens = new Map<string, number>();

function rememberToken(token: string): boolean {
  const now = Date.now();
  for (const [key, time] of seenTokens) {
    if (now - time > TOKEN_TTL_MS) seenTokens.delete(key);
  }
  if (seenTokens.has(token)) return false;
  seenTokens.set(token, now);
  return true;
}

/** Прибирає переноси рядка й керівні символи: захист від ін'єкції заголовків (тема, reply-to). */
const singleLine = (value: string) => value.replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu, " ").trim();

const text = (value: unknown, max: number) => (typeof value === "string" ? value.slice(0, max) : "");

/**
 * Server Action форми «Контакти»: серверна перевірка (як у формі), пастка для ботів, захист від
 * повторного виклику, лист через Resend. Ключ береться лише з RESEND_API_KEY (змінна середовища
 * сервера, без префікса NEXT_PUBLIC). Помилки не логуються з деталями, ключ і вміст листа ніколи.
 */
export async function sendContact(input: ContactInput): Promise<ContactResult> {
  const language: Language = input?.language === "UA" ? "UA" : "EN";
  const t = home[language].contactSection.form;

  // Рядки завжди обрізаємо до розумної межі, щоб не обробляти величезні дані.
  const name = text(input?.name, 1000).trim();
  const email = text(input?.email, 1000).trim();
  const messageRaw = text(input?.message, MESSAGE_MAX * 10);
  const message = messageRaw.trim();

  // Пастка: приховане поле заповнене, поводимось як при успіху і нічого не відправляємо.
  if (text(input?.website, 1000)) return { status: "success" };

  const errors: Partial<Record<"name" | "email" | "message", string>> = {};
  if (!name) errors.name = t.errors.name;
  if (!EMAIL_RE.test(email)) errors.email = t.errors.email;
  if (!message) errors.message = t.errors.message;
  else if (messageRaw.length > MESSAGE_MAX) errors.message = t.errors.tooLong;
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  const token = text(input?.token, 100);
  if (!token) return { status: "failed" };
  // Повторний виклик з тим самим ключем: відповідаємо успіхом, другий лист не шлемо.
  if (!rememberToken(token)) return { status: "success" };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    seenTokens.delete(token);
    console.error("contact: send failed (not configured)");
    return { status: "failed" };
  }

  const sentAt = new Intl.DateTimeFormat("uk-UA", {
    dateStyle: "long",
    timeStyle: "medium",
    timeZone: "Europe/Kyiv",
  }).format(new Date());

  const safeName = singleLine(name).slice(0, SUBJECT_NAME_MAX);
  const safeEmail = singleLine(email);

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send(
      {
        from: FROM,
        to: process.env.RESEND_TO_EMAIL?.trim() || FALLBACK_TO,
        subject: `Заявка з сайту від ${safeName}`,
        replyTo: safeEmail,
        text: [
          `Ім'я: ${safeName}`,
          `Пошта: ${safeEmail}`,
          `Дата й час відправки (Europe/Kyiv): ${sentAt}`,
          "",
          "Повідомлення:",
          message,
        ].join("\n"),
      },
      { idempotencyKey: `contact-${token}` },
    );
    if (error) throw new Error("send failed");
    return { status: "success" };
  } catch {
    // Невдала відправка: ключ можна використати знову, технічні деталі й вміст листа не логуємо.
    seenTokens.delete(token);
    console.error("contact: send failed");
    return { status: "failed" };
  }
}
