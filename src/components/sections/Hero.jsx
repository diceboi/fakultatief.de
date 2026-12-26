"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { FaWhatsapp, FaArrowRight } from "react-icons/fa";
import Image from "next/image";
import { H1 } from "@/components/ui/Typography";
import { MainButton, SecondaryButton } from "@/components/ui/Button";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="bg-black h-screen">
      <div className="flex flex-col items-start justify-center h-full px-8 pb-8 pt-28">
        <div className="relative w-full h-full grid grid-cols-5 gap-2">
          <div className="relative rounded-lg">
            <Image src="/images/car-1.webp" alt="" fill objectFit="cover" className="w-full h-full rounded-lg opacity-0" />
          </div>
          <div className="relative rounded-lg">
            <Image src="/images/car-2.webp" alt="" fill objectFit="cover" className="w-full h-full rounded-lg" />
          </div>
          <div className="relative  rounded-lg">
            <Image src="/images/car-1.webp" alt="" fill objectFit="cover" className="w-full h-full rounded-lg" />
          </div>
          <div className="relative  rounded-lg">
            <Image src="/images/car-2.webp" alt="" fill objectFit="cover" className="w-full h-full rounded-lg" />
          </div>
          <div className="relative rounded-lg">
            <Image src="/images/car-3.webp" alt="" fill objectFit="cover" className="w-full h-full rounded-lg" />
          </div>
          <div className="absolute w-4/5 h-screen top-0 left-1/5 bg-linear-to-r from-black to-black/25"></div>
        </div>
        <div className="absolute top-1/2 left-8 transform -translate-y-1/2 flex flex-col items-start mix-blend-difference">
          <H1 className="text-white uppercase flex flex-col items-start">
            <span>{t("headlineTop")}</span>
            <span className="font-semibold">{t("headlineBottom")}</span>
          </H1>
        </div>
      </div>
    </section>
  );
}
