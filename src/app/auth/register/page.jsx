"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
      const res = await fetch(`${BACKEND_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || body.message || "Registration failed");

      // success -> redirect to login
      router.push("/auth/login");
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-base-200">
      <form onSubmit={submit} className="w-full max-w-md bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">Create an account</h2>
        {error && <div className="mb-3 text-sm text-error">{error}</div>}

        <label className="block mb-3">
          <span className="text-sm">Full name</span>
          <input required value={name} onChange={(e) => setName(e.target.value)} className="input input-bordered w-full mt-1" />
        </label>

        <label className="block mb-3">
          <span className="text-sm">Email</span>
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input input-bordered w-full mt-1" />
        </label>

        <label className="block mb-4">
          <span className="text-sm">Password</span>
          <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input input-bordered w-full mt-1" />
        </label>

        <button className={`btn btn-primary w-full ${loading ? "loading" : ""}`} type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create account"}
        </button>

        <div className="text-sm mt-3">
          Already have an account? <a href="/auth/login" className="link">Sign in</a>
        </div>
      </form>
    </div>
  );
}
