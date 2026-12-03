"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  animate,
} from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  sponsorLogos,
  topSponsors,
  specializedPartners,
  SponsorLogoItem,
} from "@/data/sponsors";

const EASE_CUBIC: [number, number, number, number] = [0.22, 1, 0.36, 1];

function TopSponsorCard({ partner }: { partner: SponsorLogoItem }) {
  return (
    <div className="group flex flex-col items-center text-center">
      {/* Category Title Above Card */}
      <div className="min-h-[34px] flex items-end justify-center mb-2.5 px-1">
        <span className="text-[10.5px] sm:text-[11.5px] font-sans font-bold tracking-[0.16em] text-[#063522] uppercase leading-tight">
          {partner.tier}
        </span>
      </div>

      {/* White Logo Frame */}
      <div className="w-full h-[120px] sm:h-[136px] bg-white/95 rounded-[18px] border border-[#063522]/12 shadow-[0_8px_26px_rgba(6,53,34,0.07)] group-hover:shadow-[0_16px_38px_rgba(6,53,34,0.14)] group-hover:border-[#063522]/30 group-hover:-translate-y-1 transition-all duration-300 p-4 flex items-center justify-center backdrop-blur-sm">
        <div className="relative w-full h-full">
          <Image
            src={partner.src}
            alt={partner.alt}
            fill
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 240px"
            className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </div>
    </div>
  );
}

function ScrollingPartnerCard({ logo }: { logo: SponsorLogoItem }) {
  return (
    <div className="group relative w-[235px] sm:w-[265px] h-[168px] sm:h-[182px] bg-white/95 rounded-[20px] border border-[#063522]/10 shadow-[0_8px_30px_rgba(6,53,34,0.06)] hover:shadow-[0_16px_40px_rgba(6,53,34,0.14)] hover:border-[#063522]/30 hover:-translate-y-1 transition-all duration-300 p-4 sm:p-5 flex flex-col items-center justify-between shrink-0 select-none backdrop-blur-sm">
      {/* Category Label */}
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#063522]/5 border border-[#063522]/10 text-[9.5px] sm:text-[10px] font-sans font-bold tracking-[0.14em] text-[#063522]/85 uppercase text-center line-clamp-1">
        {logo.tier}
      </span>

      {/* Logo container */}
      <div className="relative w-full flex-1 min-h-0 flex items-center justify-center my-2">
        <Image
          src={logo.src}
          alt={logo.alt}
          fill
          sizes="265px"
          className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Partner Name */}
      <span className="text-[11px] font-sans font-semibold text-[#063522]/75 tracking-wide text-center line-clamp-1">
        {logo.name}
      </span>
    </div>
  );
}

export default function SponsorsSection() {
  const x = useMotionValue(0);
  const isHovered = useRef(false);
  const isAnimating = useRef(false);

  // Layout math for seamless continuous loop
  const cardWidth = 265;
  const gap = 24;
  const itemWidth = cardWidth + gap;
  const totalItems = sponsorLogos.length;
  const contentWidth = itemWidth * totalItems;
  const speed = 42; // px per second

  // Repeat logos 3 times for seamless wrapping
  const duplicatedSponsors = [...sponsorLogos, ...sponsorLogos, ...sponsorLogos];

  const singleSpecialized = specializedPartners.filter(
    (p) => p.tier !== "International Media Partner"
  );
  const internationalMedia = specializedPartners.filter(
    (p) => p.tier === "International Media Partner"
  );

  // Infinite scroll loop
  useAnimationFrame((_, delta) => {
    if (isHovered.current || isAnimating.current) return;

    let currentX = x.get() - speed * (delta / 1000);
    if (currentX <= -contentWidth) {
      currentX += contentWidth;
    }
    x.set(currentX);
  });

  const handlePrev = () => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    let currentX = x.get();
    const jumpAmount = itemWidth * 2;

    if (currentX + jumpAmount > 0) {
      currentX -= contentWidth;
      x.set(currentX);
    }

    animate(x, currentX + jumpAmount, {
      type: "tween",
      duration: 0.65,
      ease: EASE_CUBIC,
      onComplete: () => {
        isAnimating.current = false;
      },
    });
  };

  const handleNext = () => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    let currentX = x.get();
    const jumpAmount = itemWidth * 2;

    if (currentX - jumpAmount < -contentWidth) {
      currentX += contentWidth;
      x.set(currentX);
    }

    animate(x, currentX - jumpAmount, {
      type: "tween",
      duration: 0.65,
      ease: EASE_CUBIC,
      onComplete: () => {
        isAnimating.current = false;
      },
    });
  };

  return (
    <section
      id="sponsors"
      aria-label="Our Sponsors & Enablers"
      className="relative w-full bg-[#F5CB62] text-[#063522] py-20 sm:py-28 overflow-hidden select-none"
    >
      {/* Background radial gradient & noise */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#F6D378] via-[#F5CB62] to-[#E3B84A] z-0" />
      <div
        className="absolute inset-0 z-0 opacity-[0.06] mix-blend-multiply pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-white/15 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#D4A33B]/25 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Header Container */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 mb-10 sm:mb-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#063522]/15">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[12px] font-sans font-bold tracking-[0.24em] text-[#6B4A16] uppercase">
                PARTNER FOR IMPACT
              </span>
            </div>
            <h2 className="font-editorial text-[48px] sm:text-[64px] lg:text-[76px] font-medium leading-[0.95] text-[#063522] tracking-tight">
              Our Enablers
            </h2>
            <p className="font-sans text-[16px] sm:text-[18px] text-[#063522]/80 font-normal mt-3 max-w-[540px]">
              Thanks to the visionary organisations and partners that make EMERGE AURO possible.
            </p>
          </div>

          {/* Navigation Arrows for Scrolling Strip */}
          <div className="flex items-center gap-3 self-end md:self-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous sponsors"
              className="w-11 h-11 rounded-full border border-[#063522]/20 flex items-center justify-center text-[#063522] hover:bg-[#063522] hover:text-[#F5CB62] hover:border-[#063522] transition-colors duration-200 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next sponsors"
              className="w-11 h-11 rounded-full border border-[#063522]/20 flex items-center justify-center text-[#063522] hover:bg-[#063522] hover:text-[#F5CB62] hover:border-[#063522] transition-colors duration-200 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* ── TIER 1: TOP SPONSORS (5-Column Reference Hierarchy) ── */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 mb-12 sm:mb-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 items-end">
          {topSponsors.map((partner) => (
            <TopSponsorCard key={partner.id} partner={partner} />
          ))}
        </div>
      </div>

      {/* ── TIER 2: HORIZONTAL INFINITE SCROLL CAROUSEL (ALL PARTNERS & ENABLERS) ── */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 mb-4">
        <div className="flex items-center justify-center gap-4">
          <div className="h-[1px] flex-1 bg-[#063522]/15" />
          <span className="text-[11px] sm:text-[12px] font-sans font-bold tracking-[0.26em] text-[#6B4A16] uppercase">
            PARTNERS &amp; ENABLERS
          </span>
          <div className="h-[1px] flex-1 bg-[#063522]/15" />
        </div>
      </div>

      <div
        className="relative w-full z-10 cursor-grab active:cursor-grabbing overflow-hidden py-4"
        onMouseEnter={() => {
          isHovered.current = true;
        }}
        onMouseLeave={() => {
          isHovered.current = false;
        }}
        onTouchStart={() => {
          isHovered.current = true;
        }}
        onTouchEnd={() => {
          isHovered.current = false;
        }}
      >
        {/* Soft edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#F5CB62] to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#F5CB62] to-transparent z-20 pointer-events-none" />

        <motion.div
          style={{ x }}
          className="flex gap-6 items-center px-4"
        >
          {duplicatedSponsors.map((logo, idx) => (
            <ScrollingPartnerCard key={`${logo.id}-${idx}`} logo={logo} />
          ))}
        </motion.div>
      </div>

      {/* ── TIER 3: SPECIALIZED & MEDIA PARTNERS ROW ── */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-[#063522]/15">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-6 items-end">
          {singleSpecialized.map((partner) => (
            <div
              key={partner.id}
              className="group flex flex-col items-center text-center"
            >
              <div className="min-h-[30px] flex items-end justify-center mb-2 px-1">
                <span className="text-[10px] sm:text-[10.5px] font-sans font-bold tracking-[0.14em] text-[#063522] uppercase leading-tight">
                  {partner.tier}
                </span>
              </div>
              <div className="w-full h-[100px] sm:h-[110px] bg-white/95 rounded-[16px] border border-[#063522]/12 shadow-[0_6px_22px_rgba(6,53,34,0.06)] group-hover:shadow-[0_14px_34px_rgba(6,53,34,0.13)] group-hover:-translate-y-1 transition-all duration-300 p-3.5 flex items-center justify-center">
                <div className="relative w-full h-full">
                  <Image
                    src={partner.src}
                    alt={partner.alt}
                    fill
                    sizes="(max-width: 640px) 80vw, 220px"
                    className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          ))}

          {/* International Media Partners (2 logos grouped under shared heading) */}
          <div className="sm:col-span-2 lg:col-span-2 flex flex-col items-center text-center">
            <div className="min-h-[30px] flex items-end justify-center mb-2 px-1">
              <span className="text-[10px] sm:text-[10.5px] font-sans font-bold tracking-[0.14em] text-[#063522] uppercase leading-tight">
                INTERNATIONAL MEDIA PARTNERS
              </span>
            </div>
            <div className="w-full grid grid-cols-2 gap-3">
              {internationalMedia.map((partner) => (
                <div
                  key={partner.id}
                  className="group h-[100px] sm:h-[110px] bg-white/95 rounded-[16px] border border-[#063522]/12 shadow-[0_6px_22px_rgba(6,53,34,0.06)] hover:shadow-[0_14px_34px_rgba(6,53,34,0.13)] hover:-translate-y-1 transition-all duration-300 p-3.5 flex items-center justify-center"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={partner.src}
                      alt={partner.alt}
                      fill
                      sizes="(max-width: 640px) 45vw, 200px"
                      className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
