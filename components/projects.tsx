"use client";

import React from "react";
import Image from "next/image";
import { useSectionInView } from "@/lib/hook";
import { projectsData, sectionHeadings } from "@/lib/data";
import { useLanguage } from "@/context/language-context";
import SectionHeading from "./section-heading";

export default function Projects() {
  const { ref } = useSectionInView("Projects", 0.3);
  const { language } = useLanguage();

  return (
    <section
      ref={ref}
      id="projects"
      className="scroll-mt-28 container mx-auto px-4 pb-28 pt-8 max-w-5xl"
    >
      <SectionHeading>{sectionHeadings.projects[language]}</SectionHeading>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
        {projectsData.map((project) => (
          <article
            key={project.title.en}
            className="card bg-white border border-black/5 dark:bg-white/10 dark:border-white/10 transition-colors"
          >
            <div className="p-5 flex flex-col h-full">
              <div className="rounded-xl overflow-hidden bg-white dark:bg-gray-900/60">
                <Image
                  src={project.imageUrl}
                  alt={project.title[language]}
                  className="w-full h-60 object-contain"
                />
              </div>
              <h3 className="text-2xl md:text-3xl font-serif mt-4 text-gray-950 dark:text-white">
                {project.title[language]}
              </h3>
              <p className="text-slate-500 dark:text-white/75 text-lg mt-3 leading-relaxed">
                {project.description[language]}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
