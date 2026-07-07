import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/icons";
import { journalPosts } from "@/lib/travel-data";

export async function generateStaticParams() {
  return journalPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = journalPosts.find((p) => p.slug === params.slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      images: [post.image],
    },
  };
}

export default function JournalPostPage({ params }: { params: { slug: string } }) {
  const post = journalPosts.find((p) => p.slug === params.slug);
  if (!post) return null;

  return (
    <main className="pt-28">
      <section className="px-4 pb-10 sm:px-6">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] bg-white p-6 shadow-[0_32px_90px_rgba(19,32,45,0.16)] sm:p-8 lg:p-10">
          <div className="rounded-[2rem] bg-[#f8f5ee] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap gap-2 text-[11px] font-black uppercase tracking-[0.18em] text-[#6d7f88]">
              <span>{post.category}</span>
              <span>/</span>
              <span>{post.readTime}</span>
            </div>
            <h1 className="mt-6 text-[clamp(2.8rem,6vw,4.8rem)] font-black leading-[0.92] tracking-[-0.08em] text-[var(--ink)]">{post.title}</h1>
            <p className="mt-6 text-sm leading-6 text-slate-600">{post.excerpt}</p>
            <p className="mt-6 text-xs font-black uppercase tracking-[0.16em] text-slate-400">{post.date}</p>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none rounded-[2rem] bg-white/85 p-6 shadow-[0_24px_80px_rgba(19,32,45,0.1)] sm:p-8 lg:p-10">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>
          <div className="mt-8 text-center">
            <Link href="/journal" className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-black text-white">
              Back to journal <ArrowUpRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}