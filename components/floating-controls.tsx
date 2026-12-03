"use client";

import React from "react";
import { useLanguage } from "@/context/language-context";
import { useTheme } from "@/context/theme-context";

export default function FloatingControls() {
  const { language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const themeAriaLabel =
    language === "th"
      ? theme === "light"
        ? "สลับเป็นโหมดมืด"
        : "สลับเป็นโหมดสว่าง"
      : theme === "light"
        ? "Switch to dark mode"
        : "Switch to light mode";

  const langAriaLabel =
    language === "th" ? "เลือกภาษา" : "Select language";

  return (
    <div className="fixed bottom-5 right-5 z-[999] flex items-center gap-2">
      {/* Language Switcher (TH / EN) */}
      <div
        role="group"
        aria-label={langAriaLabel}
        className="flex items-center rounded-full bg-white/85 dark:bg-gray-900/85 backdrop-blur-md border border-black/10 dark:border-white/20 p-1 shadow-xl transition-colors"
      >
        <button
          type="button"
          onClick={() => setLanguage("th")}
          aria-pressed={language === "th"}
          className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all ${
            language === "th"
              ? "bg-gray-950 text-white dark:bg-white dark:text-gray-950 shadow-sm"
              : "text-gray-600 hover:text-gray-950 dark:text-gray-300 dark:hover:text-white"
          }`}
        >
          TH
        </button>
        <button
          type="button"
          onClick={() => setLanguage("en")}
          aria-pressed={language === "en"}
          className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all ${
            language === "en"
              ? "bg-gray-950 text-white dark:bg-white dark:text-gray-950 shadow-sm"
              : "text-gray-600 hover:text-gray-950 dark:text-gray-300 dark:hover:text-white"
          }`}
        >
          EN
        </button>
      </div>

      {/* Theme Switcher (Light / Dark) */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={themeAriaLabel}
        title={themeAriaLabel}
        className="w-11 h-11 rounded-full bg-white/85 dark:bg-gray-900/85 backdrop-blur-md border border-black/10 dark:border-white/20 shadow-xl flex items-center justify-center text-gray-800 dark:text-yellow-300 hover:scale-110 active:scale-95 transition-all"
      >
        {theme === "light" ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
            aria-hidden="true"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </svg>
        )}
      </button>
    </div>
  );
}
