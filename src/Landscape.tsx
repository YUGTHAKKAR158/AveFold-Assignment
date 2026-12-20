import { memo } from "react";

function Forest({ near = false }: { near?: boolean }) {
  return (
    <g fill={near ? "var(--tree)" : "var(--hill)"}>
      <path
        d={
          near
            ? "M0 132Q300 233 620 127V240H0Z"
            : "M0 106Q285 219 620 108V240H0Z"
        }
      />
      {Array.from({ length: 110 }, (_, i) => {
        const x = i * 6;
        const y =
          (near ? 190 : 168) -
          55 * ((x - 310) / 310) ** 2 +
          2 * Math.sin(i / 6);
        const h =
          (near ? 1 : 0.55) * (16 + ((i * 37) % 23) + 14 * Math.cos(i * 7));
        return (
          <use
            key={i}
            href="#pine"
            transform={`translate(${x} ${y}) scale(${h / 48})`}
          />
        );
      })}
    </g>
  );
}

export default memo(function Landscape() {
  return (
    <svg
      aria-hidden="true"
      className="scene"
      viewBox="0 0 620 210"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="var(--sky)" />
          <stop offset=".72" stopColor="var(--haze)" />
        </linearGradient>
        <linearGradient id="mist" x2="0" y2="1">
          <stop stopColor="var(--haze)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--haze)" stopOpacity=".85" />
        </linearGradient>
        <radialGradient id="glow">
          <stop stopColor="#ffcc79" stopOpacity=".85" />
          <stop offset="1" stopColor="#ffda88" stopOpacity="0" />
        </radialGradient>
        <path
          id="pine"
          d="M0 -48L-6 -29L-3 -30L-10 -17L-6 -19L-14 -5L-9 -7L-17 4H-2V12H2V4H17L9 -7L14 -5L6 -19L10 -17L3 -30L6 -29Z"
        />
      </defs>
      <rect width="620" height="210" fill="url(#sky)" />
      <g className="day">
        <circle cx="420" cy="65" r="112" fill="url(#glow)" />
        <circle
          cx="420"
          cy="65"
          r="25"
          fill="#fff7ce"
          stroke="#f3be70"
          strokeWidth="2"
        />
        <path
          className="cloud"
          fill="#fffdf3"
          opacity=".7"
          d="M15 52q20 -7 30 -6q26 -23 54 -3q24 -4 62 9ZM235 30q24 -6 32 -6q13 -13 37 -3l48 9ZM309 80q41 -18 67 -6l55 6Z"
        />
        <g
          className="birds"
          stroke="#205d55"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        >
          <path d="M186 53q8 0 12 6q4 -7 13 -7M223 40q6 0 9 4q3 -5 9 -5M236 67q5 0 8 4q3 -5 8 -5" />
        </g>
      </g>
      <g className="night" fill="#e3f5ed">
        {Array.from({ length: 52 }, (_, i) => (
          <circle
            key={i}
            className="star"
            style={{
              animationDelay: -i * 0.41 + "s",
              animationDuration: 3 + (i % 4) + "s",
            }}
            cx={(i * 137) % 620}
            cy={(i * 83 + i * i * 13) % 107}
            r={i % 3 === 0 ? 1.65 : 1}
          />
        ))}
        <path className="meteor" d="M280 12l-65 26 4 1Z" />
        <circle cx="420" cy="65" r="78" fill="url(#glow)" opacity=".24" />
        <path
          fill="#f7e8c6"
          d="M424 39a26 26 0 1 0 21 37a24 24 0 0 1 -21 -37"
        />
      </g>
      <path
        fill="var(--far)"
        d="M0 77L70 90 140 54 168 76 183 73 234 105 311 61 329 76 343 74 400 109 465 82 501 53 584 109 620 100V210H0Z"
      />
      <path fill="url(#mist)" d="M0 54H620V137H0Z" />
      <path
        fill="var(--ridge)"
        d="M0 54L42 80 88 72 139 110 169 104 211 127 265 112 300 122 357 95 387 110 437 98 470 112 545 72 620 93V210H0Z"
      />
      <path fill="url(#mist)" d="M0 97H620V169H0Z" />
      <path
        fill="var(--hill)"
        d="M0 104Q64 91 156 143T321 155T471 131L620 77V210H0Z"
      />
      <Forest />
      <Forest near />
    </svg>
  );
});
