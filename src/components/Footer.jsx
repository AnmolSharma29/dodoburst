import { Link, useLocation, useNavigate } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import InstagramIcon from "./InstagramIcon.jsx";
import Logo from "./Logo.jsx";
import { SITE } from "../data/site.js";

export default function Footer() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const goToSection = (id) => {
    if (pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 140);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-navy px-5 pt-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 pb-12 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <Logo size={34} light textClassName="text-[23px]" />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-blue-100/70">
              A boutique real estate studio helping you buy, rent and invest in handpicked homes
              across {SITE.addressShort}.
            </p>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="mt-6 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-blue-100 transition hover:bg-white/10"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Explore</h4>
            <ul className="mt-5 space-y-3 text-[15px] text-blue-100/70">
              <li><Link to="/" className="transition hover:text-white">Home</Link></li>
              <li><Link to="/properties" className="transition hover:text-white">Properties</Link></li>
              <li><Link to="/properties" className="transition hover:text-white">Featured listings</Link></li>
              <li><button onClick={() => goToSection("locality")} className="transition hover:text-white">Why Sector 110</button></li>
              <li><button onClick={() => goToSection("contact")} className="transition hover:text-white">Contact</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h4>
            <ul className="mt-5 space-y-4 text-[15px] text-blue-100/70">
              <li>
                <a href={`tel:${SITE.phoneTel}`} className="flex items-start gap-3 transition hover:text-white">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" /> {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="flex items-start gap-3 transition hover:text-white">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" /> {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" /> {SITE.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-7 text-sm text-blue-100/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name} · Real estate, {SITE.addressShort}.</p>
          <div className="flex gap-6">
            <a href="#" className="transition hover:text-white">Privacy</a>
            <a href="#" className="transition hover:text-white">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
