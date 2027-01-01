const LOGO_SRC = "/brand/sbt-logo.png";

export default function BrandLogo({
  variant = "lockup",
  height = 40,
  className = "",
  inverted = false,
}) {
  const nameClass = inverted ? "text-white" : "text-[#0B1F3A]";
  const tagClass = inverted ? "text-red-500" : "text-[#DC2626]";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {inverted ? (
        <span className="inline-flex shrink-0 items-center justify-center rounded-lg bg-white p-1.5 shadow-sm">
          <img
            src={LOGO_SRC}
            alt="Shri Balaji Transport"
            className="block h-10 w-auto object-contain"
            style={{ height: `${height}px` }}
          />
        </span>
      ) : (
        <img
          src={LOGO_SRC}
          alt="Shri Balaji Transport"
          className="block h-10 w-auto object-contain"
          style={{ height: `${height}px` }}
        />
      )}
      {variant === "lockup" && (
        <div className="min-w-0 leading-tight">
          <p className={`truncate text-sm font-bold tracking-tight ${nameClass}`}>Shri Balaji Transport</p>
          <p className={`mt-0.5 truncate text-[9px] font-semibold uppercase tracking-[0.14em] ${tagClass}`}>
            SAFE • RELIABLE • ON TIME
          </p>
        </div>
      )}
    </div>
  );
}

export { LOGO_SRC };
