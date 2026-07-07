"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems } from "@/lib/travel-data";
import { ArrowUpRightIcon } from "./icons";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 rounded-full border border-white/55 bg-[#f8f5ee]/86 px-3 py-3 shadow-[0_18px_70px_rgba(19,32,51,0.14)] backdrop-blur-2xl sm:px-4">
        <Link href="/" className="flex items-center gap-3 pl-1" aria-label="WANDER.PH home">
          <span className="relative grid h-11 w-11 place-items-center rounded-full bg-[var(--ink)] text-white shadow-inner">
            <span className="text-lg font-black tracking-[-0.09em]">W</span>
            <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-[#f8f5ee] bg-[#d8ecdf]" />
          </span>
          <span className="leading-none">
            <span className="block text-[1.05rem] font-black tracking-[-0.065em] text-[var(--ink)]">WANDER.PH</span>
            <span className="mt-1 block text-[9px] font-black uppercase tracking-[0.32em] text-slate-500">Travel design</span>
          </span>
        </Link>

        <nav className="hidden justify-self-center rounded-full border border-black/5 bg-white/45 p-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-black transition ${
                  isActive ? "bg-[var(--ink)] text-white shadow-sm" : "text-slate-600 hover:bg-white hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 justify-self-end md:flex">
          <form action="/destinations" className="relative hidden xl:block">
            <input
              name="q"
              aria-label="Search destinations"
              placeholder="Search routes"
              className="h-11 w-56 rounded-full border border-black/5 bg-white/55 px-5 pr-11 text-sm font-semibold text-slate-700 outline-none transition placeholder:text-slate-400 focus:bg-white"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-[var(--ink)] text-white transition hover:bg-[#0f1c2d]"
            >
              <ArrowUpRightIcon className="h-4 w-4" />
            </button>
          </form>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-black text-white shadow-[0_14px_34px_rgba(19,32,51,0.25)] transition hover:-translate-y-0.5 hover:bg-[#0f1c2d]"
          >
            Start a brief <ArrowUpRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-full border border-black/10 bg-white/70 text-lg font-black text-[var(--ink)] shadow-sm lg:hidden"
        >
          {open ? "×" : "≡"}
        </button>
      </div>

      {open ? (
        <div className="mx-auto mt-3 max-w-7xl rounded-[2rem] border border-white/60 bg-[#f8f5ee]/96 p-4 shadow-2xl backdrop-blur-xl lg:hidden">
          <nav className="grid gap-2" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-2xl px-4 py-3 text-sm font-black ${
                    isActive ? "bg-[var(--ink)] text-white" : "bg-white/65 text-slate-700"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/book"
              onClick={() => setOpen(false)}
              className="rounded-2xl bg-[#d8ecdf] px-4 py-3 text-sm font-black text-[var(--ink)]"
            >
              Start a brief
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
