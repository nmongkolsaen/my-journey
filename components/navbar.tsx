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
    <header className="relative z-[999]">
      <div className="pointer-events-none fixed inset-x-0 top-5 z-50 flex justify-center px-4">
        <motion.nav
          className="pointer-events-auto flex w-fit items-center rounded-full border border-white/40 bg-white/45 px-2 py-1 text-xs font-medium shadow-sm backdrop-blur-xl sm:text-sm dark:border-white/20 dark:bg-slate-950/35"
          initial={false}
          animate={{ y: 0, opacity: 1 }}
        >
          <ul className="flex items-center gap-1 sm:gap-2">
            {links.map((link) => (
              <motion.li
                className="relative flex items-center justify-center"
                key={link.hash}
                initial={false}
                animate={{ y: 0, opacity: 1 }}
              >
                <Link
                  className={clsx(
                    "flex items-center justify-center whitespace-nowrap rounded-full px-3 py-1 text-slate-800 transition-colors hover:text-slate-950 dark:text-white/85 dark:hover:text-white",
                    {
                      "bg-white text-slate-900 shadow-sm hover:text-slate-950 dark:bg-white dark:text-slate-900":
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
      </div>
    </header>
  );
}
