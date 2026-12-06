// Around every page: the navbar, the dogs at the page edges, the page content with the visitor's
// accessibility settings applied (plain font, font size), and the footer. The accessibility menu
// that changes the settings is commented out until it comes back (Step 1b).
"use client";

import { useState } from "react";
import { Outfit } from "next/font/google";

import DogIcons from "@/app/_components/DogIcons";
// import AccessMenu from "@/app/_components/accessibility/AccessMenu"; // comes back in Step 1b
import Footer from "@/app/_layout/Footer";
import Navbar from "@/app/_layout/Navbar";

const outfit = Outfit({
  weight: ["300", "600"],
  subsets: ["latin"],
});

export default function AppWrapper({ children }) {
  // No theme setting: the site has no dark mode, by the client's choice.
  const [accessibility, setAccessibility] = useState({
    isRemoveFontStyle: false,
    fontSizeAdjust: 1,
  });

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
