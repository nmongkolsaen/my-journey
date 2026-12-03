import React from "react";

type SectionHeadingProps = {
  children: React.ReactNode;
};

export default function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <h2 className="text-4xl sm:text-5xl font-serif capitalize mb-10 text-center mt-8 text-gray-950 dark:text-white transition-colors">
      {children}
    </h2>
  );
}
