"use client";

import { useState, useEffect, useRef, useId } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { HiMenuAlt3, HiX, HiChevronDown } from "react-icons/hi";
import { NavText } from "@/components/ui/Typography";
import Image from "next/image";

const navItems = ["home", "about", "services", "gallery", "contact"];
const locales = ["de", "en", "hu"];
const SPOTLIGHT_STYLE = {
  background:
    "radial-gradient(170px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255, 255, 255, 0.05), transparent 70%)",
};

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [localeOpen, setLocaleOpen] = useState(false);
  const localeTriggerRef = useRef(null);
  const localeMenuId = useId();

  const otherLocales = locales.filter((loc) => loc !== locale);

  const getLocaleHref = (targetLocale) => {
    const segments = pathname.split("/");
    if (locales.includes(segments[1])) {
      segments[1] = targetLocale;
      return segments.join("/") || `/${targetLocale}`;
    }
    return `/${targetLocale}${pathname === "/" ? "" : pathname}`;
  };

  const handleLocaleToggle = (e) => {
    const isOpen = e.newState === "open";
    setLocaleOpen(isOpen);

    if (
      isOpen &&
      typeof CSS !== "undefined" &&
      !CSS.supports("position-area", "block-end")
    ) {
      const trigger = localeTriggerRef.current;
      const menu = e.currentTarget;
      if (!trigger || !menu) return;
      const rect = trigger.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();
      const top =
        rect.bottom + 8 + menuRect.height > window.innerHeight
          ? Math.max(8, rect.top - menuRect.height - 8)
          : rect.bottom + 8;
      const left = Math.min(
        Math.max(8, rect.left),
        window.innerWidth - Math.max(rect.width, menuRect.width) - 8
      );
      menu.style.top = `${top}px`;
      menu.style.left = `${left}px`;
      menu.style.minWidth = `${rect.width}px`;
    }
  };

  const handleSpotlightMove = (e) => {
    if (e.pointerType === "touch") return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="flex flex-col lg:flex-row justify-between p-4 lg:p-8">
        <a href="/" className="flex flex-col items-center justify-center">
          <Image
            src="/logos/fakultatief-typo-white-logo.png"
            alt="Logo"
            width={225}
            height={100}
          />
        </a>
        <div>
          <nav
            onPointerMove={handleSpotlightMove}
            aria-label="Main navigation"
            className="group/nav relative overflow-hidden flex flex-col lg:flex-row bg-white/10 rounded-lg backdrop-blur-md items-stretch justify-center"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 group-hover/nav:opacity-100"
              style={SPOTLIGHT_STYLE}
            />
            {navItems.map((item) => (
              <NavText
                key={item}
                as="a"
                href={`/${item}`}
                className="relative z-10 flex items-center justify-center px-4 py-3 transition-opacity duration-200 group-hover/nav:[&:not(:hover):not(:focus-visible)]:opacity-35 focus-visible:outline-2 focus-visible:outline-primary focus-visible:-outline-offset-2 rounded-md"
              >
                {t(item)}
              </NavText>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <button
              ref={localeTriggerRef}
              type="button"
              popoverTarget={localeMenuId}
              aria-expanded={localeOpen}
              aria-controls={localeMenuId}
              aria-label={`Language: ${locale.toUpperCase()}`}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/15 rounded-lg backdrop-blur-md px-4 py-3 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
            >
              <NavText>{locale}</NavText>
              <HiChevronDown
                aria-hidden="true"
                className={`w-4 h-4 transition-transform duration-200 ${localeOpen ? "rotate-180" : ""
                  }`}
              />
            </button>
            <div
              id={localeMenuId}
              popover="auto"
              onToggle={handleLocaleToggle}
              onPointerMove={handleSpotlightMove}
              className="locale-popover group/lang bg-white/10 backdrop-blur-md rounded-lg p-0"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 group-hover/lang:opacity-100"
                style={SPOTLIGHT_STYLE}
              />
              <ul className="relative z-10 flex flex-col">
                {otherLocales.map((loc) => (
                  <li key={loc}>
                    <NavText
                      as="a"
                      href={getLocaleHref(loc)}
                      hrefLang={loc}
                      lang={loc}
                      className="flex items-center justify-center px-4 py-2.5 transition-opacity duration-200 group-hover/lang:[&:not(:hover):not(:focus-visible)]:opacity-35 focus-visible:outline-2 focus-visible:outline-primary focus-visible:-outline-offset-2"
                    >
                      {loc}
                    </NavText>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <button className="bg-primary hover:bg-primary/80 text-black px-5 py-3 rounded-lg flex items-center gap-2 transition-colors duration-300 cursor-pointer">
              <FaWhatsapp /> Írj WhatsAppon
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
