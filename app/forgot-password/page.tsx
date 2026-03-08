"use client";

import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/lib/firebase";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    
    try {
      await sendPasswordResetEmail(auth, email);
      setMessage("Check your inbox for further instructions");
    } catch (err: any) {
      setError(err.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-zinc-800/80 p-10 shadow-xl border-2 border-violet-500/30 backdrop-blur-sm">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-zinc-200">
            Reset Password
          </h2>
          <p className="mt-2 text-center text-sm text-zinc-400">
            Enter your email and we'll send you a link to reset your password.
          </p>
        </div>
        
        {error && (
          <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm text-center border border-red-100 dark:border-red-900/30 dark:bg-red-900/10">
            {error}
          </div>
        )}
        {message && (
          <div className="bg-green-50 text-green-700 p-3 rounded-lg text-sm text-center border border-green-200 dark:border-green-900/30 dark:bg-green-900/20">
            {message}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleResetPassword}>
          <div className="space-y-4 rounded-md shadow-sm">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                className="relative block w-full rounded-lg border-0 py-2.5 px-3 text-zinc-300 ring-1 ring-inset ring-zinc-600 bg-zinc-800/50 placeholder:text-zinc-500 focus:z-10 focus:ring-2 focus:ring-inset focus:ring-violet-500 sm:text-sm sm:leading-6 transition-all"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative flex w-full justify-center rounded-lg bg-gradient-to-r from-violet-600 to-purple-700 px-3 py-3 text-sm font-semibold text-zinc-100 transition-all duration-300 hover:from-violet-500 hover:to-fuchsia-500 hover:shadow-lg hover:shadow-violet-500/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 disabled:opacity-70"
            >
              {loading ? "Sending..." : "Reset Password"}
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-sm text-zinc-500">
          <Link href="/login" className="font-semibold text-violet-400 hover:text-violet-300 transition-colors">
            Back to sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
