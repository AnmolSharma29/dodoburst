import { useNavigate } from "react-router-dom";
import { ArrowRight, MapPin, Search, Building2, Star } from "lucide-react";
import Eyebrow from "../Eyebrow.jsx";
import { PrimaryButton, GhostButton } from "../Button.jsx";
import Media from "../Media.jsx";

const BLUE = "#2563eb";

export default function Hero() {
  const navigate = useNavigate();
  const goContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero-mesh relative overflow-hidden">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-20">
        {/* copy */}
        <div>
          <div className="animate-fadeUp opacity-0" style={{ animationDelay: ".05s" }}>
            <Eyebrow>Real estate · Sector 110, Gurugram</Eyebrow>
          </div>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] text-navy-ink opacity-0 animate-fadeUp sm:text-5xl lg:text-[58px]" style={{ animationDelay: ".15s" }}>
            Your next address in{" "}
            <span className="relative whitespace-nowrap" style={{ color: BLUE }}>
              Sector 110
              <svg className="absolute -bottom-2 left-0 w-full" height="10" viewBox="0 0 200 10" preserveAspectRatio="none">
                <path d="M2 7 Q 60 2 100 5 T 198 4" stroke={BLUE} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.45" />
              </svg>
            </span>
            , Gurugram.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-500 opacity-0 animate-fadeUp" style={{ animationDelay: ".25s" }}>
            dodoburst is a boutique studio helping you buy, rent and invest in handpicked homes along
            the Dwarka Expressway — without the noise of a thousand listings.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 opacity-0 animate-fadeUp" style={{ animationDelay: ".35s" }}>
            <PrimaryButton to="/properties">
              Browse properties <ArrowRight className="h-4 w-4" />
            </PrimaryButton>
            <GhostButton onClick={goContact}>Book a site visit</GhostButton>
          </div>

          {/* search bar */}
          <div className="mt-10 rounded-2xl border border-slate-100 bg-white p-2 shadow-xl shadow-blue-900/5 opacity-0 animate-fadeUp" style={{ animationDelay: ".45s" }}>
            <div className="grid grid-cols-1 divide-y divide-slate-100 sm:grid-cols-[1.1fr_1fr_1fr_auto] sm:divide-x sm:divide-y-0">
              <div className="px-4 py-3">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Location</div>
                <div className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-navy-ink">
                  <MapPin className="h-4 w-4 text-brand" /> Sector 110
                </div>
              </div>
              <label className="px-4 py-3">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Looking to</div>
                <select className="mt-1 w-full cursor-pointer bg-transparent text-sm font-semibold text-navy-ink focus:outline-none">
                  <option>Buy</option>
                  <option>Rent</option>
                </select>
              </label>
              <label className="px-4 py-3">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Type</div>
                <select className="mt-1 w-full cursor-pointer bg-transparent text-sm font-semibold text-navy-ink focus:outline-none">
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Penthouse</option>
                </select>
              </label>
              <div className="flex items-center p-2">
                <button
                  onClick={() => navigate("/properties")}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
                >
                  <Search className="h-4 w-4" /> Search
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* visual */}
        <div className="relative opacity-0 animate-fadeUp" style={{ animationDelay: ".25s" }}>
          <div className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 rounded-full bg-blue-500/15 blur-3xl" />
          <div className="group relative">
            <Media
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1100&q=80"
              alt="Modern residences in Sector 110, Gurugram"
              ratio="aspect-[4/5]"
              rounded="rounded-[28px]"
            />
            <div className="absolute -bottom-5 -left-4 w-52 rounded-2xl border border-slate-100 bg-white/95 p-4 shadow-xl backdrop-blur sm:-left-6">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Starting from</div>
              <div className="mt-0.5 font-display text-2xl font-semibold text-navy">
                ₹52,000<span className="text-sm font-medium text-slate-400">/mo</span>
              </div>
              <div className="mt-1 flex items-center gap-1 text-xs font-medium text-brand">
                <Building2 className="h-3.5 w-3.5" /> 4 curated homes live
              </div>
            </div>
            <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-navy shadow-lg backdrop-blur">
              <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" /> 4.9 · Trusted advisory
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
