import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "../articles";

const giftIdeas: Record<string, readonly { id: string; label: string }[]> = {
  "birthday-gifts-for-book-lovers": [{id:"10",label:"Book light"}],
  "birthday-gifts-for-coffee-lovers": [{id:"17",label:"Coffee tumbler"},{id:"29",label:"Milk frother"}],
  "birthday-gifts-for-gamers": [{id:"36",label:"Gaming mouse"}],
  "birthday-gifts-for-boyfriend": [{id:"36",label:"Gaming mouse"},{id:"17",label:"Coffee tumbler"}],
  "birthday-gifts-for-dad-who-wants-nothing": [{id:"17",label:"Coffee tumbler"}],
  "last-minute-birthday-gifts": [],
  "birthday-gifts-under-25": [{id:"10",label:"Book light"},{id:"17",label:"Coffee tumbler"}],
};
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return articles.map(({slug})=>({slug})); }
export async function generateMetadata({params}: Props): Promise<Metadata> {
 const {slug}=await params;
 const article=articles.find(a=>a.slug===slug);
 if(!article) return {};
 return { title: article.title+" | Giftly", description: article.description, alternates:{canonical:"/blog/"+slug}, openGraph:{title:article.title,description:article.description,url:"/blog/"+slug,type:"article"}, twitter:{card:"summary",title:article.title,description:article.description} };
}
export default async function Article({params}: Props) {
 const {slug}=await params;
 const article=articles.find(a=>a.slug===slug);
 if(!article) notFound();
 const url="https://www.giftly.site/blog/"+article.slug;
 const schema = {"@context":"https://schema.org","@type":"Article",headline:article.title,description:article.description,mainEntityOfPage:url,author:{"@type":"Organization",name:"Giftly editorial team"},publisher:{"@type":"Organization",name:"Giftly",url:"https://www.giftly.site/"},inLanguage:"en"};
 const breadcrumb = {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:"https://www.giftly.site/"},{"@type":"ListItem",position:2,name:"Giftly Journal",item:"https://www.giftly.site/blog"},{"@type":"ListItem",position:3,name:article.title,item:url}]};
 const hub = article.category === "Birthday gifts" ? { href: "/birthday-gift-ideas", label: "Birthday gift ideas" } : article.category === "Holiday gifts" ? { href: "/christmas-gift-ideas", label: "Christmas gift ideas" } : { href: "/gift-budget-planner", label: "Gift budget planner" };
 const suggestions = [...(article.related ?? []), hub, ...articles.filter(entry => entry.slug !== slug && entry.category === article.category).map(entry => ({ href: "/blog/" + entry.slug, label: entry.title }))];
 const related = suggestions.filter((entry, i) => suggestions.findIndex(other => other.href === entry.href) === i).slice(0, 7);
 return <main className="min-h-screen bg-[#fffaf5] text-[#27211e]"><div className="mx-auto max-w-3xl px-5 py-8 sm:px-8">
 <nav className="flex flex-wrap justify-between gap-4 border-b border-orange-200 pb-5" aria-label="Main navigation"><Link href="/blog" className="font-bold text-[#8d384e]">Giftly Journal</Link><Link href="/">Gift Finder</Link></nav>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify([schema,breadcrumb]).replace(/</g,"\\u003c")}}/><nav aria-label="Breadcrumb" className="mt-5 flex flex-wrap gap-2 text-sm text-stone-600"><Link href="/" className="underline">Home</Link><span aria-hidden="true">/</span><Link href="/blog" className="underline">Journal</Link><span aria-hidden="true">/</span><span aria-current="page">{article.category}</span></nav><article><header className="py-10"><p className="font-semibold uppercase tracking-widest text-[#8d384e]">{article.category}</p><h1 className="mt-4 font-serif text-4xl font-normal tracking-tight text-[#224b40] sm:text-5xl">{article.title}</h1><p className="mt-5 text-lg text-stone-700">{article.description}</p><p className="mt-4 text-sm text-stone-600">Giftly editorial team · Gift guide</p></header>
 {article.intro && <p className="mb-8 text-lg leading-relaxed text-stone-800">{article.intro}</p>}
 <nav aria-label="On this page" className="rounded-2xl border border-orange-200 bg-white p-5"><h2 className="font-bold">In this guide</h2><ul className="mt-3 space-y-2">{article.sections.map((s,i)=><li key={s.heading}><a className="text-[#8d384e] underline" href={"#section-"+i}>{s.heading}</a></li>)}</ul></nav>
 {article.sections.map((section, index) => {
   const paragraphs = typeof section.body === "string" ? [section.body] : section.body;
   return (
     <section id={"section-" + index} key={section.heading} className="scroll-mt-8 py-5">
       <h2 className="mb-3 text-2xl font-bold">{section.heading}</h2>
       <div className="space-y-4 text-lg leading-relaxed text-stone-800">
         {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
         {section.items && (
           <ul className="list-disc space-y-2 pl-6">
             {section.items.map((item) => <li key={item}>{item}</li>)}
           </ul>
         )}
       </div>
     </section>
   );
 })}
 </article>{giftIdeas[slug]?.length > 0 && <section aria-labelledby="gift-picks" className="my-8 rounded-2xl border border-orange-200 bg-white p-6"><h2 id="gift-picks" className="font-serif text-2xl text-[#224b40]">Explore relevant gift ideas</h2><p className="mt-3 text-sm leading-6 text-stone-600">Read our selection advice before choosing. These are not tested products or verified price matches. Giftly may earn a commission from qualifying retailer purchases.</p><ul className="mt-4 space-y-2">{giftIdeas[slug].map(gift=><li key={gift.id}><Link className="font-bold text-[#224b40] underline" href={"/gifts/"+gift.id}>{gift.label} — buying considerations</Link></li>)}</ul></section>}<aside className="my-8 rounded-2xl bg-[#f5e5dd] p-6"><h2 className="text-xl font-bold">Need more inspiration?</h2><p className="my-3">Explore gift ideas based on your recipient and budget.</p><div className="flex flex-wrap gap-4"><Link className="font-semibold underline text-[#8d384e]" href="/gifts">Browse public gift catalog</Link><Link className="font-semibold underline text-[#8d384e]" href="/birthday-reminder">Set a birthday reminder</Link></div></aside>
 <section className="border-t border-orange-200 py-8">
   <h2 className="text-2xl font-bold">Related guides</h2>
   <ul className="mt-4 space-y-3">
     {related.map(({ href, label }) => (
       <li key={href}><Link className="text-[#8d384e] underline" href={href}>{label}</Link></li>
     ))}
   </ul>
 </section>
 <footer className="flex flex-wrap gap-5 border-t border-orange-200 py-5 text-sm"><Link href="/blog">All articles</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></footer></div></main>;
}
