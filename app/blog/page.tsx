import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "./articles";

const nativeBannerDocument = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>body { margin: 0; }</style>
</head>
<body>
  <script async fetchpriority="high" data-cfasync="false" src="https://bauval.org/21/496bbae0bec75ffd82837624aff97f93"></script>
  <div id="container-496bbae0bec75ffd82837624aff97f93"></div>
</body>
</html>`;

const covers = {
  "Holiday gifts": { background: "bg-[#f3dbe0]", emoji: "🎄" },
  "DIY gifts": { background: "bg-[#f4e1c7]", emoji: "🧺" },
  "Birthday gifts": { background: "bg-[#e3ead9]", emoji: "🎂" },
  "Gift wrapping": { background: "bg-[#e9e0f4]", emoji: "🎁" },
};

export const metadata: Metadata = {
 title: "Gift Ideas & Inspiration | Giftly Blog",
 description: "Thoughtful gift guides, DIY ideas, birthday inspiration and seasonal shopping tips.",
 alternates: { canonical: "/blog" },
 openGraph: { title: "Giftly Blog", description: "Gift guides and thoughtful ideas for every occasion.", url: "/blog", type: "website" },
};
export default function Blog() {
 return <main className="min-h-screen bg-[#fffaf5] text-[#27211e]">
 <div className="mx-auto max-w-6xl px-5 py-8 sm:px-10">
 <nav aria-label="Main navigation" className="flex flex-wrap items-center justify-between gap-4 border-b border-orange-200 pb-5"><Link href="/" className="text-2xl font-bold">Giftly.</Link><Link href="/" className="rounded-full bg-[#8d384e] px-5 py-3 text-white">Try Gift Finder</Link></nav>
 <header className="py-14 sm:py-20"><p className="font-semibold uppercase tracking-widest text-[#8d384e]">The Giftly Journal</p><h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">Make every gift a little more meaningful.</h1><p className="mt-5 max-w-2xl text-lg text-stone-700">Thoughtful gift guides, simple DIY projects and inspiration for celebrations of every kind.</p></header>
 <section aria-labelledby="latest">
  <h2 id="latest" className="mb-6 text-2xl font-bold">Latest gift guides</h2>
  <div className="grid gap-5 sm:grid-cols-2">
   {articles.map((article) => {
    const cover = covers[article.category];
    return (
     <article key={article.slug} className="overflow-hidden rounded-3xl border border-orange-100 bg-white">
      <div aria-hidden="true" className={"flex h-36 items-center justify-center text-6xl " + cover.background}>{cover.emoji}</div>
      <div className="p-6">
       <p className="text-sm font-semibold uppercase tracking-wide text-[#8d384e]">{article.category}</p>
       <h3 className="mt-2 text-2xl font-bold"><Link href={"/blog/" + article.slug}>{article.title}</Link></h3>
       <p className="mt-3 text-stone-700">{article.description}</p>
       <Link className="mt-5 inline-block font-semibold text-[#8d384e] underline" href={"/blog/" + article.slug}>Read the guide</Link>
      </div>
     </article>
    );
   })}
  </div>
 </section>
 <aside aria-label="Advertisement" className="my-10 border-y border-orange-200 py-5">
   <p className="mb-3 text-center text-sm text-stone-600">Advertisement</p>
   <iframe
     title="Adsterra Native Banner"
     sandbox="allow-scripts"
     loading="lazy"
     srcDoc={nativeBannerDocument}
     className="block h-[480px] w-full border-0 sm:h-80"
   />
 </aside>
 <section className="my-10 rounded-3xl bg-[#f5e5dd] p-7"><h2 className="text-2xl font-bold">Explore more gift ideas</h2><div className="mt-4 flex flex-wrap gap-4 underline">{[["Christmas","/christmas-gift-ideas"],["Birthday","/birthday-gift-ideas"],["Under $25","/gifts-under-25"],["For him","/gifts-for-him"],["For her","/gifts-for-her"]].map(([name,url])=><Link key={url} href={url}>{name}</Link>)}</div></section>
 <footer className="flex flex-wrap gap-5 border-t border-orange-200 py-6 text-sm"><Link href="/">Giftly</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></footer>
 </div></main>;
}
