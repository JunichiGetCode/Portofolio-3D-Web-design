"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import AnimateOnScroll from "./AnimateOnScroll";
import ProjectModal from "./ProjectModal";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectItem } from "@/context/translations";

interface ProjectAssetMeta {
  image: string;
  techStack: string[];
  categoryTag: string;
  liveUrl?: string;
  accentColor: string;
}

interface ProjectsSectionProps {
  inModal?: boolean;
}

const projectMetaMap: Record<string, ProjectAssetMeta> = {
  "miniapps-transretail": {
    image: "/miniapps_transretail.png",
    techStack: ["PHP", "Oracle DB", "PostgreSQL", "Node.js / Express", "React", "mPDF 8.2", "SheetJS"],
    categoryTag: "ENTERPRISE INTERNSHIP",
    accentColor: "#FFE600",
  },
  barbershop: {
    image: "/barbershop.png",
    techStack: ["Next.js 15", "React 19", "TypeScript", "Prisma ORM", "PostgreSQL", "Tailwind CSS"],
    categoryTag: "BOOKING & POS WEB",
    liveUrl: "https://barbershop24.vercel.app",
    accentColor: "#00D2FF",
  },
  tangkapin: {
    image: "/tangkapin.png",
    techStack: ["Vue.js 3", "Inertia.js", "Laravel", "PostgreSQL", "Midtrans", "Chart.js"],
    categoryTag: "VILT STACK WEB",
    accentColor: "#00F08B",
  },
  bakso: {
    image: "/bakso_preview.png",
    techStack: ["Next.js 14", "React 18", "MySQL2", "Tailwind CSS", "WhatsApp API"],
    categoryTag: "E-COMMERCE WEB",
    liveUrl: "https://si-bakso.vercel.app",
    accentColor: "#FFE600",
  },
  haramainqu: {
    image: "/haramainqu.jpeg",
    techStack: ["Flutter", "Dart", "Clean Architecture", "Dio REST API"],
    categoryTag: "MOBILE (FLUTTER)",
    accentColor: "#00D2FF",
  },
  "haramain-tour": {
    image: "/haramain_tour.png",
    techStack: ["Laravel", "PHP", "Midtrans", "REST API", "Google OAuth"],
    categoryTag: "ENTERPRISE SAAS",
    accentColor: "#00F08B",
  },
  televent: {
    image: "/televent.png",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    categoryTag: "CAMPUS PLATFORM",
    liveUrl: "https://televent.vercel.app",
    accentColor: "#00D2FF",
  },
  "ai-interview": {
    image: "/ai_interview.png",
    techStack: ["React 18", "TypeScript", "Ruby on Rails", "WebSocket", "Redis"],
    categoryTag: "AI & WEBSOCKET",
    accentColor: "#FF3366",
  },
};

export default function ProjectsSection({ inModal = false }: ProjectsSectionProps) {
  const { data, language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<"all" | "mobile" | "web">("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isDesktopPinned, setIsDesktopPinned] = useState(false);
  const [trackHeight, setTrackHeight] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const stageViewportRef = useRef<HTMLDivElement>(null);
  const trackContentRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const maxTranslateRef = useRef(0);
  const activeIndexRef = useRef(0);

  const mobileCount = data.projects.items.filter((i) => i.category === "mobile").length;
  const webCount = data.projects.items.filter((i) => i.category === "web").length;

  const filteredProjects = data.projects.items.filter((item) => {
    if (activeFilter === "all") return true;
    return item.category === activeFilter;
  });

  const shouldPinDesktop = isDesktopPinned && !inModal;

  // Detect desktop viewport + reduced-motion preference for horizontal scroll pinning
  useEffect(() => {
    if (inModal) return;

    const checkPinnedEligibility = () => {
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      setIsDesktopPinned(window.innerWidth >= 1024 && !reduced);
    };

    const rafId = window.requestAnimationFrame(checkPinnedEligibility);
    window.addEventListener("resize", checkPinnedEligibility, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", checkPinnedEligibility);
    };
  }, [inModal]);

  // Measure horizontal reel width and sync outer pinned track height + 60fps scroll translation
  useEffect(() => {
    if (!shouldPinDesktop) {
      maxTranslateRef.current = 0;
      if (trackContentRef.current) {
        trackContentRef.current.style.transform = "";
      }
      return;
    }

    let rafId = 0;

    const measureTrack = () => {
      const viewport = stageViewportRef.current;
      const content = trackContentRef.current;
      if (!viewport || !content) return;

      const overflow = Math.max(0, content.scrollWidth - viewport.clientWidth);
      maxTranslateRef.current = overflow;
      if (overflow > 20) {
        setTrackHeight(Math.round(window.innerHeight + overflow));
      } else {
        setTrackHeight(null);
      }
    };

    const updateHorizontalScroll = () => {
      rafId = 0;
      const section = sectionRef.current;
      const content = trackContentRef.current;
      if (!section || !content) return;

      const maxTranslate = maxTranslateRef.current;
      if (maxTranslate <= 20) {
        content.style.transform = "translate3d(0px, 0, 0)";
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = "scaleX(1)";
        }
        if (activeIndexRef.current !== 0) {
          activeIndexRef.current = 0;
          setActiveIndex(0);
        }
        return;
      }

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const scrolled = Math.min(scrollable, Math.max(0, -rect.top));
      const progress = scrolled / scrollable;
      const offsetX = progress * maxTranslate;

      content.style.transform = `translate3d(${-offsetX}px, 0, 0)`;

      if (progressBarRef.current) {
        const minBar = 1 / Math.max(1, filteredProjects.length);
        progressBarRef.current.style.transform = `scaleX(${Math.max(minBar, progress)})`;
      }

      const nextIdx = Math.min(
        filteredProjects.length - 1,
        Math.max(0, Math.round(progress * Math.max(0, filteredProjects.length - 1)))
      );
      if (nextIdx !== activeIndexRef.current) {
        activeIndexRef.current = nextIdx;
        setActiveIndex(nextIdx);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateHorizontalScroll);
    };

    // Wait a tick for filtered DOM layout before measuring
    const initTimer = window.setTimeout(() => {
      measureTrack();
      updateHorizontalScroll();
    }, 30);

    const resizeObserver = new ResizeObserver(() => {
      measureTrack();
      updateHorizontalScroll();
    });

    if (trackContentRef.current) resizeObserver.observe(trackContentRef.current);
    if (stageViewportRef.current) resizeObserver.observe(stageViewportRef.current);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measureTrack, { passive: true });

    return () => {
      window.clearTimeout(initTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measureTrack);
    };
  }, [shouldPinDesktop, filteredProjects.length]);

  const scrollToProjectIndex = useCallback(
    (targetIdx: number) => {
      const section = sectionRef.current;
      if (!section || filteredProjects.length <= 1) return;

      const clamped = Math.min(filteredProjects.length - 1, Math.max(0, targetIdx));
      const scrollable = Math.max(0, section.offsetHeight - window.innerHeight);
      if (scrollable <= 0) return;

      const sectionTopDoc = section.getBoundingClientRect().top + window.scrollY;
      const ratio = clamped / (filteredProjects.length - 1);
      window.scrollTo({
        top: sectionTopDoc + ratio * scrollable,
        behavior: "smooth",
      });
    },
    [filteredProjects.length]
  );

  const handleFilterChange = (filter: "all" | "mobile" | "web") => {
    setActiveFilter(filter);
    activeIndexRef.current = 0;
    setActiveIndex(0);

    // If user is scrolled deep inside the pinned track, glide cleanly back to top of #projects
    if (shouldPinDesktop && sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top < -40) {
        const topDoc = rect.top + window.scrollY;
        window.scrollTo({ top: topDoc, behavior: "smooth" });
      }
    }
  };

  const renderProjectCard = (project: ProjectItem, index: number, compactHorizontal = false) => {
    const meta = projectMetaMap[project.id] || {
      image: "/profile.jpeg",
      techStack: ["Next.js", "TypeScript"],
      categoryTag: "FULL-STACK",
      accentColor: "#FFE600",
    };

    const isFocused = compactHorizontal && activeIndex === index;

    return (
      <div
        className={`h-full flex flex-col bg-[#171720] border-3 transition-all duration-200 group ${
          isFocused
            ? "border-[#FFE600] shadow-[8px_8px_0px_#000] -translate-y-1"
            : "border-black shadow-[6px_6px_0px_#000] hover:shadow-[10px_10px_0px_#000] hover:-translate-x-1 hover:-translate-y-1"
        }`}
      >
        {/* Visual Card Banner */}
        <div
          className={`relative w-full overflow-hidden bg-black border-b-3 border-black ${
            compactHorizontal ? "h-44 xl:h-48" : "h-52 sm:h-64"
          }`}
        >
          <Image
            src={meta.image}
            alt={project.title}
            fill
            className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
            sizes={compactHorizontal ? "460px" : "(max-width: 768px) 100vw, 50vw"}
          />

          {/* Top Floating Badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="px-2 py-1 bg-[#FFE600] text-black border-2 border-black font-mono text-[10px] font-black shadow-[2px_2px_0px_#000]">
                0{index + 1}
              </span>
              <span className="px-2.5 py-1 bg-black text-[#FFE600] border-2 border-black font-mono text-[10px] font-black uppercase shadow-[2px_2px_0px_#000]">
                {meta.categoryTag}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {(project.liveUrl || meta.liveUrl) && (
                <a
                  href={project.liveUrl || meta.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#00F08B] text-black border-2 border-black font-mono text-[10px] font-black uppercase shadow-[2px_2px_0px_#000] hover:bg-[#34FF9E] transition-colors"
                  title="Open Live Website"
                >
                  <span className="w-1.5 h-1.5 bg-black rounded-none animate-pulse" />
                  <span>LIVE ↗</span>
                </a>
              )}
              <span className="px-2.5 py-1 bg-[#FF3366] text-white border-2 border-black font-mono text-[10px] font-black uppercase shadow-[2px_2px_0px_#000] max-w-[155px] truncate">
                {project.impactBadge}
              </span>
            </div>
          </div>
        </div>

        {/* Card Content */}
        <div className={`${compactHorizontal ? "p-5" : "p-6"} flex-1 flex flex-col justify-between`}>
          <div>
            {/* Header Title & Period */}
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="text-lg xl:text-xl font-black text-white font-sans uppercase group-hover:text-[#FFE600] transition-colors leading-tight">
                {project.title}
              </h3>
              <span className="text-[11px] font-mono font-bold text-[#00D2FF] flex-shrink-0">
                {project.period}
              </span>
            </div>

            <p className="text-[#00F08B] text-xs font-mono font-bold uppercase mb-2.5 truncate">
              {"//"} {project.subtitle}
            </p>

            <p
              className={`text-zinc-300 text-xs sm:text-sm leading-relaxed font-medium ${
                compactHorizontal ? "line-clamp-2 mb-3.5" : "mb-5"
              }`}
            >
              {project.description}
            </p>

            {/* Bullet Highlights */}
            <div className={`space-y-1.5 ${compactHorizontal ? "mb-4" : "mb-6"}`}>
              {(compactHorizontal ? project.highlights.slice(0, 2) : project.highlights).map(
                (highlight, hIndex) => (
                  <div key={hIndex} className="flex items-start gap-2">
                    <span className="w-4 h-4 mt-0.5 bg-[#FFE600] text-black border border-black flex items-center justify-center text-[10px] font-black flex-shrink-0">
                      ✓
                    </span>
                    <span className="text-xs text-zinc-200 line-clamp-1 sm:line-clamp-2">
                      {highlight}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Card Footer: Tech Stack + Actions */}
          <div>
            <div className="flex flex-wrap gap-1.5 pt-3 border-t-2 border-black mb-4">
              {meta.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 text-[10px] font-mono font-bold bg-[#0D0D12] text-zinc-300 border border-black shadow-[1px_1px_0px_#000]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Interactive Action Buttons */}
            <div className="flex items-center gap-2">
              {(project.liveUrl || meta.liveUrl) && (
                <a
                  href={project.liveUrl || meta.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-btn flex-1 py-2.5 px-3 bg-[#00F08B] text-black text-xs hover:bg-[#34FF9E]"
                >
                  <span>🌐</span>
                  <span>LIVE DEMO ↗</span>
                </a>
              )}
              <button
                onClick={() => setSelectedProject(project)}
                className={`neo-btn ${
                  project.liveUrl || meta.liveUrl ? "flex-1" : "w-full"
                } py-2.5 px-3 bg-[#FFE600] text-black text-xs hover:bg-[#FFF066]`}
              >
                <span>{data.projects.viewCaseStudy}</span>
                <span className="font-mono text-sm font-black">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ========================================================
  // DESKTOP PINNED HORIZONTAL SHOWCASE REEL (Main Portfolio)
  // ========================================================
  if (shouldPinDesktop) {
    return (
      <section
        id="projects"
        ref={sectionRef}
        style={trackHeight ? { height: `${trackHeight}px` } : undefined}
        className="relative z-20 bg-[#0D0D12] border-b-3 border-black neo-grid-dark-bg"
      >
        <div className="sticky top-0 h-screen flex flex-col justify-between pt-20 pb-6 overflow-hidden">
          {/* Top Pinned Header & Filter Controls */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full flex flex-col gap-4">
            <div className="flex items-end justify-between gap-6 flex-wrap">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 text-[11px] font-mono font-black tracking-widest uppercase bg-[#FFE600] text-black border-2 border-black shadow-[3px_3px_0px_#000] mb-2.5">
                  <span>[SECTION: 02] {"//"} {data.projects.badge}</span>
                  <span className="px-1.5 py-0.5 bg-black text-[#00F08B] text-[9px]">
                    PINNED::REEL
                  </span>
                </div>
                <h2 className="text-3xl xl:text-4xl font-black text-white uppercase font-sans tracking-tight">
                  {data.projects.title1}{" "}
                  <span className="inline-block bg-[#00F08B] text-black px-3 py-0.5 border-3 border-black shadow-[4px_4px_0px_#000] rotate-[-1deg]">
                    {data.projects.title2}
                  </span>
                </h2>
              </div>

              {/* Filter Pills + Counter Telemetry */}
              <div className="flex items-center gap-2.5 flex-wrap">
                <button
                  onClick={() => handleFilterChange("all")}
                  className={`neo-btn px-3.5 py-2 text-xs font-mono uppercase ${
                    activeFilter === "all"
                      ? "bg-[#FFE600] text-black"
                      : "bg-[#171720] text-zinc-300 hover:text-white"
                  }`}
                >
                  {data.projects.filterAll} ({data.projects.items.length})
                </button>
                <button
                  onClick={() => handleFilterChange("mobile")}
                  className={`neo-btn px-3.5 py-2 text-xs font-mono uppercase ${
                    activeFilter === "mobile"
                      ? "bg-[#FFE600] text-black"
                      : "bg-[#171720] text-zinc-300 hover:text-white"
                  }`}
                >
                  {data.projects.filterMobile} ({mobileCount})
                </button>
                <button
                  onClick={() => handleFilterChange("web")}
                  className={`neo-btn px-3.5 py-2 text-xs font-mono uppercase ${
                    activeFilter === "web"
                      ? "bg-[#FFE600] text-black"
                      : "bg-[#171720] text-zinc-300 hover:text-white"
                  }`}
                >
                  {data.projects.filterWeb} ({webCount})
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Gliding Track Viewport */}
          <div
            ref={stageViewportRef}
            className="w-full overflow-hidden py-3 flex-1 flex items-center"
          >
            <div
              ref={trackContentRef}
              className="scroll-pin-gpu flex items-stretch gap-7 px-8 xl:px-[max(2rem,calc((100vw-80rem)/2+1.5rem))] pr-24"
            >
              {filteredProjects.map((project, index) => (
                <div
                  key={project.id}
                  className="w-[410px] xl:w-[450px] flex-shrink-0"
                >
                  {renderProjectCard(project, index, true)}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Pinned Scrub Bar & Direct Jump Controls */}
          <div className="max-w-4xl mx-auto px-4 sm:px-6 w-full">
            <div className="p-3 bg-[#171720] border-3 border-black shadow-[5px_5px_0px_#000] flex items-center justify-between gap-4">
              {/* Left: Active Project Telemetry */}
              <div className="flex items-center gap-3 min-w-0">
                <span className="px-2.5 py-1 bg-[#FFE600] text-black border-2 border-black font-mono text-xs font-black tabular-nums flex-shrink-0">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(filteredProjects.length).padStart(2, "0")}
                </span>
                <span className="font-mono text-xs font-bold text-white uppercase truncate hidden sm:inline">
                  {filteredProjects[activeIndex]?.title}
                </span>
                <span className="text-[10px] font-mono text-zinc-400 uppercase hidden lg:inline">
                  {"//"} {language === "id" ? "SCROLL KE BAWAH UNTUK GESER" : "SCROLL DOWN TO GLIDE"}
                </span>
              </div>

              {/* Center: Smooth Scrub Progress Bar */}
              <div className="flex-1 max-w-md h-3.5 bg-[#0D0D12] border-2 border-black overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left bg-[#00F08B] scroll-pin-gpu"
                  style={{
                    transform: `scaleX(${1 / Math.max(1, filteredProjects.length)})`,
                  }}
                />
              </div>

              {/* Right: Quick Step Dots & Prev/Next */}
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => scrollToProjectIndex(activeIndex - 1)}
                  disabled={activeIndex <= 0}
                  className="px-2.5 py-1 bg-[#0D0D12] text-white border-2 border-black font-mono text-xs font-black hover:bg-[#FFE600] hover:text-black disabled:opacity-35 disabled:pointer-events-none cursor-pointer transition-colors"
                  aria-label="Previous project"
                >
                  ←
                </button>
                <div className="hidden md:flex items-center gap-1">
                  {filteredProjects.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => scrollToProjectIndex(idx)}
                      className={`w-6 h-6 font-mono text-[10px] font-black border-2 border-black cursor-pointer transition-all ${
                        activeIndex === idx
                          ? "bg-[#FFE600] text-black -translate-y-0.5 shadow-[2px_2px_0px_#000]"
                          : "bg-[#0D0D12] text-zinc-400 hover:text-white"
                      }`}
                      title={p.title}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => scrollToProjectIndex(activeIndex + 1)}
                  disabled={activeIndex >= filteredProjects.length - 1}
                  className="px-2.5 py-1 bg-[#0D0D12] text-white border-2 border-black font-mono text-xs font-black hover:bg-[#FFE600] hover:text-black disabled:opacity-35 disabled:pointer-events-none cursor-pointer transition-colors"
                  aria-label="Next project"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Case Study Modal */}
        <ProjectModal
          project={selectedProject}
          imageSrc={selectedProject ? projectMetaMap[selectedProject.id]?.image : undefined}
          onClose={() => setSelectedProject(null)}
        />
      </section>
    );
  }

  // ========================================================
  // MOBILE STICKY STACKING CARDS & 3D ROOM MODAL GRID
  // ========================================================
  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-20 py-20 md:py-28 bg-[#0D0D12] border-b-3 border-black neo-grid-dark-bg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <AnimateOnScroll className="text-center mb-12">
          <div className="inline-block px-3.5 py-1 text-xs font-mono font-black tracking-widest uppercase bg-[#FFE600] text-black border-2 border-black shadow-[3px_3px_0px_#000] mb-4">
            [SECTION: 02] {"//"} {data.projects.badge}
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase font-sans tracking-tight mb-4">
            {data.projects.title1}{" "}
            <span className="inline-block bg-[#00F08B] text-black px-3 py-0.5 border-3 border-black shadow-[4px_4px_0px_#000] rotate-[-1deg]">
              {data.projects.title2}
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-zinc-300 text-sm sm:text-base font-medium">
            {data.projects.subtitle}
          </p>
        </AnimateOnScroll>

        {/* Interactive Filter Pills */}
        <div className="flex items-center justify-center gap-3 mb-14 flex-wrap">
          <button
            onClick={() => handleFilterChange("all")}
            className={`neo-btn px-5 py-2 text-xs font-mono uppercase cursor-pointer ${
              activeFilter === "all"
                ? "bg-[#FFE600] text-black shadow-[4px_4px_0px_#000]"
                : "bg-[#171720] text-zinc-300 hover:text-white"
            }`}
          >
            {data.projects.filterAll} ({data.projects.items.length})
          </button>
          <button
            onClick={() => handleFilterChange("mobile")}
            className={`neo-btn px-5 py-2 text-xs font-mono uppercase cursor-pointer ${
              activeFilter === "mobile"
                ? "bg-[#FFE600] text-black shadow-[4px_4px_0px_#000]"
                : "bg-[#171720] text-zinc-300 hover:text-white"
            }`}
          >
            {data.projects.filterMobile} ({mobileCount})
          </button>
          <button
            onClick={() => handleFilterChange("web")}
            className={`neo-btn px-5 py-2 text-xs font-mono uppercase cursor-pointer ${
              activeFilter === "web"
                ? "bg-[#FFE600] text-black shadow-[4px_4px_0px_#000]"
                : "bg-[#171720] text-zinc-300 hover:text-white"
            }`}
          >
            {data.projects.filterWeb} ({webCount})
          </button>
        </div>

        {/* Projects Layout: Modal 2-col grid OR Mobile Sticky Card Stack */}
        {inModal ? (
          <div className="grid md:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <AnimateOnScroll
                key={project.id}
                animation="animate-scale-in"
                delay={index % 2 === 0 ? "delay-100" : "delay-200"}
              >
                {renderProjectCard(project, index, false)}
              </AnimateOnScroll>
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="sticky scroll-pin-stack-card"
                style={{
                  top: `${84 + Math.min(index, 4) * 12}px`,
                  zIndex: 10 + index,
                }}
              >
                {renderProjectCard(project, index, false)}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        imageSrc={selectedProject ? projectMetaMap[selectedProject.id]?.image : undefined}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
