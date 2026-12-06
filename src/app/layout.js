// The root layout around every page: the site's three local fonts, AppWrapper (the navbar, the
// page content with its accessibility settings, and the footer), and the site-wide metadata.
import localFont from "next/font/local";

import AppWrapper from "@/app/_components/AppWrapper";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/app/_data/site";

import "./globals.css";

// Each font is exposed as a CSS variable on <body>; globals.css builds --main-font, --copy-light
// and --copy-bold from them.
const dinosaurBold = localFont({
  src: "./_fonts/DINosaur-Bold.otf",
  variable: "--font-dinosaur-bold",
});

const rocGroteskLight = localFont({
  src: "./_fonts/RocGrotesk-Light.otf",
  variable: "--font-roc-grotesk-light",
});

const rocGroteskMedium = localFont({
  src: "./_fonts/RocGrotesk-Medium.otf",
  variable: "--font-roc-grotesk-medium",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  icons: {
    icon: "/faviconpb.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${dinosaurBold.variable} ${rocGroteskLight.variable} ${rocGroteskMedium.variable}`}
      >
        <AppWrapper>{children}</AppWrapper>
      </body>
    </html>
  );
}
