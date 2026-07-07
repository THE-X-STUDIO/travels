"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export function NewsletterForm({ source = "footer" }: { source?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string; errors?: { email?: string } };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setMessage(data.errors?.email ?? data.message ?? "Please try again.");
        return;
      }

      setEmail("");
      setStatus("success");
      setMessage("You are on the list. Expect curated route drops soon.");
    } catch {
      setStatus("error");
      setMessage("Connection issue. Please try again in a moment.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="flex rounded-full bg-white p-1 shadow-[0_16px_40px_rgba(15,28,45,0.14)]">
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email address"
          className="min-w-0 flex-1 rounded-full px-5 text-sm text-slate-800 outline-none placeholder:text-slate-400"
          aria-label="Email address"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="rounded-full bg-[#18283c] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0f1c2d] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? "Joining..." : "Join"}
        </button>
      </div>
      {message ? (
        <p className={`text-sm ${status === "success" ? "text-emerald-700" : "text-rose-700"}`} role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}
