// Around every page: holds the visitor's accessibility settings (plain font, font size), builds
// the accessibility menu and hands it to the navbar, and applies the settings to the page
// content between the navbar (with the dogs at the page edges) and the footer.
"use client";

import { useState } from "react";
import { Outfit } from "next/font/google";

import AccessMenu from "@/app/_components/accessibility/AccessMenu";
import DogIcons from "@/app/_components/DogIcons";
import Footer from "@/app/_layout/Footer";
import Navbar from "@/app/_layout/Navbar";

const outfit = Outfit({
  weight: ["300", "600"],
  subsets: ["latin"],
});

const MIN_FONT_SIZE_ADJUST = 1;
const MAX_FONT_SIZE_ADJUST = 2.5;
// No theme setting: the site has no dark mode, by the client's choice.
const DEFAULT_SETTINGS = {
  isRemoveFontStyle: false,
  fontSizeAdjust: MIN_FONT_SIZE_ADJUST,
};

export default function AppWrapper({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  function toggleRemoveFontStyle() {
    setSettings((prev) => ({
      ...prev,
      isRemoveFontStyle: !prev.isRemoveFontStyle,
    }));
  }

  function adjustFontSize(increment) {
    setSettings((prev) => ({
      ...prev,
      fontSizeAdjust: Math.max(
        MIN_FONT_SIZE_ADJUST,
        Math.min(MAX_FONT_SIZE_ADJUST, prev.fontSizeAdjust + increment),
      ),
    }));
  }

  function resetSettings() {
    setSettings(DEFAULT_SETTINGS);
  }

  const accessMenu = (
    <AccessMenu
      isRemoveFontStyle={settings.isRemoveFontStyle}
      fontSizeAdjust={settings.fontSizeAdjust}
      toggleRemoveFontStyle={toggleRemoveFontStyle}
      adjustFontSize={adjustFontSize}
      resetSettings={resetSettings}
    />
  );

  return (
    <>
      <Navbar accessMenu={accessMenu} />
      <DogIcons />
      <article
        className={`appContainer ${
          settings.isRemoveFontStyle ? "accessible-font" : outfit.className
        }`}
        // This site's formula: the four font size steps (1, 1.5, 2, 2.5) give 1.25rem (the
        // default), 1.375rem, 1.5rem and 1.625rem.
        style={{ fontSize: `${1 + 0.25 * settings.fontSizeAdjust}rem` }}
      >
        {children}
      </article>
      <Footer />
    </>
  );
}
