import React from "react";

type SectionHeadingProps = {
  children: React.ReactNode;
};

export default function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <h2 className="mt-2 mb-6 text-center font-serif text-4xl capitalize text-gray-950 transition-colors sm:text-5xl dark:text-white">
      {children}
    </h2>
  );
}
