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
  }
}

interface Env {
  DB: D1Database;
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
}
