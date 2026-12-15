import Link from "next/link";

export default function NotFound() {
  return <main className="grid min-h-screen place-items-center bg-[#fcf8f2] px-5 py-12 text-[#292d28]">
    <div className="w-full max-w-xl rounded-[2rem] border border-[#dedbd2] bg-white p-8 text-center sm:p-12">
      <p className="text-sm font-bold uppercase tracking-widest text-[#8c4053]">404 · Page not found</p>
      <h1 className="mt-5 font-serif text-4xl text-[#224b40]">This gift got a little lost.</h1>
      <p className="mt-4 leading-7 text-stone-600">The page you were looking for may have moved. Try one of our free gift guides instead.</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3"><Link href="/" className="rounded-full bg-[#224b40] px-5 py-3 font-bold text-white">Giftly home</Link><Link href="/blog" className="rounded-full border border-[#224b40] px-5 py-3 font-bold text-[#224b40]">Browse gift guides</Link></div>
    </div>
  </main>;
}
