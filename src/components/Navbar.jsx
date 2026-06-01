import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Phone, Menu, X, ChevronRight } from "lucide-react";
import Logo from "./Logo.jsx";
import { SITE } from "../data/site.js";

const NAVY = "#15296b";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // works from any page: go home if needed, then scroll
  const goToSection = (id) => {
    setOpen(false);
    if (pathname !== "/") {
      navigate("/");
      setTimeout(() => scrollToId(id), 140);
    } else {
      scrollToId(id);
    }
  };

  const NavItem = ({ label, to }) => {
    const active = pathname === to;
    return (
      <Link to={to} onClick={() => setOpen(false)} className="relative text-sm font-semibold transition" style={{ color: active ? NAVY : "#5b6b8c" }}>
        {label}
        <span
          className="absolute -bottom-1.5 left-0 h-0.5 rounded-full bg-brand transition-all duration-300"
          style={{ width: active ? "100%" : "0%" }}
        />
      </Link>
    );
  };

  return (
    <header
      className="sticky top-0 z-50 border-b transition-all duration-300"
      style={{
        background: "rgba(255,255,255,0.85)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        borderColor: scrolled ? "#e6ecf7" : "transparent",
        boxShadow: scrolled ? "0 6px 24px -18px rgba(15,41,107,.45)" : "none",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" onClick={() => setOpen(false)} aria-label="dodoburst home">
          <Logo size={32} textClassName="text-[21px]" />
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          <NavItem label="Home" to="/" />
          <NavItem label="Properties" to="/properties" />
          <button onClick={() => goToSection("locality")} className="text-sm font-semibold text-slate-500 transition hover:text-navy">
            Why Sector 110
          </button>
          <button onClick={() => goToSection("contact")} className="text-sm font-semibold text-slate-500 transition hover:text-navy">
            Contact
          </button>
        </nav>

        <a
          href={`tel:${SITE.phoneTel}`}
          className="hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-brand-dark md:inline-flex"
        >
          <Phone className="h-4 w-4" /> {SITE.phoneDisplay}
        </a>

        <button className="rounded-lg p-2 text-navy md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white px-5 pb-6 pt-2 md:hidden">
          <div className="flex flex-col">
            <Link to="/" onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-slate-100 py-3 text-base font-semibold text-navy">
              Home <ChevronRight className="h-4 w-4 text-slate-400" />
            </Link>
            <Link to="/properties" onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-slate-100 py-3 text-base font-semibold text-navy">
              Properties <ChevronRight className="h-4 w-4 text-slate-400" />
            </Link>
            <button onClick={() => goToSection("contact")} className="flex items-center justify-between border-b border-slate-100 py-3 text-left text-base font-semibold text-navy">
              Contact <ChevronRight className="h-4 w-4 text-slate-400" />
            </button>
            <a href={`tel:${SITE.phoneTel}`} className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white">
              <Phone className="h-4 w-4" /> {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
