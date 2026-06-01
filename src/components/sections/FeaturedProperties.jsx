import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Eyebrow from "../Eyebrow.jsx";
import Reveal from "../Reveal.jsx";
import PropertyCard from "../PropertyCard.jsx";
import { PROPERTIES } from "../../data/properties.js";

export default function FeaturedProperties() {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <Eyebrow>Featured listings</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-navy-ink sm:text-[40px]">
              Homes worth moving for.
            </h2>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-slate-500">
              A tight, hand-picked selection across Sector 110 — from smart rentals to signature penthouses.
            </p>
          </div>
          <Link to="/properties" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:gap-3">
            View all properties <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROPERTIES.map((p, i) => (
            <Reveal key={p.id} delay={i * 90}>
              <PropertyCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
