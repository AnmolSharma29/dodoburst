import { Link } from "react-router-dom";

const baseCls =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition";

function Polymorphic({ to, href, onClick, className, children }) {
  if (to) {
    return (
      <Link to={to} onClick={onClick} className={className}>
        {children}
      </Link>
    );
  }
  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        onClick={onClick}
        className={className}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={className}>
      {children}
    </button>
  );
}

export function PrimaryButton({ children, className = "", ...rest }) {
  return (
    <Polymorphic
      {...rest}
      className={`${baseCls} bg-brand px-6 py-3 text-white shadow-sm shadow-blue-600/20 hover:bg-brand-dark hover:shadow-md ${className}`}
    >
      {children}
    </Polymorphic>
  );
}

export function GhostButton({ children, className = "", ...rest }) {
  return (
    <Polymorphic
      {...rest}
      className={`${baseCls} border border-slate-200 bg-white px-6 py-3 text-navy hover:border-slate-300 hover:bg-slate-50 ${className}`}
    >
      {children}
    </Polymorphic>
  );
}
