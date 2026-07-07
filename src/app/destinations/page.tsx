import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, DestinationCard, RealHotels, RealOperators, SeasonInfo, SectionHeading } from "@/components/ui";
import { ArrowUpRightIcon, StarIcon } from "@/components/icons";
import { destinations, formatPeso } from "@/lib/travel-data";
import { FadeIn, HoverScale, SmoothReveal } from "@/components/animations";

export const metadata: Metadata = {
  title: "Destinations",
  description: "A curated collection of Philippine destinations planned around season, route logic, and local access with real hotels and operators.",
};

type PageProps = {
  searchParams?: Promise<{ q?: string | string[] }>;
};

export default async function DestinationsPage({ searchParams }: PageProps) {
  const params = searchParams ? await searchParams : {};
  const rawQuery = Array.isArray(params.q) ? params.q[0] : params.q;
  const query = rawQuery?.trim().toLowerCase() ?? "";
  const filtered = query
    ? destinations.filter((destination) =>
        [destination.name, destination.region, destination.type, destination.description, destination.bestFor]
          .join(" ")
          .toLowerCase()
          .includes(query),
      )
    : destinations;

  return (
    <main className="pt-28">
      <section className="px-4 pb-10 sm:px-6">
        <div className="shell mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] p-7 sm:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="kicker">Destinations</p>
              <h1 className="mt-5 max-w-5xl text-[clamp(4rem,10vw,8.6rem)] font-black leading-[0.82] tracking-[-0.1em] text-[var(--ink)]">
                Places we can route well.
              </h1>
            </div>
            <div className="rounded-[2rem] border border-black/5 bg-white/48 p-5 sm:p-6">
              <p className="text-base leading-7 text-slate-600">
                Search by mood or place. We keep the collection focused because not every beautiful stop makes sense in every season.
              </p>
              <form action="/destinations" className="mt-6 flex flex-col gap-2 rounded-[1.5rem] bg-[#f8f5ee] p-2 shadow-inner sm:flex-row">
                <input
                  name="q"
                  defaultValue={rawQuery ?? ""}
                  placeholder="beach, mountain, heritage, surf..."
                  className="min-h-12 flex-1 rounded-2xl bg-transparent px-4 text-sm font-semibold outline-none"
                  aria-label="Search destinations"
                />
                <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--ink)] px-5 py-3 text-sm font-black text-white">
                  Search <ArrowUpRightIcon className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow={query ? "Search" : "Collection"}
              title={query ? `${filtered.length} match${filtered.length === 1 ? "" : "es"}` : "Beach, mountain, heritage, surf."}
              text={query ? `Filtered by “${rawQuery}”.` : "Every card here can become a private route, a longer circuit, or a cleaner weekend escape."}
            />
            {query ? (
              <Link href="/destinations" className="rounded-full bg-[#f8f5ee]/80 px-5 py-3 text-sm font-black text-[var(--ink)] shadow-sm">
                Clear
              </Link>
            ) : null}
          </div>

          {filtered.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((destination, index) => (
                <DestinationCard key={destination.slug} destination={destination} tall={index === 0} />
              ))}
            </div>
          ) : (
            <div className="rounded-[2rem] bg-[#f8f5ee]/86 p-10 text-center shadow-[0_24px_70px_rgba(19,32,45,0.1)]">
              <h2 className="text-3xl font-black tracking-[-0.06em] text-[var(--ink)]">No clean match.</h2>
              <p className="mt-3 text-slate-600">Send a brief and we'll tell you which route fits your dates.</p>
              <Link href="/book" className="mt-6 inline-flex rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-black text-white">
                Ask the desk
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl space-y-12">
          <SectionHeading eyebrow="Route notes" title="Why each place is in the collection." />
          {destinations.map((destination) => (
            <SmoothReveal key={destination.slug}>
              <article
                id={destination.slug}
                className="grid scroll-mt-32 overflow-hidden rounded-[2.25rem] border border-black/5 bg-[#f8f5ee]/88 shadow-[0_26px_80px_rgba(19,32,45,0.12)] backdrop-blur lg:grid-cols-[0.82fr_1.18fr]"
              >
                <div className="relative min-h-80 overflow-hidden lg:min-h-full">
                  <img src={destination.image} alt={destination.name} className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent lg:hidden" />
                </div>
                <div className="p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#d8ecdf] px-3 py-1 text-xs font-black uppercase tracking-[0.14em] text-[var(--ink)]">{destination.type}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/70 px-3 py-1 text-xs font-black text-slate-600">
                      <StarIcon className="h-3.5 w-3.5 text-[var(--ink)]" /> {destination.rating} / {destination.reviews}
                    </span>
                    <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-black text-slate-600">from {formatPeso(destination.price)}</span>
                  </div>
                  <h3 className="mt-6 text-5xl font-black leading-[0.9] tracking-[-0.08em] text-[var(--ink)]">{destination.name}</h3>
                  <p className="mt-2 text-xs font-black uppercase tracking-[0.2em] text-slate-400">{destination.region}</p>
                  <p className="mt-6 max-w-3xl text-base leading-7 text-slate-600">{destination.description}</p>

                  <div className="mt-7 grid gap-4 md:grid-cols-2">
                    <div className="rounded-[1.5rem] bg-white/55 p-5">
                      <h4 className="kicker">Good moments</h4>
                      <ul className="mt-4 space-y-2 text-sm font-semibold text-slate-700">
                        {destination.highlights.map((highlight) => (
                          <li key={highlight}>— {highlight}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-[1.5rem] bg-[var(--ink)] p-5 text-white">
                      <h4 className="kicker text-[#d8ecdf]">Best fit</h4>
                      <p className="mt-4 text-sm leading-6 text-white/70">{destination.bestFor}</p>
                      <Link href={`/book?destination=${destination.slug}`} className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-black text-[var(--ink)]">
                        Start a brief <ArrowUpRightIcon className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  <div className="mt-8 grid gap-6 md:grid-cols-2">
                    <div className="rounded-[1.65rem] bg-white/50 p-6 shadow-sm">
                      <h4 className="kicker">Where you'll stay</h4>
                      <div className="mt-4">
                        <RealHotels hotels={destination.realHotels} />
                      </div>
                    </div>
                    <div className="rounded-[1.65rem] bg-white/50 p-6 shadow-sm">
                      <h4 className="kicker">Local operators</h4>
                      <div className="mt-4">
                        <RealOperators operators={destination.realOperators} />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <SeasonInfo season={destination.season} />
                  </div>
                </div>
              </article>
            </SmoothReveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Not sure where to go yet?"
        text="Send your month, group, and budget. We'll recommend the route that makes the most sense before you spend on rooms or flights."
        cta="Ask the desk"
      />
    </main>
  );
}