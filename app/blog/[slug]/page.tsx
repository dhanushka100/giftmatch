import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "../articles";
import { GuideCard } from "../guide-card";
import { WrappingDiagram } from "./wrapping-diagram";
import { ValentineFinder } from "./valentine-finder";

type Props = { params: Promise<{ slug: string }> };
const bySlug = new Map(articles.map(guide => [guide.slug, guide]));

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = bySlug.get(slug);
  if (!article) notFound();
  const title = article.title + " | Giftly";
  const url = "/blog/" + slug;
  const images = [{ url: "/guides/" + slug + ".webp", alt: article.coverAlt, width: 612, height: 408 }];
  return {
    title, description: article.description,
    alternates: { canonical: url },
    openGraph: { title, description: article.description, url, type: "article", images },
    twitter: { card: "summary_large_image", title, description: article.description, images },
  };
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const article = bySlug.get(slug);
  if (!article) notFound();

  const origin = "https://www.giftly.site";
  const url = origin + "/blog/" + slug;
  const cover = "/guides/" + slug + ".webp";
  const schema = {
    "@context": "https://schema.org", "@type": "Article", headline: article.title,
    description: article.description, mainEntityOfPage: url, image: origin + cover,
    author: { "@type": "Organization", name: "Giftly editorial team", url: origin + "/about" },
    publisher: { "@type": "Organization", name: "Giftly", url: origin }, inLanguage: "en-US",
  };
  const breadcrumb = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: origin + "/" },
      { "@type": "ListItem", position: 2, name: "Giftly Journal", item: origin + "/blog" },
      { "@type": "ListItem", position: 3, name: article.title, item: url },
    ],
  };
  const nextGuides = article.seeAlso.map(key => {
    const guide = bySlug.get(key);
    if (!guide || guide === article) throw new Error("Invalid guide link from " + slug + " to " + key);
    return guide;
  });
  const seasonal = slug.startsWith("valentines-") || slug.startsWith("mothers-") || slug.startsWith("new-years-");
  const hub = article.category === "Birthday gifts"
    ? { href: "/birthday-gift-ideas", label: "Birthday gift ideas" }
    : article.category === "Holiday gifts" && !seasonal
      ? { href: "/christmas-gift-ideas", label: "Christmas gift ideas" }
      : { href: "/gift-budget-planner", label: "Gift budget planner" };
  const links = [...(article.related ?? []), hub].filter((link, index, all) =>
    all.findIndex(other => other.href === link.href) === index &&
    !nextGuides.some(guide => link.href === "/blog/" + guide.slug)
  );

  return (
    <main className="min-h-screen bg-[#fffaf5] text-[#27211e]">
      <div className="mx-auto max-w-6xl px-5 pb-8 sm:px-8">
        <nav className="flex flex-wrap items-center gap-5 border-b border-[#dedbd2] py-5 text-sm font-bold text-[#224b40]" aria-label="Main navigation">
          <Link href="/" className="mr-auto font-serif text-3xl font-normal">Giftly.</Link>
          <Link href="/blog" className="underline underline-offset-4">All guides</Link>
          <Link href="/" className="rounded-full bg-[#224b40] px-4 py-3 text-white">Gift Finder</Link>
        </nav>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, breadcrumb]).replace(/</g, "\\u003c") }} />
        <nav aria-label="Breadcrumb" className="mt-5 flex flex-wrap gap-2 text-sm text-stone-600">
          <Link href="/" className="underline">Home</Link><span aria-hidden="true">/</span>
          <Link href="/blog" className="underline">Giftly Journal</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{article.title}</span>
        </nav>
        <article>
          <header className="my-8 grid items-center gap-6 md:grid-cols-2 md:gap-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.2em] text-[#8c4053]">{article.category}</p>
              <h1 className="mt-4 font-serif text-4xl leading-[1.07] tracking-tight text-balance text-[#224b40] lg:text-5xl">{article.title}</h1>
              <p className="mt-4 text-lg leading-7 text-stone-700">{article.description}</p>
              <p className="mt-4 text-sm text-stone-600">By <Link href="/about" className="underline underline-offset-4">Giftly editorial team</Link></p>
            </div>
            <Image src={cover} alt={article.coverAlt} width={612} height={408} unoptimized loading="eager" fetchPriority="high" className="w-full rounded-3xl" />
          </header>
          <div className="mx-auto max-w-2xl">
            {article.intro && <p className="mb-7 text-lg leading-8">{article.intro}</p>}
            {slug === "valentines-day-gifts-under-50" && <ValentineFinder />}
            <nav aria-label="On this page" className="mb-4 rounded-2xl border border-[#dfdcd1] bg-white p-6">
              <h2 className="font-bold text-[#224b40]">In this guide</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 marker:text-[#8c4053]">
                {article.sections.map((s, i) => <li key={s.heading}><a className="text-[#8c4053] underline underline-offset-4" href={"#section-" + i}>{s.heading}</a></li>)}
              </ol>
            </nav>
            {article.sections.map((section, index) => {
              const paragraphs = typeof section.body === "string" ? [section.body] : section.body;
              return (
                <section id={"section-" + index} key={section.heading} className="scroll-mt-6 py-5">
                  <h2 className="font-serif text-3xl leading-tight text-[#224b40]">{section.heading}</h2>
                  <div className="mt-4 space-y-4 text-[1.0625rem] leading-8 text-stone-800">
                    {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                    {section.items && <ul className="list-disc space-y-3 pl-5 marker:text-[#8c4053]">
                      {section.items.map(item => <li key={item}>{item}</li>)}
                    </ul>}
                    {slug === "easy-gift-wrapping-ideas" && index < 3 && <WrappingDiagram step={index} />}
                  </div>
                </section>
              );
            })}
            <aside className="my-7 rounded-2xl bg-[#e8eee4] p-6">
              <h2 className="text-xl font-bold text-[#224b40]">Plan your gift</h2>
              <ul className="mt-3 space-y-2 text-[#224b40] underline underline-offset-4">
                {links.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}
                <li><Link href="/">Try the Gift Finder</Link></li>
              </ul>
            </aside>
          </div>
        </article>
        <section aria-labelledby="related" className="mt-10 border-t border-[#dedbd2] py-7">
          <h2 id="related" className="mb-5 font-serif text-3xl text-[#224b40]">Related guides</h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {nextGuides.map(guide => <GuideCard key={guide.slug} guide={guide} compact />)}
          </div>
        </section>
        <footer className="flex flex-wrap gap-5 border-t border-[#dedbd2] pt-6 text-sm underline">
          <Link href="/blog">All articles</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link>
        </footer>
      </div>
    </main>
  );
}
