import type { Metadata } from "next";
import { BookingForm } from "@/components/booking-form";
import { SectionHeading } from "@/components/ui";
import { FadeIn, SmoothReveal } from "@/components/animations";

export const metadata: Metadata = {
  title: "Start a Brief",
  description: "Send a private Philippine travel brief to WANDER.PH and receive route notes from the design desk.",
};

type PageProps = {
  searchParams?: Promise<{ package?: string | string[]; destination?: string | string[] }>;
};

export default async function BookPage({ searchParams }: PageProps) {
  const params = searchParams ? await searchParams : {};
  const selectedPackage = Array.isArray(params.package) ? params.package[0] : params.package;
  const selectedDestination = Array.isArray(params.destination) ? params.destination[0] : params.destination;

  return (
    <main className="pt-28">
      <section className="px-4 pb-10 sm:px-6">
        <div className="shell mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
            <div className="flex flex-col justify-between gap-10 rounded-[2rem] bg-[var(--ink)] p-8 text-white sm:p-10">
              <div>
                <p className="kicker text-[#d8ecdf]">Private brief</p>
                <h1 className="mt-5 text-[clamp(4rem,9vw,7.4rem)] font-black leading-[0.82] tracking-[-0.1em]">
                  Send the route problem.
                </h1>
                <p className="mt-7 text-base leading-7 text-white/64">
                  Tell us what you're trying to make work. We'll respond with practical routing, likely weak points, and the best next step.
                </p>
              </div>

              <div className="grid gap-3">
                {[
                  ["Reply", "Usually same day"],
                  ["First step", "Route notes before payment"],
                  ["Support", "Same desk while traveling"],
                ].map(([label, value]) => (
                  <SmoothReveal key={label}>
                    <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.06] p-4">
                      <p className="text-xs font-black uppercase tracking-[0.2em] text-white/36">{label}</p>
                      <p className="mt-1 text-sm font-black text-[#d8ecdf]">{value}</p>
                    </div>
                  </SmoothReveal>
                ))}
              </div>
            </div>

            <FadeIn delay={0.2}>
              <BookingForm selectedPackage={selectedPackage} selectedDestination={selectedDestination} />
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What happens after"
            title="You get route intelligence before a sales pitch."
            text="If the route makes sense, we turn it into a proposal. If it doesn't, we tell you what we'd change before you spend on hotels or flights."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              ["01", "Review", "We check dates, geography, season, and supplier availability."],
              ["02", "Route notes", "You receive the likely route, weak points, and budget direction."],
              ["03", "Proposal", "If you want to proceed, we build the confirmed itinerary and reserve the pieces."],
            ].map(([number, title, text]) => (
              <SmoothReveal key={number}>
                <article className="rounded-[1.75rem] border border-black/5 bg-[#f8f5ee]/84 p-6 shadow-[0_18px_60px_rgba(19,32,45,0.09)] backdrop-blur">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-slate-400">{number}</p>
                  <h2 className="mt-5 text-3xl font-black tracking-[-0.06em] text-[var(--ink)]">{title}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              </SmoothReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] bg-[#d8ecdf] p-8 shadow-[0_24px_80px_rgba(19,32,45,0.1)] sm:p-10">
            <p className="kicker text-[#56706b]">Short-notice travel</p>
            <h2 className="mt-4 text-5xl font-black leading-[0.9] tracking-[-0.08em] text-[var(--ink)]">Departing soon?</h2>
            <p className="mt-5 text-base leading-7 text-[#405653]">
              For departures within 14 days, message us directly so we can confirm rooms, boat teams, and drivers before designing the route.
            </p>
          </div>
          <div className="rounded-[2rem] border border-black/5 bg-[#f8f5ee]/86 p-8 shadow-[0_24px_80px_rgba(19,32,45,0.1)] backdrop-blur sm:p-10">
            <div className="space-y-5 text-sm font-semibold text-slate-600">
              <p><span className="font-black text-[var(--ink)]">Email:</span> hello@wander.ph</p>
              <p><span className="font-black text-[var(--ink)]">WhatsApp:</span> +63 917 888 2030</p>
              <p><span className="font-black text-[var(--ink)]">Office:</span> Makati, Metro Manila</p>
              <p className="rounded-2xl bg-white/62 p-4 text-[var(--ink)]">Your brief is stored securely and used only for the requested trip planning conversation.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}