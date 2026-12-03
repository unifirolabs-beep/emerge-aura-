"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  topSponsors,
  partnerLogos,
  specializedPartners,
  SponsorLogoItem,
} from "@/data/sponsors";

const EASE_CUBIC: [number, number, number, number] = [0.22, 1, 0.36, 1];

function PartnerTile({
  logo,
  index,
  showTierAbove = false,
  heightClass = "h-[115px] sm:h-[130px]",
}: {
  logo: SponsorLogoItem;
  index: number;
  showTierAbove?: boolean;
  heightClass?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.04, 0.35),
        ease: EASE_CUBIC,
      }}
      className="group flex flex-col items-center text-center"
    >
      {showTierAbove && (
        <div className="min-h-[34px] flex items-end justify-center mb-2.5 px-1">
          <span className="text-[10.5px] sm:text-[11.5px] font-sans font-bold tracking-[0.16em] text-[#8C6D23] uppercase leading-tight">
            {logo.tier}
          </span>
        </div>
      )}

      <div
        className={`relative w-full ${heightClass} bg-white rounded-[18px] border border-[#E7DEC8] shadow-[0_4px_20px_rgba(7,59,42,0.03)] group-hover:shadow-[0_12px_36px_rgba(7,59,42,0.08)] group-hover:border-[#C89B3C]/60 group-hover:-translate-y-1 transition-all duration-300 p-4 sm:p-5 flex items-center justify-center`}
      >
        <div className="relative w-full h-full">
          <Image
            src={logo.src}
            alt={logo.alt}
            fill
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 28vw, 220px"
            className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
            priority={index < 5}
          />
        </div>
      </div>

      {!showTierAbove && (
        <p className="mt-2 text-[11px] sm:text-[12px] font-sans font-semibold text-[#17352B]/70 tracking-wide text-center leading-tight line-clamp-1 group-hover:text-[#073B2A] transition-colors duration-300">
          {logo.name}
        </p>
      )}
    </motion.div>
  );
}

export default function OrganizerLogosSection() {
  const singleSpecialized = specializedPartners.filter(
    (p) => p.tier !== "International Media Partner"
  );
  const internationalMedia = specializedPartners.filter(
    (p) => p.tier === "International Media Partner"
  );

  return (
    <section
      id="organizer-logos"
      aria-label="Partners and Enablers"
      className="relative w-full bg-[#F7F2E8] text-[#17352B] py-20 sm:py-28 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: EASE_CUBIC }}
          className="text-center flex flex-col items-center mb-14 sm:mb-16"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4">
            <span className="text-[11px] sm:text-[12px] font-sans font-semibold tracking-[0.24em] text-[#C89B3C] uppercase">
              VISIONARY BACKERS &amp; ALLIANCES
            </span>
          </div>

          <h2 className="font-editorial text-[42px] sm:text-[56px] lg:text-[68px] font-semibold text-[#073B2A] tracking-tight leading-none mb-4">
            Partners &amp; Enablers
          </h2>

          <p className="font-sans text-[15px] sm:text-[17px] text-[#17352B]/70 max-w-[600px] mx-auto leading-relaxed">
            A collective of institutions, sponsors, and media allies co-creating EMERGE AURO — from innovation and education to enterprise and social impact.
          </p>
        </motion.div>

        {/* ── TIER 1: TOP SPONSORS (5-Column Reference Hierarchy) ── */}
        <div className="mb-14 sm:mb-18">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6 items-end">
            {topSponsors.map((logo, index) => (
              <PartnerTile
                key={logo.id}
                logo={logo}
                index={index}
                showTierAbove
                heightClass="h-[125px] sm:h-[145px]"
              />
            ))}
          </div>
        </div>

        {/* ── TIER 2: PARTNERS GRID ── */}
        <div className="mb-14 sm:mb-18">
          <div className="flex items-center justify-center gap-4 mb-8 sm:mb-10">
            <div className="h-[1px] flex-1 bg-[#073B2A]/12" />
            <h3 className="text-[12px] sm:text-[13px] font-sans font-bold tracking-[0.28em] text-[#8C6D23] uppercase">
              PARTNERS
            </h3>
            <div className="h-[1px] flex-1 bg-[#073B2A]/12" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 sm:gap-6">
            {partnerLogos.map((logo, index) => (
              <PartnerTile
                key={logo.id}
                logo={logo}
                index={index}
                heightClass="h-[105px] sm:h-[120px]"
              />
            ))}
          </div>
        </div>

        {/* ── TIER 3: SPECIALIZED & MEDIA PARTNERS ROW ── */}
        <div className="pt-10 sm:pt-12 border-t border-[#073B2A]/12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-6 items-end">
            {singleSpecialized.map((logo, index) => (
              <PartnerTile
                key={logo.id}
                logo={logo}
                index={index}
                showTierAbove
                heightClass="h-[105px] sm:h-[115px]"
              />
            ))}

            {/* International Media Partners (2 logos grouped under shared heading) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: 0.2, ease: EASE_CUBIC }}
              className="sm:col-span-2 lg:col-span-2 flex flex-col items-center text-center"
            >
              <div className="min-h-[34px] flex items-end justify-center mb-2.5 px-1">
                <span className="text-[10.5px] sm:text-[11.5px] font-sans font-bold tracking-[0.16em] text-[#8C6D23] uppercase leading-tight">
                  INTERNATIONAL MEDIA PARTNERS
                </span>
              </div>

              <div className="w-full grid grid-cols-2 gap-3.5">
                {internationalMedia.map((logo) => (
                  <div
                    key={logo.id}
                    className="group relative h-[105px] sm:h-[115px] bg-white rounded-[18px] border border-[#E7DEC8] shadow-[0_4px_20px_rgba(7,59,42,0.03)] hover:shadow-[0_12px_36px_rgba(7,59,42,0.08)] hover:border-[#C89B3C]/60 hover:-translate-y-1 transition-all duration-300 p-4 flex items-center justify-center"
                  >
                    <div className="relative w-full h-full">
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        fill
                        sizes="(max-width: 640px) 45vw, 210px"
                        className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
