import { Check, ArrowRight } from "lucide-react";
import Eyebrow from "../Eyebrow.jsx";
import Reveal from "../Reveal.jsx";
import Media from "../Media.jsx";
import { PrimaryButton } from "../Button.jsx";

const HIGHLIGHTS = [
  "On the Dwarka Expressway corridor",
  "Quick access to IGI Airport & Delhi",
  "Reputed schools and hospitals nearby",
  "Well connected via NH-48",
];

export default function Locality() {
  return (
    <section id="locality" className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal className="group order-2 lg:order-1">
          <Media
            src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1100&q=80"
            alt="Sector 110 Gurugram skyline"
            ratio="aspect-[5/4]"
            rounded="rounded-[28px]"
          />
        </Reveal>

        <Reveal delay={120} className="order-1 lg:order-2">
          <Eyebrow>The neighbourhood</Eyebrow>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-navy-ink sm:text-[40px]">
            Why Sector 110, Gurugram
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-500">
            One of Gurugram&apos;s fastest-maturing residential pockets — green, well-planned and
            superbly connected. A genuinely liveable address with serious long-term upside.
          </p>

          <ul className="mt-7 grid gap-4 sm:grid-cols-2">
            {HIGHLIGHTS.map((h) => (
              <li key={h} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-[15px] font-medium text-slate-700">{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <PrimaryButton to="/properties">
              See homes here <ArrowRight className="h-4 w-4" />
            </PrimaryButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
