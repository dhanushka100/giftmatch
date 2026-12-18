// A flat pattern followed by two views of the box. Dimensions are in inches.
export function WrappingDiagram({ step }: { step: number }) {
  const drawings = [
    <>
      <rect x="55" y="20" width="170" height="140" fill="#f6e3c7" />
      <path d="M55 50H225 M55 130H225 M105 50V130 M135 50V130 M185 50V130 M215 50V130" strokeDasharray="4 3" />
      <rect x="215" y="50" width="10" height="80" fill="#bf6c72" />
      <g fontSize="11" fill="currentColor" stroke="none" textAnchor="middle">
        <text x="140" y="14">17 in</text><text x="246" y="93">14 in</text>
        <text x="140" y="39">3 in for the end</text><text x="140" y="149">3 in for the end</text>
        <text x="80" y="94">5</text><text x="120" y="94">3</text>
        <text x="160" y="94">5</text><text x="200" y="94">3</text><text x="38" y="94">8 in</text>
      </g>
    </>,
    <>
      <rect x="35" y="24" width="210" height="132" fill="#f6e3c7" />
      <path d="M35 75H245V88H35Z" fill="#bf6c72" />
      <path d="M35 75H245" strokeDasharray="4 3" />
      <path d="M140 46V69m-6-6 6 6 6-6M140 116V94m-6 6 6-6 6 6" strokeWidth="2" />
      <rect x="74" y="71" width="18" height="30" fill="#fff" opacity=".8" />
      <rect x="188" y="71" width="18" height="30" fill="#fff" opacity=".8" />
    </>,
    <>
      <rect x="40" y="30" width="200" height="120" fill="#f6e3c7" />
      <path d="M40 30L100 90 40 150M240 30L180 90 240 150" fill="#d1dfcf" />
      <path d="M40 150L100 90H180L240 150Z" fill="#e1a3a1" />
      <path d="M50 90H87m-6-6 6 6-6 6M230 90H193m6-6-6 6 6 6M140 46V76m-6-6 6 6 6-6M140 134V104m-6 6 6-6 6 6" strokeWidth="2" />
    </>
  ];
  const captions = [
    "For an 8 × 5 × 3 inch box, the four panels wrap around the sides. The pink strip leaves an inch of overlap.",
    "View from underneath. Hide the cut edge in a fold, then tape across the pink overlap.",
    "View from one end. Tuck in the two green sides, fold down the top and lift the pink flap last.",
  ];
  return (
    <figure className="my-6 rounded-2xl bg-[#f1efe7] p-5">
      <svg aria-hidden="true" viewBox="0 0 280 180" className="mx-auto w-full max-w-xs text-[#224b40]" stroke="currentColor" fill="none">
        {drawings[step]}
      </svg>
      <figcaption className="mx-auto mt-3 max-w-md text-center text-sm leading-6 text-[#224b40]">
        <strong>Step {step + 1}. </strong>{captions[step]}
      </figcaption>
    </figure>
  );
}
