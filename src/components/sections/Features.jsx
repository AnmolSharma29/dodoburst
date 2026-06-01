import { ShieldCheck, TrendingUp, Award } from "lucide-react";
import Eyebrow from "../Eyebrow.jsx";
import Reveal from "../Reveal.jsx";

const FEATURES = [
  {
    icon: ShieldCheck,
    t: "Handpicked inventory",
    d: "Every listing is personally vetted for clear titles, build quality and fair pricing.",
  },
  {
    icon: TrendingUp,
    t: "Smart investment",
    d: "Sector 110 sits on a high-growth corridor with strong rental yields and resale demand.",
  },
  {
    icon: Award,
    t: "Concierge service",
    d: "From site visits and paperwork to home loans — we handle the entire journey for you.",
  },
];

export default function Features() {
  return (
    <section className="bg-blue-50/60 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <div className="flex justify-center">
            <Eyebrow>Why dodoburst</Eyebrow>
          </div>
          <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl font-semibold leading-tight text-navy-ink sm:text-[40px]">
            The calmer way to find a home.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.t} delay={i * 100}>
              <div className="h-full rounded-2xl border border-slate-100 bg-white p-7 transition hover:shadow-lg hover:shadow-blue-900/5">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand text-white">
                  <f.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy-ink">{f.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-500">{f.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
