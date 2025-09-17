// auth.ts
import NextAuth from "next-auth";
import type { NextAuthConfig } from "next-auth";
import authConfig from "./auth.config";

/**
 * Initialize NextAuth / Auth.js using the external config.
 *
 * We destructure and export handlers, auth, signIn, signOut for use in:
 * - src/app/api/auth/[...nextauth]/route.ts  (handlers -> GET/POST)
 * - middleware.ts (auth middleware)
 *
 * This separation avoids importing a fully-initialized NextAuth object directly
 * into files that run in different runtimes/build phases.
 */
export const { handlers, auth, signIn, signOut } = NextAuth(
  authConfig as NextAuthConfig
);
