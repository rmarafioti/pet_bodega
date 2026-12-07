// The site navbar, on every page. The full navbar (header bars, the two dogs, the name and the
// links) shows at the top of the page; once the visitor scrolls past 15% of the window it hides
// and the small navbar shows. The links are Contact Us, Meet Us, Book grooming (the home page's
// grooming form) and Social, with bones between. On the home page the full navbar's hash link
// scrolls smoothly to its section.
// The accessibility menu (built by AppWrapper) is rendered once, directly inside <nav> and outside
// both navbars, so the scroll classes never hide it and it stays open when the full navbar
// collapses. Its slot pins it to the right end of the link bar, the bottom row of either navbar.
// On phones the bar's links move into a hamburger menu, beside the accessibility menu in the same
// slot; it opens below the bar and closes on a link, a press outside it or Escape.
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  dogBookEndOne,
  dogBookEndTwo,
  boneIcon,
  two_box_header,
  one_box_header,
} from "@/app/_data/photos";
import { INSTAGRAM } from "@/app/_data/shop";
import { useDismiss } from "@/app/_hooks/useDismiss";

/* naming conventions to define responsive design*/
import pc from "@/app/_styling/navbar.module.css";

export default function Navbar({ accessMenu }) {
  const menuRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useDismiss(menuRef, isMenuOpen, closeMenu);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > window.innerHeight * 0.15);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  // A menu link closes the menu, then scrolls like the bar's links.
  function handleMenuLinkClick(e) {
    closeMenu();
    handleClick(e);
  }

  function handleClick(e) {
    const href = e.currentTarget.getAttribute("href");
    if (!href || !href.includes("#")) return;

    const hash = href.split("#")[1];
    const targetSection = document.getElementById(hash);

    if (targetSection) {
      e.preventDefault();
      targetSection.scrollIntoView({ behavior: "smooth" });
      window.history.pushState(null, "", `#${hash}`);
    }
  }

  const links = [
    /*{ href: "/AboutUs", label: "call us" },*/
    /*{ href: "/#contact_us", label: "send us a message" },*/
    /*{ href: "/OurTeam", label: "instagram" },*/
    { href: "/contact-us", label: "contact us" },
    { href: "/meet-us", label: "meet us" },
    { href: "/#book_grooming", label: "book grooming" },
  ];

  return (
    <nav>
      <div
        className={`${pc.base_navbar_container} ${isScrolled ? pc.hide_on_scroll : ""}`}
      >
        <Link
          href="/"
          className={`${pc.base_header} ${isMenuOpen ? pc.menu_open : ""}`}
        >
          <Image
            src={two_box_header.src}
            height={two_box_header.height}
            width={two_box_header.width}
            alt={two_box_header.alt}
            className={pc.two_box_header}
            // Above the fold, and the largest paint on wide screens: load it right away.
            loading="eager"
          />
          <div className={pc.lock_up_container}>
            <Image
              src={dogBookEndOne.src}
              height={dogBookEndOne.height}
              width={dogBookEndOne.width}
              alt={dogBookEndOne.alt}
              className={pc.dog_icon_left}
            />
            <div className={pc.info_container}>
              <p className={pc.title}>The Pet Bodega</p>
              <p className={pc.information}>
                Family Owned in Mount Prospect, IL Since 2005
              </p>
            </div>
            <Image
              src={dogBookEndTwo.src}
              height={dogBookEndTwo.height}
              width={dogBookEndTwo.width}
              alt={dogBookEndTwo.alt}
              className={pc.dog_icon_right}
            />
          </div>
          <Image
            src={two_box_header.src}
            height={two_box_header.height}
            width={two_box_header.width}
            alt={two_box_header.alt}
            className={pc.two_box_header}
            // Above the fold, and the largest paint on wide screens: load it right away.
            loading="eager"
          />
        </Link>
        <div className={pc.link_container}>
          {/* "Call us" is off for now: the phone number is in the footer and on Contact Us.
          <a href="tel:+18472228005" className={pc.phone_number}>
            Call us
          </a>
          <Image
            src={boneIcon.src}
            height={boneIcon.height}
            width={boneIcon.width}
            alt={boneIcon.alt}
            className={pc.bone_icon}
          />*/}
          {links
            .filter((link) => link.href)
            .map(({ href, label }, index, array) => (
              <span key={href} className={pc.nav_link_group}>
                <Link href={href} onClick={handleClick} className={pc.nav_link}>
                  {label}
                </Link>
                {index < array.length - 1 && (
                  <Image
                    src={boneIcon.src}
                    height={boneIcon.height}
                    width={boneIcon.width}
                    alt={boneIcon.alt}
                    className={pc.bone_icon}
                  />
                )}
              </span>
            ))}
          <Image
            src={boneIcon.src}
            height={boneIcon.height}
            width={boneIcon.width}
            alt={boneIcon.alt}
            className={pc.bone_icon}
          />
          <a
            href={INSTAGRAM.href}
            target="_blank"
            rel="noopener noreferrer"
            className={pc.ig_link}
          >
            Social
          </a>
        </div>
      </div>

      {/* smaller nav bar for desktop view */}
      <div
        className={`${pc.small_nav_container} ${!isScrolled ? pc.hide_until_scroll : ""}`}
      >
        <Link href="/" className={pc.small_nav_header}>
          <Image
            src={one_box_header.src}
            height={one_box_header.height}
            width={one_box_header.width}
            alt={one_box_header.alt}
            className={pc.one_box_header}
          />
          <p className={pc.title_small}>The Pet Bodega</p>
          <Image
            src={one_box_header.src}
            height={one_box_header.height}
            width={one_box_header.width}
            alt={one_box_header.alt}
            className={pc.one_box_header}
          />
        </Link>
        <div className={pc.link_container}>
          {/* "Call us" is off for now: the phone number is in the footer and on Contact Us.
          <a href="tel:+18472228005" className={pc.phone_number}>
            Call us
          </a>
          <Image
            src={boneIcon.src}
            height={boneIcon.height}
            width={boneIcon.width}
            alt={boneIcon.alt}
            className={pc.bone_icon}
          />*/}
          {links
            .filter((link) => link.href)
            .map(({ href, label }, index, array) => (
              <span key={href} className={pc.nav_link_group}>
                <Link href={href} className={pc.nav_link}>
                  {label}
                </Link>
                {index < array.length - 1 && (
                  <Image
                    src={boneIcon.src}
                    height={boneIcon.height}
                    width={boneIcon.width}
                    alt={boneIcon.alt}
                    className={pc.bone_icon}
                  />
                )}
              </span>
            ))}
          <Image
            src={boneIcon.src}
            height={boneIcon.height}
            width={boneIcon.width}
            alt={boneIcon.alt}
            className={pc.bone_icon}
          />
          <a
            href={INSTAGRAM.href}
            target="_blank"
            rel="noopener noreferrer"
            className={pc.ig_link}
          >
            Social
          </a>
        </div>
      </div>

      <div className={pc.controls_slot}>
        {accessMenu}
        <div ref={menuRef} className={pc.menu_group}>
          <button
            type="button"
            className={pc.menu_button}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="nav-menu"
          >
            {/* Three bars that turn into an X when the menu opens (navbar.module.css). */}
            <span
              className={`${pc.bars} ${isMenuOpen ? pc.bars_open : ""}`}
              aria-hidden="true"
            >
              <span className={pc.bar} />
              <span className={pc.bar} />
              <span className={pc.bar} />
            </span>
          </button>
          <div
            id="nav-menu"
            className={`${pc.nav_menu} ${isMenuOpen ? pc.open : ""}`}
          >
            <ul className={pc.menu_links}>
              {/* "Call us" is off for now, as in the bars.
              <li>
                <a
                  href="tel:+18472228005"
                  className={pc.menu_link}
                  onClick={closeMenu}
                >
                  Call us
                </a>
              </li>*/}
              {links
                .filter((link) => link.href)
                .map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={handleMenuLinkClick}
                      className={pc.menu_link}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              <li>
                <a
                  href={INSTAGRAM.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={pc.menu_link}
                  onClick={closeMenu}
                >
                  Social
                </a>
              </li>
            </ul>
            {/* The right-hand dog, hidden from the bar on phones, spans the menu's height. */}
            <div className={pc.menu_dog}>
              <Image
                src={dogBookEndTwo.src}
                height={dogBookEndTwo.height}
                width={dogBookEndTwo.width}
                alt={dogBookEndTwo.alt}
              />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
