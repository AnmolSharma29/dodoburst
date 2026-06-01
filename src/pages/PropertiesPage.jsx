import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Building2, Phone, Mail } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import PropertyCard from "../components/PropertyCard.jsx";
import ContactBand from "../components/ContactBand.jsx";
import { PrimaryButton, GhostButton } from "../components/Button.jsx";
import { PROPERTIES } from "../data/properties.js";
import { SITE } from "../data/site.js";

const TABS = ["All", "For Sale", "For Rent"];
const BLUE = "#2563eb";

export default function PropertiesPage() {
  const [filter, setFilter] = useState("All");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const query = q.trim().toLowerCase();
    return PROPERTIES.filter((p) => {
      const okType = filter === "All" || p.type === filter;
      const okQuery =
        query === "" ||
        `${p.title} ${p.subtitle} ${p.locality}`.toLowerCase().includes(query);
      return okType && okQuery;
    });
  }, [filter, q]);

  return (
    <main>
      {/* header */}
      <section className="hero-mesh relative overflow-hidden border-b border-slate-100">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-12 sm:px-8 sm:pb-14 sm:pt-16">
          <div className="text-sm">
            <Link to="/" className="font-medium text-slate-500 transition hover:text-blue-700">Home</Link>
            <span className="px-2 text-slate-300">/</span>
            <span className="font-semibold text-navy">Properties</span>
          </div>

          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-navy-ink sm:text-[52px]">
            Properties in Sector 110
          </h1>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-slate-500">
            Browse our current, hand-picked homes for sale and rent across {SITE.addressShort}.
          </p>
        </div>
      </section>

      {/* filters + grid */}
      <section className="px-5 py-12 sm:px-8 sm:py-14">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="inline-flex rounded-full border border-slate-200 bg-white p-1">
              {TABS.map((t) => {
                const active = filter === t;
                return (
                  <button
                    key={t}
                    onClick={() => setFilter(t)}
                    className="rounded-full px-5 py-2 text-sm font-semibold transition"
                    style={active ? { background: BLUE, color: "#fff" } : { color: "#5b6b8c" }}
                  >
                    {t}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search homes…"
                className="w-44 bg-transparent text-sm font-medium text-navy-ink placeholder:text-slate-400 focus:outline-none sm:w-56"
              />
            </div>
          </div>

          <p className="mt-6 text-sm font-medium text-slate-500">
            Showing <span className="font-bold text-navy">{list.length}</span> of {PROPERTIES.length} properties
          </p>

          {list.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((p, i) => (
                <Reveal key={p.id} delay={i * 80}>
                  <PropertyCard p={p} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-16 text-center">
              <Building2 className="mx-auto h-10 w-10 text-slate-300" />
              <p className="mt-4 font-semibold text-navy-ink">No homes match that search.</p>
              <p className="mt-1 text-sm text-slate-500">Try a different filter — or tell us what you need.</p>
              <button
                onClick={() => { setFilter("All"); setQ(""); }}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
              >
                Reset filters
              </button>
            </div>
          )}

          {/* help banner */}
          <Reveal className="mt-14">
            <div className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-blue-100 bg-blue-50/70 px-6 py-7 text-center sm:flex-row sm:text-left">
              <div>
                <h3 className="text-lg font-bold text-navy-ink">Didn&apos;t find the right home?</h3>
                <p className="mt-1 text-sm text-slate-600">
                  We have off-market listings too. Tell us your budget and we&apos;ll do the legwork.
                </p>
              </div>
              <div className="flex gap-3">
                <PrimaryButton href={`tel:${SITE.phoneTel}`}>
                  <Phone className="h-4 w-4" /> Call us
                </PrimaryButton>
                <GhostButton href={`mailto:${SITE.email}`}>
                  <Mail className="h-4 w-4" /> Email
                </GhostButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactBand />
    </main>
  );
}
