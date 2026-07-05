/**
 * The sunrise-over-the-range backdrop from the layout sketch: a warm sky,
 * a low sun, three ridgelines catching the light, and the red ribbon that
 * sweeps in from the top right and exits the bottom of the section.
 * Purely decorative — sits behind the hero copy.
 */
export function HeroScene() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* sky */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#1c0f3f_0%,#4a1d63_30%,#a43a68_52%,#e0562e_72%,#ff9d2e_100%)]" />

      {/* sun glow */}
      <div className="absolute left-[18%] top-[38%] size-[26rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,112,0.9),rgba(255,157,46,0.35)_45%,transparent_70%)] blur-sm" />

      {/* ridgelines */}
      <svg
        viewBox="0 0 1440 560"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 h-[62%] w-full"
      >
        <defs>
          <linearGradient id="ridge-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7a2b58" />
            <stop offset="1" stopColor="#4a1d63" />
          </linearGradient>
          <linearGradient id="ridge-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#55204f" />
            <stop offset="1" stopColor="#331445" />
          </linearGradient>
          <linearGradient id="ridge-near" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2c1240" />
            <stop offset="1" stopColor="#1c0f3f" />
          </linearGradient>
        </defs>

        <path
          d="M0 340 L180 200 L340 300 L520 120 L700 280 L900 90 L1080 250 L1260 150 L1440 260 V560 H0 Z"
          fill="url(#ridge-far)"
        />
        {/* sunlit rims on the far ridge */}
        <path
          d="M520 120 L640 240 M900 90 L1010 220 M1260 150 L1350 240"
          stroke="#ffb45e"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.85"
          fill="none"
        />
        <path
          d="M0 430 L220 300 L420 400 L640 260 L860 400 L1100 280 L1300 380 L1440 330 V560 H0 Z"
          fill="url(#ridge-mid)"
        />
        <path
          d="M640 260 L760 350 M1100 280 L1210 350"
          stroke="#ff8c4a"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.6"
          fill="none"
        />
        <path
          d="M0 520 L260 430 L520 500 L820 420 L1120 510 L1440 440 V560 H0 Z"
          fill="url(#ridge-near)"
        />
      </svg>

      {/* the red ribbon — sweeps in top-right, dives toward the next section */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 hidden h-full w-full sm:block"
      >
        <path
          d="M1500 -40 C 1280 180, 1420 360, 1150 480 S 820 760, 1010 940"
          stroke="var(--color-flame)"
          strokeWidth="16"
          fill="none"
          strokeLinecap="round"
          opacity="0.95"
        />
      </svg>
    </div>
  );
}
