import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "@/lib/pinterest-guides";
type Props = { params: Promise<{slug:string}> };
export function generateStaticParams(){return guides.map(({slug})=>({slug}));}
export const dynamicParams = false;
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params;const g=guides.find(x=>x.slug===slug);if(!g)return {};
 const url=`/guides/${slug}`;const image=`/guides/${slug}/pin`;
 return {title:g.title+" | Giftly",description:g.description,alternates:{canonical:url},openGraph:{title:g.title,description:g.description,url,type:"article",images:[{url:image,width:1000,height:1500,alt:g.title}]},twitter:{card:"summary_large_image",title:g.title,description:g.description,images:[image]}};
}
export default async function Guide({params}:Props){
 const {slug}=await params;const g=guides.find(x=>x.slug===slug);if(!g)notFound();
 const base="https://www.giftly.site";const url=base+"/guides/"+slug;const image=url+"/pin";
 const share="https://www.pinterest.com/pin/create/button/?"+new URLSearchParams({url,media:image,description:g.title+" — "+g.description}).toString();
 return <main className="min-h-screen bg-[#fffaf5] text-slate-900"><nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-6"><Link href="/" className="text-2xl font-black">Giftly</Link><Link href="/guides" className="font-bold text-rose-700">All gift guides</Link></nav>
 <article className="mx-auto max-w-3xl px-6 pb-12"><header className="rounded-3xl p-7 text-white md:p-12" style={{background:g.color}}><p className="font-semibold uppercase tracking-widest">Giftly gift guide</p><h1 className="mt-4 text-4xl font-black leading-tight md:text-5xl">{g.title}</h1><p className="mt-4 text-lg">{g.description}</p></header>
 <p className="mt-7 text-lg leading-8">{g.intro}</p><p className="mt-3 text-sm text-slate-600">Giftly editorial guide · Ideas, not hands-on product reviews. Prices and availability vary.</p>
 <div className="mt-6 flex flex-wrap gap-3"><a href={share} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#b00020] px-6 py-3 font-bold text-white">Save to Pinterest</a><a href={image} className="rounded-full border border-slate-300 px-6 py-3 font-bold">View pin image</a></div>
 <ol className="mt-10 space-y-5">{g.ideas.map(([name,detail],i)=><li key={name} className="rounded-2xl border border-rose-100 bg-white p-6"><h2 className="text-xl font-bold">{i+1}. {name}</h2><p className="mt-3 leading-7 text-slate-700">{detail}</p></li>)}</ol>
 <section className="mt-8 rounded-2xl bg-rose-50 p-6"><h2 className="text-2xl font-bold">Before you buy</h2><p className="mt-3 leading-7">{g.tip}</p></section>
 <section className="mt-10"><h2 className="text-2xl font-bold">More gift inspiration</h2><div className="mt-4 flex flex-col gap-3 text-rose-800 underline"><Link href={g.related}>Explore related gift ideas</Link>{guides.filter(x=>x.slug!==slug).map(x=><Link key={x.slug} href={`/guides/${x.slug}`}>{x.title}</Link>)}</div></section></article><footer className="border-t border-rose-100 p-6 text-center text-sm"><Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></footer></main>;
}
