import { useId } from "react";

// A glossy 3D-looking coffee bean drawn with SVG gradients (no image file needed).
export default function BeanArt({ className = "", crease = true }: { className?: string; crease?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 220 300" className={className} role="img" aria-label="A roasted coffee bean" focusable="false">
      <defs>
        <radialGradient id={`${id}b`} cx="34%" cy="26%" r="85%">
          <stop offset="0" stopColor="#9a5a33" />
          <stop offset="0.28" stopColor="#6b3a1e" />
          <stop offset="0.7" stopColor="#35190c" />
          <stop offset="1" stopColor="#170a04" />
        </radialGradient>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d0502" />
          <stop offset="1" stopColor="#2b1409" />
        </linearGradient>
        <radialGradient id={`${id}h`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffd9b0" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffd9b0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}r`} cx="72%" cy="80%" r="45%">
          <stop offset="0" stopColor="#c2410c" stopOpacity="0.45" />
          <stop offset="1" stopColor="#c2410c" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* body */}
      <path
        d="M110 8C170 8 208 70 208 150s-40 142-98 142S12 230 12 150 50 8 110 8Z"
        fill={`url(#${id}b)`}
      />
      {/* warm bounce light from the table */}
      <path d="M110 8C170 8 208 70 208 150s-40 142-98 142S12 230 12 150 50 8 110 8Z" fill={`url(#${id}r)`} />
      {crease && (
        <>
          {/* centre crease: dark groove with a lit lower lip */}
          <path
            d="M104 18c-34 40-26 78 6 112s30 80-2 150"
            fill="none"
            stroke={`url(#${id}c)`}
            strokeWidth="15"
            strokeLinecap="round"
          />
          <path
            d="M114 22c-30 40-22 76 8 110s28 78 0 146"
            fill="none"
            stroke="#a8683f"
            strokeOpacity="0.35"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </>
      )}
      {/* specular highlights */}
      <ellipse cx="62" cy="76" rx="26" ry="44" fill={`url(#${id}h)`} transform="rotate(14 62 76)" />
      <ellipse cx="164" cy="216" rx="10" ry="22" fill="#ffd9b0" fillOpacity="0.14" transform="rotate(-20 164 216)" />
    </svg>
  );
}
