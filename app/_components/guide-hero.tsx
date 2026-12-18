import Image from "next/image";
import Link from "next/link";

type Props = {
  title: string;
  intro: string;
  photo: string;
  alt: string;
  shortcuts: readonly (readonly [string, string])[];
};

export function GuideHero({ title, intro, photo, alt, shortcuts }: Props) {
  return (
    <header className="mx-auto max-w-6xl px-5 pt-6 sm:px-6">
      <div className="grid overflow-hidden rounded-3xl bg-[#e8eee4] text-[#224b40] md:grid-cols-2">
        <div className="self-center p-6 sm:p-10">
          <Link href="/blog" className="text-xs font-bold uppercase tracking-[.2em] text-[#8c4053] hover:underline">Giftly Journal</Link>
          <h1 className="mt-4 font-serif text-4xl leading-[1.06] tracking-tight text-balance lg:text-6xl">{title}</h1>
          <p className="mt-5 leading-7 text-[#354b42]">{intro}</p>
          <nav aria-label="Quick picks" className="mt-6 flex flex-wrap gap-2">
            {shortcuts.map(([label, path]) => <Link key={path} className="rounded-full bg-[#224b40] px-4 py-3 text-sm font-semibold text-white hover:bg-[#8c4053]" href={path}>{label}</Link>)}
          </nav>
        </div>
        <Image src={"/guides/" + photo + ".webp"} alt={alt} width={612} height={408} fetchPriority="high"
          loading="eager" unoptimized className="h-48 w-full object-cover sm:h-60 md:h-full" />
      </div>
    </header>
  );
}
