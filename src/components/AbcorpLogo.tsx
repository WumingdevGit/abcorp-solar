interface AbcorpLogoProps {
  variant?: "full" | "icon";
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  dark?: boolean;
  className?: string;
}

export default function AbcorpLogo({
  variant = "full",
  size = "md",
  dark = false,
  className = "",
}: AbcorpLogoProps) {
  const iconSizes = { xs: 32, sm: 44, md: 56, lg: 72, xl: 96 };
  const textSizes = {
    xs: { name: "text-sm", sub: "text-[9px]" },
    sm: { name: "text-base", sub: "text-[10px]" },
    md: { name: "text-xl", sub: "text-xs" },
    lg: { name: "text-2xl", sub: "text-sm" },
    xl: { name: "text-4xl", sub: "text-lg" },
  };
  const s = iconSizes[size];
  const t = textSizes[size];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* SVG Icon — faithful to the reference image */}
      <svg
        width={s}
        height={s}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        {/* ── SUN DISC ── */}
        <circle cx="50" cy="30" r="13" fill="#F5C518" />

        {/* ── SUN RAYS (12 rays) ── */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 - 90) * (Math.PI / 180);
          const x1 = 50 + 16 * Math.cos(angle);
          const y1 = 30 + 16 * Math.sin(angle);
          const x2 = 50 + 22 * Math.cos(angle);
          const y2 = 30 + 22 * Math.sin(angle);
          return (
            <line
              key={i}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="#F5C518"
              strokeWidth={i % 2 === 0 ? "3" : "2"}
              strokeLinecap="round"
            />
          );
        })}

        {/* ── HOUSE / A SHAPE — navy blue body ── */}
        {/* Main triangle body */}
        <polygon
          points="50,20 10,78 90,78"
          fill="#0B1F3E"
        />
        {/* White inner triangle cutout */}
        <polygon
          points="50,36 20,78 80,78"
          fill="white"
        />
        {/* Crossbar */}
        <rect x="30" y="62" width="40" height="8" rx="1" fill="#0B1F3E" />
        {/* Window / grid on house */}
        <rect x="43" y="65" width="6" height="6" rx="0.5" fill="#0B1F3E" />
        <rect x="51" y="65" width="6" height="6" rx="0.5" fill="#0B1F3E" />

        {/* ── GREEN SWOOSH ── */}
        {/* Main swoosh curve */}
        <path
          d="M8 84 Q30 68 55 76 Q70 81 92 72"
          stroke="#1E7B34"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Swoosh tail / highlight */}
        <path
          d="M8 84 Q30 68 55 76 Q70 81 92 72"
          stroke="#3CC460"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>

      {/* Company Name Text */}
      {variant === "full" && (
        <div className="flex flex-col leading-none gap-0.5">
          <span
            className={`font-black tracking-tight leading-none ${t.name}`}
            style={{ color: dark ? "white" : "#0B1F3E", fontFamily: "Poppins, sans-serif" }}
          >
            ABCORP
          </span>
          <span
            className={`font-bold tracking-wide leading-none ${t.sub}`}
            style={{ color: "#1E7B34", fontFamily: "Poppins, sans-serif" }}
          >
            NIGERIA LTD
          </span>
        </div>
      )}
    </div>
  );
}
