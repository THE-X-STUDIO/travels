"use client";

import { FormEvent, useMemo, useState } from "react";
import { destinations, packages } from "@/lib/travel-data";
import { ArrowUpRightIcon } from "./icons";

type BookingFormProps = {
  selectedPackage?: string;
  selectedDestination?: string;
};

type Status = "idle" | "loading" | "success" | "error";

export function BookingForm({ selectedPackage, selectedDestination }: BookingFormProps) {
  const initialDestination = useMemo(() => {
    const packageMatch = packages.find((item) => item.slug === selectedPackage);
    const destinationMatch = destinations.find((item) => item.slug === selectedDestination);
    return packageMatch?.name ?? destinationMatch?.name ?? destinations[0]?.name ?? "";
  }, [selectedDestination, selectedPackage]);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    destination: initialDestination,
    travelDate: "",
    travelers: "2",
    budget: "",
    message: selectedPackage ? `Interested in: ${initialDestination}.` : "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
    setTouched((current) => ({ ...current, [field]: true }));
  }

  function validateField(field: keyof typeof form, value: string): string | undefined {
    if (field === "fullName" && value.length < 2) return "Please enter your full name";
    if (field === "email" && !/^\S+@\S+\.\S+$/.test(value)) return "Please enter a valid email";
    if (field === "destination" && value.length < 2) return "Please choose a destination";
    if (field === "travelers" && (!Number.isInteger(Number(value)) || Number(value) < 1 || Number(value) > 40)) {
      return "Travelers must be between 1 and 40";
    }
    return undefined;
  }

  function validateForm(): boolean {
    const newErrors: Record<string, string> = {};
    let isValid = true;

    Object.entries(form).forEach(([field, value]) => {
      const error = validateField(field as keyof typeof form, value);
      if (error) {
        newErrors[field] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({
      fullName: true,
      email: true,
      destination: true,
      travelers: true,
    });

    if (!validateForm()) {
      setStatus("error");
      setMessage("Please check the highlighted fields");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, travelers: Number(form.travelers) }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        id?: string;
        message?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setErrors(data.errors ?? {});
        setMessage(data.message ?? "Check the required fields and send again");
        return;
      }

      setStatus("success");
      setMessage("Brief received. The design desk will come back with route notes and next steps.");
      setForm({
        fullName: "",
        email: "",
        phone: "",
        destination: initialDestination,
        travelDate: "",
        travelers: "2",
        budget: "",
        message: "",
      });
      setTouched({});
    } catch {
      setStatus("error");
      setMessage("Connection issue. Please try again in a moment.");
    }
  }

  const inputClass =
    "w-full rounded-2xl border border-black/10 bg-[#f8f5ee]/72 px-4 py-3 text-sm font-semibold text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[var(--ink)] focus:bg-white";
  const labelClass = "space-y-2 text-sm font-black text-[var(--ink)]";
  const errorClass = "text-xs font-bold text-rose-600 mt-1";

  return (
    <form onSubmit={onSubmit} className="rounded-[2.15rem] border border-black/5 bg-white/52 p-5 shadow-[0_26px_80px_rgba(19,32,45,0.12)] backdrop-blur sm:p-7">
      {status === "loading" && (
        <div className="mb-6 rounded-2xl bg-blue-50 p-4 text-sm text-blue-700 transition-opacity duration-300">
          <div className="flex items-center gap-3">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-500 border-t-transparent"></div>
            <span>Sending your brief to the design desk...</span>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Full name
          <input
            className={`${inputClass} ${errors.fullName ? "border-rose-300" : ""}`}
            value={form.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            placeholder="Name"
            autoComplete="name"
          />
          {touched.fullName && errors.fullName && <div className={errorClass}>{errors.fullName}</div>}
        </label>

        <label className={labelClass}>
          Email
          <input
            className={`${inputClass} ${errors.email ? "border-rose-300" : ""}`}
            type="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
          />
          {touched.email && errors.email && <div className={errorClass}>{errors.email}</div>}
        </label>

        <label className={labelClass}>
          Phone / WhatsApp
          <input
            className={inputClass}
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            placeholder="Optional"
            autoComplete="tel"
          />
        </label>

        <label className={labelClass}>
          Route interest
          <select
            className={`${inputClass} ${errors.destination ? "border-rose-300" : ""}`}
            value={form.destination}
            onChange={(event) => updateField("destination", event.target.value)}
          >
            {packages.map((item) => (
              <option key={item.slug} value={item.name}>
                {item.name}
              </option>
            ))}
            {destinations.map((destination) => (
              <option key={destination.slug} value={destination.name}>
                {destination.name}
              </option>
            ))}
            <option value="Blank-page Philippines route">Blank-page Philippines route</option>
          </select>
          {touched.destination && errors.destination && <div className={errorClass}>{errors.destination}</div>}
        </label>

        <label className={labelClass}>
          Approximate date
          <input
            className={inputClass}
            type="date"
            value={form.travelDate}
            onChange={(event) => updateField("travelDate", event.target.value)}
          />
        </label>

        <label className={labelClass}>
          Travelers
          <input
            className={`${inputClass} ${errors.travelers ? "border-rose-300" : ""}`}
            type="number"
            min="1"
            max="40"
            value={form.travelers}
            onChange={(event) => updateField("travelers", event.target.value)}
          />
          {touched.travelers && errors.travelers && <div className={errorClass}>{errors.travelers}</div>}
        </label>

        <label className={`${labelClass} sm:col-span-2`}>
          Working budget
          <select className={inputClass} value={form.budget} onChange={(event) => updateField("budget", event.target.value)}>
            <option value="">Select a range</option>
            <option value="Under PHP 25,000 per person">Under PHP 25,000 per person</option>
            <option value="PHP 25,000–50,000 per person">PHP 25,000–50,000 per person</option>
            <option value="PHP 50,000–90,000 per person">PHP 50,000–90,000 per person</option>
            <option value="PHP 90,000+ per person">PHP 90,000+ per person</option>
          </select>
        </label>

        <label className={`${labelClass} sm:col-span-2`}>
          What should the route protect?
          <textarea
            className={`${inputClass} min-h-36 resize-y leading-6`}
            value={form.message}
            onChange={(event) => updateField("message", event.target.value)}
            placeholder="Pace, hotel style, food, children, anniversaries, must-avoid transfer days, places you already know."
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-7 py-4 text-sm font-black text-white shadow-[0_16px_35px_rgba(19,32,45,0.22)] transition hover:-translate-y-0.5 hover:bg-[#0f1c2d] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? "Sending brief..." : "Send brief"} <ArrowUpRightIcon className="h-4 w-4" />
        </button>
        <p className="text-sm leading-6 text-slate-500">No deposit. No pressure. We reply with practical route notes first.</p>
      </div>

      {message && status !== "loading" && (
        <div className={`mt-5 rounded-2xl px-4 py-3 text-sm font-bold transition-opacity duration-300 ${
          status === "success" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
        }`} role="status">
          {message}
        </div>
      )}
    </form>
  );
}