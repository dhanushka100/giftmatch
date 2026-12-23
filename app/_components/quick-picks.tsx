"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { collections, limits, type Limit, type Recipient } from "@/lib/quick-picks";

const people = Object.keys(collections) as Recipient[];

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}

function Choice({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="relative min-w-0 text-sm font-semibold text-[#324f45]">
      {label}
      {children}
      <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor"
        className="pointer-events-none absolute right-3 bottom-4 size-4" strokeWidth="1.6">
        <path d="m3 6 5 5 5-5" />
      </svg>
    </label>
  );
}

function Suggestions({ person, limit, edit }: { person: Recipient; limit: Limit; edit: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [copy, setCopy] = useState<"ready" | "copied" | "manual">("ready");
  const selection = collections[person];
  const ideas = selection.ideas[limit];
  const title = `3 gifts for ${selection.forWhom} under $${limit}`;
  const text = [
    title,
    ...ideas.map(([cost, name, tip]) => `${name} (about $${cost})\n${tip}`),
    "More ideas at https://www.giftly.site" + selection.guide,
  ].join("\n\n");

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
  }, []);

  async function copyIdeas() {
    try {
      await navigator.clipboard.writeText(text);
      setCopy("copied");
    } catch {
      setCopy("manual");
    }
  }

  return (
    <section aria-labelledby="quick-results" className="border-t border-[#dedbd2] py-8 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="quick-results" ref={heading} tabIndex={-1}
          className="scroll-mt-44 font-serif text-3xl tracking-tight text-balance text-[#224b40] outline-none sm:text-4xl">{title}</h2>
        <div className="flex gap-4 text-sm font-bold">
          <button type="button" onClick={edit} className="cursor-pointer text-[#224b40] underline underline-offset-4">
            Change picks
          </button>
          <button type="button" onClick={copyIdeas}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#224b40] px-4 text-[#224b40] hover:bg-[#e7ede6]">
            <svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="7" y="7" width="10" height="11" rx="2" /><path d="M12 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h1" />
            </svg>
            {copy === "copied" ? "Ideas copied" : "Copy ideas"}
          </button>
        </div>
      </div>
      <span className="sr-only" role="status">{copy === "copied" ? "Three ideas copied to your clipboard." : ""}</span>
      {copy === "manual" && (
        <label className="mt-4 block text-sm text-[#49544a]">
          <span role="status">Select the text and copy it from here.</span>
          <textarea readOnly value={text} onFocus={event => event.target.select()}
            className="mt-2 block h-32 w-full rounded-xl border border-[#9eafa1] bg-white p-3 text-base" />
        </label>
      )}
      <p className="mt-3 text-sm text-[#596258]">Each amount is a planning estimate in USD. Check local prices, tax and delivery.</p>
      <ol className="mt-5 grid gap-4 md:grid-cols-3">
        {ideas.map(([cost, name, tip], i) => (
          <li key={name} className="rounded-2xl border border-[#dedbd2] bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between text-sm font-semibold text-[#8c4053]">
              <span aria-hidden="true" className="font-serif text-xl italic">0{i + 1}</span>
              <span>About ${cost}</span>
            </div>
            <h3 className="mt-3 font-serif text-2xl leading-tight text-[#224b40]">{name}</h3>
            <p className="mt-3 text-[15px] leading-6 text-[#49544a]">{tip}</p>
          </li>
        ))}
      </ol>
      <nav aria-label="More gift ideas" className="mt-6 flex flex-wrap gap-x-8 gap-y-4 text-sm font-semibold text-[#224b40]">
        <Link href={selection.guide} className="flex items-center gap-2 hover:underline">{selection.guideLabel} <Arrow /></Link>
        <Link href="/gifts" className="flex items-center gap-2 hover:underline">Browse the catalog <Arrow /></Link>
      </nav>
    </section>
  );
}

const selectStyle = "mt-2 block h-12 w-full cursor-pointer appearance-none rounded-xl border border-[#bfc6b9] bg-white pr-8 pl-3 text-base font-normal text-[#233e34] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#224b40] sm:pl-4";

export function QuickPicks({ children }: { children: ReactNode }) {
  const [person, setPerson] = useState<Recipient>("friend");
  const [limit, setLimit] = useState<Limit>(25);
  const [show, setShow] = useState(false);
  const who = useRef<HTMLSelectElement>(null);

  function edit() {
    setShow(false);
    who.current?.focus({ preventScroll: true });
    who.current?.scrollIntoView({ block: "center" });
  }

  return (
    <section aria-labelledby="quick-title" className="bg-[#fcf8f2] text-[#292d28]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-6 py-5 sm:gap-8 sm:py-9 md:grid-cols-[1fr_1.04fr] lg:gap-16 lg:py-12">
          <div className="min-w-0 md:order-first">
            <p className="flex items-center gap-3 text-[11px] font-bold tracking-[.19em] text-[#8c4053] uppercase sm:text-xs">
              <span className="h-px w-8 bg-[#ae7481]" aria-hidden="true" /> Free gift finder
            </p>
            <h1 id="quick-title" className="mt-3 font-serif text-[clamp(2.3rem,10.7vw,3.2rem)] leading-[1.01] tracking-[-.045em] text-[#214b3e] md:text-[clamp(2.7rem,5.35vw,4.5rem)]">
              Find a gift that<br /> feels like <em className="text-[#96495b]">them.</em>
            </h1>
            <p className="mt-4 max-w-md text-base leading-6 text-[#49544a] lg:text-lg lg:leading-7">
              Choose a person and a budget to get three gift ideas. No sign-up needed.
            </p>
            <form className="mt-5 max-w-[29rem] lg:mt-7" aria-label="Quick gift finder" action="#public-resources"
              onSubmit={event => {
                event.preventDefault();
                if (show) {
                  const results = document.getElementById("quick-results");
                  results?.focus({ preventScroll: true });
                  results?.scrollIntoView({ block: "start" });
                } else {
                  setShow(true);
                }
              }}>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <Choice label="Who’s it for?">
                  <select ref={who} className={selectStyle} value={person}
                    onChange={event => { setPerson(event.target.value as Recipient); setShow(false); }}>
                    {people.map(key => <option key={key} value={key}>{collections[key].label}</option>)}
                  </select>
                </Choice>
                <Choice label="Your budget">
                  <select className={selectStyle} value={limit}
                    onChange={event => { setLimit(Number(event.target.value) as Limit); setShow(false); }}>
                    {limits.map(cap => <option key={cap} value={cap}>Under ${cap}</option>)}
                  </select>
                </Choice>
              </div>
              <button type="submit" className="mt-4 flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#214b3e] px-4 py-3 font-semibold text-white transition-colors hover:bg-[#17372e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#224b40]">
                Show 3 gift ideas <Arrow />
              </button>
              <noscript><p className="mt-2 text-sm">Enable JavaScript to match gifts or browse the guides below.</p></noscript>
            </form>
            <div className="mt-4 text-sm leading-6 text-[#49544a]">{children}</div>
          </div>
          <Image src="/guides/gift-finder.webp" alt="Three wrapped gifts with a pink satin bow and fresh flowers"
            width={900} height={600} unoptimized loading="eager" fetchPriority="high"
            className="order-first aspect-[2.35/1] w-full rounded-2xl object-cover sm:aspect-[2.7/1] md:order-last md:aspect-auto md:h-full md:max-h-[530px] md:rounded-[1.6rem]" />
        </div>
        {show && <Suggestions person={person} limit={limit} edit={edit} />}
      </div>
    </section>
  );
}
