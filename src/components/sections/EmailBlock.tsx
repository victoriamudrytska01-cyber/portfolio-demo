"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button/Button";

type EmailBlockProps = {
  /** Адреса пошти. */
  email: string;
  /** Підпис над поштою («OR BY EMAIL»). */
  label: string;
  /** Текст кнопки до копіювання. */
  copyLabel: string;
  /** Текст кнопки на 2 секунди після копіювання. */
  copiedLabel: string;
  /** Посилання на LinkedIn під кнопкою (нова вкладка); без нього не показується. */
  linkedin?: { href: string; label: string; ariaLabel: string };
  className?: string;
};

/**
 * Блок пошти на сторінці /contact: підпис, посилання `mailto` і кнопка «Copy email». Кнопка
 * копіює адресу в буфер і на 2 секунди міняє напис (aria-live). Якщо буфер недоступний або
 * відхилив запис, напис не міняється і нічого не ламається.
 */
export function EmailBlock({ email, label, copyLabel, copiedLabel, linkedin, className }: EmailBlockProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={className}>
      <p className="font-sans text-caption uppercase tracking-widest text-ink-muted">{label}</p>
      <p className="mt-3">
        <a
          href={`mailto:${email}`}
          className="font-sans text-body text-ink underline decoration-line decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {email}
        </a>
      </p>
      <div className="mt-4">
        <Button variant="secondary" size="md" onClick={copy} aria-live="polite">
          {copied ? copiedLabel : copyLabel}
        </Button>
      </div>
      {linkedin && (
        <p className="mt-6">
          <a
            href={linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={linkedin.ariaLabel}
            className="font-sans text-body text-ink underline decoration-line decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {linkedin.label}
          </a>
        </p>
      )}
    </div>
  );
}
