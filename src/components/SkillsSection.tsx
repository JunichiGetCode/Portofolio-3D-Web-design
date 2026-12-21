"use client";

import { useEffect, useRef, useState } from "react";
import AnimateOnScroll from "./AnimateOnScroll";
import { useLanguage } from "@/context/LanguageContext";

interface SkillsSectionProps {
  inModal?: boolean;
}

const DECK_ACCENTS = ["#FFE600", "#00D2FF", "#00F08B", "#FF3366"];

export default function SkillsSection({ inModal = false }: SkillsSectionProps) {
  const { data, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeCardIdx, setActiveCardIdx] = useState<number>(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const categories = data.skills.categories;

  const filteredCategories = categories.filter((cat) => {
    if (selectedCategory === "all") return true;
    return cat.id === selectedCategory;
  });

  // Track which stacked discipline card is currently active/pinned while scrolling
  useEffect(() => {
    if (inModal) return;

    let rafId = 0;

    const updateActiveDeckCard = () => {
      rafId = 0;
      const triggerY = Math.min(260, window.innerHeight * 0.35);
      let current = 0;
      for (let i = 0; i < filteredCategories.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = i;
        }
      }
      setActiveCardIdx(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActiveDeckCard);
    };

    updateActiveDeckCard();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [inModal, filteredCategories.length]);

  const handleSelectCategory = (id: string) => {
    setSelectedCategory(id);
    setActiveCardIdx(0);
  };

  const jumpToDeckCard = (idx: number) => {
    const el = cardRefs.current[idx];
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 108;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const activeCategory = filteredCategories[Math.min(activeCardIdx, Math.max(0, filteredCategories.length - 1))];

  // Inside 3D Room Modal: clean compact 2-column grid
  if (inModal) {
    return (
      <section id="skills" className="relative py-16 md:py-24 bg-[#0D0D12] border-b-3 border-black neo-grid-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateOnScroll className="text-center mb-12">
            <div className="inline-block px-3.5 py-1 text-xs font-mono font-black tracking-widest uppercase bg-[#00F08B] text-black border-2 border-black shadow-[3px_3px_0px_#000] mb-4">
              [SECTION: 03] {"//"} {data.skills.badge}
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase font-sans tracking-tight mb-4">
              {data.skills.title1}{" "}
              <span className="inline-block bg-[#FFE600] text-black px-3 py-0.5 border-3 border-black shadow-[4px_4px_0px_#000] rotate-1">
                {data.skills.title2}
              </span>
            </h2>
            <p className="max-w-2xl mx-auto text-zinc-300 text-sm sm:text-base font-medium">
              {data.skills.subtitle}
            </p>
          </AnimateOnScroll>

          <div className="flex items-center justify-center gap-2.5 mb-12 flex-wrap">
            <button
              onClick={() => handleSelectCategory("all")}
              className={`neo-btn px-4 py-2 text-xs font-mono uppercase cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-[#FFE600] text-black shadow-[4px_4px_0px_#000]"
                  : "bg-[#171720] text-zinc-300 hover:text-white"
              }`}
            >
              {language === "id" ? "SEMUA BIDANG" : "ALL DISCIPLINES"}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleSelectCategory(cat.id)}
                className={`neo-btn px-4 py-2 text-xs font-mono uppercase cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[#FFE600] text-black shadow-[4px_4px_0px_#000]"
                    : "bg-[#171720] text-zinc-300 hover:text-white"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {filteredCategories.map((cat, catIndex) => (
              <AnimateOnScroll
                key={cat.id}
                animation="animate-scale-in"
                delay={catIndex % 2 === 0 ? "delay-100" : "delay-200"}
              >
                <div className="h-full bg-[#171720] border-3 border-black shadow-[6px_6px_0px_#000] p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3 border-b-2 border-black pb-3">
                      <h3 className="text-xl font-black text-white font-sans uppercase">
                        {cat.title}
                      </h3>
                      <span className="w-8 h-8 bg-[#FFE600] text-black border-2 border-black flex items-center justify-center text-xs font-mono font-black shadow-[2px_2px_0px_#000]">
                        0{catIndex + 1}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-300 font-mono mb-6">
                      {"//"} {cat.description}
                    </p>
                    <div className="space-y-3">
                      {cat.skills.map((skill, sIdx) => (
                        <div
                          key={sIdx}
                          className="p-3.5 bg-[#0D0D12] border-2 border-black shadow-[2px_2px_0px_#000] hover:shadow-[4px_4px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="font-mono font-black text-sm text-white">
                              {skill.name}
                            </span>
                            <span className="text-[10px] font-mono font-black px-2 py-0.5 bg-[#00D2FF] text-black border border-black uppercase">
                              {skill.tag}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                            {skill.focus}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t-2 border-black flex items-center justify-between text-xs font-mono text-zinc-400 font-bold">
                    <span>{language === "id" ? "SIAP PRODUKSI" : "PRODUCTION READY"}</span>
                    <span className="text-[#00F08B]">{language === "id" ? "TERUJI DI PROYEK ★" : "STACK CERTIFIED ★"}</span>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Main Portfolio: Split-Screen Pinned Stacking Card Deck
  return (
    <section
      id="skills"
      className="relative z-20 py-20 md:py-28 bg-[#0D0D12] border-b-3 border-black neo-grid-dark-bg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Pinned Control Header & Active Deck Telemetry (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 self-start">
            <AnimateOnScroll>
              <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-mono font-black tracking-widest uppercase bg-[#00F08B] text-black border-2 border-black shadow-[3px_3px_0px_#000] mb-4">
                <span>[SECTION: 03] {"//"} {data.skills.badge}</span>
                <span className="px-1.5 py-0.5 bg-black text-[#FFE600] text-[9px]">
                  PINNED::DECK
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black text-white uppercase font-sans tracking-tight leading-[1.08] mb-4">
                {data.skills.title1}{" "}
                <span className="inline-block bg-[#FFE600] text-black px-3 py-0.5 border-3 border-black shadow-[4px_4px_0px_#000] rotate-1 mt-1">
                  {data.skills.title2}
                </span>
              </h2>

              <p className="text-zinc-300 text-sm sm:text-base font-medium leading-relaxed mb-6">
                {data.skills.subtitle}
              </p>

              {/* Category Filter Row */}
              <div className="flex flex-wrap gap-2 mb-6">
                <button
                  onClick={() => handleSelectCategory("all")}
                  className={`neo-btn px-3.5 py-2 text-[11px] font-mono uppercase cursor-pointer ${
                    selectedCategory === "all"
                      ? "bg-[#FFE600] text-black shadow-[4px_4px_0px_#000]"
                      : "bg-[#171720] text-zinc-300 hover:text-white"
                  }`}
                >
                  {language === "id" ? "SEMUA" : "ALL"} ({categories.length})
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`neo-btn px-3.5 py-2 text-[11px] font-mono uppercase cursor-pointer ${
                      selectedCategory === cat.id
                        ? "bg-[#FFE600] text-black shadow-[4px_4px_0px_#000]"
                        : "bg-[#171720] text-zinc-300 hover:text-white"
                    }`}
                  >
                    {cat.id}
                  </button>
                ))}
              </div>

              {/* Pinned Deck Status Telemetry Card */}
              <div className="p-4 bg-[#171720] border-3 border-black shadow-[6px_6px_0px_#000]">
                <div className="flex items-center justify-between pb-2.5 mb-3 border-b-2 border-black">
                  <span className="text-[10px] font-mono font-black uppercase tracking-widest text-zinc-400">
                    {language === "id" ? "KARTU AKTIF DI TUMPUKAN" : "ACTIVE STACK LAYER"}
                  </span>
                  <span className="px-2 py-0.5 bg-[#FFE600] text-black border border-black font-mono text-[10px] font-black tabular-nums">
                    0{Math.min(activeCardIdx + 1, filteredCategories.length)} / 0{filteredCategories.length}
                  </span>
                </div>

                {activeCategory && (
                  <p className="font-sans font-black text-sm text-white uppercase mb-3">
                    {activeCategory.title}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-2">
                  {filteredCategories.map((cat, idx) => {
                    const isActive = idx === activeCardIdx;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => jumpToDeckCard(idx)}
                        className={`px-2.5 py-1.5 text-left font-mono text-[10px] font-black uppercase border-2 border-black transition-all cursor-pointer truncate ${
                          isActive
                            ? "bg-[#00F08B] text-black shadow-[2px_2px_0px_#000] -translate-y-0.5"
                            : "bg-[#0D0D12] text-zinc-400 hover:text-white hover:bg-black"
                        }`}
                      >
                        0{idx + 1} {"//"} {cat.id}
                      </button>
                    );
                  })}
                </div>
              </div>
            </AnimateOnScroll>
          </div>

          {/* Right Column: Pinned Stacking Brutalist Cards (7 cols) */}
          <div className="lg:col-span-7 space-y-8 pb-8">
            {filteredCategories.map((cat, catIndex) => {
              const accent = DECK_ACCENTS[catIndex % DECK_ACCENTS.length];
              return (
                <div
                  key={cat.id}
                  ref={(el) => {
                    cardRefs.current[catIndex] = el;
                  }}
                  className="sticky scroll-pin-stack-card"
                  style={{
                    top: `${96 + catIndex * 18}px`,
                    zIndex: 10 + catIndex,
                  }}
                >
                  <div className="bg-[#171720] border-3 border-black shadow-[7px_7px_0px_#000] p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      {/* Top Color Accent Strip + Title */}
                      <div className="flex items-center justify-between gap-3 mb-3 border-b-3 border-black pb-3.5">
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="w-9 h-9 text-black border-2 border-black flex items-center justify-center text-xs font-mono font-black shadow-[2px_2px_0px_#000] flex-shrink-0"
                            style={{ backgroundColor: accent }}
                          >
                            0{catIndex + 1}
                          </span>
                          <h3 className="text-lg sm:text-xl font-black text-white font-sans uppercase truncate">
                            {cat.title}
                          </h3>
                        </div>
                        <span className="hidden sm:inline-block px-2 py-0.5 bg-black text-zinc-300 border border-black font-mono text-[10px] font-bold uppercase flex-shrink-0">
                          LAYER 0{catIndex + 1}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-300 font-mono mb-5">
                        {"//"} {cat.description}
                      </p>

                      {/* Skills Items in Compact 2x2 Grid so full card fits comfortably when pinned */}
                      <div className="grid sm:grid-cols-2 gap-3">
                        {cat.skills.map((skill, sIdx) => (
                          <div
                            key={sIdx}
                            className="p-3.5 bg-[#0D0D12] border-2 border-black shadow-[3px_3px_0px_#000] hover:shadow-[5px_5px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
                          >
                            <div className="flex items-center justify-between gap-2 mb-1.5">
                              <span className="font-mono font-black text-xs sm:text-sm text-white">
                                {skill.name}
                              </span>
                              <span
                                className="text-[9px] font-mono font-black px-1.5 py-0.5 text-black border border-black uppercase flex-shrink-0"
                                style={{ backgroundColor: accent }}
                              >
                                {skill.tag}
                              </span>
                            </div>
                            <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                              {skill.focus}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Category Tape */}
                    <div className="mt-5 pt-3.5 border-t-2 border-black flex items-center justify-between text-xs font-mono text-zinc-400 font-bold">
                      <span>{language === "id" ? "SIAP PRODUKSI" : "PRODUCTION READY"}</span>
                      <span className="text-[#00F08B]">{language === "id" ? "TERUJI DI PROYEK ★" : "STACK CERTIFIED ★"}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
