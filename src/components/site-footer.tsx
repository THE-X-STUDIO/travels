import Link from "next/link";
import { navItems } from "@/lib/travel-data";
import { ArrowUpRightIcon } from "./icons";
import { NewsletterForm } from "./newsletter-form";

export function SiteFooter() {
  return (
    <footer className="px-4 py-6 text-white sm:px-6">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[var(--ink)] shadow-[0_34px_110px_rgba(19,32,51,0.25)]">
        <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-8 sm:p-10 lg:p-14">
            <p className="kicker text-[#d8ecdf]">WANDER.PH Dispatch</p>
            <h2 className="mt-5 max-w-3xl text-[clamp(3rem,7vw,7rem)] font-black leading-[0.82] tracking-[-0.09em]">
              Routes worth opening your calendar for.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/62">
              Seasonal notes, room openings, flight windows, and Philippine routes we would actually book ourselves.
            </p>
            <div className="mt-8 max-w-xl">
              <NewsletterForm source="footer" />
            </div>
          </div>

          <div className="border-t border-white/10 bg-white/[0.04] p-8 sm:p-10 lg:border-l lg:border-t-0 lg:p-14">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-xl font-black tracking-[-0.08em] text-[var(--ink)]">W</span>
              <span>
                <span className="block text-xl font-black tracking-[-0.065em]">WANDER.PH</span>
                <span className="block text-[10px] font-black uppercase tracking-[0.32em] text-white/40">Travel design studio</span>
              </span>
            </Link>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.24em] text-white/45">Navigate</h3>
                <div className="mt-5 grid gap-3 text-sm font-semibold text-white/62">
                  {navItems.map((item) => (
                    <Link key={item.href} href={item.href} className="inline-flex items-center gap-2 transition hover:text-white">
                      {item.label} <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                  <Link href="/book" className="inline-flex items-center gap-2 transition hover:text-white">
                    Start a brief <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.24em] text-white/45">Studio</h3>
                <div className="mt-5 space-y-3 text-sm font-semibold leading-6 text-white/62">
                  <p>hello@wander.ph</p>
                  <p>+63 917 888 2030</p>
                  <p>Makati, Metro Manila</p>
                  <p className="pt-2 text-[#d8ecdf]">Daily route support, 8 AM–10 PM</p>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 text-sm leading-6 text-white/55">
              Built around locally owned stays, private operators, practical weather planning, and transparent routing.
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 px-8 py-5 text-xs font-semibold text-white/35 sm:px-10 lg:px-14">
          © 2026 WANDER.PH. Private Philippine travel design.
        </div>
      </div>
    </footer>
  );
}
