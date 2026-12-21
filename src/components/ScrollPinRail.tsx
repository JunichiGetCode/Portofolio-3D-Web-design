"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

interface ChapterItem {
  id: string;
  code: string;
  labelId: string;
  labelEn: string;
  accent: string;
}

const CHAPTERS: ChapterItem[] = [
  { id: "home", code: "00", labelId: "BERANDA", labelEn: "HOME", accent: "#FFE600" },
  { id: "about", code: "01", labelId: "TENTANG", labelEn: "ABOUT", accent: "#00D2FF" },
  { id: "projects", code: "02", labelId: "PROYEK", labelEn: "PROJECTS", accent: "#00F08B" },
  { id: "skills", code: "03", labelId: "STACK", labelEn: "SKILLS", accent: "#FFE600" },
  { id: "contact", code: "04", labelId: "KONTAK", labelEn: "CONTACT", accent: "#FF3366" },
];

export default function ScrollPinRail() {
  const { language } = useLanguage();
  const [activeId, setActiveId] = useState("home");
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100))) : 0;
      setScrollPct(pct);

      const triggerY = Math.min(220, window.innerHeight * 0.28);
      let current = "home";
      for (const chapter of CHAPTERS) {
        const el = document.getElementById(chapter.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = chapter.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleJump = (id: string) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <aside
      aria-label="Scroll Pin Chapter Navigation"
      className="hidden 2xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2 pointer-events-none"
    >
      <div className="pointer-events-auto bg-[#171720] border-3 border-black shadow-[5px_5px_0px_#000] p-2 flex flex-col gap-1.5">
        {/* Top Telemetry Stamp */}
        <div className="px-2 py-1 bg-black border border-black text-center mb-0.5">
          <div className="text-[9px] font-mono font-black text-zinc-400 tracking-widest uppercase">
            PIN::SCROLL
          </div>
          <div className="text-xs font-mono font-black text-[#FFE600] tabular-nums">
            {String(scrollPct).padStart(3, "0")}%
          </div>
        </div>

        {/* Vertical Progress Gauge + Chapter Buttons */}
        <div className="flex flex-col gap-1">
          {CHAPTERS.map((ch) => {
            const isActive = activeId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleJump(ch.id)}
                className={`group flex items-center justify-between gap-2 px-2 py-1.5 font-mono text-[10px] font-black uppercase border-2 transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#FFE600] text-black border-black shadow-[2px_2px_0px_#000] -translate-x-0.5"
                    : "bg-[#0D0D12] text-zinc-400 border-black hover:text-white hover:bg-black"
                }`}
                title={`${ch.code} // ${language === "id" ? ch.labelId : ch.labelEn}`}
              >
                <span
                  className="w-2 h-2 border border-black flex-shrink-0"
                  style={{ backgroundColor: isActive ? "#000000" : ch.accent }}
                />
                <span>{ch.code}</span>
                <span className="hidden 2xl:inline">
                  {language === "id" ? ch.labelId : ch.labelEn}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mini Progress Bar */}
        <div className="w-full h-2 bg-black border border-black overflow-hidden mt-0.5">
          <div
            className="h-full bg-[#00F08B] transition-all duration-150"
            style={{ width: `${scrollPct}%` }}
          />
        </div>
      </div>
    </aside>
  );
}
