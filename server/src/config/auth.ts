import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { db } from "./database.js";
import { env } from "./env.js";

/**
 * ASUMSI yang saya pakai untuk merekonstruksi file ini — sesuaikan bagian
 * bertanda ⚠️ kalau setup aslimu berbeda:
 *
 * 1. ORM: Prisma, dengan client di-export sebagai `db` dari "./database.js"
 *    (sesuai pola `db.user.findFirst(...)`, `db.sku.upsert(...)` di seed.ts).
 * 2. Model Prisma untuk user bernama `User` (default better-auth).
 * 3. Field `role` ada di model `User` pada schema.prisma sebagai kolom biasa
 *    (String), BUKAN enum — kalau enum, sesuaikan `type` & `input` di bawah.
 * 4. Auth berbasis email + password saja (sesuai pemakaian `signUpEmail` di seed.ts).
 */

export const auth = betterAuth({
  database: prismaAdapter(db, {
    provider: "postgresql", // ⚠️ sesuaikan kalau bukan Postgres (mysql/sqlite)
  }),

  secret: env.BETTER_AUTH_SECRET,
  baseURL: env.BETTER_AUTH_URL,

  emailAndPassword: {
    enabled: true,
    // ⚠️ set true kalau kamu butuh verifikasi email sebelum login
    requireEmailVerification: false,
  },

  // Mendaftarkan field `role` sebagai kolom tambahan di tabel user,
  // supaya `auth.api.signUpEmail({ body: { ..., role } })` di seed.ts
  // benar-benar tersimpan (bukan cuma lolos compile lewat `as any`).
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: true,
        defaultValue: "operator_line", // ⚠️ sesuaikan role default kalau perlu
        input: true, // izinkan diisi saat sign up (dipakai seed.ts)
      },
    },
  },

  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 hari
    updateAge: 60 * 60 * 24, // refresh tiap 1 hari
  },

  // ⚠️ PENTING untuk SQL Server: kolom `id` di tabel User (dan tabel
  // better-auth lain: session, account, verification) bertipe `uniqueidentifier`
  // dengan default `dbgenerated("NEWID()")` di schema Prisma.
  // Set generateId: false supaya better-auth TIDAK mengirim id sendiri,
  // dan membiarkan SQL Server generate GUID lewat NEWID() secara otomatis.
  // (Path config-nya HARUS advanced.database.generateId, bukan advanced.generateId.)
  advanced: {
    database: {
      generateId: false,
    },
  },

  trustedOrigins: env.CORS_ORIGIN.split(","),
});

export type Auth = typeof auth;