"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/language-context";
import { activityData } from "@/lib/data";

type ActivityProps = (typeof activityData)[number] & { index: number };

export default function Activity({
  title,
  description,
  imageUrl,
  badge,
  index,
}: ActivityProps) {
  const { language } = useLanguage();

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: (index % 2) * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group overflow-hidden rounded-2xl border border-slate-200/70 bg-[#F1F5F9] shadow-sm transition-transform duration-300 hover:-translate-y-1 dark:border-slate-700 dark:bg-[#1E293B]"
    >
      <div className="aspect-[16/10] w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={title[language]}
          quality={95}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-5 sm:p-6">
        {badge && (
          <span className="mb-3 inline-flex rounded-full border border-slate-300/80 bg-white/70 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
            {badge[language]}
          </span>
        )}
        <h3 className="font-serif text-2xl leading-tight text-slate-950 dark:text-white">
          {title[language]}
        </h3>
        <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-300 sm:text-base">
          {description[language]}
        </p>
      </div>
    </motion.article>
  );
}
