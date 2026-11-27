import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

function WhiteStar() {
  return (
    <svg
      aria-hidden="true"
      className="h-8 w-8 shrink-0 sm:h-12 sm:w-12"
      fill="none"
      viewBox="0 0 48 48"
    >
      <path d="M24 2 29 19 46 24 29 29 24 46 19 29 2 24l17-5L24 2Z" fill="white" />
      <path d="M24 10v28M10 24h28" stroke="#111" strokeWidth="1.5" />
    </svg>
  );
}

export function TornPaperBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? ["0%", "0%"] : ["-5%", "5%"],
  );

  return (
    <section
      aria-label="Portfolio web developer"
      className="relative my-12 overflow-hidden bg-[#111111] py-14 text-white sm:my-16 sm:py-20"
      ref={sectionRef}
    >
      <svg
        aria-hidden="true"
        className="absolute bottom-full left-0 h-5 w-full"
        preserveAspectRatio="none"
        viewBox="0 0 1440 24"
      >
        <path
          d="M0 16 36 12 70 17 106 9 142 14 183 6 221 15 260 11 301 17 343 7 386 14 426 5 467 12 510 8 550 17 592 6 634 13 676 9 718 18 762 7 807 15 850 5 892 13 934 8 975 18 1018 7 1061 14 1104 4 1148 12 1192 8 1236 17 1279 5 1323 13 1365 8 1403 15 1440 10V24H0Z"
          fill="#F3F2EE"
        />
      </svg>
      <svg
        aria-hidden="true"
        className="absolute left-0 top-full h-5 w-full rotate-180"
        preserveAspectRatio="none"
        viewBox="0 0 1440 24"
      >
        <path
          d="M0 16 36 12 70 17 106 9 142 14 183 6 221 15 260 11 301 17 343 7 386 14 426 5 467 12 510 8 550 17 592 6 634 13 676 9 718 18 762 7 807 15 850 5 892 13 934 8 975 18 1018 7 1061 14 1104 4 1148 12 1192 8 1236 17 1279 5 1323 13 1365 8 1403 15 1440 10V24H0Z"
          fill="#F3F2EE"
        />
      </svg>

      <motion.div
        className="flex w-max items-center gap-6 sm:gap-10"
        style={{ x }}
      >
        <WhiteStar />
        <p className="font-display whitespace-nowrap text-[clamp(2rem,7.6vw,7.2rem)] tracking-[-0.055em]">
          PORTFOLIO // WEB DEVELOPER
        </p>
        <WhiteStar />
        <p
          aria-hidden="true"
          className="font-display whitespace-nowrap text-[clamp(2rem,7.6vw,7.2rem)] tracking-[-0.055em]"
        >
          PORTFOLIO // WEB DEVELOPER
        </p>
        <WhiteStar />
      </motion.div>
    </section>
  );
}
