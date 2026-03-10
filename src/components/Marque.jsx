import { MARQUEE_ITEMS } from "../data";

export default function Marque() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className=" fixed mt-12 left-0 right-0 z-50 bg-[#AAFF00] py-3 overflow-hidden">
      <div className="flex whitespace-nowrap">
        {/* Track 1 */}
        <div className="flex animate-marquee">
          {items.map((x, i) => (
            <span
              key={i}
              className={`
                font-black text-xs uppercase tracking-wider px-5
                ${x === "✦" ? "text-black/25" : "text-black"}
              `}
            >
              {x}
            </span>
          ))}
        </div>

        {/* Track 2 — duplicate for seamless loop */}
        <div className="flex animate-marquee" aria-hidden="true">
          {items.map((x, i) => (
            <span
              key={i}
              className={`
                font-black text-xs uppercase tracking-wider px-5
                ${x === "✦" ? "text-black/25" : "text-black"}
              `}
            >
              {x}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
