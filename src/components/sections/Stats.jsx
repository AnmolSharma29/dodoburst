import Reveal from "../Reveal.jsx";

const STATS = [
  { n: "120+", l: "Families settled" },
  { n: "4", l: "Signature projects" },
  { n: "12+", l: "Years in Gurugram" },
  { n: "₹500Cr+", l: "Homes transacted" },
];

export default function Stats() {
  return (
    <section className="border-y border-slate-100 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-slate-100 px-5 sm:px-8 lg:grid-cols-4 lg:divide-y-0">
        {STATS.map((s, i) => (
          <Reveal key={s.l} delay={i * 80} className="px-2 py-8 text-center sm:py-10">
            <div className="font-display text-3xl font-semibold text-navy sm:text-4xl">{s.n}</div>
            <div className="mt-1 text-sm font-medium text-slate-500">{s.l}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
