// The site navbar, on every page. The full navbar (header bars, the two dogs, the name and the
// links) shows at the top of the page; once the visitor scrolls past 15% of the window it hides
// and the small navbar shows. Hash links scroll smoothly to their section on the home page.
// The mobile navigation and its menu are commented out until they come back.
"use client";

import { useEffect, useState } from "react";
// import { usePathname } from "next/navigation"; // for the commented-out mobile menu
import Image from "next/image";
import Link from "next/link";

import {
  dogBookEndOne,
  dogBookEndTwo,
  boneIcon,
  two_box_header,
  one_box_header,
  // navBarMobileDogTwo, // for the commented-out mobile nav
} from "@/app/_data/photos";

/* naming conventions to define responsive design*/
import pc from "@/app/_styling/navbar.module.css";
// import mobile from "@/app/_styling/mobile_nav.module.css"; // for the commented-out mobile nav

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  // The mobile menu's state, for the commented-out mobile nav:
  // const [menuOpen, setMenuOpen] = useState(false);
  // const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > window.innerHeight * 0.15);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Closes the mobile menu on navigation, for the commented-out mobile nav:
  // useEffect(() => {
  //   setMenuOpen(false);
  // }, [pathname]);

  // const toggleMenu = () => {
  //   setMenuOpen(!menuOpen);
  // };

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
    { href: "/#contact_us", label: "send us a message" },
    /*{ href: "/OurTeam", label: "instagram" },*/
  ];

  return (
    <>
      <nav>
        <div
          className={`${pc.base_navbar_container} ${isScrolled ? pc.hide_on_scroll : ""}`}
        >
          <Link href="/" className={pc.base_header}>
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
            <a href="tel:+18472228005" className={pc.phone_number}>
              Call us
            </a>
            <Image
              src={boneIcon.src}
              height={boneIcon.height}
              width={boneIcon.width}
              alt={boneIcon.alt}
              className={pc.bone_icon}
            />
            {links
              .filter((link) => link.href)
              .map(({ href, label }, index, array) => (
                <span key={href} className={pc.nav_link_group}>
                  <Link
                    href={href}
                    onClick={handleClick}
                    className={pc.nav_link}
                  >
                    {label}
                  </Link>
                  {/*{index < array.length - 1 && (
                    <Image
                      src={boneIcon.src}
                      height={boneIcon.height}
                      width={boneIcon.width}
                      alt={boneIcon.alt}
                      className={pc.bone_icon}
                    />
                  )}*/}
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
              href="https://www.instagram.com/the.pet.bodega/"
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
            <a href="tel:+18472228005" className={pc.phone_number}>
              Call us
            </a>
            <Image
              src={boneIcon.src}
              height={boneIcon.height}
              width={boneIcon.width}
              alt={boneIcon.alt}
              className={pc.bone_icon}
            />
            {links
              .filter((link) => link.href)
              .map(({ href, label }, index, array) => (
                <span key={href} className={pc.nav_link_group}>
                  <Link href={href} className={pc.nav_link}>
                    {label}
                  </Link>
                  {/*{index < array.length - 1 && (
                    <Image
                      src={boneIcon.src}
                      height={boneIcon.height}
                      width={boneIcon.width}
                      alt={boneIcon.alt}
                      className={pc.bone_icon}
                    />
                  )}*/}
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
              href="https://www.instagram.com/the.pet.bodega/"
              target="_blank"
              rel="noopener noreferrer"
              className={pc.ig_link}
            >
              Social
            </a>
          </div>
        </div>

        {/* mobile navigation menu below */}
        {/*<div className={pc.mobile_nav}>
          <div>
            <Image
              src={navBarMobileDogTwo.src}
              height={navBarMobileDogTwo.height}
              width={navBarMobileDogTwo.width}
              alt={navBarMobileDogTwo.alt}
              className={pc.navbar_mobile_dog_one}
            />
          </div>
          <button>
            <a href="tel:+18472228005" className={pc.book_now}>
              BOOK NOW
            </a>
          </button>
          {/*<Link href="/" className={pc.nav_link}>
            Home
          </Link>*/}
        {/*hamburger menu*/}
        {/*<div id={mobile.hamMenuContainer} onClick={toggleMenu}>
            <div
              className={`${mobile.menuButtonBurger} ${
                menuOpen ? mobile.open : ""
              }`}
            ></div>
          </div>
        </div>*/}
      </nav>

      {/* mobile menu */}
      {/*<menu
        className={`${pc.menu} ${menuOpen ? pc.active : ""}`}
        aria-label="Mobile Navigation"
      >
        {links
          .filter((link) => link.href !== "/")
          .map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              role="heading"
              className={mobile.nav_link}
            >
              {label}
            </Link>
          ))}
      </menu>*/}
    </>
  );
}
