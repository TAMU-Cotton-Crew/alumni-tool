"use client";

import { useState } from "react";
import { fetchJson } from "@/lib/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const data = await fetchJson<{ message: string }>(
        "/api/alumni/forgot-password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        },
      );
      setMessage(data.message);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex-1 flex items-center justify-center px-4 py-14">
      <div className="card w-full max-w-md">
        <h1 className="page-title mb-8">
          Forgot Password
        </h1>

        {message ? (
          <p className="text-xl text-gray-700 text-center">{message}</p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="field-label">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="field-input"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary btn-block"
            >
              {submitting ? "Sending..." : "Send Reset Link"}
            </button>
          </form>
        )}

        <p className="text-center text-lg mt-6 text-gray-700">
          <a href="/login" className="link">
            Back to Log In
          </a>
        </p>
      </div>
    </main>
  );
}
