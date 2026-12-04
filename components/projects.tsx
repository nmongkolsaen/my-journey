"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { sectionHeadings, timelineYears, workAndProjectsData, type WorkProjectItem } from "@/lib/data";
import { useLanguage } from "@/context/language-context";
import { useSectionInView } from "@/lib/hook";

const labels = {
  th: {
    work: "ประสบการณ์ทำงาน",
    project: "โปรเจกต์",
    readMore: "อ่านเพิ่มเติม",
    role: "บทบาท",
    stack: "เทคโนโลยีและหัวข้อ",
    problem: "โจทย์",
    solution: "แนวทาง",
    highlights: "จุดเด่นของโครงการ",
    github: "ดูบน GitHub",
    demo: "เปิดเว็บไซต์",
    close: "ปิดรายละเอียด",
    addPreview: "เพิ่มภาพหรือกราฟตัวอย่าง",
    noTags: "เพิ่มทักษะหรือเทคโนโลยี",
  },
  en: {
    work: "Work Experience",
    project: "Project",
    readMore: "Read More",
    role: "Role",
    stack: "Technology & Topics",
    problem: "Challenge",
    solution: "Approach",
    highlights: "Key Highlights",
    github: "View on GitHub",
    demo: "Open live site",
    close: "Close details",
    addPreview: "Add a preview image or chart",
    noTags: "Add skills or technologies",
  },
} as const;

function hasKnownPeriod(period: string) {
  return !period.toLowerCase().includes("add") && !period.includes("เพิ่ม");
}

function TypewriterHeading({ text, reduceMotion }: { text: string; reduceMotion: boolean | null }) {
  const [typedText, setTypedText] = useState("");
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!isInView) return;

    let cancelled = false;
    let typingTimer: ReturnType<typeof setInterval> | undefined;

    setTypedText("");

    if (reduceMotion) {
      setTypedText(text);
      return;
    }

    const startTimer = setTimeout(() => {
      if (cancelled) return;

      let nextIndex = 0;
      typingTimer = setInterval(() => {
        nextIndex += 1;
        setTypedText(text.slice(0, nextIndex));

        if (nextIndex >= text.length && typingTimer) {
          clearInterval(typingTimer);
        }
      }, 80);
    }, 120);

    return () => {
      cancelled = true;
      clearTimeout(startTimer);
      if (typingTimer) clearInterval(typingTimer);
    };
  }, [text, isInView, reduceMotion]);

  return (
    <motion.h2
      whileInView={{ opacity: 1 }}
      initial={{ opacity: 1 }}
      onViewportEnter={() => setIsInView(true)}
      viewport={{ once: true, amount: 0.25 }}
      aria-label={text}
      aria-live="polite"
      className="absolute left-1/2 top-7 z-10 min-h-[1.2em] -translate-x-1/2 whitespace-nowrap px-4 text-center font-serif text-4xl leading-tight text-[#000000] sm:top-9 sm:text-5xl md:text-6xl"
    >
      <span style={{ color: "#000000" }}>{typedText}</span>
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
        className="ml-1 inline-block h-[1em] align-baseline font-sans font-normal leading-none text-[#1a4275]"
      >
        |
      </motion.span>
    </motion.h2>
  );
}

function ProjectCard({
  item,
  index,
  language,
  progress,
  reduceMotion,
  onReadMore,
}: {
  item: WorkProjectItem;
  index: number;
  language: "th" | "en";
  progress: MotionValue<number>;
  reduceMotion: boolean | null;
  onReadMore: (item: WorkProjectItem, trigger: HTMLButtonElement) => void;
}) {
  const imageOffset = useTransform(progress, [0, 1], reduceMotion ? [0, 0] : [18, -18]);
  const text = labels[language];
  const period = item.period[language];
  const isTigerTeamCard = item.id === "tiger-team-freelance-analysis";

  return (
    <motion.article
      className={`work-project-card group flex h-[min(56vh,580px)] w-[320px] shrink-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-[0_16px_44px_rgba(15,23,42,0.10)] dark:border-slate-700 dark:bg-slate-800 sm:w-[360px] sm:p-5 md:w-[400px] ${isTigerTeamCard ? "" : ""}`}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ type: "spring", stiffness: 280, damping: 26 }}
      aria-label={hasKnownPeriod(period) ? `${item.title[language]} · ${period}` : item.title[language]}
      data-card-index={index}
    >
      <div className="relative h-[40%] min-h-0 overflow-hidden rounded-lg border border-slate-100 bg-slate-50 dark:border-slate-700 dark:bg-slate-900">
        {item.imageUrl ? (
          <motion.div style={{ x: imageOffset }} className="absolute inset-0">
            <Image
              src={item.imageUrl}
              alt={item.title[language]}
              fill
              sizes="(max-width: 640px) 320px, (max-width: 768px) 360px, 400px"
              className="w-full object-contain p-1 sm:p-2"
              priority={index < 2}
            />
          </motion.div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-slate-400 dark:text-slate-500">
            <span className="grid h-12 w-12 place-items-center rounded-full border border-dashed border-current text-2xl" aria-hidden="true">+</span>
            <span className="text-xs sm:text-sm">{text.addPreview}</span>
          </div>
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span className="rounded-full border border-white/70 bg-white/85 px-3 py-1 text-[11px] font-semibold text-slate-700 shadow-sm backdrop-blur-md dark:border-slate-600 dark:bg-slate-900/85 dark:text-slate-200">
            {item.category === "work" ? text.work : text.project}
          </span>
          {hasKnownPeriod(period) && (
            <span className="rounded-full border border-white/70 bg-white/85 px-3 py-1 text-[11px] font-semibold text-slate-600 shadow-sm backdrop-blur-md dark:border-slate-600 dark:bg-slate-900/85 dark:text-slate-300">
              {period}
            </span>
          )}
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col pt-4 sm:pt-5">
        <div className="mb-2 flex min-h-6 flex-wrap gap-2">
          {item.tags[language].length > 0 ? item.tags[language].map((tag) => (
            <span key={tag} className="max-w-full break-words rounded-full bg-slate-100 px-2.5 py-1 text-[10px] leading-4 text-slate-600 dark:bg-slate-700 dark:text-slate-300 sm:text-[11px]">
              {tag}
            </span>
          )) : (
            <span className="text-xs text-slate-400">{text.noTags}</span>
          )}
        </div>
        <h3 className="break-words font-serif text-xl leading-tight text-slate-900 dark:text-slate-50 sm:text-2xl">
          {item.title[language]}
        </h3>
        <p className="work-project-description mt-2 max-w-full break-words line-clamp-3 text-xs leading-5 text-slate-600 dark:text-slate-300 sm:text-sm sm:leading-6">
          {item.description[language]}
        </p>
        <button
          type="button"
          onClick={(event) => onReadMore(item, event.currentTarget)}
          className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 pt-3 text-sm font-semibold text-[#1A3D6E] transition-colors hover:text-sky-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 dark:text-sky-400 dark:hover:text-sky-300"
        >
          {text.readMore}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-4 w-4"
            whileHover={reduceMotion ? undefined : { x: 4 }}
          >
            <path d="M4 12h15m-6-6 6 6-6 6" />
          </motion.svg>
        </button>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerButtonRef = useRef<HTMLButtonElement | null>(null);
  const savedScrollY = useRef(0);
  const drag = useRef({ active: false, pointerId: -1, startX: 0, startY: 0 });
  const { ref: sectionInViewRef } = useSectionInView("Projects", 0.25);
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [scrollDistance, setScrollDistance] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState<WorkProjectItem | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const trackX = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      setScrollDistance(Math.max(0, track.scrollWidth - viewport.clientWidth));
    };
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(viewport);
    resizeObserver.observe(track);
    measure();

    const handleHorizontalWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      window.scrollBy({ top: event.deltaX, behavior: "instant" });
    };
    viewport.addEventListener("wheel", handleHorizontalWheel, { passive: false });
    window.addEventListener("resize", measure);

    return () => {
      resizeObserver.disconnect();
      viewport.removeEventListener("wheel", handleHorizontalWheel);
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    return scrollYProgress.on("change", (progress) => {
      const track = trackRef.current;
      if (!track) {
        const next = Math.round(progress * (workAndProjectsData.length - 1));
        setActiveIndex(Math.max(0, Math.min(workAndProjectsData.length - 1, next)));
        return;
      }

      const cards = Array.from(track.querySelectorAll<HTMLElement>(".work-project-card"));
      if (!cards.length) return;

      const firstOffset = cards[0].offsetLeft;
      const currentX = progress * scrollDistance;
      let nearestIndex = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;

      cards.forEach((card, index) => {
        const cardOffset = Math.max(0, card.offsetLeft - firstOffset);
        const distance = Math.abs(cardOffset - currentX);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });

      setActiveIndex(nearestIndex);
    });
  }, [scrollYProgress]);

  useEffect(() => {
    if (!selectedItem) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedItem(null);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      triggerButtonRef.current?.focus({ preventScroll: true });
      window.scrollTo({ top: savedScrollY.current, behavior: "instant" });
    };
  }, [selectedItem]);

  const scrollToItem = (index: number) => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section) return;

    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    const cards = track ? Array.from(track.querySelectorAll<HTMLElement>(".work-project-card")) : [];
    const firstOffset = cards[0]?.offsetLeft ?? 0;
    const targetOffset = cards[index] ? Math.max(0, cards[index].offsetLeft - firstOffset) : 0;
    const progress = scrollDistance > 0 ? Math.min(1, targetOffset / scrollDistance) : 0;

    window.scrollTo({
      top: sectionTop + progress * scrollDistance,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  const openDetails = (item: WorkProjectItem, trigger: HTMLButtonElement) => {
    savedScrollY.current = window.scrollY;
    triggerButtonRef.current = trigger;
    setSelectedItem(item);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || (event.target as HTMLElement).closest("button, a")) return;
    drag.current = { active: true, pointerId: event.pointerId, startX: event.clientX, startY: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active || drag.current.pointerId !== event.pointerId) return;
    window.scrollTo({ top: drag.current.startY - (event.clientX - drag.current.startX), behavior: "instant" });
  };

  const stopDragging = (event: React.PointerEvent<HTMLDivElement>) => {
    drag.current.active = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const text = labels[language];
  const activeItem = workAndProjectsData[activeIndex];
  const timelineYearCounts = timelineYears.map((year) => ({
    year,
    count: workAndProjectsData.filter((item) => item.timelineYear === year).length,
  }));
  const undatedItemCount = workAndProjectsData.filter((item) => item.timelineYear === null).length;

  return (
    <section
      ref={(element) => {
        sectionRef.current = element;
        sectionInViewRef(element);
      }}
      id="projects"
      aria-label={sectionHeadings.projects[language]}
      className="relative overflow-hidden bg-[#d8ebf1] dark:bg-gray-800"
      style={{ height: `calc(100vh + ${scrollDistance}px)` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-[#d8ebf1] transition-colors duration-300 dark:bg-gray-800">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-28 bg-gradient-to-b from-[#1A3D6E]/20 via-transparent to-transparent blur-2xl dark:from-gray-900/70" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-24 bg-gradient-to-b from-transparent to-slate-100/75 blur-xl dark:to-gray-900/75" />
        <TypewriterHeading
          text={sectionHeadings.projects[language]}
          reduceMotion={reduceMotion}
        />

        <div
          ref={viewportRef}
          className="work-projects-window absolute inset-x-0 top-[14%] bottom-[27%] flex items-center overflow-clip touch-pan-y"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDragging}
          onPointerCancel={stopDragging}
          style={{ cursor: drag.current.active ? "grabbing" : "grab" }}
        >
          <motion.div ref={trackRef} style={{ x: trackX }} className="flex w-max items-center gap-4 px-[8vw] sm:gap-7">
            {workAndProjectsData.map((item, index) => (
              <ProjectCard
                key={item.id}
                item={item}
                index={index}
                language={language}
                progress={scrollYProgress}
                reduceMotion={reduceMotion}
                onReadMore={openDetails}
              />
            ))}
          </motion.div>
        </div>

        <nav
          aria-label={language === "th" ? "ไทม์ไลน์งานและโปรเจกต์" : "Work and project timeline"}
          className="absolute bottom-24 left-1/2 z-20 w-[min(760px,calc(100vw-2rem))] -translate-x-1/2 px-2 sm:bottom-20 sm:px-4"
        >
          <div className="mb-3 h-7 overflow-hidden text-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={activeItem.id}
                initial={{ y: reduceMotion ? 0 : 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: reduceMotion ? 0 : -8, opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
                className="truncate text-sm font-bold text-slate-900 dark:text-white sm:text-base"
                aria-live="polite"
              >
                {activeItem.title[language]}
                {hasKnownPeriod(activeItem.period[language]) && ` · ${activeItem.period[language]}`}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="flex h-4 items-center gap-1.5 rounded-full bg-slate-100 p-1 dark:bg-slate-800 sm:h-5 sm:gap-2">
            {workAndProjectsData.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={hasKnownPeriod(item.period[language]) ? `${item.title[language]} · ${item.period[language]}` : item.title[language]}
                aria-current={activeIndex === index ? "step" : undefined}
                onClick={() => scrollToItem(index)}
                className="group relative flex h-full min-w-0 flex-1 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-sky-800 focus-visible:ring-offset-2 focus-visible:ring-offset-[#86aac0] dark:focus-visible:ring-offset-gray-800"
              >
                <motion.span
                  className={`block w-full rounded-full ${activeIndex === index ? "bg-[#1A3D6E] dark:bg-[#38BDF8]" : "bg-[#CBD5E1] dark:bg-[#475569]"}`}
                  animate={{ height: activeIndex === index ? "100%" : "45%" }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                />
                <span className="sr-only">{item.title[language]}</span>
              </button>
            ))}
          </div>
          <div className="mt-2 flex text-[10px] text-slate-700 dark:text-gray-300 sm:text-xs">
            {timelineYearCounts.map(({ year, count }) => count > 0 && (
              <span key={year} className="truncate text-center" style={{ flex: `${count} 1 0%` }}>
                {year}
              </span>
            ))}
            {undatedItemCount > 0 && <span aria-hidden="true" style={{ flex: `${undatedItemCount} 1 0%` }} />}
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-950/55 p-3 backdrop-blur-md sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedItem(null);
            }}
          >
            <motion.article
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="work-project-dialog-title"
              className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:p-8"
              initial={{ y: reduceMotion ? 0 : 22, scale: reduceMotion ? 1 : 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: reduceMotion ? 0 : 14, scale: reduceMotion ? 1 : 0.99 }}
              transition={{ type: "spring", stiffness: 260, damping: 25 }}
            >
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label={text.close}
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
              <div className="pr-12">
                <p className="text-sm font-semibold text-[#1A3D6E] dark:text-sky-400">
                  {selectedItem.category === "work" ? text.work : text.project}
                  {hasKnownPeriod(selectedItem.period[language]) && ` · ${selectedItem.period[language]}`}
                </p>
                <h2 id="work-project-dialog-title" className="mt-1 font-serif text-3xl text-slate-900 dark:text-slate-50 sm:text-4xl">
                  {selectedItem.title[language]}
                </h2>
              </div>
              <div className="relative mt-6 aspect-[16/8] overflow-hidden rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                {selectedItem.imageUrl ? (
                  <Image src={selectedItem.imageUrl} alt={selectedItem.title[language]} fill sizes="(max-width: 768px) 100vw, 768px" className="object-contain p-2" />
                ) : (
                  <div className="grid h-full place-items-center text-sm text-slate-400">{text.addPreview}</div>
                )}
              </div>
              <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">{selectedItem.description[language]}</p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <section>
                  <h3 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">{text.role}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-800 dark:text-slate-100">{selectedItem.role[language]}</p>
                </section>
                <section>
                  <h3 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">{text.stack}</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedItem.tags[language].length ? selectedItem.tags[language].map((tag) => (
                      <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">{tag}</span>
                    )) : <span className="text-sm text-slate-400">{text.noTags}</span>}
                  </div>
                </section>
              </div>
              <div className="mt-6 grid gap-5 border-t border-slate-200 pt-5 dark:border-slate-700 sm:grid-cols-2">
                <section>
                  <h3 className="font-serif text-xl text-slate-900 dark:text-white">{text.problem}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{selectedItem.caseStudy.problem[language]}</p>
                </section>
                <section>
                  <h3 className="font-serif text-xl text-slate-900 dark:text-white">{text.solution}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{selectedItem.caseStudy.solution[language]}</p>
                </section>
              </div>
              <section className="mt-6">
                <h3 className="font-serif text-xl text-slate-900 dark:text-white">{text.highlights}</h3>
                <ul className="mt-2 grid gap-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {selectedItem.caseStudy.highlights[language].map((highlight) => <li key={highlight}>• {highlight}</li>)}
                </ul>
              </section>
              {(selectedItem.links.github || selectedItem.links.demo) && (
                <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-200 pt-5 dark:border-slate-700">
                  {selectedItem.links.github && <a href={selectedItem.links.github} target="_blank" rel="noreferrer" className="rounded-full bg-[#1A3D6E] px-4 py-2 text-sm font-semibold text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400">{text.github}</a>}
                  {selectedItem.links.demo && <a href={selectedItem.links.demo} target="_blank" rel="noreferrer" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800">{text.demo}</a>}
                </div>
              )}
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}