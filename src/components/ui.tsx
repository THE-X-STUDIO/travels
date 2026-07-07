"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { Destination, JournalPost, Package, ValueKey } from "@/lib/travel-data";
import { formatPeso } from "@/lib/travel-data";
import { ArrowUpRightIcon, CalendarCheckIcon, HeadsetIcon, MapFoldIcon, StarIcon } from "./icons";
import { FadeIn, HoverScale, SmoothReveal, StaggerChildren, ChildFadeIn } from "./animations";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
}) {
  return (
    <SmoothReveal>
      <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
        {eyebrow ? <p className="kicker">{eyebrow}</p> : null}
        <h2 className="mt-3 text-[clamp(2.45rem,5vw,4.75rem)] font-black leading-[0.9] tracking-[-0.075em] text-[var(--ink)]">{title}</h2>
        {text ? <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">{text}</p> : null}
      </div>
    </SmoothReveal>
  );
}

export function Pill({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-[0.12em] ${className}`}>{children}</span>;
}

export function ValueIcon({ icon, className = "" }: { icon: ValueKey; className?: string }) {
  const iconClass = `h-7 w-7 ${className}`;
  if (icon === "map") return <MapFoldIcon className={iconClass} />;
  if (icon === "calendar") return <CalendarCheckIcon className={iconClass} />;
  return <HeadsetIcon className={iconClass} />;
}

export function DestinationCard({ destination, tall = false }: { destination: Destination; tall?: boolean }) {
  return (
    <HoverScale>
      <FadeIn delay={0.1}>
        <Link
          href={`/destinations#${destination.slug}`}
          className={`group relative block overflow-hidden rounded-[1.75rem] border border-black/5 bg-slate-950 shadow-[0_24px_80px_rgba(19,32,45,0.18)] ${
            tall ? "min-h-[520px]" : "min-h-[390px]"
          }`}
        >
          <img
            src={destination.image}
            alt={`${destination.name}, ${destination.region}`}
            className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.045]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,12,20,0.10),rgba(5,12,20,0.28)_42%,rgba(5,12,20,0.92))]" />
          <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3">
            <Pill className="bg-white/88 text-[var(--ink)] backdrop-blur">from {formatPeso(destination.price)}</Pill>
            <span className="flex items-center gap-1 rounded-full bg-[#101d2d]/70 px-3 py-1 text-xs font-black text-white backdrop-blur">
              <StarIcon className="h-3.5 w-3.5 text-[#d8ecdf]" /> {destination.rating}
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
            <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#d8ecdf]">{destination.type}</p>
            <div className="mt-2 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-3xl font-black tracking-[-0.06em]">{destination.name}</h3>
                <p className="mt-1 text-sm font-semibold text-white/62">{destination.region}</p>
              </div>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-white transition group-hover:bg-white group-hover:text-[var(--ink)]">
                <ArrowUpRightIcon className="h-5 w-5" />
              </span>
            </div>
            <p className="mt-4 line-clamp-2 text-sm leading-6 text-white/74">{destination.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {destination.realHotels.slice(0, 2).map((hotel) => (
                <Pill key={hotel.name} className="bg-white/20 text-white backdrop-blur">
                  {hotel.name}
                </Pill>
              ))}
            </div>
          </div>
        </Link>
      </FadeIn>
    </HoverScale>
  );
}

export function PackageCard({ item, featured = false }: { item: Package; featured?: boolean }) {
  return (
    <HoverScale scale={1.01}>
      <FadeIn delay={0.2}>
        <article
          className={`group overflow-hidden rounded-[2rem] border border-black/5 bg-[#f8f5ee] shadow-[0_28px_80px_rgba(19,32,45,0.12)] ${
            featured ? "lg:col-span-2" : ""
          }`}
        >
          <div className={`relative overflow-hidden ${featured ? "h-[28rem]" : "h-72"}`}>
            <img
              src={item.image}
              alt={item.name}
              className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.045]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,12,20,0.06),rgba(5,12,20,0.72))]" />
            <div className="absolute left-5 top-5 flex flex-wrap gap-2">
              <Pill className="bg-white/88 text-[var(--ink)] backdrop-blur">{item.eyebrow}</Pill>
              <Pill className="bg-[#101d2d]/75 text-white backdrop-blur">{item.days}</Pill>
            </div>
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <h3 className="max-w-xl text-4xl font-black leading-[0.95] tracking-[-0.07em]">{item.name}</h3>
            </div>
          </div>
          <div className="p-6 sm:p-7">
            <div className="grid gap-5 sm:grid-cols-[1fr_auto]">
              <p className="text-sm leading-6 text-slate-650">{item.description}</p>
              <p className="h-fit rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-black text-[var(--ink)]">
                {formatPeso(item.price)}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {item.route.map((stop) => (
                <span key={stop} className="rounded-full border border-black/10 bg-white/65 px-3 py-1 text-xs font-bold text-slate-600">
                  {stop}
                </span>
              ))}
            </div>
            <div className="mt-7 flex items-center justify-between gap-4 border-t border-black/10 pt-5">
              <Link href={`/trips#${item.slug}`} className="text-sm font-black text-[var(--ink)] underline-offset-4 hover:underline">
                Itinerary details
              </Link>
              <Link href={`/book?package=${item.slug}`} className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#0f1c2d]">
                Enquire <ArrowUpRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>
      </FadeIn>
    </HoverScale>
  );
}

export function JournalCard({ post }: { post: JournalPost }) {
  return (
    <HoverScale>
      <FadeIn delay={0.3}>
        <article className="group overflow-hidden rounded-[2rem] border border-black/5 bg-[#f8f5ee] shadow-[0_24px_70px_rgba(19,32,45,0.1)]">
          <div className="h-72 overflow-hidden">
            <img src={post.image} alt={post.title} className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.045]" />
          </div>
          <div className="p-6">
            <div className="flex flex-wrap gap-2 text-[11px] font-black uppercase tracking-[0.18em] text-[#6d7f88]">
              <span>{post.category}</span>
              <span>/</span>
              <span>{post.readTime}</span>
            </div>
            <h3 className="mt-4 text-3xl font-black leading-[0.98] tracking-[-0.06em] text-[var(--ink)]">{post.title}</h3>
            <p className="mt-4 text-sm leading-6 text-slate-600">{post.excerpt}</p>
            <p className="mt-6 text-xs font-black uppercase tracking-[0.16em] text-slate-400">{post.date}</p>
          </div>
        </article>
      </FadeIn>
    </HoverScale>
  );
}

export function CtaBand({ title, text, cta = "Start a brief" }: { title: string; text: string; cta?: string }) {
  return (
    <section className="px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-black/5 bg-[#d8ecdf] p-8 shadow-[0_28px_90px_rgba(19,32,45,0.13)] sm:p-10 lg:p-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <SmoothReveal>
            <div>
              <p className="kicker text-[#56706b]">Private design desk</p>
              <h2 className="mt-4 max-w-4xl text-[clamp(2.6rem,6vw,5.7rem)] font-black leading-[0.86] tracking-[-0.08em] text-[var(--ink)]">{title}</h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-[#405653]">{text}</p>
            </div>
          </SmoothReveal>
          <Link href="/book" className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-7 py-4 text-sm font-black text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-[#0f1c2d]">
            {cta} <ArrowUpRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function RealHotels({ hotels }: { hotels: { name: string; type: string }[] }) {
  return (
    <StaggerChildren delay={0.05}>
      <div className="space-y-3">
        {hotels.map((hotel) => (
          <ChildFadeIn key={hotel.name}>
            <div className="flex items-center gap-3 rounded-2xl bg-white/50 p-3 shadow-sm">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-[var(--ink)] text-xs font-black text-white">H</div>
              <div>
                <p className="text-sm font-bold text-[var(--ink)]">{hotel.name}</p>
                <p className="text-xs text-slate-500">{hotel.type}</p>
              </div>
            </div>
          </ChildFadeIn>
        ))}
      </div>
    </StaggerChildren>
  );
}

export function RealOperators({ operators }: { operators: string[] }) {
  return (
    <StaggerChildren delay={0.05}>
      <div className="space-y-3">
        {operators.map((operator) => (
          <ChildFadeIn key={operator}>
            <div className="flex items-center gap-3 rounded-2xl bg-white/50 p-3 shadow-sm">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-[#d8ecdf] text-xs font-black text-[var(--ink)]">O</div>
              <p className="text-sm font-semibold text-[var(--ink)]">{operator}</p>
            </div>
          </ChildFadeIn>
        ))}
      </div>
    </StaggerChildren>
  );
}

export function SeasonInfo({ season }: { season: { best: string; avoid?: string } }) {
  return (
    <div className="rounded-2xl bg-[#d8ecdf] p-4">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-[#56706b]">Best time to visit</p>
      <p className="mt-2 text-sm font-semibold text-[var(--ink)]">{season.best}</p>
      {season.avoid && (
        <p className="mt-1 text-xs text-slate-600">Avoid: {season.avoid}</p>
      )}
    </div>
  );
}

export function PackageDetails({ item }: { item: Package }) {
  return (
    <div className="mt-8 grid gap-6 md:grid-cols-2">
      <div className="rounded-[1.65rem] bg-white/50 p-6 shadow-sm">
        <h4 className="kicker">Where you'll stay</h4>
        <div className="mt-4 space-y-3">
          {item.realStays.map((stay) => (
            <div key={`${stay.location}-${stay.hotel}`} className="flex items-center gap-3">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-[var(--ink)] text-xs font-black text-white">
                {stay.nights}
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--ink)]">{stay.hotel}</p>
                <p className="text-xs text-slate-500">{stay.location} • {stay.nights} night{stay.nights > 1 ? 's' : ''}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-[1.65rem] bg-white/50 p-6 shadow-sm">
        <h4 className="kicker">How you'll move</h4>
        <div className="mt-4 space-y-3">
          {item.realTransfers.map((transfer, index) => (
            <div key={`${transfer.type}-${index}`} className="flex items-center gap-3">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-[#d8ecdf] text-xs font-black text-[var(--ink)]">
                {index + 1}
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--ink)]">{transfer.type}</p>
                <p className="text-xs text-slate-500">{transfer.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}