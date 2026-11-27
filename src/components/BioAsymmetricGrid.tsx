import { motion, useReducedMotion } from "framer-motion";
import { experience, profile, skills } from "../data/portfolioData";

const anchorPositions = [
  "left-[-5px] top-[-5px]",
  "left-1/2 top-[-5px] -translate-x-1/2",
  "right-[-5px] top-[-5px]",
  "right-[-5px] top-1/2 -translate-y-1/2",
  "bottom-[-5px] right-[-5px]",
  "bottom-[-5px] left-1/2 -translate-x-1/2",
  "bottom-[-5px] left-[-5px]",
  "left-[-5px] top-1/2 -translate-y-1/2",
];

export function BioAsymmetricGrid() {
  const reducedMotion = useReducedMotion();
  const reveal = reducedMotion
    ? { initial: false as const }
    : { initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 } };

  return (
    <section
      aria-label="Profil, pendidikan, keahlian, dan pengalaman"
      className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 pb-20 sm:px-8 lg:grid-cols-[0.82fr_1.08fr_1.22fr] lg:gap-14 lg:px-14 lg:pb-28"
    >
      <motion.div
        {...reveal}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto w-full max-w-[390px] lg:mt-3"
      >
        <div className="absolute -inset-2 border border-[#FF2A2A]" aria-hidden="true" />
        {anchorPositions.map((position, index) => (
          <span
            aria-hidden="true"
            className={`absolute z-10 h-2.5 w-2.5 bg-[#FF2A2A] ${position}`}
            key={position}
          >
            <span className="sr-only">Titik seleksi {index + 1}</span>
          </span>
        ))}
        <img
          alt="Foto Muhammad Abyan Agtasani"
          className="relative aspect-[4/5] w-full object-cover object-center grayscale"
          onError={(event) => {
            event.currentTarget.hidden = true;
            event.currentTarget.nextElementSibling?.classList.remove("hidden");
          }}
          src="/foto-abyan.jpg"
        />
        <div className="hidden aspect-[4/5] w-full flex-col items-center justify-center border border-black/20 bg-[#e7e4dc] p-8 text-center">
          <span className="font-display text-6xl">MA</span>
          <span className="mt-4 font-mono text-[10px] uppercase tracking-widest">
            Foto profil
          </span>
        </div>
        <div className="relative mt-5 flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-xl uppercase leading-tight">
              Muhammad Abyan
              <br />
              Agtasani
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#4A4A4A]">
              Web Developer
            </p>
          </div>
          <span className="mt-1 border border-black px-2 py-1 font-mono text-[9px]">
            ID / 2026
          </span>
        </div>
      </motion.div>

      <motion.div
        {...reveal}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.7,
          delay: 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="flex flex-col gap-12"
      >
        <section>
          <SectionLabel number="01">HELLO</SectionLabel>
          <h2 className="mt-5 max-w-lg text-2xl font-semibold leading-snug tracking-[-0.04em] sm:text-3xl">
            Web developer dengan fokus pada aplikasi yang berguna dan mudah
            digunakan.
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-[#4A4A4A]">
            {profile.introduction}
          </p>
        </section>

        <section>
          <SectionLabel number="02">EDUCATION</SectionLabel>
          <div className="mt-5 divide-y divide-black/15 border-y border-black/15">
            {profile.education.map((item, index) => (
              <div className="py-4" key={item.institution}>
                <p className="font-mono text-[10px] text-[#4A4A4A]">
                  0{index + 1} / PENDIDIKAN
                </p>
                <h3 className="mt-2 text-sm font-bold">{item.degree}</h3>
                <p className="mt-1 text-sm text-[#4A4A4A]">
                  {item.institution}
                </p>
              </div>
            ))}
          </div>
        </section>
      </motion.div>

      <motion.div
        {...reveal}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.7,
          delay: 0.18,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="flex flex-col gap-12"
      >
        <section>
          <SectionLabel number="03">SKILLS</SectionLabel>
          <div className="mt-5 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <div
                className="min-w-[94px] border border-black/70 bg-transparent p-2.5"
                key={skill.name}
                title={skill.group}
              >
                <span className="block font-mono text-[9px] text-[#4A4A4A]">
                  {skill.group}
                </span>
                <span className="mt-2 block text-xs font-semibold">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionLabel number="04">EXPERIENCE</SectionLabel>
          <div className="mt-5 space-y-5">
            {experience.map((item) => (
              <article
                className="border-l-2 border-[#FF2A2A] pl-4"
                key={`${item.role}-${item.organization}`}
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#4A4A4A]">
                  {item.kind === "work" ? "PENGALAMAN" : "SERTIFIKASI"}
                </p>
                <h3 className="mt-1 text-sm font-bold">{item.role}</h3>
                <p className="text-xs font-medium text-[#4A4A4A]">
                  {item.organization}
                </p>
                <p className="mt-2 text-xs leading-5 text-[#4A4A4A]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </motion.div>
    </section>
  );
}

function SectionLabel({
  children,
  number,
}: {
  children: string;
  number: string;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-black/30 pb-3">
      <span className="font-mono text-[10px] text-[#FF2A2A]">{number}</span>
      <h2 className="font-display text-sm tracking-[-0.02em]">{children}</h2>
      <span className="ml-auto h-1.5 w-1.5 bg-[#111111]" />
    </div>
  );
}
