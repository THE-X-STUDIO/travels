import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PackageCard, PackageDetails, SectionHeading } from "@/components/ui";
import { ArrowUpRightIcon } from "@/components/icons";
import { formatPeso, packages } from "@/lib/travel-data";
import { FadeIn, SmoothReveal } from "@/components/animations";

export const metadata: Metadata = {
  title: "Private Trips",
  description: "Signature Philippine routes that can be edited around your dates, pace, and hotel preferences with real stays and transfers.",
};

export default function TripsPage() {
  return (
    <main className="pt-28">
      <section className="px-4 pb-10 sm:px-6">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[var(--ink)] p-8 text-white shadow-[0_34px_110px_rgba(19,32,45,0.24)] sm:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.78fr] lg:items-end">
            <div>
              <p className="kicker text-[#d8ecdf]">Private trips</p>
              <h1 className="mt-5 max-w-5xl text-[clamp(4rem,10vw,8.4rem)] font-black leading-[0.82] tracking-[-0.1em]">
                Signature routes, not fixed products.
              </h1>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur">
              <p className="text-base leading-7 text-white/66">
                Pick a route as a starting point. We edit the hotels, pace, transport, meals, and private access around your actual dates.
              </p>
              <Link href="/book" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black text-[var(--ink)]">
                Start from scratch <ArrowUpRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Route edits"
            title="Built around movement first."
            text="A beautiful trip fails when transfer days are careless. These routes begin with geography, daylight, and supplier reliability."
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {packages.map((item, index) => (
              <PackageCard key={item.slug} item={item} featured={index === 0} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl space-y-12">
          <SectionHeading eyebrow="Inside the routes" title="The pieces we control." />
          {packages.map((item) => (
            <SmoothReveal key={item.slug}>
              <article id={item.slug} className="scroll-mt-32 rounded-[2.25rem] border border-black/5 bg-[#f8f5ee]/88 p-6 shadow-[0_26px_80px_rgba(19,32,45,0.11)] backdrop-blur sm:p-8 lg:p-10">
                <div className="grid gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                  <div>
                    <p className="kicker">{item.eyebrow}</p>
                    <h2 className="mt-4 text-5xl font-black leading-[0.9] tracking-[-0.08em] text-[var(--ink)]">{item.name}</h2>
                    <p className="mt-4 text-xs font-black uppercase tracking-[0.18em] text-slate-400">
                      {item.days} / from {formatPeso(item.price)} per person
                    </p>
                    <p className="mt-6 text-base leading-7 text-slate-600">{item.description}</p>
                    <Link href={`/book?package=${item.slug}`} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-black text-white">
                      Enquire on this route <ArrowUpRightIcon className="h-4 w-4" />
                    </Link>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="rounded-[1.65rem] bg-white/55 p-6">
                      <h3 className="kicker">Held together by</h3>
                      <ul className="mt-5 space-y-3 text-sm font-semibold text-slate-700">
                        {item.inclusions.map((inclusion) => (
                          <li key={inclusion}>— {inclusion}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-[1.65rem] bg-[#d8ecdf] p-6">
                      <h3 className="kicker text-[#56706b]">Route flow</h3>
                      <ol className="mt-5 space-y-3 text-sm font-black text-[var(--ink)]">
                        {item.route.map((stop, index) => (
                          <li key={stop} className="flex items-center gap-3">
                            <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-xs">{index + 1}</span>
                            {stop}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
                <PackageDetails item={item} />
              </article>
            </SmoothReveal>
          ))}
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#f8f5ee]/84 p-8 shadow-[0_24px_80px_rgba(19,32,45,0.1)] backdrop-blur sm:p-10">
          <div className="grid gap-5 lg:grid-cols-4">
            {[
              ["Hotel style", "Boutique, family-friendly, resort, design-led, or deliberately simple."],
              ["Private movement", "Drivers, boat teams, and transfer windows are reserved as one route."],
              ["Local access", "Guides, cooks, makers, and hosts selected for the trip—not randomly assigned."],
              ["Weather plan", "A route is not finished until it has a sensible adjustment path."],
            ].map(([title, text]) => (
              <SmoothReveal key={title}>
                <article className="rounded-[1.65rem] border border-black/5 bg-white/52 p-5">
                  <h3 className="text-2xl font-black tracking-[-0.06em] text-[var(--ink)]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              </SmoothReveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Want the route built from a blank page?"
        text="Tell us where you're starting, how long you have, and what kind of travel day you're willing to tolerate. We'll design from there."
        cta="Start a blank brief"
      />
    </main>
  );
}