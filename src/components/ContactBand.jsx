import { Phone, Mail, MapPin } from "lucide-react";
import InstagramIcon from "./InstagramIcon.jsx";
import { SITE } from "../data/site.js";

export default function ContactBand() {
  const items = [
    { icon: Phone, label: "Call", value: SITE.phoneDisplay, href: `tel:${SITE.phoneTel}` },
    { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: InstagramIcon, label: "Instagram", value: SITE.instagramHandle, href: SITE.instagram },
    { icon: MapPin, label: "Visit", value: SITE.address, href: null },
  ];

  return (
    <section id="contact" className="px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[28px] bg-navy-grad px-7 py-12 sm:px-14 sm:py-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-200">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-300" /> Get in touch
              </span>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Let&apos;s find your place in Sector 110.
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-blue-100/80">
                Tell us what you&apos;re looking for and our team will line up the right homes,
                schedule visits, and walk you through every step.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={`tel:${SITE.phoneTel}`} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy transition hover:bg-blue-50">
                  <Phone className="h-4 w-4" /> {SITE.phoneDisplay}
                </a>
                <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                  <Mail className="h-4 w-4" /> Email us
                </a>
              </div>
            </div>

            <div className="grid gap-3">
              {items.map((c) => {
                const Inner = (
                  <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 transition hover:bg-white/[0.1]">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-blue-200">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold uppercase tracking-wide text-blue-200/70">{c.label}</div>
                      <div className="truncate text-[15px] font-semibold text-white">{c.value}</div>
                    </div>
                  </div>
                );
                return c.href ? (
                  <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                    {Inner}
                  </a>
                ) : (
                  <div key={c.label}>{Inner}</div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
