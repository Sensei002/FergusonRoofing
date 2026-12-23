"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export function AdminLoginForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const values = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Sign-in failed.");
      router.replace("/admin");
      router.refresh();
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit}>
      <label>Email address<input name="email" type="email" required autoComplete="username" placeholder="owner@example.com" /></label>
      <label>Password<input name="password" type="password" required autoComplete="current-password" placeholder="Your admin password" /></label>
      <button className="button button-copper" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"} <span>↗</span></button>
      {error && <p className="form-status error" role="alert">{error}</p>}
      <p className="form-privacy">Access is restricted to the configured website administrator.</p>
    </form>
  );
}
