import Navbar from "@/components/navbar";
import FloatingControls from "@/components/floating-controls";
import "./globals.css";
import type { Metadata } from "next";
import ActiveSectionContextProvider from "@/context/active-section-context";
import LanguageContextProvider from "@/context/language-context";
import ThemeContextProvider from "@/context/theme-context";

export const metadata: Metadata = {
  title: "Nittcha | Portfolio",
  description: "This is my portfolio website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className="!scroll-smooth">
      <body className="bg-white text-gray-950 dark:bg-gray-950 dark:text-gray-50 transition-colors duration-300">
        <ThemeContextProvider>
          <LanguageContextProvider>
            <ActiveSectionContextProvider>
              <Navbar />
              {children}
              <FloatingControls />
            </ActiveSectionContextProvider>
          </LanguageContextProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}
