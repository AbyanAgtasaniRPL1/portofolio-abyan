import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { ArrowDownRight, ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { projects } from "../data/portfolioData";

export function ProjectCarouselSection() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [leftLimit, setLeftLimit] = useState(0);
  const [currentX, setCurrentX] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => x.on("change", setCurrentX), [x]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const nextLimit = Math.min(
        0,
        viewport.clientWidth - track.scrollWidth,
      );
      setLeftLimit(nextLimit);
      const currentX = x.get();
      if (currentX < nextLimit) x.set(nextLimit);
      if (currentX > 0) x.set(0);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    return () => observer.disconnect();
  }, [x]);

  const move = (direction: -1 | 1) => {
    const distance = (viewportRef.current?.clientWidth ?? 0) * 0.78;
    const nextX = Math.max(leftLimit, Math.min(0, x.get() + direction * distance));
    animate(x, nextX, {
      type: "spring",
      stiffness: 280,
      damping: 32,
    });
  };

  const stopDrag = () => {
    const nextX = Math.max(leftLimit, Math.min(0, x.get()));
    animate(x, nextX, {
      type: "spring",
      stiffness: 300,
      damping: 30,
    });
  };

  return (
    <section
      aria-labelledby="selected-works"
      className="overflow-hidden pb-24 pt-16 sm:pb-32 sm:pt-24"
      id="selected-works"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF2A2A] sm:text-xs">
              04 / PROJECT INDEX
            </p>
            <h2
              className="mt-3 font-display text-4xl uppercase sm:text-6xl lg:text-7xl"
              id="selected-works"
            >
              Selected Works
            </h2>
          </div>
          <div className="hidden max-w-[240px] pb-1 text-right text-xs leading-5 text-[#4A4A4A] sm:block">
            Beberapa karya yang menggabungkan kebutuhan nyata dan solusi web.
          </div>
        </div>

        <div className="mt-7 flex items-center justify-between border-y border-black/20 py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#4A4A4A]">
            04 PROYEK / GESER UNTUK MELIHAT
          </p>
          <div className="flex gap-2">
            <button
              aria-label="Lihat proyek sebelumnya"
              className="grid h-10 w-10 place-items-center border border-black transition-colors hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              disabled={currentX >= -1}
              onClick={() => move(1)}
              type="button"
            >
              <ArrowLeft aria-hidden="true" size={17} />
            </button>
            <button
              aria-label="Lihat proyek berikutnya"
              className="grid h-10 w-10 place-items-center border border-black transition-colors hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              disabled={currentX <= leftLimit + 1}
              onClick={() => move(-1)}
              type="button"
            >
              <ArrowRight aria-hidden="true" size={17} />
            </button>
          </div>
        </div>
      </div>

      <div
        className="mt-8 cursor-grab overflow-hidden active:cursor-grabbing"
        ref={viewportRef}
      >
        <motion.div
          drag="x"
          dragConstraints={{ left: leftLimit, right: 0 }}
          dragElastic={0.06}
          dragMomentum={!reducedMotion}
          onDragEnd={stopDrag}
          style={{ x }}
          className="flex w-max gap-5 px-5 sm:gap-7 sm:px-8 lg:px-14"
          ref={trackRef}
        >
          {projects.map((project, index) => (
            <motion.article
              animate={{ rotate: index % 2 === 0 ? -0.65 : 0.65 }}
              className="w-[min(84vw,410px)] shrink-0 border border-black/70 bg-[#F3F2EE] p-3 shadow-[5px_6px_0_#111]"
              key={project.id}
              whileHover={reducedMotion ? undefined : { rotate: 0, y: -4 }}
              transition={{ type: "spring", stiffness: 240, damping: 20 }}
            >
              <div className="relative aspect-[3/2] overflow-hidden border border-black/15 bg-[#e7e4dc]">
                <img
                  alt={`Ilustrasi proyek ${project.title}`}
                  className="h-full w-full object-cover"
                  draggable={false}
                  src={project.image}
                />
                <span className="absolute left-3 top-3 border border-black bg-[#F3F2EE] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em]">
                  NO. 0{index + 1}
                </span>
              </div>

              <div className="px-1 pb-1 pt-5">
                <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#FF2A2A]">
                  {project.category}
                </p>
                <h3 className="mt-2 min-h-[3.5rem] text-lg font-bold leading-snug tracking-[-0.035em] sm:text-xl">
                  {project.title}
                </h3>
                <p className="mt-3 min-h-[4.5rem] text-xs leading-6 text-[#4A4A4A]">
                  {project.description}
                </p>

                <div
                  aria-label="Teknologi"
                  className="mt-4 flex min-h-12 flex-wrap content-start gap-1.5"
                >
                  {project.techStack.map((technology) => (
                    <span
                      className="border border-black/30 px-2 py-1 font-mono text-[9px]"
                      key={technology}
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-black/20 pt-4">
                  <a
                    className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.06em] underline decoration-[#FF2A2A] underline-offset-4 transition-colors hover:text-[#FF2A2A]"
                    href={project.githubUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    GitHub <ArrowDownRight aria-hidden="true" size={14} />
                  </a>
                  {project.liveUrl ? (
                    <a
                      className="inline-flex items-center gap-2 bg-[#111111] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#FF2A2A]"
                      href={project.liveUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      Live Website <ExternalLink aria-hidden="true" size={13} />
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
      <p className="mx-auto mt-8 max-w-[1440px] px-5 font-mono text-[9px] uppercase tracking-[0.1em] text-[#4A4A4A] sm:px-8 lg:px-14">
        Seret kartu atau gunakan tombol panah untuk menjelajah
      </p>
    </section>
  );
}
