"use client";

import SectionHeading from "./section-heading";
import { activityData, sectionHeadings } from "@/lib/data";
import Activity from "./activity";
import { useSectionInView } from "@/lib/hook";
import { useLanguage } from "@/context/language-context";

export default function Activitys() {
  const { ref } = useSectionInView("Activity", 0.5);
  const { language } = useLanguage();

  return (
    <section
      ref={ref}
      id="activity"
      className="relative -mt-12 scroll-mt-28 mb-0 min-h-screen px-6 pt-6 pb-16 bg-gradient-to-b from-[#d8ebf1]/95 via-slate-100 to-slate-50 dark:from-gray-800/95 dark:via-slate-900 dark:to-gray-950"
    >
      <SectionHeading>{sectionHeadings.activity[language]}</SectionHeading>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {activityData.map((activity, index) => (
          <Activity key={activity.title.en} {...activity} index={index} />
        ))}
      </div>
    </section>
  );
}
