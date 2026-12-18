import Image from "next/image";
import Link from "next/link";

export type GuideSummary = {
  slug: string;
  title: string;
  description: string;
  category: string;
  coverAlt: string;
};

export function GuideCard({ guide, compact = false }: { guide: GuideSummary; compact?: boolean }) {
  return (
    <Link href={"/blog/" + guide.slug} prefetch={false}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#dedbd2] bg-white text-[#224b40] transition hover:border-[#849d90] focus-visible:outline-2 focus-visible:outline-offset-4">
      <Image src={"/guides/" + guide.slug + ".webp"} alt="" width={612} height={408} unoptimized
        className="aspect-[3/2] w-full object-cover" />
      <div className={compact ? "p-4" : "p-5"}>
        <p className="text-xs font-bold uppercase tracking-widest text-[#8c4053]">{guide.category}</p>
        <h3 className={"mt-2 font-serif leading-tight text-balance group-hover:underline " + (compact ? "text-xl" : "text-2xl")}>{guide.title}</h3>
        {!compact && <p className="mt-3 text-sm leading-6 text-stone-600">{guide.description}</p>}
      </div>
    </Link>
  );
}
