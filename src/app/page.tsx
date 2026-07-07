import Link from "next/link";
import { db } from "@/db";
import { sql } from "drizzle-orm";
import { CtaBand, DestinationCard, JournalCard, PackageCard, PackageDetails, RealHotels, RealOperators, SeasonInfo, SectionHeading, ValueIcon } from "@/components/ui";
import { ArrowUpRightIcon, CompassIcon } from "@/components/icons";
import { destinations, heroImage, journalPosts, packages, stats, testimonials, values } from "@/lib/travel-data";
import { FadeIn, SmoothReveal } from "@/components/animations";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  await db.execute(sql`select 1`);

  return (
    <main className="pt-24">
      <section className="px-4 pb-10 sm:px-6">
        <div className="shell mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] p-3 sm:p-4">
          <div className="grid min-h-[760px] overflow-hidden rounded-[2rem] bg-[var(--ink)] lg:grid-cols-[1.02fr_0.98fr]">
            <div className="relative flex min-h-[760px] flex-col justify-between overflow-hidden p-7 text-white sm:p-10 lg:p-12">
              <div className="absolute inset-0 panel-line opacity-[0.08]" />
              <div className="relative flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-[#d8ecdf] backdrop-blur">
                  Philippine private travel
                </span>
                <span className="rounded-full border border-white/15 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-white/58">
                  Designed in Manila
                </span>
              </div>

              <div className="relative py-16">
                <p className="kicker text-[#d8ecdf]">WANDER.PH</p>
                <h1 className="mt-6 max-w-4xl text-[clamp(4.6rem,13vw,11rem)] font-black leading-[0.78] tracking-[-0.11em] text-balance">
                  Travel that knows the route.
                </h1>
                <p className="mt-8 max-w-xl text-lg leading-8 text-white/68">
                  Private Philippine itineraries shaped around tide charts, road conditions, room character, and the local operators who make a trip work.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Link href="/book" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black text-[var(--ink)] shadow-xl transition hover:-translate-y-0.5">
                    Start a brief <ArrowUpRightIcon className="h-4 w-4" />
                  </Link>
                  <Link href="/destinations" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-black text-white backdrop-blur transition hover:bg-white/16">
                    View routes <ArrowUpRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="relative grid gap-3 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div key={stat.value} className="rounded-[1.35rem] border border-white/10 bg-white/[0.07] p-4 backdrop-blur-md">
                    <p className="text-4xl font-black tracking-[-0.08em]">{stat.value}</p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-white/45">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative min-h-[580px] overflow-hidden lg:min-h-[760px]">
              <img src={heroImage} alt="Aerial view of Palawan limestone islands" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,12,20,0.05),rgba(5,12,20,0.52)),linear-gradient(90deg,rgba(19,32,51,0.34),transparent)]" />
              <div className="absolute bottom-6 left-6 right-6 rounded-[1.75rem] border border-white/20 bg-[#f8f5ee]/88 p-5 text-[var(--ink)] shadow-2xl backdrop-blur-xl sm:bottom-8 sm:left-8 sm:right-8 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--ink)] text-white">
                    <CompassIcon className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-[#6d7f88]">Current route focus</p>
                    <h2 className="mt-2 text-2xl font-black tracking-[-0.06em]">Palawan's hidden lagoons</h2>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      We're currently designing routes that access Palawan's quieter lagoons before the midday boat traffic arrives.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold text-slate-600">Big Lagoon</span>
                      <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold text-slate-600">Secret Lagoon</span>
                      <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold text-slate-600">Cadlao Lagoon</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div className="sticky top-28 rounded-[2rem] bg-[#f8f5ee]/82 p-8 shadow-[0_24px_80px_rgba(19,32,45,0.1)] backdrop-blur sm:p-10">
            <SectionHeading
              eyebrow="How it feels different"
              title="No dumped itinerary PDFs. No anonymous vendors."
              text="We design the trip, reserve the moving parts, and stay accountable when the weather or timing changes."
            />
          </div>

          <div className="grid gap-4">
            {values.map((value, index) => (
              <SmoothReveal key={value.title}>
                <article className="grid gap-5 rounded-[1.75rem] border border-black/5 bg-[#f8f5ee]/86 p-6 shadow-[0_20px_70px_rgba(19,32,45,0.09)] backdrop-blur sm:grid-cols-[auto_1fr] sm:p-7">
                  <div className="flex items-center gap-4 sm:block">
                    <span className="grid h-16 w-16 place-items-center rounded-2xl bg-[var(--ink)] text-[#d8ecdf]">
                      <ValueIcon icon={value.icon} />
                    </span>
                    <span className="text-xs font-black uppercase tracking-[0.22em] text-slate-400 sm:mt-5 sm:block">0{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-3xl font-black tracking-[-0.06em] text-[var(--ink)]">{value.title}</h3>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">{value.text}</p>
                  </div>
                </article>
              </SmoothReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#efe8dc]/78 p-6 shadow-[0_28px_90px_rgba(19,32,45,0.13)] backdrop-blur sm:p-8 lg:p-10">
          <div className="grid gap-6 md:grid-cols-[0.95fr_1fr] md:items-end">
            <SectionHeading eyebrow="Selected places" title="A tighter collection, planned properly." />
            <p className="text-base leading-7 text-slate-600">
              We recommend destinations when the timing, route logic, and local operator network line up—not because they happen to be on a list.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {destinations.slice(0, 4).map((destination) => (
              <DestinationCard key={destination.slug} destination={destination} />
            ))}
          </div>
          <div className="mt-8 flex justify-end">
            <Link href="/destinations" className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-black text-white transition hover:bg-[#0f1c2d]">
              See the full collection <ArrowUpRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Private trips" title="Signature routes with room to edit." />
            <Link href="/trips" className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#f8f5ee]/70 px-5 py-3 text-sm font-black text-[var(--ink)] transition hover:bg-[#f8f5ee]">
              Browse all trips <ArrowUpRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-[2rem] bg-[var(--ink)] p-8 text-white shadow-[0_26px_80px_rgba(19,32,45,0.16)] lg:min-h-[460px]">
              <p className="kicker text-[#d8ecdf]">Design note</p>
              <h2 className="mt-5 text-5xl font-black leading-[0.9] tracking-[-0.08em]">The route is the luxury.</h2>
              <p className="mt-5 text-sm leading-7 text-white/62">
                A better hotel cannot fix a bad transfer day. We build trips from movement first, then layer in rooms, meals, and moments.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="grid h-6 w-6 place-items-center rounded-full bg-[#d8ecdf] text-xs font-black text-[var(--ink)]">✓</div>
                  <p className="text-sm text-white/80">Private transfers with professional drivers</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="grid h-6 w-6 place-items-center rounded-full bg-[#d8ecdf] text-xs font-black text-[var(--ink)]">✓</div>
                  <p className="text-sm text-white/80">Real-time route adjustments for weather</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="grid h-6 w-6 place-items-center rounded-full bg-[#d8ecdf] text-xs font-black text-[var(--ink)]">✓</div>
                  <p className="text-sm text-white/80">One planning desk from enquiry to return</p>
                </div>
              </div>
            </div>
            {packages.slice(0, 2).map((item) => (
              <PackageCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Process"
            title="A short brief. Then an itinerary that makes sense."
            text="You tell us the dates, pace, and budget. We return a route that protects time, reduces friction, and still leaves space for discovery."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              ["01", "Brief", "Your dates, group, pace, and what would make the trip worth taking."],
              ["02", "Route", "A practical proposal with stay style, transfer logic, and local moments."],
              ["03", "Travel", "Confirmed suppliers, a clean digital itinerary, and support while you move."],
            ].map(([number, title, text]) => (
              <SmoothReveal key={number}>
                <article className="rounded-[1.75rem] border border-black/5 bg-[#f8f5ee]/82 p-6 shadow-[0_18px_60px_rgba(19,32,45,0.09)] backdrop-blur">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-slate-400">{number}</p>
                  <h3 className="mt-5 text-3xl font-black tracking-[-0.06em] text-[var(--ink)]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              </SmoothReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <SectionHeading eyebrow="After travel" title="The feedback we actually care about." />
          <div className="grid gap-4">
            {testimonials.map((item) => (
              <FadeIn key={item.author} delay={0.1}>
                <blockquote className="rounded-[1.75rem] border border-black/5 bg-[#f8f5ee]/84 p-6 shadow-[0_18px_60px_rgba(19,32,45,0.08)] backdrop-blur">
                  <p className="text-xl font-semibold leading-8 tracking-[-0.02em] text-[var(--ink)]">“{item.quote}”</p>
                  <footer className="mt-5 text-sm font-black text-[var(--ink)]">
                    {item.author} <span className="font-semibold text-slate-400">/ {item.trip}</span>
                    <p className="mt-1 text-xs text-slate-500">{item.location}</p>
                  </footer>
                </blockquote>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Journal" title="Planning notes, not listicles." />
            <Link href="/journal" className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#f8f5ee]/70 px-5 py-3 text-sm font-black text-[var(--ink)] transition hover:bg-[#f8f5ee]">
              Read all notes <ArrowUpRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {journalPosts.map((post) => (
              <JournalCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-white/85 p-8 shadow-[0_24px_80px_rgba(19,32,45,0.1)] sm:p-10">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Real partnerships"
                title="The local operators we trust."
                text="We work with these operators because they deliver consistently, understand our standards, and can adapt when conditions change."
              />
              <div className="mt-8">
                <RealOperators operators={destinations.flatMap(d => d.realOperators).slice(0, 6)} />
              </div>
              <Link href="/studio#partners" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-black text-white">
                See all partners <ArrowUpRightIcon className="h-4 w-4" />
              </Link>
            </div>
            <div>
              <SectionHeading
                eyebrow="Real stays"
                title="Where our travelers stay."
                text="These hotels meet our standards for location, service, and character. We visit them regularly and know the best rooms to request."
              />
              <div className="mt-8">
                <RealHotels hotels={destinations.flatMap(d => d.realHotels).slice(0, 6)} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Bring us the trip you're trying to make real."
        text="We'll tell you what works, what doesn't, and how to move through the Philippines with fewer weak links."
        cta="Start a brief"
      />
    </main>
  );
}