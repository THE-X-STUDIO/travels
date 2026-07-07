import type { Metadata } from "next";
import Link from "next/link";
import { JournalCard, SectionHeading } from "@/components/ui";
import { ArrowUpRightIcon } from "@/components/icons";
import { NewsletterForm } from "@/components/newsletter-form";
import { journalPosts } from "@/lib/travel-data";
import { FadeIn, SmoothReveal } from "@/components/animations";

export const metadata: Metadata = {
  title: "Journal",
  description: "Route notes, seasonal planning guidance, and practical Philippine travel intelligence from WANDER.PH's design desk.",
};

export default function JournalPage() {
  const [featured, ...rest] = journalPosts;

  return (
    <main className="pt-28">
      <section className="px-4 pb-10 sm:px-6">
        <div className="shell mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] p-3 sm:p-4">
          <div className="grid overflow-hidden rounded-[2rem] bg-[var(--ink)] lg:grid-cols-[0.98fr_1.02fr]">
            <div className="p-8 text-white sm:p-10 lg:p-14">
              <p className="kicker text-[#d8ecdf]">Journal</p>
              <h1 className="mt-5 text-[clamp(4rem,10vw,8.2rem)] font-black leading-[0.82] tracking-[-0.1em]">
                Notes from the design desk.
              </h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-white/64">
                Fewer bucket lists. More timing, routing, and the details that separate a smooth trip from a pretty plan.
              </p>
            </div>
            <div className="relative min-h-[520px]">
              <img src={featured.image} alt={featured.title} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,12,20,0.08),rgba(5,12,20,0.78))]" />
              <div className="absolute bottom-0 p-7 text-white sm:p-9">
                <p className="kicker text-[#d8ecdf]">Featured / {featured.readTime}</p>
                <h2 className="mt-4 max-w-2xl text-4xl font-black leading-[0.92] tracking-[-0.075em]">{featured.title}</h2>
                <p className="mt-4 max-w-xl text-sm leading-6 text-white/68">{featured.excerpt}</p>
                <Link href={`/journal/${featured.slug}`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-[var(--ink)]">
                  Read full note <ArrowUpRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Latest" title="Useful before you book." />
            <Link href="/book" className="inline-flex items-center gap-2 rounded-full bg-[#f8f5ee]/80 px-5 py-3 text-sm font-black text-[var(--ink)] shadow-sm transition hover:bg-[#f8f5ee]">
              Ask the desk <ArrowUpRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {journalPosts.map((post) => (
              <JournalCard key={post.slug} post={post} />
            ))}
            {rest.map((post) => (
              <JournalCard key={`${post.slug}-again`} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] bg-[#d8ecdf] p-8 shadow-[0_24px_80px_rgba(19,32,45,0.1)] sm:p-10">
            <p className="kicker text-[#56706b]">Planner checks</p>
            <h2 className="mt-4 text-5xl font-black leading-[0.9] tracking-[-0.08em] text-[var(--ink)]">What we check before recommending a place.</h2>
            <p className="mt-5 text-base leading-7 text-[#405653]">
              The answer is rarely just "where is beautiful?" Beauty is easy. Good timing is harder.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              ["Weather windows", "Monsoon direction, sea state, terrace visibility, and surf season change the route."],
              ["Transfer load", "We count the real hours from hotel door to hotel door, not just flight time."],
              ["Supplier depth", "The best rooms, guides, boats, and drivers should exist before we sell the route."],
              ["Crowd timing", "Iconic places are scheduled for light, tide, and breathing room."],
            ].map(([title, text]) => (
              <SmoothReveal key={title}>
                <article className="rounded-[1.65rem] border border-black/5 bg-[#f8f5ee]/84 p-6 shadow-[0_18px_60px_rgba(19,32,45,0.08)] backdrop-blur">
                  <h3 className="text-2xl font-black tracking-[-0.06em] text-[var(--ink)]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              </SmoothReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-4xl rounded-[2.25rem] bg-[#f8f5ee]/88 p-8 text-center shadow-[0_24px_80px_rgba(19,32,45,0.11)] backdrop-blur sm:p-10">
          <SectionHeading
            eyebrow="Route drops"
            title="Get the notes we'd send a friend."
            text="Seasonal windows, honest routing advice, and trip ideas with enough detail to be useful."
            align="center"
          />
          <div className="mx-auto mt-8 max-w-xl">
            <NewsletterForm source="journal" />
          </div>
        </div>
      </section>
    </main>
  );
}

