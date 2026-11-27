import { motion, useReducedMotion } from "framer-motion";

function GeometricO() {
  return (
    <svg
      aria-label="O geometris"
      className="inline-block h-[0.69em] w-[0.69em] shrink-0 align-[0.01em]"
      fill="none"
      role="img"
      viewBox="0 0 100 100"
    >
      <path d="M50 4 96 50 50 96 4 50 50 4Z" fill="#111" />
      <path d="m50 20 30 30-30 30-30-30 30-30Z" fill="#F3F2EE" />
      <path d="m50 34 16 16-16 16-16-16 16-16Z" fill="#111" />
      <path d="M50 4v16m46 30H80M50 96V80M4 50h16" stroke="#FF2A2A" strokeWidth="4" />
    </svg>
  );
}

function GeometricStar({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 48 48"
    >
      <path
        d="M24 2 28.5 18.5 46 24l-17.5 4.5L24 46l-4.5-17.5L2 24l17.5-5.5L24 2Z"
        fill="currentColor"
      />
      <path d="M24 11v26M11 24h26" stroke="#F3F2EE" strokeWidth="1.5" />
    </svg>
  );
}

export function HeroZineHeader() {
  const reducedMotion = useReducedMotion();
  const reveal = reducedMotion
    ? { initial: false as const }
    : { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 } };

  return (
    <header className="mx-auto max-w-[1440px] px-5 pb-14 pt-7 sm:px-8 sm:pb-20 lg:px-14 lg:pt-10">
      <motion.div
        {...reveal}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-between border-b border-black/20 pb-3 font-mono text-[10px] font-medium tracking-[0.12em] sm:text-xs"
      >
        <span>WEB DEVELOPER / FULL-STACK</span>
        <span>2026</span>
      </motion.div>

      <div className="relative pt-14 sm:pt-20 lg:pt-24">
        <motion.h1
          {...reveal}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex w-full items-center justify-center whitespace-nowrap font-display text-[clamp(2.45rem,15.2vw,13.8rem)] leading-[0.82] tracking-[-0.075em] sm:justify-between"
          id="top"
          aria-label="PORTFOLIO"
        >
          <span aria-hidden="true">P</span>
          <GeometricO />
          <span aria-hidden="true">RTFOLIO</span>
        </motion.h1>

        <div className="mt-7 flex items-end justify-between sm:mt-10">
          <motion.div
            {...reveal}
            transition={{
              duration: 0.7,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-sm"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4A4A4A] sm:text-xs">
              PORTOFOLIO DIGITAL / 2026
            </p>
            <p className="mt-3 text-sm leading-6 text-[#4A4A4A] sm:text-base">
              Pengembangan web, sistem informasi, dan pengalaman digital.
            </p>
          </motion.div>

          <motion.div
            {...reveal}
            transition={{
              duration: 0.7,
              delay: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mr-2 flex h-24 w-32 items-end justify-end sm:mr-10 sm:h-32 sm:w-44"
          >
            <svg
              aria-hidden="true"
              className="absolute left-0 top-0 h-20 w-24 -rotate-6 sm:h-28 sm:w-32"
              fill="none"
              viewBox="0 0 128 112"
            >
              <path
                d="M10 100C16 50 47 20 100 23"
                stroke="#111"
                strokeDasharray="3 4"
                strokeWidth="1.5"
              />
              <path d="m89 14 14 9-12 11" stroke="#111" strokeWidth="2" />
            </svg>
            <span className="font-signature rotate-[-8deg] text-4xl font-semibold sm:text-5xl">
              Abyan
            </span>
          </motion.div>
        </div>

        <GeometricStar className="absolute -left-1 top-[30%] hidden h-8 w-8 text-[#FF2A2A] sm:block" />
        <GeometricStar className="absolute right-[8%] top-[14%] h-6 w-6 text-[#111111]" />
        <GeometricStar className="absolute bottom-1 left-[44%] h-5 w-5 text-[#FF2A2A]" />
      </div>

      <a
        className="mt-10 inline-flex items-center gap-2 border-b border-black pb-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors hover:border-[#FF2A2A] hover:text-[#FF2A2A] sm:text-xs"
        href="#selected-works"
      >
        Lihat karya <span aria-hidden="true">↓</span>
      </a>
    </header>
  );
}
