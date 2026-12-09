"use client";

import { useActionState } from "react";
import { signIn, type AuthState } from "../actions/auth";

const initial: AuthState = {};

export default function AdminLogin() {
  const [state, formAction, pending] = useActionState(signIn, initial);

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-surface p-10">
        <h1 className="font-display text-3xl font-bold">Admin Login</h1>
        <p className="mt-2 text-sm text-muted">
          Sirf restaurant admin ke liye. Customers ko yahan koi zaroorat nahi.
        </p>

        <form action={formAction} className="mt-8 space-y-4">
          <input
            type="email"
            name="email"
            required
            placeholder="Email"
            autoComplete="email"
            className="w-full rounded-xl border border-white/15 bg-bg px-4 py-3 text-sm outline-none focus:border-gold"
          />
          <input
            type="password"
            name="password"
            required
            placeholder="Password"
            autoComplete="current-password"
            className="w-full rounded-xl border border-white/15 bg-bg px-4 py-3 text-sm outline-none focus:border-gold"
          />
          {state.error && <p className="text-sm text-red">{state.error}</p>}
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-full bg-gold py-3 text-xs font-bold tracking-[0.25em] text-black transition hover:bg-gold-soft disabled:opacity-50"
          >
            {pending ? "LOGGING IN..." : "LOGIN"}
          </button>
        </form>
      </div>
    </main>
  );
}
