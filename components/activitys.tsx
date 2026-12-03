"use client";

import React from "react";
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
      className="scroll-mt-28 mb-24 px-4 pt-12"
    >
      <SectionHeading>{sectionHeadings.activity[language]}</SectionHeading>
      <div>
        {activityData.map((activity, index) => (
          <React.Fragment key={index}>
            <Activity {...activity} />
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
