"use client";

import React from "react";
import { motion } from "framer-motion";
import { links } from "@/lib/data";
import Link from "next/link";
import clsx from "clsx";
import { useActiveSectionContext } from "@/context/active-section-context";
import { useLanguage } from "@/context/language-context";

export default function Navbar() {
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();
  const { language } = useLanguage();

  return (
    <header className="z-[999] relative">
      <motion.nav
        className="fixed left-1/2 top-3 z-[999] mx-auto flex w-fit -translate-x-1/2 items-center rounded-full border border-white/30 bg-white/15 px-2 py-1 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-2xl backdrop-saturate-150 sm:top-4 sm:text-sm dark:border-white/15 dark:bg-slate-900/20 dark:text-slate-200"
        initial={false}
        animate={{ y: 0, opacity: 1 }}
      >
        <ul className="flex w-fit flex-nowrap items-center justify-center gap-0.5 sm:gap-1">
          {links.map((link) => (
            <motion.li
              className="h-3/4 flex items-center justify-center relative"
              key={link.hash}
              initial={false}
              animate={{ y: 0, opacity: 1 }}
            >
              <Link
                className={clsx(
                  "relative z-10 flex w-full items-center justify-center whitespace-nowrap px-3 py-1 text-slate-700 hover:text-slate-950 transition-colors dark:text-slate-300 dark:hover:text-white",
                  {
                    "rounded-full bg-white/75 text-slate-900 dark:bg-white/20 dark:text-white":
                      activeSection === link.name,
                  }
                )}
                href={link.hash}
                onClick={() => {
                  setActiveSection(link.name);
                  setTimeOfLastClick(Date.now());
                }}
              >
                {link.label[language]}
              </Link>
            </motion.li>
          ))}
        </ul>
      </motion.nav>
    </header>
  );
}
