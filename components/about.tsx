"use client";

import { useSectionInView } from "@/lib/hook";
import { motion } from "framer-motion";
import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/language-context";
import { aboutData } from "@/lib/data";

export default function About() {
  const { ref } = useSectionInView("About", 0.4);
  const { language } = useLanguage();

  return (
    <motion.section
      ref={ref}
      id="about"
      className="relative scroll-mt-20 flex min-h-screen items-center"
    >
      <div className="relative min-h-screen w-full bg-[#1b4275] px-8 py-16 md:py-20 flex items-center transition-colors duration-300 dark:bg-gray-900">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-40 bg-gradient-to-b from-transparent to-[#d8ebf1] blur-2xl dark:to-gray-800" />
        <div className="flex flex-col md:flex-row justify-between items-center container mx-auto">
          {/* IMAGE */}
          <div className="md:w-1/2 p-8 md:p-16 flex justify-center">
            <Image
              src="/assets/Breeze.jpeg"
              alt="Nittcha Mongkolsaen"
              quality={100}
              width={300}
              height={100}
              className="rounded border-2 border-[#91becf] dark:border-gray-600 w-[300px] h-auto shadow-lg"
            />
          </div>

          {/* INFO */}
          <div className="md:w-1/2 pb-8 md:pb-0">
            <h2 className="text-6xl sm:text-7xl font-serif mb-4 text-yellow-50 dark:text-white">
              {aboutData.heading[language]}
            </h2>
            <div className="text-[#d1d9e3] dark:text-gray-300 grid grid-cols-1 sm:grid-cols-2 gap-4 container mx-auto p-4 pl-0">
              {aboutData.details.map((item) => (
                <p key={item.label.en}>
                  <strong className="text-white dark:text-gray-100">
                    {item.label[language]}:
                  </strong>{" "}
                  {item.value[language]}
                </p>
              ))}
            </div>
            <p className="text-[#d1d9e3] dark:text-gray-300 mb-4 pb-8 pt-4 leading-relaxed">
              {aboutData.bio[language]}
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
