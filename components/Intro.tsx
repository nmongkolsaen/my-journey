"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useSectionInView } from "@/lib/hook";
import { useLanguage } from "@/context/language-context";
import { introData } from "@/lib/data";

const Intro = () => {
  const { scrollY } = useScroll();
  const { language } = useLanguage();

  const bgY = useTransform(scrollY, [0, 1000], [0, -500]);
  const moonX = useTransform(scrollY, [0, 1000], [0, -150]);
  const mountainY = useTransform(scrollY, [0, 1200], [-50, 0]);
  const roadY = useTransform(scrollY, [0, 1000], [0, 150]);
  const textY = useTransform(scrollY, [0, 1000], [0, 900]);
  const textScale = useTransform(scrollY, [0, 1000], [1, 1.12]);

  const { ref } = useSectionInView("Home", 0.5);

  return (
    <div ref={ref} id="home" className="scroll-mt-[100rem]">
      <section className="relative w-full h-screen overflow-hidden flex items-start justify-center pt-[24vh] sm:pt-[26vh]">
        {/* BACKGROUND */}
        <motion.div
          style={{ y: bgY }}
          className="absolute top-0 left-0 h-full w-full pointer-events-none"
        >
          <Image
            src="/assets/bg.jpg"
            alt="Background"
            fill
            priority
            className="object-cover"
          />
        </motion.div>

        {/* MOON */}
        <motion.div
          style={{ x: moonX }}
          className="absolute top-0 left-0 h-full w-full pointer-events-none"
        >
          <Image
            src="/assets/moon.png"
            alt="Moon"
            fill
            priority
            className="object-cover"
          />
        </motion.div>

        {/* MOUNTAIN */}
        <motion.div
          style={{ y: mountainY }}
          className="absolute top-0 left-0 h-full w-full pointer-events-none"
        >
          <Image
            src="/assets/mountain5.png"
            alt="Mountain"
            fill
            priority
            className="object-cover"
          />
        </motion.div>

        {/* TEXT (positioned between mountain and road so it tucks behind the road on scroll) */}
        <motion.p
          style={{ y: textY, scale: textScale }}
          className="relative px-4 text-center text-white font-serif text-6xl sm:text-7xl md:text-8xl lg:text-9xl"
        >
          {introData.title[language]}
        </motion.p>

        {/* ROAD */}
        <motion.div
          style={{ y: roadY }}
          className="absolute top-0 left-0 h-full w-full pointer-events-none"
        >
          <Image
            src="/assets/road5.png"
            alt="Road"
            fill
            priority
            className="object-cover"
          />
        </motion.div>
      </section>
    </div>
  );
};

export default Intro;
