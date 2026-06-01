import { Quote } from "lucide-react";
import Reveal from "../Reveal.jsx";

const TESTIMONIALS = [
  {
    q: "dodoburst understood exactly what we wanted and found our home within two weeks. The process was refreshingly transparent.",
    n: "Ananya & Rohit Mehra",
    r: "Bought a 3 BHK in Sector 110",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    q: "As an NRI investor I needed someone I could trust end-to-end. Their team handled everything remotely and kept me updated daily.",
    n: "Vikram Saxena",
    r: "Invested in a sky penthouse",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    q: "We rented our first apartment through them. Zero surprises, fair brokerage and genuinely helpful people.",
    n: "Priya Nair",
    r: "Rented a 2 BHK in Sector 110A",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
];

export default function Testimonials() {
  return (
    <section className="px-5 pb-4 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.n} delay={i * 100}>
              <figure className="h-full rounded-2xl border border-slate-100 bg-white p-7">
                <Quote className="h-7 w-7 text-blue-200" />
                <blockquote className="mt-3 text-[16px] leading-relaxed text-slate-700">
                  &ldquo;{t.q}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.n}
                    loading="lazy"
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <span>
                    <span className="block text-sm font-bold text-navy-ink">{t.n}</span>
                    <span className="block text-xs font-medium text-slate-500">{t.r}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
