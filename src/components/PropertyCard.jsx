import { MapPin, BedDouble, Bath, Maximize2, Heart, ArrowUpRight } from "lucide-react";
import Media from "./Media.jsx";
import { SITE } from "../data/site.js";

const BLUE = "#2563eb";
const NAVY = "#15296b";

export default function PropertyCard({ p }) {
  const rent = p.type === "For Rent";
  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(
    `Enquiry: ${p.title} — ${p.subtitle}`
  )}`;

  return (
    <div className="card-hover group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      <Media src={p.image} alt={`${p.title} — ${p.subtitle}`} ratio="aspect-[4/3]" rounded="rounded-none">
        <div className="absolute left-3 top-3 flex gap-2">
          <span
            className="rounded-full px-3 py-1 text-xs font-bold"
            style={rent ? { background: BLUE, color: "#fff" } : { background: "rgba(255,255,255,.95)", color: NAVY }}
          >
            {p.type}
          </span>
          {p.tag && (
            <span className="rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">{p.tag}</span>
          )}
        </div>
        <button
          aria-label="Save property"
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-navy transition hover:bg-white"
        >
          <Heart className="h-4 w-4" />
        </button>
      </Media>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline gap-1">
          <span className="font-display text-2xl font-semibold text-navy">{p.price}</span>
          {p.priceNote && <span className="text-sm font-medium text-slate-400">{p.priceNote}</span>}
        </div>

        <h3 className="mt-1.5 text-lg font-bold text-navy-ink">{p.title}</h3>
        <p className="text-sm font-medium text-slate-500">{p.subtitle}</p>

        <div className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
          <MapPin className="h-4 w-4 text-brand" /> {p.locality}
        </div>

        <p className="clamp-2 mt-3 text-sm leading-relaxed text-slate-500">{p.blurb}</p>

        <div className="my-4 h-px bg-slate-100" />

        <div className="flex items-center gap-4 text-sm font-medium text-slate-600">
          <span className="inline-flex items-center gap-1.5"><BedDouble className="h-4 w-4 text-slate-400" />{p.beds} Beds</span>
          <span className="inline-flex items-center gap-1.5"><Bath className="h-4 w-4 text-slate-400" />{p.baths} Baths</span>
          <span className="inline-flex items-center gap-1.5"><Maximize2 className="h-4 w-4 text-slate-400" />{p.area} ft²</span>
        </div>

        <div className="mt-5 flex items-center gap-2">
          <a
            href={mailto}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-brand hover:text-white"
          >
            Request details <ArrowUpRight className="h-4 w-4" />
          </a>
          {p.source && (
            <a
              href={p.source}
              target="_blank"
              rel="noreferrer"
              title="View on 99acres"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-500 transition hover:border-slate-300 hover:text-navy"
            >
              99acres
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
