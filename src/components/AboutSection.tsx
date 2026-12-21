"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import AnimateOnScroll from "./AnimateOnScroll";
import Counter from "./Counter";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioConfig } from "@/config/portfolio.config";

interface AboutSectionProps {
  inModal?: boolean;
}

type ChapterKey = "bio" | "timeline" | "philosophy";

export default function AboutSection({ inModal = false }: AboutSectionProps) {
  const { data, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<ChapterKey>("bio");
  const [activeChapter, setActiveChapter] = useState<ChapterKey>("bio");

  const bioRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const philosophyRef = useRef<HTMLDivElement>(null);

  // Track which stacked story card is currently pinned/active during scroll
  useEffect(() => {
    if (inModal) return;

    let rafId = 0;

    const updateActiveChapter = () => {
      rafId = 0;
      const triggerY = Math.min(260, window.innerHeight * 0.35);
      const refs: { key: ChapterKey; el: HTMLDivElement | null }[] = [
        { key: "bio", el: bioRef.current },
        { key: "timeline", el: timelineRef.current },
        { key: "philosophy", el: philosophyRef.current },
      ];

      let current: ChapterKey = "bio";
      for (const item of refs) {
        if (!item.el) continue;
        const rect = item.el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = item.key;
        }
      }
      setActiveChapter(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActiveChapter);
    };

    updateActiveChapter();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [inModal]);

  const jumpToChapter = (chapter: ChapterKey) => {
    const map: Record<ChapterKey, HTMLDivElement | null> = {
      bio: bioRef.current,
      timeline: timelineRef.current,
      philosophy: philosophyRef.current,
    };
    const target = map[chapter];
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 104;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const chapterMeta: Record<ChapterKey, { index: string; accent: string; label: string }> = {
    bio: { index: "01", accent: "#FFE600", label: data.about.tabs.bio },
    timeline: { index: "02", accent: "#00D2FF", label: data.about.tabs.timeline },
    philosophy: { index: "03", accent: "#00F08B", label: data.about.tabs.philosophy },
  };

  return (
    <section
      id="about"
      className={`relative z-10 py-20 md:py-28 bg-[#0D0D12] border-b-3 border-black neo-grid-dark-bg ${
        !inModal ? "border-t-4 shadow-[0_-12px_0px_#000]" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <AnimateOnScroll className="text-center mb-16">
          <div className="inline-block px-3.5 py-1 text-xs font-mono font-black tracking-widest uppercase bg-[#00D2FF] text-black border-2 border-black shadow-[3px_3px_0px_#000] mb-4">
            [SECTION: 01] {"//"} {data.about.badge}
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase font-sans tracking-tight mb-4">
            {data.about.title1}{" "}
            <span className="inline-block bg-[#FFE600] text-black px-3 py-0.5 border-3 border-black shadow-[4px_4px_0px_#000] rotate-1">
              {data.about.title2}
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-zinc-300 text-sm sm:text-base font-medium">
            {data.about.subtitle}
          </p>
        </AnimateOnScroll>

        {/* About Main Layout */}
        <div className="grid lg:grid-cols-12 gap-10 items-start mb-16">
          {/* Left Column: Pinned Portrait & Identity (5 cols) */}
          <div className={`lg:col-span-5 ${!inModal ? "lg:sticky lg:top-24 self-start" : ""}`}>
            <AnimateOnScroll animation="animate-slide-in-left">
              <div className="relative mx-auto max-w-md w-full">
                {/* Hard Drop-Block Shadow Slab */}
                <div className="absolute inset-0 bg-[#FFE600] border-3 border-black translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4" />

                {/* Main Card */}
                <div className="relative border-3 border-black bg-[#171720] overflow-hidden">
                  <div className="relative w-full h-[340px] sm:h-[390px]">
                    <Image
                      src={portfolioConfig.personal.avatar}
                      alt={portfolioConfig.personal.name}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 1024px) 100vw, 450px"
                    />

                    {/* High-Contrast Bottom Plaque */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-black text-white border-t-3 border-black">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-base font-mono font-black text-[#FFE600] uppercase tracking-wide">
                          {portfolioConfig.personal.name}
                        </h3>
                        <span className="px-2 py-0.5 bg-[#00F08B] text-black font-mono text-[10px] font-black uppercase border border-black">
                          OPEN SOURCE
                        </span>
                      </div>
                      <p className="text-xs text-zinc-300 font-mono">
                        {portfolioConfig.personal.institution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Sticker */}
                <div className="absolute -top-3 -right-3 px-3 py-1 bg-[#FF3366] text-white border-2 border-black font-mono font-black text-xs uppercase shadow-[3px_3px_0px_#000] rotate-[3deg]">
                  FULL-STACK & 3D
                </div>
              </div>

              {/* Pinned Chapter Indicator (Scroll-Pinning Mode Only) */}
              {!inModal && (
                <div className="mt-8 mx-auto max-w-md w-full p-3.5 bg-[#171720] border-3 border-black shadow-[5px_5px_0px_#000]">
                  <div className="flex items-center justify-between mb-2.5 pb-2 border-b-2 border-black">
                    <span className="text-[10px] font-mono font-black uppercase tracking-widest text-zinc-400">
                      [PINNED::STORY_TRACKER]
                    </span>
                    <span
                      className="px-2 py-0.5 text-[10px] font-mono font-black text-black border border-black uppercase"
                      style={{ backgroundColor: chapterMeta[activeChapter].accent }}
                    >
                      CH {chapterMeta[activeChapter].index} / 03
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(["bio", "timeline", "philosophy"] as ChapterKey[]).map((key) => {
                      const isActive = activeChapter === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => jumpToChapter(key)}
                          className={`px-2 py-1.5 text-[11px] font-mono font-black uppercase border-2 border-black transition-all cursor-pointer truncate ${
                            isActive
                              ? "bg-[#FFE600] text-black shadow-[2px_2px_0px_#000] -translate-y-0.5"
                              : "bg-[#0D0D12] text-zinc-400 hover:text-white hover:bg-black"
                          }`}
                        >
                          {chapterMeta[key].index} {chapterMeta[key].label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </AnimateOnScroll>
          </div>

          {/* Right Column: Scroll-Pinned Stacked Story Cards (Main Page) OR Compact Tabs (Modal) */}
          {inModal ? (
            <AnimateOnScroll animation="animate-slide-in-right" className="lg:col-span-7">
              <div className="p-6 sm:p-8 bg-[#171720] border-3 border-black shadow-[6px_6px_0px_#000]">
                {/* Tab Navigation */}
                <div className="flex items-center gap-2 pb-4 mb-6 border-b-3 border-black overflow-x-auto">
                  {(["bio", "timeline", "philosophy"] as ChapterKey[]).map((key) => (
                    <button
                      key={key}
                      onClick={() => setActiveTab(key)}
                      className={`px-4 py-2 text-xs sm:text-sm font-mono font-black uppercase transition-all duration-150 cursor-pointer whitespace-nowrap border-2 border-black ${
                        activeTab === key
                          ? "bg-[#FFE600] text-black shadow-[3px_3px_0px_#000]"
                          : "bg-[#0D0D12] text-zinc-300 hover:text-white hover:bg-black"
                      }`}
                    >
                      {data.about.tabs[key]}
                    </button>
                  ))}
                </div>

                {activeTab === "bio" && (
                  <div className="space-y-4 animate-fade-in font-sans">
                    <p
                      className="text-zinc-200 text-sm sm:text-base leading-relaxed text-justify"
                      dangerouslySetInnerHTML={{ __html: data.about.bioParagraph1 }}
                    />
                    <p
                      className="text-zinc-200 text-sm sm:text-base leading-relaxed text-justify"
                      dangerouslySetInnerHTML={{ __html: data.about.bioParagraph2 }}
                    />
                  </div>
                )}

                {activeTab === "timeline" && (
                  <div className="space-y-4 animate-fade-in">
                    {data.about.timelineItems.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-[#0D0D12] border-2 border-black shadow-[3px_3px_0px_#000] relative"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                          <span className="text-xs font-mono font-black px-2 py-0.5 bg-[#FFE600] text-black border border-black">
                            {item.year}
                          </span>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-[#00D2FF] text-black border border-black uppercase">
                            {item.tag}
                          </span>
                        </div>
                        <h4 className="text-sm sm:text-base font-black text-white font-sans">
                          {item.title} — <span className="text-[#00F08B]">{item.institution}</span>
                        </h4>
                        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mt-1 text-justify">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "philosophy" && (
                  <div className="space-y-4 animate-fade-in">
                    {data.about.principles.map((p, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-[#0D0D12] border-2 border-black shadow-[3px_3px_0px_#000] flex items-start gap-3.5"
                      >
                        <div className="w-8 h-8 bg-[#FFE600] text-black border-2 border-black flex items-center justify-center flex-shrink-0 font-mono font-black text-sm">
                          0{idx + 1}
                        </div>
                        <div>
                          <h4 className="text-sm font-black text-white uppercase font-mono mb-1">{p.title}</h4>
                          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed text-justify">{p.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </AnimateOnScroll>
          ) : (
            <div className="lg:col-span-7 space-y-8 pb-6">
              {/* Stacked Card 01: Biography */}
              <div
                ref={bioRef}
                className="lg:sticky lg:top-24 z-10 p-6 sm:p-8 bg-[#171720] border-3 border-black shadow-[6px_6px_0px_#000] scroll-pin-stack-card"
              >
                <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b-3 border-black">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-1 bg-[#FFE600] text-black border-2 border-black font-mono text-xs font-black shadow-[2px_2px_0px_#000]">
                      01
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-white uppercase font-sans">
                      {data.about.tabs.bio}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#FFE600] uppercase">
                    [CHAPTER::PROFILE]
                  </span>
                </div>

                <div className="space-y-4 font-sans">
                  <p
                    className="text-zinc-200 text-sm sm:text-base leading-relaxed text-justify"
                    dangerouslySetInnerHTML={{ __html: data.about.bioParagraph1 }}
                  />
                  <p
                    className="text-zinc-200 text-sm sm:text-base leading-relaxed text-justify"
                    dangerouslySetInnerHTML={{ __html: data.about.bioParagraph2 }}
                  />

                  <div className="pt-3 flex flex-wrap gap-3">
                    <a
                      href="#contact"
                      className="neo-btn px-5 py-2.5 bg-[#FFE600] text-black text-xs hover:bg-[#FFF066]"
                    >
                      <span>{data.hero.contactMe}</span>
                      <span className="font-mono text-base font-black">→</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Stacked Card 02: Experience Timeline */}
              <div
                ref={timelineRef}
                className="lg:sticky lg:top-28 z-20 p-6 sm:p-8 bg-[#171720] border-3 border-black shadow-[6px_6px_0px_#000] scroll-pin-stack-card"
              >
                <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b-3 border-black">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-1 bg-[#00D2FF] text-black border-2 border-black font-mono text-xs font-black shadow-[2px_2px_0px_#000]">
                      02
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-white uppercase font-sans">
                      {data.about.tabs.timeline}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#00D2FF] uppercase">
                    [CHAPTER::JOURNEY]
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  {data.about.timelineItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 bg-[#0D0D12] border-2 border-black shadow-[3px_3px_0px_#000] flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1.5 mb-2 flex-wrap">
                          <span className="text-[10px] font-mono font-black px-2 py-0.5 bg-[#FFE600] text-black border border-black">
                            {item.year}
                          </span>
                          <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 bg-[#00D2FF] text-black border border-black uppercase">
                            {item.tag}
                          </span>
                        </div>
                        <h4 className="text-xs sm:text-sm font-black text-white font-sans leading-snug">
                          {item.title}
                        </h4>
                        <p className="text-[11px] font-mono font-bold text-[#00F08B] mt-0.5 mb-1.5">
                          {item.institution}
                        </p>
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stacked Card 03: Engineering Philosophy */}
              <div
                ref={philosophyRef}
                className="lg:sticky lg:top-32 z-30 p-6 sm:p-8 bg-[#171720] border-3 border-black shadow-[6px_6px_0px_#000] scroll-pin-stack-card"
              >
                <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b-3 border-black">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-1 bg-[#00F08B] text-black border-2 border-black font-mono text-xs font-black shadow-[2px_2px_0px_#000]">
                      03
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-white uppercase font-sans">
                      {data.about.tabs.philosophy}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#00F08B] uppercase">
                    [CHAPTER::PRINCIPLES]
                  </span>
                </div>

                <div className="space-y-3.5">
                  {data.about.principles.map((p, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-[#0D0D12] border-2 border-black shadow-[3px_3px_0px_#000] flex items-start gap-3.5"
                    >
                      <div className="w-8 h-8 bg-[#FFE600] text-black border-2 border-black flex items-center justify-center flex-shrink-0 font-mono font-black text-sm">
                        0{idx + 1}
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-white uppercase font-mono mb-1">{p.title}</h4>
                        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed text-justify">{p.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quantified Impact Numbers Banner (Neo-Brutalist Pop Block) */}
        <AnimateOnScroll animation="animate-scale-in" className="relative z-40">
          <div className="p-6 sm:p-8 bg-[#FFE600] text-black border-3 border-black shadow-[8px_8px_0px_#000]">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-3 bg-white border-2 border-black shadow-[3px_3px_0px_#000]">
                <div className="text-3xl sm:text-4xl font-black text-black font-mono mb-1">
                  <Counter end={portfolioConfig.projects.length} suffix="+" />
                </div>
                <p className="text-xs font-mono font-bold uppercase text-black">{data.about.stats.projects}</p>
              </div>

              <div className="text-center p-3 bg-white border-2 border-black shadow-[3px_3px_0px_#000]">
                <div className="text-3xl sm:text-4xl font-black text-black font-mono mb-1">
                  <Counter end={2} suffix={language === "en" ? " Years" : " Thn"} />
                </div>
                <p className="text-xs font-mono font-bold uppercase text-black">{data.about.stats.experience}</p>
              </div>

              <div className="text-center p-3 bg-white border-2 border-black shadow-[3px_3px_0px_#000]">
                <div className="text-3xl sm:text-4xl font-black text-black font-mono mb-1">
                  <Counter end={9} suffix={language === "en" ? " Mod" : " Modul"} />
                </div>
                <p className="text-xs font-mono font-bold uppercase text-black">{data.about.stats.modules}</p>
              </div>

              <div className="text-center p-3 bg-white border-2 border-black shadow-[3px_3px_0px_#000]">
                <div className="text-3xl sm:text-4xl font-black text-black font-mono mb-1">
                  <Counter end={12} suffix="+" />
                </div>
                <p className="text-xs font-mono font-bold uppercase text-black">{data.about.stats.technologies}</p>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
