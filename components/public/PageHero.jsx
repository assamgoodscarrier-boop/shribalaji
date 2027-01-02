import Reveal from "@/components/public/Reveal";

export default function PageHero({ eyebrow, title, description }) {
  return (
    <section className="relative overflow-hidden bg-[#0B1F3A] px-5 py-14 text-white sm:px-8 sm:py-20">
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[#DC2626]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 left-1/4 h-64 w-64 rounded-full bg-white/5 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl">
        <Reveal direction="left">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-red-400">
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={80} direction="left">
          <h1 className="mt-3 max-w-4xl text-3xl font-black tracking-tight sm:text-5xl">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
