import { useState } from "react";
import { Building2 } from "lucide-react";

/**
 * Renders a web image inside a fixed aspect-ratio box.
 * If the image fails to load, it falls back to a branded gradient
 * so the layout never breaks.
 *
 * @param {string} ratio  Tailwind aspect class, e.g. "aspect-[4/3]"
 * @param {string} rounded Tailwind radius class, e.g. "rounded-2xl"
 */
export default function Media({
  src,
  alt,
  ratio = "aspect-[4/3]",
  rounded = "rounded-2xl",
  children,
}) {
  const [err, setErr] = useState(false);

  return (
    <div className={`relative overflow-hidden ${ratio} ${rounded}`}>
      {err ? (
        <div className="absolute inset-0 flex items-center justify-center bg-navy-grad">
          <Building2 className="h-12 w-12 text-white/60" />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setErr(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      )}
      {children}
    </div>
  );
}
