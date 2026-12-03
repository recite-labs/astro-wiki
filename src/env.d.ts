/// <reference types="astro/client" />

declare namespace App {
  interface Locals {
    user: import('./wiki/user').WikiUser;
    csrfToken: string;
  }
}

declare namespace Cloudflare {
  interface Env {
    DB: D1Database;
    /** Cloudflare Turnstile keys; CAPTCHAs are off unless both are set. */
    TURNSTILE_SITE_KEY?: string;
    TURNSTILE_SECRET_KEY?: string;
    /** Email: 'cloudflare' (send_email binding SEND_EMAIL), 'resend' (RESEND_API_KEY) or 'outbox' (development). */
    MAIL_PROVIDER?: string;
    MAIL_FROM?: string;
    RESEND_API_KEY?: string;
    SEND_EMAIL?: SendEmail;
  }
}

interface Env {
  DB: D1Database;
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  MAIL_PROVIDER?: string;
  MAIL_FROM?: string;
  RESEND_API_KEY?: string;
  SEND_EMAIL?: SendEmail;
}
