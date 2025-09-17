// src/app/api/auth/[...nextauth]/route.ts
/**
 * Robust App Router route for Auth.js / NextAuth handlers.
 *
 * We first cast `handlers` to `unknown` and then to a permissive record so
 * TypeScript doesn't complain about signature mismatches between NextRequest
 * and the generic Request type. This is safe because at runtime we're simply
 * delegating the incoming Request/NextRequest to the handlers Auth.js provided.
 */

import { handlers } from "@/auth";

/** Broad handler type that accepts any request object to avoid signature mismatch */
type AppHandler = (req: any) => Response | Promise<Response>;

/** Cast via unknown first to silence the "may be a mistake" TS error */
const H = handlers as unknown as Record<string, AppHandler | undefined>;

/** 405 fallback */
const notAllowed: AppHandler = async () =>
  new Response(null, { status: 405, statusText: "Method Not Allowed" });

export const GET: AppHandler = H.GET ?? notAllowed;
export const POST: AppHandler = H.POST ?? notAllowed;
export const PUT: AppHandler = H.PUT ?? notAllowed;
export const DELETE: AppHandler = H.DELETE ?? notAllowed;
export const PATCH: AppHandler = H.PATCH ?? notAllowed;
export const HEAD: AppHandler = H.HEAD ?? notAllowed;
export const OPTIONS: AppHandler = H.OPTIONS ?? notAllowed;
