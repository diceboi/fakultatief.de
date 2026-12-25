"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import Image from "next/image";

const navItems = ["home", "about", "services", "gallery", "contact"];
const locales = ["de", "en", "hu"];

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="flex flex-col lg:flex-row justify-between p-4 lg:p-8">
        <a href="/" className="flex flex-col items-center justify-center">
          <Image
            src="/logos/fakultatief-typo-white-logo.png"
            alt="Logo"
            width={200}
            height={100}
          />
        </a>
        <div>
          <div className="flex flex-col lg:flex-row gap-8 bg-white/5 px-4 py-2 rounded-lg backdrop-blur-md text-lg">
            {navItems.map((item) => (
              <a key={item} href={`/${item}`}>
                {t(item)}
              </a>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div>
            {locales.map((loc) => (
              <a key={loc} href={`/${loc}`}>
                {loc}
              </a>
            ))}
          </div>
          <div>
            <button className="bg-primary text-white px-4 py-2 rounded-full">
              Get in touch
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
