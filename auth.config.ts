// auth.config.ts
import type { NextAuthConfig } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

/**
 * Plain Auth config only.
 *
 * - pages.signIn is set to /login so middleware won't redirect into itself.
 * - credentials provider accepts username: "admin" and password: "password".
 *
 * NOTE: Keep this file side-effect free and only export the config object.
 */
export const authConfig = {
  // The page to redirect for sign-in (our custom page)
  pages: {
    signIn: "/login",
  },

  // Use the Credentials provider for simple username/password auth (admin/password)
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "admin" },
        password: { label: "Password", type: "password", placeholder: "password" },
      },
      async authorize(credentials) {
        // simple, deterministic credential check (DEV-only example)
        // In production, replace with secure verification (DB / hashing).
        if (!credentials) return null;

        const { username, password } = credentials as {
          username?: string;
          password?: string;
        };

        if (username === "admin" && password === "password") {
          // return a user object (must contain an id)
          return {
            id: "1",
            name: "Administrator",
            email: "admin@example.com",
          };
        }

        // return null if authentication failed
        return null;
      },
    }),
  ],

  // Basic session / callback setup (type-safe)
  callbacks: {
    // attach user id to session.user.id
    session({ session, user, token }: any) {
      // Auth.js / next-auth can provide different shapes; keep safe merging
      if (session && (user || token)) {
        // prefer `user` when available (sign-in), otherwise fallback to JWT `token`
        const id = (user && (user as any).id) ?? (token && token.sub) ?? session.user?.id;
        return {
          ...session,
          user: {
            ...session.user,
            id,
          },
        };
      }
      return session;
    },

    // keep JWT minimal (default behavior is fine); ensure sub is set
    jwt({ token, user }: any) {
      if (user && (user as any).id) {
        token.sub = String((user as any).id);
      }
      return token;
    },
  },

  // Use a secret (prefer env var). In production set NEXTAUTH_SECRET.
  secret: process.env.NEXTAUTH_SECRET ?? "dev-secret-change-me",
} satisfies NextAuthConfig;

export default authConfig;
