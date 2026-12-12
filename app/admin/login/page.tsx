"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    if (!response.ok) {
      const result = (await response.json()) as { error?: string };
      setError(result.error ?? "Unable to sign in.");
      setLoading(false);
      return;
    }
    router.replace("/admin");
    router.refresh();
  }

  return <main className="admin-login"><div className="admin-login-card"><Image src="/merit-logo.webp" alt="Merit Services" width={160} height={47} priority /><p className="admin-kicker">Private workspace</p><h1>Welcome back.</h1><p className="admin-muted">Sign in to manage student enquiries and follow every next step.</p><form onSubmit={submit}><label>Email address<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" /></label><label>Password<input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" /></label><button className="button button-admin" disabled={loading}>{loading ? "Signing in..." : "Sign in ↗"}</button>{error && <p className="admin-error">{error}</p>}</form><Link className="admin-back" href="/">← Back to website</Link></div></main>;
}
