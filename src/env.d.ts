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
  }
}

interface Env {
  DB: D1Database;
}
