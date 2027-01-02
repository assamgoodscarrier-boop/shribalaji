"use client";

export default function TransportScene() {
  return (
    <div className="transport-scene">
      <div className="transport-scene__grid" aria-hidden="true" />
      <div className="transport-scene__glow transport-scene__glow--orange" />
      <div className="transport-scene__glow transport-scene__glow--blue" />

      <div className="transport-scene__brand flex flex-col gap-4">
        <div className="inline-flex w-fit rounded-2xl bg-white p-4 shadow-lg">
          <img
            src="/brand/sbt-logo.png"
            alt="Shri Balaji Transport"
            className="h-16 w-auto object-contain sm:h-20"
          />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
          Shri Balaji Transport
        </h1>
        <p className="text-xs font-bold italic uppercase tracking-[0.12em] text-red-400">
          BALAJI CHOICE • RIGHT CHOICE
        </p>
        <p className="hidden max-w-md text-sm leading-6 text-white/70 sm:block">
          Transport ERP — bookings, manifests, billing &amp; tracking in one place.
        </p>
      </div>

      <svg className="transport-scene__route" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true">
        <path
          className="transport-scene__route-path"
          d="M 30 70 Q 120 20, 200 50 T 370 35"
        />
        <g transform="translate(24, 62)">
          <circle className="transport-scene__pin-pulse" cx="6" cy="10" r="14" />
          <path className="transport-scene__pin" d="M6 0C2.7 0 0 2.7 0 6c0 4.5 6 12 6 12s6-7.5 6-12c0-3.3-2.7-6-6-6zm0 8.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" transform="scale(0.85)" />
          <text x="0" y="32" fill="rgba(255,255,255,0.7)" fontSize="9" fontWeight="600">Origin</text>
        </g>
        <g transform="translate(352, 22)">
          <circle className="transport-scene__pin-pulse" cx="6" cy="10" r="14" style={{ animationDelay: "1s" }} />
          <path className="transport-scene__pin" d="M6 0C2.7 0 0 2.7 0 6c0 4.5 6 12 6 12s6-7.5 6-12c0-3.3-2.7-6-6-6zm0 8.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" transform="scale(0.85)" />
          <text x="-8" y="32" fill="rgba(255,255,255,0.7)" fontSize="9" fontWeight="600">Destination</text>
        </g>
      </svg>

      <p className="transport-scene__tagline">
        Moving India&apos;s goods
        <span>Safe • Reliable • On time</span>
      </p>
    </div>
  );
}
