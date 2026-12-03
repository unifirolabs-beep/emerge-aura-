"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Search,
  X,
  Users,
  Building2,
  MapPin,
  CalendarDays,
  Award,
  Download,
  Mail,
} from "lucide-react";
import { speakers, Speaker } from "@/data/speaker";
import {
  dayWiseSessions,
  roundTables,
  allConclaveSpeakers,
  PanelSession,
  PanelSpeaker,
} from "@/data/dayWiseSpeakers";

interface ModalSpeaker {
  id?: string;
  name: string;
  designation: string;
  img?: string;
  initials?: string;
  role?: "MODERATOR" | "PANELLIST" | "SPEAKER";
  sessionTopic?: string;
  dayLabel?: string;
}

const EASE_CUBIC: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function SpeakersDirectory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpeaker, setSelectedSpeaker] = useState<ModalSpeaker | null>(
    null
  );

  // Filter "Who you will hear" speakers by search query
  const filteredSpeakers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return speakers;
    return speakers.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.designation.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Filter Panel Discussions by search query
  const mergeSessions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dayWiseSessions
      .filter((s) => s.day === "dec5")
      .filter((s) => {
        if (!q) return true;
        return (
          s.topic.toLowerCase().includes(q) ||
          s.speakers.some(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.designation.toLowerCase().includes(q)
          )
        );
      });
  }, [searchQuery]);

  const emergeSessions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dayWiseSessions
      .filter((s) => s.day === "dec6")
      .filter((s) => {
        if (!q) return true;
        return (
          s.topic.toLowerCase().includes(q) ||
          s.speakers.some(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.designation.toLowerCase().includes(q)
          )
        );
      });
  }, [searchQuery]);

  // Filter Round Tables by search query
  const filteredRoundTables = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return roundTables;
    return roundTables.filter(
      (rt) =>
        rt.topic.toLowerCase().includes(q) ||
        rt.participants.toLowerCase().includes(q) ||
        rt.moderators.some(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.designation.toLowerCase().includes(q)
        )
    );
  }, [searchQuery]);

  const renderPanelBlock = (session: PanelSession) => (
    <div key={session.id} className="space-y-4">
      <h3 className="font-editorial text-[20px] sm:text-[22px] font-semibold text-[#073B2A] leading-snug pb-2 border-b border-[#C9A15B]/60">
        {session.topic}
      </h3>

      <div className="space-y-3.5">
        {session.speakers.map((spk: PanelSpeaker) => {
          const isMod = spk.role === "MODERATOR";
          const imgSrc = spk.img
            ? spk.img.startsWith("/")
              ? spk.img
              : `/${spk.img}`
            : null;

          return (
            <div
              key={spk.id}
              onClick={() =>
                setSelectedSpeaker({
                  id: spk.id,
                  name: spk.name,
                  designation: spk.designation,
                  img: spk.img,
                  initials: spk.initials,
                  role: spk.role,
                  sessionTopic: session.topic,
                  dayLabel: `${session.dayLabel} • ${session.trackName}`,
                })
              }
              className="group flex items-start gap-3.5 p-2.5 -mx-2.5 rounded-xl hover:bg-white/80 transition-colors cursor-pointer"
            >
              {/* Gold-bordered Portrait */}
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white border-[1.5px] border-[#C9A15B] overflow-hidden shrink-0 shadow-2xs flex items-center justify-center">
                {imgSrc ? (
                  <Image
                    src={imgSrc}
                    alt={spk.name}
                    fill
                    sizes="64px"
                    className="object-contain object-bottom group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <span className="font-editorial text-lg font-bold text-[#073B2A]">
                    {spk.initials || spk.name.slice(0, 2).toUpperCase()}
                  </span>
                )}
              </div>

              {/* Role + Name + Designation */}
              <div className="min-w-0 flex-1 pt-0.5">
                <span
                  className={`block text-[10px] font-sans font-bold tracking-[0.18em] uppercase mb-0.5 ${
                    isMod ? "text-[#8C6D34]" : "text-[#5A6D61]"
                  }`}
                >
                  {spk.role}
                </span>
                <h4 className="font-sans text-[14px] sm:text-[15px] font-bold text-[#073B2A] group-hover:text-[#8C6D34] transition-colors leading-snug">
                  {spk.name}
                </h4>
                <p className="font-sans text-[12px] sm:text-[12.5px] text-[#42544A] leading-snug mt-0.5">
                  {spk.designation}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <section
      aria-label="All Speakers Directory, Panel Discussions, and Round Tables"
      className="relative w-full min-h-screen bg-[#F4F0E6] text-[#10251D] pt-28 sm:pt-36 pb-24 sm:pb-32 px-4 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Background Decorative Auras */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C9A15B]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 -left-32 w-[450px] h-[450px] bg-[#073B2A]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* ========================================================
            1. BREADCRUMB & TOP CONTROLS
            ======================================================== */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <Link
            href="/#speakers"
            className="group inline-flex items-center gap-2 text-xs font-sans font-semibold tracking-wider uppercase text-[#8C6D34] hover:text-[#073B2A] transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to Home / Speakers</span>
          </Link>

          <a
            href="/EMERGE-AURO-2026-Speakers.pdf"
            download="EMERGE-AURO-2026-Speakers.pdf"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#073B2A] text-[#FAF8F2] hover:bg-[#042017] border border-[#C9A15B]/50 hover:border-[#C9A15B] font-sans text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-sm hover:-translate-y-0.5"
          >
            <Download className="w-4 h-4 text-[#C9A15B] transition-transform duration-300 group-hover:translate-y-0.5" />
            <span>Download Speakers PDF</span>
          </a>
        </div>

        {/* ========================================================
            2. SECTION 1 HEADER: SPEAKERS · CONFIRMED AND PROSPECTIVE
            ======================================================== */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-[#10251D]/10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_CUBIC }}
            className="max-w-3xl"
          >
            <span className="block text-[11px] sm:text-xs font-sans font-bold tracking-[0.26em] text-[#8C6D34] uppercase mb-2.5">
              SPEAKERS · CONFIRMED AND PROSPECTIVE
            </span>

            <h1 className="font-editorial text-[42px] sm:text-[56px] lg:text-[66px] font-semibold leading-[1.05] text-[#073B2A] tracking-tight mb-3">
              Who you will hear
            </h1>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mt-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/85 border border-[#C9A15B]/30 text-xs font-medium text-[#10251D] shadow-2xs">
                <Users className="w-3.5 h-3.5 text-[#8C6D34]" />
                <span>{allConclaveSpeakers.length} Total Speakers &amp; Panellists</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/85 border border-[#C9A15B]/30 text-xs font-medium text-[#10251D] shadow-2xs">
                <CalendarDays className="w-3.5 h-3.5 text-[#8C6D34]" />
                <span>5 Panel Tracks · 4 Round Tables</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/85 border border-[#C9A15B]/30 text-xs font-medium text-[#10251D] shadow-2xs">
                <MapPin className="w-3.5 h-3.5 text-[#8C6D34]" />
                <span>Bharat Nivas, Auroville</span>
              </div>
            </div>
          </motion.div>

          {/* Search Input */}
          <div className="w-full lg:w-96">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C6D34]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search speaker, topic, or role..."
                aria-label="Search speakers"
                className="w-full pl-11 pr-10 py-3 rounded-full bg-white border border-[#E3D9C3] focus:border-[#C9A15B] focus:ring-2 focus:ring-[#C9A15B]/20 text-sm text-[#10251D] placeholder:text-[#5A6D61]/60 outline-none transition-all shadow-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#EAE2D2] hover:bg-[#C9A15B] text-[#10251D] hover:text-white flex items-center justify-center transition-colors text-xs"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ========================================================
            3. PART 1: "WHO YOU WILL HEAR" 6-COLUMN PORTRAIT GRID
            ======================================================== */}
        <div className="mt-12">
          {filteredSpeakers.length === 0 ? (
            <div className="py-12 text-center bg-white/70 rounded-2xl border border-[#E3D9C3] max-w-md mx-auto">
              <p className="font-editorial text-xl text-[#073B2A] mb-1">
                No speakers matched &quot;{searchQuery}&quot;
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="mt-3 px-5 py-2 rounded-full bg-[#073B2A] text-white text-xs font-semibold uppercase tracking-wider"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-5 gap-y-9 justify-items-center">
              {filteredSpeakers.map((spk: Speaker, idx: number) => {
                const imgSrc = spk.img
                  ? spk.img.startsWith("/")
                    ? spk.img
                    : `/${spk.img}`
                  : null;

                return (
                  <motion.div
                    key={spk.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(idx * 0.025, 0.35),
                      ease: EASE_CUBIC,
                    }}
                    onClick={() =>
                      setSelectedSpeaker({
                        id: spk.id,
                        name: spk.name,
                        designation: spk.designation,
                        img: spk.img,
                        role: "SPEAKER",
                      })
                    }
                    className="group w-full max-w-[185px] flex flex-col items-center text-center cursor-pointer"
                  >
                    {/* Gold-bordered Portrait Frame */}
                    <div className="relative w-[108px] h-[108px] sm:w-[116px] sm:h-[116px] rounded-[20px] bg-white border-2 border-[#C9A15B] shadow-[0_6px_20px_rgba(7,59,42,0.06)] group-hover:shadow-[0_12px_28px_rgba(7,59,42,0.14)] group-hover:-translate-y-1 transition-all duration-300 overflow-hidden mb-3">
                      {imgSrc ? (
                        <Image
                          src={imgSrc}
                          alt={spk.name}
                          fill
                          sizes="120px"
                          className="object-contain object-bottom p-1 group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-editorial text-2xl font-bold text-[#073B2A]">
                          {spk.name.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>

                    {/* Speaker Name */}
                    <h2 className="font-sans text-[13.5px] sm:text-[14.5px] font-bold text-[#073B2A] group-hover:text-[#8C6D34] transition-colors leading-snug mb-1">
                      {spk.name}
                    </h2>

                    {/* Speaker Designation */}
                    <p className="font-sans text-[11.5px] sm:text-[12px] text-[#42544A] leading-snug">
                      {spk.designation}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* ========================================================
            4. PART 2: PANEL DISCUSSIONS · "VOICES SHAPING THE CONVERSATION"
            ======================================================== */}
        <div
          id="day-wise-sessions"
          className="mt-20 sm:mt-28 pt-14 border-t border-[#C9A15B]/35"
        >
          <div className="mb-10">
            <span className="block text-[11px] sm:text-xs font-sans font-bold tracking-[0.26em] text-[#8C6D34] uppercase mb-2">
              PANEL DISCUSSIONS · 5 AND 6 DECEMBER
            </span>
            <h2 className="font-editorial text-[36px] sm:text-[48px] lg:text-[54px] font-semibold leading-[1.06] text-[#073B2A] tracking-tight">
              Voices shaping the conversation
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            {/* LEFT COLUMN: SATURDAY 5 DECEMBER · MERGE */}
            <div className="space-y-8">
              <div className="rounded-xl bg-[#2A7B4C] text-white px-5 py-3.5 shadow-sm">
                <span className="block text-[10px] font-sans font-bold tracking-[0.22em] uppercase text-white/85">
                  SATURDAY 5 DECEMBER
                </span>
                <span className="font-editorial text-[26px] font-semibold leading-tight">
                  Merge
                </span>
              </div>

              <div className="space-y-9">
                {mergeSessions.length > 0 ? (
                  mergeSessions.map(renderPanelBlock)
                ) : (
                  <p className="text-sm text-[#5A6D61] italic">
                    No Saturday panels match your filter.
                  </p>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: SUNDAY 6 DECEMBER · EMERGE */}
            <div className="space-y-8">
              <div className="rounded-xl bg-[#8C6D23] text-white px-5 py-3.5 shadow-sm">
                <span className="block text-[10px] font-sans font-bold tracking-[0.22em] uppercase text-white/85">
                  SUNDAY 6 DECEMBER
                </span>
                <span className="font-editorial text-[26px] font-semibold leading-tight">
                  Emerge
                </span>
              </div>

              <div className="space-y-9">
                {emergeSessions.length > 0 ? (
                  emergeSessions.map(renderPanelBlock)
                ) : (
                  <p className="text-sm text-[#5A6D61] italic">
                    No Sunday panels match your filter.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            5. PART 3: ROUND TABLES · "AROUND THE TABLE"
            ======================================================== */}
        <div
          id="round-tables"
          className="mt-20 sm:mt-28 pt-14 border-t border-[#C9A15B]/35"
        >
          <div className="mb-8 sm:mb-10">
            <span className="block text-[11px] sm:text-xs font-sans font-bold tracking-[0.26em] text-[#8C6D34] uppercase mb-2">
              ROUND TABLES · 5 AND 6 DECEMBER
            </span>
            <h2 className="font-editorial text-[36px] sm:text-[48px] lg:text-[54px] font-semibold leading-[1.06] text-[#073B2A] tracking-tight mb-2">
              Around the table
            </h2>
            <p className="font-sans text-[14.5px] sm:text-[16px] text-[#42544A]">
              Four round tables bring industry, CSR leads, institutions and
              founders to the same table.
            </p>
          </div>

          <div className="space-y-6">
            {filteredRoundTables.map((rt) => (
              <div
                key={rt.id}
                className="rounded-2xl bg-white border border-[#E3D9C3] shadow-[0_6px_24px_rgba(7,59,42,0.05)] overflow-hidden"
              >
                {/* Colored Header Bar */}
                <div
                  className="px-5 sm:px-6 py-2.5 flex items-center justify-between text-white text-[10.5px] sm:text-[11px] font-sans font-bold tracking-[0.2em] uppercase"
                  style={{ backgroundColor: rt.headerBg }}
                >
                  <span>{rt.badgeLabel}</span>
                  <span>{rt.venueLabel}</span>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-7 flex flex-col sm:flex-row gap-4 sm:gap-7 items-start">
                  {/* Large Gold Number */}
                  <div className="font-editorial text-[42px] sm:text-[52px] font-bold leading-none text-[#C9A15B] shrink-0 select-none">
                    {rt.number}
                  </div>

                  {/* Topic, Moderators & Participants */}
                  <div className="flex-1 min-w-0 space-y-5">
                    <h3 className="font-editorial text-[22px] sm:text-[26px] font-semibold text-[#073B2A] leading-snug">
                      {rt.topic}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-[#C9A15B]/30">
                      {/* Moderators */}
                      <div className="space-y-3">
                        {rt.moderators.map((mod) => {
                          const imgSrc = mod.img
                            ? mod.img.startsWith("/")
                              ? mod.img
                              : `/${mod.img}`
                            : null;
                          const isTba = mod.name
                            .toLowerCase()
                            .includes("to be announced");

                          return (
                            <div
                              key={mod.id}
                              onClick={() => {
                                if (isTba) return;
                                setSelectedSpeaker({
                                  id: mod.id,
                                  name: mod.name,
                                  designation: mod.designation,
                                  img: mod.img,
                                  role: "MODERATOR",
                                  sessionTopic: rt.topic,
                                  dayLabel: `${rt.badgeLabel} • ${rt.venueLabel}`,
                                });
                              }}
                              className={`flex items-start gap-3 ${
                                !isTba ? "cursor-pointer group" : ""
                              }`}
                            >
                              {imgSrc && (
                                <div className="relative w-14 h-14 rounded-xl bg-[#FAF8F2] border-[1.5px] border-[#C9A15B] overflow-hidden shrink-0">
                                  <Image
                                    src={imgSrc}
                                    alt={mod.name}
                                    fill
                                    sizes="56px"
                                    className="object-contain object-bottom group-hover:scale-105 transition-transform duration-300"
                                  />
                                </div>
                              )}
                              <div>
                                <span className="block text-[10px] font-sans font-bold tracking-[0.18em] text-[#8C6D34] uppercase mb-0.5">
                                  {mod.role}
                                </span>
                                <p className="font-sans text-[14px] font-bold text-[#073B2A] group-hover:text-[#8C6D34] transition-colors leading-snug">
                                  {mod.name}
                                </p>
                                {mod.designation && (
                                  <p className="font-sans text-[12px] text-[#42544A] leading-snug mt-0.5">
                                    {mod.designation}
                                  </p>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Participants */}
                      <div>
                        <span className="block text-[10px] font-sans font-bold tracking-[0.18em] text-[#8C6D34] uppercase mb-1">
                          PARTICIPANTS
                        </span>
                        <p className="font-sans text-[13.5px] font-semibold text-[#073B2A] leading-relaxed">
                          {rt.participants}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Callout Banner */}
          <div className="mt-8 rounded-2xl bg-[#073B2A] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md border border-[#C9A15B]/30">
            <div>
              <h3 className="font-editorial italic text-[22px] sm:text-[26px] font-medium text-white mb-1">
                Want a seat at one of these tables?
              </h3>
              <p className="font-sans text-[13.5px] sm:text-[14.5px] text-white/85">
                Write to{" "}
                <a
                  href="mailto:emergeauro@sectioninfin8.org"
                  className="text-[#F5CB62] font-semibold underline hover:text-white transition-colors"
                >
                  emergeauro@sectioninfin8.org
                </a>{" "}
                with the round table you would like to join.
              </p>
            </div>
            <a
              href="mailto:emergeauro@sectioninfin8.org?subject=Round%20Table%20Participation%20Request"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C9A15B] hover:bg-[#d8b16b] text-[#073B2A] text-xs font-bold uppercase tracking-wider shrink-0 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Request a Seat</span>
            </a>
          </div>
        </div>
      </div>

      {/* ========================================================
          6. SPEAKER DETAIL MODAL
          ======================================================== */}
      <AnimatePresence>
        {selectedSpeaker && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSpeaker(null)}
              className="fixed inset-0 bg-[#050E0B]/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: EASE_CUBIC }}
              className="relative w-full max-w-lg bg-[#FAF8F2] rounded-[24px] border border-[#C9A15B]/40 shadow-2xl p-6 sm:p-8 z-10 overflow-hidden text-[#10251D]"
            >
              <button
                type="button"
                onClick={() => setSelectedSpeaker(null)}
                aria-label="Close dialog"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white border border-[#C9A15B]/30 hover:border-[#C9A15B] text-[#10251D] hover:bg-[#073B2A] hover:text-white flex items-center justify-center transition-all duration-200 shadow-sm"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden bg-white border-2 border-[#C9A15B] shadow-md shrink-0">
                  {selectedSpeaker.img ? (
                    <Image
                      src={
                        selectedSpeaker.img.startsWith("/")
                          ? selectedSpeaker.img
                          : `/${selectedSpeaker.img}`
                      }
                      alt={selectedSpeaker.name}
                      fill
                      sizes="128px"
                      className="object-contain object-bottom drop-shadow-md"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#FAF4E6] font-editorial text-3xl font-bold text-[#8C6D34]">
                      {selectedSpeaker.initials ||
                        selectedSpeaker.name.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                </div>

                <div className="text-center sm:text-left flex-1">
                  {selectedSpeaker.role && (
                    <span
                      className={`inline-block text-[10px] font-sans font-bold tracking-[0.2em] uppercase px-2.5 py-0.5 rounded-full border mb-1.5 ${
                        selectedSpeaker.role === "MODERATOR"
                          ? "bg-[#C9A15B]/20 text-[#8C6D34] border-[#C9A15B]/40"
                          : selectedSpeaker.role === "PANELLIST"
                          ? "bg-[#073B2A]/10 text-[#073B2A] border-[#073B2A]/20"
                          : "bg-[#F8F5EE] text-[#8C6D34] border-[#C9A15B]/25"
                      }`}
                    >
                      {selectedSpeaker.role}
                    </span>
                  )}

                  <h3 className="font-editorial text-[24px] sm:text-[28px] font-semibold text-[#10251D] leading-tight mb-2">
                    {selectedSpeaker.name}
                  </h3>
                  <p className="font-sans text-sm sm:text-[14.5px] text-[#3D4C43] leading-relaxed">
                    {selectedSpeaker.designation}
                  </p>
                </div>
              </div>

              {selectedSpeaker.sessionTopic && (
                <div className="p-4 rounded-xl bg-white border border-[#C9A15B]/30 mb-5 space-y-1.5 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-[11px] font-sans font-bold text-[#8C6D34] uppercase tracking-wider">
                    <Award className="w-3.5 h-3.5" />
                    <span>Session</span>
                  </div>
                  <div className="font-editorial text-lg text-[#10251D] font-medium leading-snug">
                    {selectedSpeaker.sessionTopic}
                  </div>
                  {selectedSpeaker.dayLabel && (
                    <div className="text-xs font-sans text-[#5A6D61]">
                      {selectedSpeaker.dayLabel}
                    </div>
                  )}
                </div>
              )}

              <div className="p-4 rounded-xl bg-white border border-[#E3D9C3] mb-6 text-xs text-[#5A6D61] space-y-2">
                <div className="flex items-center gap-2 text-[#10251D] font-medium">
                  <Building2 className="w-4 h-4 text-[#8C6D34]" />
                  <span>
                    EMERGE AURO 2026 • Bharat&apos;s Conscious Capital Conclave
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#8C6D34]" />
                  <span>Venue: Bharat Nivas, Auroville &amp; Puducherry</span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedSpeaker(null)}
                  className="px-5 py-2.5 rounded-full bg-[#073B2A] text-[#FAF8F2] text-xs font-semibold tracking-wider uppercase hover:bg-[#05271C] border border-[#C9A15B]/40 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
