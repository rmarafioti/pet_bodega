// Around every page: the navbar, the dogs at the page edges, the page content with the visitor's
// accessibility settings applied (plain font, font size), and the footer. The accessibility menu
// that changes the settings is commented out until it comes back (Step 1b).
"use client";

import { Outfit } from "next/font/google";

import { useState, useEffect } from "react";

import DogIcons from "@/app/_components/DogIcons";
import AccessMenu from "@/app/_components/accessibility/AccessMenu";
import Footer from "@/app/_layout/Footer";
import Navbar from "@/app/_layout/Navbar";

const outfit = Outfit({
  variable: "--main-font",
  weight: ["300", "600"],
  subsets: ["latin"],
});

export default function AppWrapper({ children }) {
  const [accessibility, setAccessibility] = useState({
    isThemeDark: false,
    isRemoveFontStyle: false,
    fontSizeAdjust: 1,
  });

  useEffect(() => {
    setAccessibility((prev) => ({
      ...prev,
      isThemeDark: window.matchMedia("(prefers-color-scheme: dark)").matches,
    }));
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      accessibility.isThemeDark ? "dark" : "light",
    );
  }, [accessibility.isThemeDark]);

  const adjustFontSize = (increment) => {
    setAccessibility((prev) => ({
      ...prev,
      fontSizeAdjust: Math.max(
        1,
        Math.min(2.5, prev.fontSizeAdjust + increment),
      ),
    }));
  };

  const toggleSetting = (key) => {
    setAccessibility((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const resetAccessibility = () => {
    setAccessibility({
      isThemeDark: false,
      isRemoveFontStyle: false,
      fontSizeAdjust: 1,
    });
  };

  return (
    <>
      <Navbar />
      <DogIcons />
      {/*<AccessMenu
        accessibility={accessibility}
        toggleSetting={toggleSetting}
        adjustFontSize={adjustFontSize}
        resetAccessibility={resetAccessibility}
      />*/}
      <article
        className={`
          appContainer
          ${
            accessibility.isRemoveFontStyle
              ? "accessible-font"
              : outfit.className
          }
        `}
        style={{
          fontSize: `${1 + 0.25 * accessibility.fontSizeAdjust}rem`,
        }}
      >
        {children}
      </article>
      <Footer />
    </>
  );
}
