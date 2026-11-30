"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { body, label, Reveal, wrap } from "@/components/gayane/CaseStudy";
import { CASES, caseUrl, type Case } from "@/components/gayane/cases";

// Every project at once (/gayane-khachatryan/work), opened from "View all work" in the
// gallery: her products first, then Portory's templates, each card opening its own page.
const GROUPS = [
  { title: "Products", items: CASES.filter((item) => item.kind !== "Portory template") },
  { title: "Templates", items: CASES.filter((item) => item.kind === "Portory template") },
];

function Card({ item }: { item: Case }) {
  return (
    <Link href={caseUrl(item.slug)} className="group flex flex-col text-[#efefed] no-underline">
      <span className="relative block aspect-[3/2] overflow-hidden rounded-[6px] bg-[#1f2024]">
        <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-[transform,filter] duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] [filter:grayscale(0.5)_brightness(0.8)] group-hover:scale-[1.05] group-hover:[filter:grayscale(0)_brightness(0.95)] group-focus-visible:[filter:grayscale(0)_brightness(0.95)]" />
        <span className="absolute right-3 top-3 rounded-full border border-solid border-[rgb(239_239_237/0.3)] bg-[#16171a]/60 px-3 py-1 font-[family-name:var(--font-ui)] text-[10px] uppercase tracking-[0.14em] backdrop-blur-md">{item.category}</span>
      </span>
      <span className="flex items-start justify-between gap-4 pt-4">
        <span className="flex min-w-0 flex-col gap-1.5">
          <span className="font-[family-name:var(--gk-display)] text-[1.5rem] font-light leading-tight tracking-[-0.03em] transition-colors duration-300 group-hover:text-[#c6f36b]">{item.title}</span>
          <span className="font-[family-name:var(--font-ui)] text-[13px] leading-[1.4] text-[#9a9a96]">{item.tags}</span>
        </span>
        <ArrowUpRight aria-hidden="true" className="mt-1 size-5 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#c6f36b]" strokeWidth={1.5} />
      </span>
    </Link>
  );
}

export default function AllWork() {
  // Opens at its top, also when it is reached from far down the portfolio.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen overflow-x-clip bg-[#16171a] pb-[clamp(3rem,6vw,5rem)] text-[#efefed]">
        <div className="sticky top-0 z-40 bg-[#16171a]/75 backdrop-blur-xl">
          <header className={`${wrap} flex h-16 items-center justify-between gap-6`}>
            <Link href="/gayane-khachatryan" aria-label="Gayane Khachatryan, back to the portfolio" className="font-[family-name:var(--gk-display)] text-[1.125rem] font-medium tracking-[0.04em] text-[#efefed] no-underline transition-colors duration-300 hover:text-[#c6f36b]">
              GK
            </Link>
            <span className={`${label} tabular-nums`}>{CASES.length} projects</span>
          </header>
        </div>

        <div className={`${wrap} pt-[clamp(2.5rem,7vw,6rem)]`}>
          <Reveal>
            <h1 className="m-0 font-[family-name:var(--gk-display)] text-[clamp(2.75rem,9vw,7.5rem)] font-light leading-[0.95] tracking-[-0.05em]">All work</h1>
          </Reveal>
          <Reveal delay={0.06}>
            <p className={`${body} m-0 mt-6 max-w-[40rem] !text-[#efefed]/70`}>
              These are my own projects. I can&apos;t show my client work: I don&apos;t have permission to share it, and the websites and apps are still in development.
            </p>
          </Reveal>
        </div>

        {GROUPS.map((group) => (
          <section key={group.title} className={`${wrap} mt-[clamp(3rem,7vw,5.5rem)]`}>
            <Reveal>
              <h2 className={`${label} border-0 border-t border-solid border-[rgb(239_239_237/0.14)] pt-6`}>
                {group.title} — {group.items.length}
              </h2>
            </Reveal>
            <div className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item, i) => (
                <Reveal key={item.slug} delay={(i % 3) * 0.06}>
                  <Card item={item} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}

        <div className={`${wrap} mt-[clamp(4rem,9vw,7rem)]`}>
          <p className={`${label} !normal-case !tracking-[0.02em]`}>© 2026 Gayane Khachatryan</p>
        </div>
      </main>
    </MotionConfig>
  );
}
