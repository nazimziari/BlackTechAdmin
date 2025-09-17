// src/app/login/page.tsx
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

/**
 * The shape returned by signIn when using `redirect: false`.
 * Different versions of next-auth/Auth.js may type the promise as `void`
 * or a response object. We cast to this shape after awaiting signIn.
 */
type SignInResult = {
  error?: string | null;
  status?: number;
  ok?: boolean;
  url?: string | null;
} | undefined;

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("password");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // NextAuth's signIn may return `void` or an object depending on versions/types.
    // We use redirect: false to get a response object, then cast safely.
    const raw = await signIn("credentials", {
      redirect: false,
      username,
      password,
    } as any);

    // Narrow the possibly-void return into a typed shape.
    const res = raw as unknown as SignInResult;

    setLoading(false);

    // If result is exactly undefined (or null), show unexpected error
    if (res == null) {
      setError("Unexpected error — please try again.");
      return;
    }

    // If provider returned an `error` string, show it
    if (res.error) {
      setError(String(res.error));
      return;
    }

    // Otherwise assume success and navigate to protected root
    router.push("/");
  }

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
      <form
        onSubmit={onSubmit}
        style={{
          width: 360,
          padding: 24,
          borderRadius: 8,
          boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
          background: "white",
        }}
      >
        <h2 style={{ marginBottom: 12 }}>Sign in</h2>

        <label style={{ display: "block", marginBottom: 8 }}>
          <div style={{ fontSize: 13, marginBottom: 6 }}>Username</div>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            name="username"
            type="text"
            required
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: 6,
              border: "1px solid #ddd",
            }}
          />
        </label>

        <label style={{ display: "block", marginBottom: 12 }}>
          <div style={{ fontSize: 13, marginBottom: 6 }}>Password</div>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            name="password"
            type="password"
            required
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: 6,
              border: "1px solid #ddd",
            }}
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "10px 12px",
            borderRadius: 6,
            border: "none",
            cursor: "pointer",
            background: "#222",
            color: "white",
            fontWeight: 600,
          }}
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>

        {error && (
          <div style={{ marginTop: 12, color: "crimson", fontSize: 13 }}>
            {error}
          </div>
        )}

        <div style={{ marginTop: 12, fontSize: 13, color: "#666" }}>
          Use <strong>admin</strong> / <strong>password</strong>
        </div>
      </form>
    </div>
  );
}
