import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, SectionHeading, ValueIcon } from "@/components/ui";
import { ArrowUpRightIcon } from "@/components/icons";
import { stats, values } from "@/lib/travel-data";

export const metadata: Metadata = {
  title: "Studio",
  description: "WANDER.PH is a Manila-based private travel design studio for Philippine routes, hotels, guides, and movement.",
};

export default function AboutPage() {
  return (
    <main className="pt-28">
      <section className="px-4 pb-10 sm:px-6">
        <div className="shell mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] p-3 sm:p-4">
          <div className="grid overflow-hidden rounded-[2rem] bg-[#efe8dc] lg:grid-cols-[1fr_0.95fr]">
            <div className="p-8 sm:p-10 lg:p-14">
              <p className="kicker">Studio</p>
              <h1 className="mt-5 text-[clamp(4rem,10vw,8.3rem)] font-black leading-[0.82] tracking-[-0.1em] text-[var(--ink)]">
                Philippine travel, designed from the ground.
              </h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-slate-600">
                We are a small Manila planning desk working with vetted local operators, boutique stays, private drivers, boat teams, cooks, and guides.
              </p>
              <Link href="/book" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-black text-white">
                Work with the desk <ArrowUpRightIcon className="h-4 w-4" />
              </Link>
            </div>
            <div className="relative min-h-[540px]">
              <img
                src="https://images.pexels.com/photos/36758188/pexels-photo-36758188.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1100&w=1200"
                alt="Palawan tropical resort cottages"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/65 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
          <SectionHeading
            eyebrow="Position"
            title="A planning team, not a booking engine."
            text="We choose fewer routes and manage them more carefully. That means better timing, fewer surprises, and one accountable team."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {stats.map((stat) => (
              <article key={stat.value} className="rounded-[1.65rem] border border-black/5 bg-[#f8f5ee]/84 p-6 shadow-[0_18px_60px_rgba(19,32,51,0.09)] backdrop-blur">
                <p className="text-5xl font-black tracking-[-0.08em] text-[var(--ink)]">{stat.value}</p>
                <p className="mt-3 text-xs font-black uppercase tracking-[0.18em] text-slate-400">{stat.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[var(--ink)] p-8 text-white shadow-[0_28px_90px_rgba(19,32,51,0.18)] sm:p-10 lg:p-14">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="kicker text-[#d8ecdf]">Method</p>
              <h2 className="mt-4 text-5xl font-black leading-[0.9] tracking-[-0.08em]">Every journey passes through route review.</h2>
              <p className="mt-5 text-base leading-7 text-white/62">
                We pressure-test geography, daylight, weather, room inventory, transfer fatigue, and the backup plan before we recommend a route.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                ["Listen", "Dates, pace, budget, comfort level, non-negotiables."],
                ["Design", "Route logic, stay style, private access, and breathing room."],
                ["Reserve", "Rooms, boats, drivers, guides, meals, and special requests."],
                ["Support", "The same planning desk stays reachable while you travel."],
              ].map(([title, text], index) => (
                <article key={title} className="rounded-[1.65rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-[#d8ecdf]">0{index + 1}</p>
                  <h3 className="mt-4 text-2xl font-black tracking-[-0.06em]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/62">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Standards" title="The promises behind the pretty parts." />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <article key={value.title} className="rounded-[1.85rem] border border-black/5 bg-[#f8f5ee]/88 p-6 shadow-[0_22px_70px_rgba(19,32,51,0.1)] backdrop-blur">
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[var(--ink)] text-[#d8ecdf]">
                  <ValueIcon icon={value.icon} />
                </div>
                <h3 className="mt-5 text-3xl font-black tracking-[-0.06em] text-[var(--ink)]">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          <div className="rounded-[2rem] bg-[#d8ecdf] p-8 shadow-[0_24px_80px_rgba(19,32,51,0.1)] lg:col-span-1">
            <p className="kicker text-[#56706b]">Partner code</p>
            <h2 className="mt-4 text-5xl font-black leading-[0.9] tracking-[-0.08em] text-[var(--ink)]">Who gets into the route.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:col-span-2">
            {[
              "Fair pay and respectful guest behavior for guides, drivers, boat teams, and host communities.",
              "No wildlife exploitation or high-impact activities dressed up as culture.",
              "Preference for locally owned stays, community-led experiences, and responsible operators.",
              "Clear pricing, practical safety standards, and contingency plans for weather changes.",
            ].map((text) => (
              <article key={text} className="rounded-[1.65rem] border border-black/5 bg-[#f8f5ee]/84 p-6 text-sm font-semibold leading-7 text-slate-700 shadow-[0_18px_60px_rgba(19,32,51,0.08)] backdrop-blur">
                — {text}
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Bring us the trip you are trying to make real."
        text="We will tell you what works, what does not, and how to move through the Philippines with fewer weak links."
        cta="Start a brief"
      />
    </main>
  );
}
