"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  createParquetFloorTextures,
  createCarpetTexture,
  createSkyTexture,
  createWhiteboardTexture,
  createDigitalClockTexture,
  createSoftParticleTexture,
} from "./roomTextures";

export type SectionType = "projects" | "about" | "skills" | "contact" | "light" | null;

interface RoomCanvasProps {
  activeSection: SectionType;
  onSelectSection: (section: SectionType) => void;
  language: "id" | "en";
  resetTrigger?: number;
  timeOfDay: "day" | "night";
  onToggleTimeOfDay: () => void;
  isLightOn: boolean;
  onToggleLight: () => void;
  isPreloading?: boolean;
}

interface HoverInfo {
  section: SectionType;
  title: string;
  subtitle: string;
  icon: string;
  x: number;
  y: number;
}

// Natural Standing Adult Eye-Level Position inside the room (realistic height)
const STANDING_EYE_HEIGHT = 2.75;
const DEFAULT_CAM_POS = new THREE.Vector3(-0.1, STANDING_EYE_HEIGHT, 1.5);
const DEFAULT_LOOK_AT = new THREE.Vector3(-0.4, STANDING_EYE_HEIGHT - 0.3, -2.5);

// Close-up camera positions when focusing on specific furniture
const SECTION_CAMERAS: Record<
  "projects" | "about" | "skills" | "contact",
  { pos: THREE.Vector3; look: THREE.Vector3 }
> = {
  projects: {
    // Sitting directly in front of the workstation PC desk & dual monitors
    pos: new THREE.Vector3(-1.9, 2.15, -2.2),
    look: new THREE.Vector3(-1.9, 2.05, -4.3),
  },
  about: {
    // Standing beside the platform bed looking comfortably toward lounge & nightstand
    pos: new THREE.Vector3(0.7, 2.4, 2.2),
    look: new THREE.Vector3(3.4, 1.05, 2.4),
  },
  skills: {
    // Standing directly in front of the tech whiteboard & bookshelf
    pos: new THREE.Vector3(2.3, 2.55, -1.6),
    look: new THREE.Vector3(2.4, 2.4, -4.9),
  },
  contact: {
    // Standing directly in front of the door & console table smartphone
    pos: new THREE.Vector3(-2.1, 2.5, 2.3),
    look: new THREE.Vector3(-4.8, 2.05, 2.4),
  },
};

// Section meta info for hover tooltip
const SECTION_META: Record<
  "projects" | "about" | "skills" | "contact" | "light",
  { idTitle: string; idSub: string; enTitle: string; enSub: string; icon: string }
> = {
  projects: {
    idTitle: "Meja Kerja & Workstation",
    idSub: "8 Proyek Unggulan, Magang PT Trans Retail & Live Demo",
    enTitle: "Developer Workstation",
    enSub: "8 Featured Projects, PT Trans Retail Intern & Live Demos",
    icon: "💻",
  },
  about: {
    idTitle: "Area Kasur & Relaksasi",
    idSub: "Biografi, 2+ Tahun Pengalaman & Latar Belakang",
    enTitle: "Lounge & Profile Space",
    enSub: "Bio, 2+ Years Experience & Background",
    icon: "🛏️",
  },
  skills: {
    idTitle: "Rak Buku & Whiteboard",
    idSub: "Tech Stack, Clean Architecture & Alat",
    enTitle: "Tech Bookshelf & Board",
    enSub: "Tech Stacks, Architecture & Tooling",
    icon: "📚",
  },
  contact: {
    idTitle: "Pintu Kamar & Hub Komunikasi",
    idSub: "Kirim Pesan, WhatsApp, Email & Jejaring",
    enTitle: "Room Gateway & Phone",
    enSub: "Direct WhatsApp, Email & Collaboration",
    icon: "🚪",
  },
  light: {
    idTitle: "Sakelar Lampu Ruangan",
    idSub: "Klik untuk menyalakan atau mematikan lampu",
    enTitle: "Room Light Switch",
    enSub: "Click to toggle room lights ON / OFF",
    icon: "💡",
  },
};

export default function RoomCanvas({
  activeSection,
  onSelectSection,
  language,
  resetTrigger,
  timeOfDay,
  isLightOn,
  onToggleLight,
  isPreloading,
}: RoomCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredSection, setHoveredSection] = useState<HoverInfo | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const isPreloadingRef = useRef(Boolean(isPreloading));
  const clickIgnoreUntilRef = useRef(0);

  const onSelectSectionRef = useRef(onSelectSection);
  const onToggleLightRef = useRef(onToggleLight);
  const languageRef = useRef(language);
  const activeSectionRef = useRef(activeSection);

  useEffect(() => {
    onSelectSectionRef.current = onSelectSection;
    onToggleLightRef.current = onToggleLight;
    languageRef.current = language;
    activeSectionRef.current = activeSection;
  }, [onSelectSection, onToggleLight, language, activeSection]);

  useEffect(() => {
    isPreloadingRef.current = Boolean(isPreloading);
    if (!isPreloading) {
      clickIgnoreUntilRef.current = Date.now() + 1000;
      const timer = setTimeout(() => {
        setHoveredSection(null);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [isPreloading]);

  // References for Three.js instance
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const interactiveObjectsRef = useRef<THREE.Group[]>([]);

  // Dynamic light & sky references for live updates
  const ambientLightRef = useRef<THREE.AmbientLight | null>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight | null>(null);
  const ceilingLightRef = useRef<THREE.PointLight | null>(null);
  const deskLightRef = useRef<THREE.PointLight | null>(null);
  const bedLightRef = useRef<THREE.PointLight | null>(null);
  const windowSunLightRef = useRef<THREE.DirectionalLight | null>(null);
  const sunFillLightRef = useRef<THREE.PointLight | null>(null);
  const skyMeshRef = useRef<THREE.Mesh | null>(null);
  const sunMeshRef = useRef<THREE.Group | null>(null);
  const moonMeshRef = useRef<THREE.Group | null>(null);
  const starsRef = useRef<THREE.Points | null>(null);
  const cloudsRef = useRef<THREE.Group | null>(null);
  const ceilingBulbRef = useRef<THREE.Mesh | null>(null);
  const deskBulbRef = useRef<THREE.Mesh | null>(null);
  const clockMeshRef = useRef<THREE.Mesh | null>(null);

  // Camera animation targets & walking position
  const targetCameraPos = useRef<THREE.Vector3>(DEFAULT_CAM_POS.clone());
  const targetLookAt = useRef<THREE.Vector3>(DEFAULT_LOOK_AT.clone());

  // First-person POV mouse-look tracking
  const targetPovOffset = useRef({ x: 0, y: 0 });
  const currentPovOffset = useRef({ x: 0, y: 0 });
  const dragRotation = useRef({ yaw: 0, pitch: 0 });
  const isDraggingRef = useRef(false);
  const lastPointerPos = useRef({ x: 0, y: 0 });
  const hasDraggedRef = useRef(false);
  const isPointerDownOnCanvas = useRef(false);
  const pointerDownPos = useRef({ x: 0, y: 0 });

  // WASD Walking controls state
  const keysPressed = useRef<{ [key: string]: boolean }>({});
  const headBobTimer = useRef(0);

  // Update camera target when activeSection changes
  useEffect(() => {
    if (activeSection && activeSection !== "light" && SECTION_CAMERAS[activeSection]) {
      targetCameraPos.current.copy(SECTION_CAMERAS[activeSection].pos);
      targetLookAt.current.copy(SECTION_CAMERAS[activeSection].look);
    } else {
      targetCameraPos.current.copy(DEFAULT_CAM_POS);
      targetLookAt.current.copy(DEFAULT_LOOK_AT);
      dragRotation.current = { yaw: 0, pitch: 0 };
    }
  }, [activeSection]);

  // Handle explicit reset button trigger
  useEffect(() => {
    if (resetTrigger && resetTrigger > 0) {
      targetCameraPos.current.copy(DEFAULT_CAM_POS);
      targetLookAt.current.copy(DEFAULT_LOOK_AT);
      dragRotation.current = { yaw: 0, pitch: 0 };
      targetPovOffset.current = { x: 0, y: 0 };
    }
  }, [resetTrigger]);

  // Keyboard WASD event listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in form inputs
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      keysPressed.current[e.key.toLowerCase()] = true;
      keysPressed.current[e.code.toLowerCase()] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = false;
      keysPressed.current[e.code.toLowerCase()] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  // Handle Day/Night & Light Toggle dynamically
  useEffect(() => {
    const isDay = timeOfDay === "day";

    if (sunMeshRef.current) sunMeshRef.current.visible = isDay;
    if (cloudsRef.current) cloudsRef.current.visible = isDay;
    if (moonMeshRef.current) moonMeshRef.current.visible = !isDay;
    if (starsRef.current) starsRef.current.visible = !isDay;

    if (skyMeshRef.current) {
      const mat = skyMeshRef.current.material as THREE.MeshBasicMaterial;
      mat.map?.dispose();
      mat.map = createSkyTexture(isDay);
      mat.needsUpdate = true;
    }

    if (windowSunLightRef.current) {
      if (isDay) {
        windowSunLightRef.current.color.set("#fff7ed");
        windowSunLightRef.current.intensity = 5.5;
      } else {
        windowSunLightRef.current.color.set("#93c5fd");
        windowSunLightRef.current.intensity = 1.8;
      }
    }

    if (sunFillLightRef.current) {
      sunFillLightRef.current.color.set(isDay ? "#fed7aa" : "#60a5fa");
      sunFillLightRef.current.intensity = isDay ? 3.5 : 0.8;
    }

    if (hemiLightRef.current) {
      hemiLightRef.current.color.set(isDay ? "#ffffff" : "#818cf8");
      hemiLightRef.current.groundColor.set("#334155");
      hemiLightRef.current.intensity = isLightOn ? (isDay ? 2.4 : 1.9) : (isDay ? 1.5 : 0.9);
    }

    if (ambientLightRef.current) {
      if (isLightOn) {
        ambientLightRef.current.color.set(isDay ? "#f8fafc" : "#fef3c7");
        ambientLightRef.current.intensity = isDay ? 3.0 : 2.4;
      } else {
        ambientLightRef.current.color.set(isDay ? "#cbd5e1" : "#1e293b");
        ambientLightRef.current.intensity = isDay ? 1.8 : 0.85;
      }
    }

    if (ceilingLightRef.current) {
      ceilingLightRef.current.intensity = isLightOn ? 8.5 : 0.0;
    }
    if (ceilingBulbRef.current) {
      const mat = ceilingBulbRef.current.material as THREE.MeshBasicMaterial;
      mat.color.set(isLightOn ? "#fef3c7" : "#334155");
    }

    if (deskLightRef.current) {
      deskLightRef.current.intensity = isLightOn ? 4.5 : 0.0;
    }
    if (deskBulbRef.current) {
      const mat = deskBulbRef.current.material as THREE.MeshBasicMaterial;
      mat.color.set(isLightOn ? "#fbbf24" : "#1f2937");
    }

    if (bedLightRef.current) {
      bedLightRef.current.intensity = isLightOn ? 3.8 : 0.0;
    }

    if (rendererRef.current) {
      rendererRef.current.toneMappingExposure = isLightOn
        ? isDay
          ? 1.55
          : 1.40
        : isDay
        ? 1.30
        : 1.15;
    }
  }, [timeOfDay, isLightOn]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // SCENE SETUP
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#080c14");
    scene.fog = new THREE.FogExp2("#080c14", 0.008);
    sceneRef.current = scene;

    // CAMERA SETUP (Human Eye Perspective FOV 58)
    const aspect = container.clientWidth / container.clientHeight;
    const camera = new THREE.PerspectiveCamera(58, aspect, 0.1, 100);
    camera.position.copy(DEFAULT_CAM_POS);
    cameraRef.current = camera;

    // RENDERER SETUP (ACES Filmic Tone Mapping, High-resolution Shadows)
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
      alpha: false,
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // ==========================================
    // PROCEDURAL CODE & METRICS TEXTURES FOR WORKSTATION (NEO-BRUTALIST TECH)
    // ==========================================
    const createCodeScreenTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 512;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#08080C";
      ctx.fillRect(0, 0, 1024, 512);

      // Neo-Brutalist Terminal Bar
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, 1024, 48);
      ctx.strokeStyle = "#FFE600";
      ctx.lineWidth = 4;
      ctx.strokeRect(0, 0, 1024, 48);

      // Buttons
      ctx.fillStyle = "#FF3366";
      ctx.fillRect(18, 14, 20, 20);
      ctx.fillStyle = "#FFE600";
      ctx.fillRect(46, 14, 20, 20);
      ctx.fillStyle = "#00F08B";
      ctx.fillRect(74, 14, 20, 20);

      // Tab File Title
      ctx.fillStyle = "#FFE600";
      ctx.font = "bold 16px 'Space Grotesk', 'JetBrains Mono', monospace";
      ctx.fillText("[FATIH.DEV // CORE ARCHITECTURE]", 110, 31);

      const lines = [
        { text: "import { LeadDeveloper } from '@fatih/profile';", color: "#FF3366" },
        { text: "import { NextJs, Flutter, Laravel, OracleDB, Prisma } from '@tech/core';", color: "#00D2FF" },
        { text: "", color: "" },
        { text: "export const developer: LeadDeveloper = {", color: "#FFE600" },
        { text: "  name: 'Muhammad Fatih Rahman',", color: "#FFFFFF" },
        { text: "  internship: 'IT Developer Intern @ PT Trans Retail (Jul-Dec 2026)',", color: "#00F08B" },
        { text: "  education: 'Telkom University Jakarta (GPA 3.76/4.00)',", color: "#00F08B" },
        { text: "  shipped: ['MiniApps & E-Slip', 'Gentlemen Barbershop', 'TangkapIN', 'HaramainQu'],", color: "#00D2FF" },
        { text: "  architecture: 'Clean Architecture, Multi-Division RBAC, Full-Stack APIs',", color: "#FFE600" },
        { text: "  mindset: 'Anti-AI-Slop // Production-Tested Engineering',", color: "#FF3366" },
        { text: "};", color: "#FFE600" },
        { text: "", color: "" },
        { text: "export default async function architectSolutions() {", color: "#00D2FF" },
        { text: "  await developer.shipEnterpriseSystems();", color: "#00F08B" },
        { text: "  console.log('⚡ 8+ PRODUCTION SYSTEMS READY.');", color: "#FFE600" },
        { text: "}", color: "#00D2FF" },
      ];

      ctx.font = "bold 18px 'JetBrains Mono', monospace";
      lines.forEach((l, idx) => {
        if (!l.text) return;
        ctx.fillStyle = "#FFE600";
        ctx.fillText(String(idx + 1).padStart(2, "0"), 20, 85 + idx * 26);
        ctx.fillStyle = l.color;
        ctx.fillText(l.text, 65, 85 + idx * 26);
      });

      return new THREE.CanvasTexture(canvas);
    };

    const createDashboardTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 1024;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#0D0D12";
      ctx.fillRect(0, 0, 512, 1024);

      // Brutalist Header
      ctx.fillStyle = "#FFE600";
      ctx.fillRect(0, 0, 512, 60);
      ctx.fillStyle = "#000000";
      ctx.font = "900 22px 'Space Grotesk', monospace";
      ctx.fillText("SYSTEM TELEMETRY [ACTIVE]", 24, 40);

      const metrics = [
        { label: "EXPERIENCE", val: "2+ YEARS", color: "#FFE600" },
        { label: "SYSTEM UPTIME", val: "99.94%", color: "#00F08B" },
        { label: "SHIPPED APPS", val: "7 PRODUCTS", color: "#00D2FF" },
        { label: "CLEAN ARCHITECTURE", val: "MODULAR V2", color: "#FF3366" },
      ];

      metrics.forEach((m, idx) => {
        const y = 80 + idx * 105;
        ctx.fillStyle = "#171720";
        ctx.fillRect(20, y, 472, 85);
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 4;
        ctx.strokeRect(20, y, 472, 85);

        ctx.fillStyle = "#A1A1AA";
        ctx.font = "bold 13px 'JetBrains Mono', monospace";
        ctx.fillText(`// ${m.label}`, 36, y + 30);

        ctx.fillStyle = m.color;
        ctx.font = "900 28px 'JetBrains Mono', monospace";
        ctx.fillText(m.val, 36, y + 68);
      });

      // Simulated GitHub contribution graph
      ctx.fillStyle = "#171720";
      ctx.fillRect(20, 520, 472, 230);
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = 4;
      ctx.strokeRect(20, 520, 472, 230);

      ctx.fillStyle = "#FFE600";
      ctx.font = "bold 16px 'JetBrains Mono', monospace";
      ctx.fillText("GIT ACTIVITY HEATMAP", 36, 555);

      const gitColors = ["#121217", "#006D32", "#00F08B", "#FFE600", "#FF3366"];
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 18; col++) {
          const cIdx = (row * 3 + col * 7) % gitColors.length;
          ctx.fillStyle = gitColors[cIdx];
          ctx.fillRect(36 + col * 24, 580 + row * 24, 18, 18);
        }
      }

      return new THREE.CanvasTexture(canvas);
    };

    // ==========================================
    // LIGHTING SETUP (Cinematic, High-Contrast & Realistic)
    // ==========================================
    const isDay = timeOfDay === "day";

    // 1. Natural Ambient Fill & Soft Bouncing
    const ambientLight = new THREE.AmbientLight(
      isLightOn ? (isDay ? "#f8fafc" : "#fef3c7") : (isDay ? "#cbd5e1" : "#1e293b"),
      isLightOn ? (isDay ? 3.0 : 2.4) : (isDay ? 1.8 : 0.85)
    );
    scene.add(ambientLight);
    ambientLightRef.current = ambientLight;

    // 1b. Hemisphere Light for Rich Indirect Sky & Floor Bounce (Eliminates Pitch Black Voids!)
    const hemiLight = new THREE.HemisphereLight(
      isDay ? "#ffffff" : "#818cf8",
      "#334155",
      isLightOn ? (isDay ? 2.4 : 1.9) : (isDay ? 1.5 : 0.9)
    );
    scene.add(hemiLight);
    hemiLightRef.current = hemiLight;

    // 2. High-Resolution Directional Sunlight / Moonlight streaming through window
    const windowSunLight = new THREE.DirectionalLight(
      isDay ? "#fff7ed" : "#93c5fd",
      isDay ? 5.5 : 1.8
    );
    windowSunLight.position.set(-10.5, 7.5, -2.5);
    windowSunLight.target.position.set(0.5, 0.5, 0.5);
    windowSunLight.castShadow = true;
    windowSunLight.shadow.mapSize.width = 2048;
    windowSunLight.shadow.mapSize.height = 2048;
    windowSunLight.shadow.camera.near = 1.0;
    windowSunLight.shadow.camera.far = 24.0;
    windowSunLight.shadow.camera.left = -5.0;
    windowSunLight.shadow.camera.right = 5.0;
    windowSunLight.shadow.camera.top = 5.0;
    windowSunLight.shadow.camera.bottom = -5.0;
    windowSunLight.shadow.bias = -0.0003;
    windowSunLight.shadow.normalBias = 0.02;
    scene.add(windowSunLight);
    scene.add(windowSunLight.target);
    windowSunLightRef.current = windowSunLight;

    // 2b. Window Interior Sun Spill Point Light (Floods room with natural daylight from window opening)
    const sunFillLight = new THREE.PointLight(
      isDay ? "#fed7aa" : "#60a5fa",
      isDay ? 3.5 : 0.8,
      12.0,
      1.2
    );
    sunFillLight.position.set(-4.0, 3.2, -1.2);
    scene.add(sunFillLight);
    sunFillLightRef.current = sunFillLight;

    // 3. Ceiling Designer Pendant Lamp (High power to brighten entire room)
    const ceilingLight = new THREE.PointLight(
      "#fef3c7",
      isLightOn ? 8.5 : 0.0,
      18.0,
      1.2
    );
    ceilingLight.position.set(0, 4.25, 0);
    ceilingLight.castShadow = true;
    ceilingLight.shadow.mapSize.width = 1024;
    ceilingLight.shadow.mapSize.height = 1024;
    ceilingLight.shadow.bias = -0.0005;
    scene.add(ceilingLight);
    ceilingLightRef.current = ceilingLight;

    // 4. Desk Lamp with Warm Glow
    const deskLight = new THREE.PointLight(
      "#ffedd5",
      isLightOn ? 4.2 : 0.0,
      7.0,
      1.3
    );
    deskLight.position.set(-1.9, 2.65, -3.55);
    deskLight.castShadow = true;
    deskLight.shadow.mapSize.width = 1024;
    deskLight.shadow.mapSize.height = 1024;
    deskLight.shadow.bias = -0.0003;
    scene.add(deskLight);
    deskLightRef.current = deskLight;

    // 5. Dual Screen Ambient Glow on Desk
    const monitorGlow = new THREE.PointLight("#38bdf8", 2.4, 5.0, 1.8);
    monitorGlow.position.set(-1.9, 2.15, -3.85);
    scene.add(monitorGlow);

    // 6. Bedside Nightstand Warm Lamp
    const bedLamp = new THREE.PointLight(
      "#f59e0b",
      isLightOn ? 3.5 : 0.0,
      6.5,
      1.3
    );
    bedLamp.position.set(4.35, 1.55, 0.75);
    scene.add(bedLamp);
    bedLightRef.current = bedLamp;

    // ==========================================
    // ROOM ARCHITECTURE & REALISTIC MATERIALS
    // ==========================================

    // Realistic Scandinavian Oak Parquet Floor
    const { map: parquetMap, roughnessMap: parquetRoughness } = createParquetFloorTextures();
    const floorGeo = new THREE.BoxGeometry(10.2, 0.4, 10.2);
    const floorMat = new THREE.MeshStandardMaterial({
      map: parquetMap,
      roughnessMap: parquetRoughness,
      roughness: 0.34,
      metalness: 0.04,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.set(0, -0.2, 0);
    floor.receiveShadow = true;
    scene.add(floor);

    // Architectural Area Rug centered cleanly in open walkway with Neo-Brutalist border frame
    const carpetGroup = new THREE.Group();
    carpetGroup.position.set(-0.35, 0.01, 0.15);
    const carpetBorder = new THREE.Mesh(
      new THREE.BoxGeometry(4.5, 0.014, 3.7),
      new THREE.MeshStandardMaterial({ color: "#0D0D12", roughness: 0.9 })
    );
    carpetBorder.receiveShadow = true;
    carpetGroup.add(carpetBorder);

    const carpetMat = new THREE.MeshStandardMaterial({
      map: createCarpetTexture(),
      roughness: 0.95,
      metalness: 0.0,
    });
    const carpet = new THREE.Mesh(new THREE.BoxGeometry(4.32, 0.02, 3.52), carpetMat);
    carpet.position.y = 0.004;
    carpet.receiveShadow = true;
    carpetGroup.add(carpet);
    scene.add(carpetGroup);

    // Complete Skirting Boards around all 4 room walls (clean architectural finish)
    const skirtingMat = new THREE.MeshStandardMaterial({ color: "#0D0D12", roughness: 0.45 });
    const skirtBackBoard = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.18, 0.06), skirtingMat);
    skirtBackBoard.position.set(0, 0.09, -4.97);
    scene.add(skirtBackBoard);
    const skirtRightBoard = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.18, 10.0), skirtingMat);
    skirtRightBoard.position.set(4.97, 0.09, 0);
    scene.add(skirtRightBoard);
    const skirtFrontBoard = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.18, 0.06), skirtingMat);
    skirtFrontBoard.position.set(0, 0.09, 4.97);
    scene.add(skirtFrontBoard);
    const skirtLeftBack = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.18, 7.5), skirtingMat);
    skirtLeftBack.position.set(-4.97, 0.09, -1.25);
    scene.add(skirtLeftBack);

    // Room Walls (Clean Architectural Slate — Balanced Contrast for Neo-Brutalist Frames)
    const wallMat = new THREE.MeshStandardMaterial({
      color: "#222C3D",
      roughness: 0.78,
      metalness: 0.04,
    });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(10.2, 5.5, 0.3), wallMat);
    backWall.position.set(0, 2.75, -5.15);
    backWall.receiveShadow = true;
    scene.add(backWall);

    // Left Wall with Architectural Window Cutout Opening (Opening: Y: 1.85-4.55, Z: -3.1 to 0.7)
    // 1. Bottom section under window
    const leftWallBottom = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.85, 10.2), wallMat);
    leftWallBottom.position.set(-5.15, 0.925, 0);
    leftWallBottom.receiveShadow = true;
    scene.add(leftWallBottom);

    // 2. Top lintel section above window
    const leftWallTop = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.95, 10.2), wallMat);
    leftWallTop.position.set(-5.15, 5.025, 0);
    leftWallTop.receiveShadow = true;
    scene.add(leftWallTop);

    // 3. Back section behind window (toward back wall)
    const leftWallBack = new THREE.Mesh(new THREE.BoxGeometry(0.3, 2.7, 2.0), wallMat);
    leftWallBack.position.set(-5.15, 3.2, -4.1);
    leftWallBack.receiveShadow = true;
    scene.add(leftWallBack);

    // 4. Front section in front of window (toward front wall)
    const leftWallFront = new THREE.Mesh(new THREE.BoxGeometry(0.3, 2.7, 4.4), wallMat);
    leftWallFront.position.set(-5.15, 3.2, 2.9);
    leftWallFront.receiveShadow = true;
    scene.add(leftWallFront);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 5.5, 10.2), wallMat);
    rightWall.position.set(5.15, 2.75, 0);
    rightWall.receiveShadow = true;
    scene.add(rightWall);

    const frontWall = new THREE.Mesh(new THREE.BoxGeometry(10.2, 5.5, 0.3), wallMat);
    frontWall.position.set(0, 2.75, 5.15);
    scene.add(frontWall);

    // Room Ceiling with Cornice Molding
    const ceiling = new THREE.Mesh(
      new THREE.BoxGeometry(10.4, 0.3, 10.4),
      new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.85 })
    );
    ceiling.position.set(0, 5.3, 0);
    scene.add(ceiling);

    // Warm Architectural Ambient Accent behind workstation desk
    const deskLedStrip = new THREE.PointLight("#FFE600", isLightOn ? 2.0 : 0.35, 5.0);
    deskLedStrip.position.set(-1.9, 1.6, -4.85);
    scene.add(deskLedStrip);

    // Designer Neo-Brutalist Ceiling Pendant Lamp
    const ceilingLampGroup = new THREE.Group();
    ceilingLampGroup.position.set(0, 4.35, 0);
    ceilingLampGroup.userData = { section: "light", name: "Ceiling Lamp" };

    const ceilingCanopy = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.05, 20),
      new THREE.MeshStandardMaterial({ color: "#09090b", roughness: 0.4 })
    );
    ceilingCanopy.position.set(0, 0.78, 0);
    ceilingLampGroup.add(ceilingCanopy);

    const lampCord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 0.72, 12),
      new THREE.MeshStandardMaterial({ color: "#09090b" })
    );
    lampCord.position.set(0, 0.42, 0);
    ceilingLampGroup.add(lampCord);

    const lampShade = new THREE.Mesh(
      new THREE.ConeGeometry(0.42, 0.32, 24, 1, true),
      new THREE.MeshStandardMaterial({
        color: "#09090b",
        roughness: 0.35,
        metalness: 0.5,
        side: THREE.DoubleSide,
      })
    );
    lampShade.position.set(0, 0.06, 0);
    ceilingLampGroup.add(lampShade);

    const shadeRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.014, 10, 32),
      new THREE.MeshBasicMaterial({ color: "#FFE600" })
    );
    shadeRim.rotation.x = Math.PI / 2;
    shadeRim.position.set(0, -0.10, 0);
    ceilingLampGroup.add(shadeRim);

    const lampBulbCenter = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 16, 16),
      new THREE.MeshBasicMaterial({ color: isLightOn ? "#fef3c7" : "#334155" })
    );
    lampBulbCenter.position.set(0, -0.02, 0);
    ceilingBulbRef.current = lampBulbCenter;
    ceilingLampGroup.add(lampBulbCenter);

    scene.add(ceilingLampGroup);

    // ==========================================
    // ARCHITECTURAL WINDOW & DYNAMIC SKY (CLEAN, NO BLINDS)
    // ==========================================
    const windowFrameMat = new THREE.MeshStandardMaterial({ color: "#09090b", roughness: 0.35, metalness: 0.25 });
    const windowGlassMat = new THREE.MeshBasicMaterial({
      color: isDay ? "#bae6fd" : "#38bdf8",
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
    });

    const windowGroup = new THREE.Group();
    windowGroup.position.set(-4.95, 3.2, -1.2);

    const windowGlass = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), windowGlassMat);
    windowGlass.rotation.y = Math.PI / 2;
    windowGroup.add(windowGlass);

    // Complete 4-Sided Window Frame + Center Mullion
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 3.86), windowFrameMat);
    frameTop.position.set(0, 1.35, 0);
    windowGroup.add(frameTop);
    const frameBottom = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 3.86), windowFrameMat);
    frameBottom.position.set(0, -1.35, 0);
    windowGroup.add(frameBottom);
    const frameLeftJamb = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.84, 0.12), windowFrameMat);
    frameLeftJamb.position.set(0, 0, -1.87);
    windowGroup.add(frameLeftJamb);
    const frameRightJamb = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.84, 0.12), windowFrameMat);
    frameRightJamb.position.set(0, 0, 1.87);
    windowGroup.add(frameRightJamb);
    const frameMullion = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.6, 0.08), windowFrameMat);
    windowGroup.add(frameMullion);

    // Window Sill
    const sill = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 4.02), windowFrameMat);
    sill.position.set(0.10, -1.38, 0);
    windowGroup.add(sill);

    // Potted Succulent Plant on Window Sill
    const plantGroup = new THREE.Group();
    plantGroup.position.set(0.12, -1.3, 1.2);
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.09, 0.18, 16),
      new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.3 })
    );
    pot.castShadow = true;
    plantGroup.add(pot);

    const plantGreen = new THREE.MeshStandardMaterial({ color: "#10b981", roughness: 0.7 });
    for (let p = 0; p < 5; p++) {
      const angle = (p * Math.PI * 2) / 5;
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 8), plantGreen);
      leaf.position.set(Math.sin(angle) * 0.05, 0.14, Math.cos(angle) * 0.05);
      leaf.rotation.z = Math.sin(angle) * 0.35;
      leaf.rotation.x = Math.cos(angle) * 0.35;
      leaf.castShadow = true;
      plantGroup.add(leaf);
    }
    windowGroup.add(plantGroup);

    scene.add(windowGroup);

    // Curved Panoramic Sky Backdrop Plane (Placed right outside the window cutout opening)
    const skyGeo = new THREE.PlaneGeometry(28, 18);
    const skyMat = new THREE.MeshBasicMaterial({
      map: createSkyTexture(isDay),
      side: THREE.DoubleSide,
      fog: false,
    });
    const skyMesh = new THREE.Mesh(skyGeo, skyMat);
    skyMesh.position.set(-8.8, 3.6, -1.2);
    skyMesh.rotation.y = Math.PI / 2;
    scene.add(skyMesh);
    skyMeshRef.current = skyMesh;

    // Glowing Sun Disc with Atmospheric Corona
    const sunGroup = new THREE.Group();
    sunGroup.position.set(-8.2, 5.4, -2.2);
    const sunCore = new THREE.Mesh(
      new THREE.SphereGeometry(1.2, 32, 32),
      new THREE.MeshBasicMaterial({ color: "#fef08a", fog: false })
    );
    sunGroup.add(sunCore);
    const sunHalo = new THREE.Mesh(
      new THREE.SphereGeometry(2.0, 16, 16),
      new THREE.MeshBasicMaterial({ color: "#f59e0b", transparent: true, opacity: 0.35, fog: false })
    );
    sunGroup.add(sunHalo);
    sunGroup.visible = isDay;
    scene.add(sunGroup);
    sunMeshRef.current = sunGroup;

    // Drifting 3D Puffy Clouds
    const cloudsGroup = new THREE.Group();
    const cloudMat = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 1.0, fog: false });
    for (let c = 0; c < 6; c++) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.7 + (c % 3) * 0.25, 12, 12), cloudMat);
      puff.position.set(-7.9, 4.2 + (c % 2) * 0.9, -4.5 + c * 1.8);
      cloudsGroup.add(puff);
    }
    cloudsGroup.visible = isDay;
    scene.add(cloudsGroup);
    cloudsRef.current = cloudsGroup;

    // Luminous Moon with Cool Halo
    const moonGroup = new THREE.Group();
    moonGroup.position.set(-8.2, 5.0, -1.8);
    const moonCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 32, 32),
      new THREE.MeshBasicMaterial({ color: "#f8fafc", fog: false })
    );
    moonGroup.add(moonCore);
    const moonHalo = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 16, 16),
      new THREE.MeshBasicMaterial({ color: "#7dd3fc", transparent: true, opacity: 0.30, fog: false })
    );
    moonGroup.add(moonHalo);
    moonGroup.visible = !isDay;
    scene.add(moonGroup);
    moonMeshRef.current = moonGroup;

    // 200 Dynamic Twinkling Stars
    const starsGeo = new THREE.BufferGeometry();
    const starCount = 200;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      starPositions[i] = -8.0 - Math.random() * 4.0;
      starPositions[i + 1] = 1.2 + Math.random() * 6.5;
      starPositions[i + 2] = -6.0 + Math.random() * 11.0;
    }
    starsGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starsMat = new THREE.PointsMaterial({
      color: "#93c5fd",
      size: 0.12,
      transparent: true,
      opacity: 0.85,
      fog: false,
    });
    const starField = new THREE.Points(starsGeo, starsMat);
    starField.visible = !isDay;
    scene.add(starField);
    starsRef.current = starField;

    // 120 Soft Ambient Glowing Dust Particles (Radial bokeh texture - no square blocks!)
    const dustGeo = new THREE.BufferGeometry();
    const dustCount = 120;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount * 3; i += 3) {
      dustPositions[i] = -4.0 + Math.random() * 8.0;
      dustPositions[i + 1] = 0.6 + Math.random() * 4.0;
      dustPositions[i + 2] = -4.0 + Math.random() * 8.0;
    }
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      map: createSoftParticleTexture(),
      color: isDay ? "#fef08a" : "#7dd3fc",
      size: 0.08,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustField = new THREE.Points(dustGeo, dustMat);
    scene.add(dustField);

    // ==========================================
    // WALL ART GALLERY: NEO-BRUTALIST PROJECT FRAMES
    // ==========================================
    const textureLoader = new THREE.TextureLoader();
    const galleryFrames: THREE.Group[] = [];

    const createWallGalleryFrame = (
      imageSrc: string,
      title: string,
      subtitle: string,
      w: number,
      h: number,
      accentColor: string = "#FFE600"
    ) => {
      const frameGroup = new THREE.Group();
      frameGroup.userData = { section: "projects", name: title };

      // 1. 3D Hard Block Drop Shadow (Sits cleanly in front of wall face — zero wall clipping)
      const shadowSlab = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.14, h + 0.14, 0.025),
        new THREE.MeshBasicMaterial({ color: accentColor })
      );
      shadowSlab.position.set(0.045, -0.045, -0.025);
      frameGroup.add(shadowSlab);

      // 2. Frame Outer Bezel (Matte Pitch Black Neo-Brutalist Frame)
      const frameBezel = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.14, h + 0.14, 0.055),
        new THREE.MeshStandardMaterial({
          color: "#09090b",
          roughness: 0.3,
          metalness: 0.1,
        })
      );
      frameBezel.castShadow = true;
      frameGroup.add(frameBezel);

      // 3. Crisp Inner Accent Matting Border (6mm behind artwork — zero z-fighting)
      const accentBorder = new THREE.Mesh(
        new THREE.PlaneGeometry(w + 0.045, h + 0.045),
        new THREE.MeshBasicMaterial({ color: accentColor })
      );
      accentBorder.position.set(0, 0, 0.032);
      frameGroup.add(accentBorder);

      // 4. Picture Canvas Texture
      const artTex = textureLoader.load(imageSrc);
      artTex.colorSpace = THREE.SRGBColorSpace;
      const artwork = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: artTex })
      );
      artwork.position.set(0, 0, 0.039);
      frameGroup.add(artwork);

      // 5. Minimalist Studio Gallery Light Bar (Emissive strip, no heavy per-frame PointLights)
      const lampBar = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.65, 0.03, 0.04),
        new THREE.MeshStandardMaterial({ color: "#09090b", roughness: 0.3, metalness: 0.5 })
      );
      lampBar.position.set(0, h / 2 + 0.12, 0.11);
      frameGroup.add(lampBar);

      const lampGlowStrip = new THREE.Mesh(
        new THREE.PlaneGeometry(w * 0.6, 0.025),
        new THREE.MeshBasicMaterial({ color: accentColor })
      );
      lampGlowStrip.rotation.x = Math.PI / 2;
      lampGlowStrip.position.set(0, h / 2 + 0.104, 0.11);
      frameGroup.add(lampGlowStrip);

      const lampArm = new THREE.Mesh(
        new THREE.BoxGeometry(0.02, 0.02, 0.11),
        new THREE.MeshStandardMaterial({ color: "#09090b", metalness: 0.5 })
      );
      lampArm.position.set(0, h / 2 + 0.12, 0.055);
      frameGroup.add(lampArm);

      // 6. Brutalist Plaque Label below Frame
      const pCanvas = document.createElement("canvas");
      pCanvas.width = 512;
      pCanvas.height = 104;
      const pCtx = pCanvas.getContext("2d")!;
      pCtx.fillStyle = "#09090b";
      pCtx.fillRect(0, 0, 512, 104);
      pCtx.strokeStyle = accentColor;
      pCtx.lineWidth = 6;
      pCtx.strokeRect(3, 3, 506, 98);
      pCtx.fillStyle = "#FFE600";
      pCtx.font = "bold 24px 'Space Grotesk', 'JetBrains Mono', monospace";
      pCtx.textAlign = "center";
      pCtx.fillText(title.toUpperCase(), 256, 42);
      pCtx.fillStyle = "#e4e4e7";
      pCtx.font = "bold 15px 'JetBrains Mono', monospace";
      pCtx.fillText(subtitle, 256, 78);
      const plaqueTex = new THREE.CanvasTexture(pCanvas);
      const plaqueMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(Math.min(w * 0.92, 1.55), 0.21),
        new THREE.MeshBasicMaterial({ map: plaqueTex })
      );
      plaqueMesh.position.set(0, -h / 2 - 0.18, 0.036);
      frameGroup.add(plaqueMesh);

      return frameGroup;
    };

    // --- 1. BACK WALL PROJECT SHOWCASE (Flagship Enterprise & Web Apps cleanly above Desk) ---
    // MiniApps & E-Slip — PT Trans Retail Internship Showcase (X: -3.95..-2.15)
    const frameMiniApps = createWallGalleryFrame(
      "/miniapps_transretail.png",
      "MiniApps & E-Slip — Trans Retail",
      "5 Invoice Modules • Multi-Division RBAC • Oracle & PG",
      1.65,
      1.02,
      "#00D2FF"
    );
    frameMiniApps.position.set(-3.00, 3.65, -4.93);
    scene.add(frameMiniApps);
    galleryFrames.push(frameMiniApps);

    // Juragan Bakso — SaaS POS (X: -1.95..+0.05 — 0.20m clear gap from MiniApps)
    const frameBakso = createWallGalleryFrame(
      "/bakso_preview.png",
      "Juragan Bakso — SaaS POS",
      "si-bakso.vercel.app • Next.js & WhatsApp API",
      1.85,
      1.02,
      "#FFE600"
    );
    frameBakso.position.set(-0.95, 3.65, -4.93);
    scene.add(frameBakso);
    galleryFrames.push(frameBakso);

    // --- 2. RIGHT WALL PROJECT GALLERY (Symmetrical 5-Bay Museum Row, 0.26m gap between frames!) ---
    // Bay 1: Gentlemen Barbershop (Next.js 15 & Prisma — barbershop24.vercel.app)
    const frameBarbershop = createWallGalleryFrame(
      "/barbershop.png",
      "Gentlemen Barbershop",
      "barbershop24.vercel.app • Next.js 15 & Prisma",
      1.35,
      0.88,
      "#FFE600"
    );
    frameBarbershop.position.set(4.93, 3.25, -3.50);
    frameBarbershop.rotation.y = -Math.PI / 2;
    scene.add(frameBarbershop);
    galleryFrames.push(frameBarbershop);

    // Bay 2: TangkapIN
    const frameTangkapin = createWallGalleryFrame(
      "/tangkapin.png",
      "TangkapIN Platform",
      "VILT Stack • PostgreSQL & Midtrans",
      1.35,
      0.88,
      "#00F08B"
    );
    frameTangkapin.position.set(4.93, 3.25, -1.75);
    frameTangkapin.rotation.y = -Math.PI / 2;
    scene.add(frameTangkapin);
    galleryFrames.push(frameTangkapin);

    // Bay 3: TelEvent Platform (Exact Center of Right Wall)
    const frameTelevent = createWallGalleryFrame(
      "/televent.png",
      "TelEvent Telkom University",
      "televent.vercel.app • Next.js Hub",
      1.35,
      0.88,
      "#00D2FF"
    );
    frameTelevent.position.set(4.93, 3.25, 0.0);
    frameTelevent.rotation.y = -Math.PI / 2;
    scene.add(frameTelevent);
    galleryFrames.push(frameTelevent);

    // Bay 4: HaramainQu Mobile
    const frameHaramainQu = createWallGalleryFrame(
      "/haramainqu.jpeg",
      "HaramainQu Mobile",
      "9-Module Clean Arch • Flutter",
      1.35,
      0.88,
      "#00F08B"
    );
    frameHaramainQu.position.set(4.93, 3.25, 1.75);
    frameHaramainQu.rotation.y = -Math.PI / 2;
    scene.add(frameHaramainQu);
    galleryFrames.push(frameHaramainQu);

    // Bay 5: Haramain Tour Web
    const frameHaramainTour = createWallGalleryFrame(
      "/haramain_tour.png",
      "Haramain Tour Web",
      "Travel SaaS • Laravel & Midtrans",
      1.35,
      0.88,
      "#00D2FF"
    );
    frameHaramainTour.position.set(4.93, 3.25, 3.50);
    frameHaramainTour.rotation.y = -Math.PI / 2;
    scene.add(frameHaramainTour);
    galleryFrames.push(frameHaramainTour);

    // --- 3. LEFT WALL (AI Mock Interview above corner plant + Profile Portrait above console) ---
    const frameAiInterview = createWallGalleryFrame(
      "/ai_interview.png",
      "AI Mock Interview",
      "WebSocket Audio • React & Rails",
      1.35,
      0.88,
      "#FF3366"
    );
    frameAiInterview.position.set(-4.93, 3.25, -4.05);
    frameAiInterview.rotation.y = Math.PI / 2;
    scene.add(frameAiInterview);
    galleryFrames.push(frameAiInterview);

    const frameProfile = createWallGalleryFrame(
      "/profile.jpeg",
      "Muhammad Fatih Rahman",
      "IT Dev Intern @ Trans Retail • Full-Stack",
      1.05,
      1.32,
      "#FFE600"
    );
    frameProfile.position.set(-4.93, 3.05, 1.45);
    frameProfile.rotation.y = Math.PI / 2;
    scene.add(frameProfile);
    galleryFrames.push(frameProfile);

    // --- ARCHITECTURAL CORNER PLANT (Back-Left beside Workstation — clean studio accent) ---
    const cornerPlantGroup = new THREE.Group();
    cornerPlantGroup.position.set(-4.35, 0, -4.35);

    const floorPot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.22, 0.52, 20),
      new THREE.MeshStandardMaterial({ color: "#0D0D12", roughness: 0.4 })
    );
    floorPot.position.y = 0.26;
    floorPot.castShadow = true;
    cornerPlantGroup.add(floorPot);

    const potAccentBand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.285, 0.275, 0.07, 20),
      new THREE.MeshBasicMaterial({ color: "#FFE600" })
    );
    potAccentBand.position.y = 0.44;
    cornerPlantGroup.add(potAccentBand);

    const soilMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.25, 0.25, 0.04, 16),
      new THREE.MeshStandardMaterial({ color: "#271c15", roughness: 0.95 })
    );
    soilMesh.position.y = 0.51;
    cornerPlantGroup.add(soilMesh);

    const foliageMat = new THREE.MeshStandardMaterial({ color: "#10b981", roughness: 0.65 });
    const stemMat = new THREE.MeshStandardMaterial({ color: "#065f46", roughness: 0.8 });
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI * 2) / 6;
      const height = 0.55 + (i % 3) * 0.2;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, height, 8), stemMat);
      stem.position.set(Math.sin(angle) * 0.08, 0.52 + height / 2, Math.cos(angle) * 0.08);
      stem.rotation.z = -Math.sin(angle) * 0.22;
      stem.rotation.x = Math.cos(angle) * 0.22;
      cornerPlantGroup.add(stem);

      const leafBlade = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), foliageMat);
      leafBlade.scale.set(1.0, 0.25, 1.45);
      leafBlade.position.set(Math.sin(angle) * 0.24, 0.56 + height, Math.cos(angle) * 0.24);
      leafBlade.rotation.y = angle;
      leafBlade.rotation.x = 0.35;
      leafBlade.castShadow = true;
      cornerPlantGroup.add(leafBlade);
    }
    scene.add(cornerPlantGroup);

    // --- NEO-BRUTALIST ARCHITECTURAL CEILING COVE TRIM (Canary Yellow & Matte Black — No Purple Slop!) ---
    const coveAccentMat = new THREE.MeshBasicMaterial({ color: "#FFE600" });
    const coveBack = new THREE.Mesh(new THREE.BoxGeometry(9.96, 0.03, 0.03), coveAccentMat);
    coveBack.position.set(0, 5.13, -4.98);
    scene.add(coveBack);

    const coveRight = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 9.96), coveAccentMat);
    coveRight.position.set(4.98, 5.13, 0);
    scene.add(coveRight);

    const coveLeft = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 9.96), coveAccentMat);
    coveLeft.position.set(-4.98, 5.13, 0);
    scene.add(coveLeft);

    // Single Sleek Architectural Floating Shelf on Open Right Wall (clear of Bed & Nightstand)
    const shelfPlankGroup = new THREE.Group();
    shelfPlankGroup.position.set(4.82, 2.02, -2.62);
    shelfPlankGroup.rotation.y = -Math.PI / 2;

    const shelfPlank = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.06, 0.32),
      new THREE.MeshStandardMaterial({ color: "#0D0D12", roughness: 0.4 })
    );
    shelfPlank.castShadow = true;
    shelfPlankGroup.add(shelfPlank);

    const shelfTrim = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.02, 0.015),
      new THREE.MeshBasicMaterial({ color: "#FFE600" })
    );
    shelfTrim.position.set(0, -0.02, 0.165);
    shelfPlankGroup.add(shelfTrim);

    // Minimalist Decor on Shelf (2 white ceramic pots + neat horizontal book stack)
    [-0.95, 0.95].forEach((offsetX) => {
      const miniPot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.07, 0.055, 0.11, 14),
        new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.3 })
      );
      miniPot.position.set(offsetX, 0.085, 0);
      miniPot.castShadow = true;
      shelfPlankGroup.add(miniPot);

      const miniPlant = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.075, 0),
        new THREE.MeshStandardMaterial({ color: "#00F08B", roughness: 0.7 })
      );
      miniPlant.position.set(offsetX, 0.17, 0);
      shelfPlankGroup.add(miniPlant);
    });

    const stackColors = ["#FFE600", "#00D2FF", "#FF3366"];
    stackColors.forEach((col, i) => {
      const hBook = new THREE.Mesh(
        new THREE.BoxGeometry(0.42 - i * 0.03, 0.05, 0.24),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.5 })
      );
      hBook.position.set(0, 0.055 + i * 0.052, 0);
      hBook.castShadow = true;
      shelfPlankGroup.add(hBook);
    });
    scene.add(shelfPlankGroup);

    // ==========================================
    // INTERACTIVE GROUP 1: WORKSTATION / PC (PROJECTS — FLUSH AGAINST BACK WALL)
    // ==========================================
    const projectsGroup = new THREE.Group();
    projectsGroup.position.set(-1.9, 0, -4.15);
    projectsGroup.userData = { section: "projects", name: "Desk & Workstation" };

    const deskTopMat = new THREE.MeshStandardMaterial({ color: "#18181f", roughness: 0.35, metalness: 0.15 });
    const steelFrameMat = new THREE.MeshStandardMaterial({ color: "#09090b", roughness: 0.4, metalness: 0.55 });

    // Thick Studio Desktop Plank (3.4m x 0.08m x 1.3m at Y = 1.44)
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.08, 1.3), deskTopMat);
    deskTop.position.set(0, 1.44, 0);
    deskTop.castShadow = true;
    deskTop.receiveShadow = true;
    projectsGroup.add(deskTop);

    // Crisp Neo-Brutalist Yellow Edge Accent under Front Lip
    const deskEdgeTrim = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.018, 0.02),
      new THREE.MeshBasicMaterial({ color: "#FFE600" })
    );
    deskEdgeTrim.position.set(0, 1.40, 0.652);
    projectsGroup.add(deskEdgeTrim);

    // Structural Boxed Sled Steel Legs (Left & Right) + Rear Modesty Crossbar
    [-1.55, 1.55].forEach((sideX) => {
      const frontLeg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.40, 0.08), steelFrameMat);
      frontLeg.position.set(sideX, 0.70, 0.52);
      frontLeg.castShadow = true;
      projectsGroup.add(frontLeg);

      const backLeg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.40, 0.08), steelFrameMat);
      backLeg.position.set(sideX, 0.70, -0.52);
      backLeg.castShadow = true;
      projectsGroup.add(backLeg);

      const bottomRunner = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 1.12), steelFrameMat);
      bottomRunner.position.set(sideX, 0.03, 0);
      projectsGroup.add(bottomRunner);
    });

    const rearCrossbar = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.08, 0.06), steelFrameMat);
    rearCrossbar.position.set(0, 1.15, -0.52);
    projectsGroup.add(rearCrossbar);

    // Stitched Desk Mat
    const deskPad = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.012, 0.72),
      new THREE.MeshStandardMaterial({ color: "#0b0f19", roughness: 0.88 })
    );
    deskPad.position.set(0.0, 1.486, 0.12);
    deskPad.receiveShadow = true;
    projectsGroup.add(deskPad);

    const screenBezelMat = new THREE.MeshStandardMaterial({ color: "#09090b", roughness: 0.35 });
    const screenStandMat = new THREE.MeshStandardMaterial({ color: "#27272a", roughness: 0.25, metalness: 0.75 });

    // Monitor 1: Main Ultrawide Screen with Weighted Base & Post
    const monitorBase = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.025, 0.32), screenStandMat);
    monitorBase.position.set(-0.05, 1.495, -0.34);
    projectsGroup.add(monitorBase);
    const monitorStand = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.48, 0.06), screenStandMat);
    monitorStand.position.set(-0.05, 1.74, -0.38);
    projectsGroup.add(monitorStand);

    const mainScreen = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.74, 0.05), screenBezelMat);
    mainScreen.position.set(-0.05, 2.08, -0.34);
    mainScreen.castShadow = true;
    const codeDisplay = new THREE.Mesh(
      new THREE.PlaneGeometry(1.57, 0.66),
      new THREE.MeshBasicMaterial({ map: createCodeScreenTexture() })
    );
    codeDisplay.position.set(0, 0, 0.03);
    mainScreen.add(codeDisplay);
    projectsGroup.add(mainScreen);

    // Monitor 2: Vertical Telemetry Screen WITH Proper Base & Stand Post (No Floating!)
    const vertMonitorGroup = new THREE.Group();
    vertMonitorGroup.position.set(1.06, 1.48, -0.24);
    vertMonitorGroup.rotation.y = -0.22;

    const vertBase = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.025, 0.26), screenStandMat);
    vertBase.position.set(0, 0.015, 0);
    vertMonitorGroup.add(vertBase);

    const vertPost = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.56, 0.05), screenStandMat);
    vertPost.position.set(0, 0.30, -0.04);
    vertMonitorGroup.add(vertPost);

    const vertScreen = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.84, 0.05), screenBezelMat);
    vertScreen.position.set(0, 0.60, 0);
    vertScreen.castShadow = true;
    const vertDisplay = new THREE.Mesh(
      new THREE.PlaneGeometry(0.44, 0.78),
      new THREE.MeshBasicMaterial({ map: createDashboardTexture() })
    );
    vertDisplay.position.set(0, 0, 0.03);
    vertScreen.add(vertDisplay);
    vertMonitorGroup.add(vertScreen);
    projectsGroup.add(vertMonitorGroup);

    // Studio Monitor Speakers (Cleanly separated from PC Tower & Monitors — ZERO clipping!)
    const speakerMat = new THREE.MeshStandardMaterial({ color: "#14141c", roughness: 0.45 });
    const coneMat = new THREE.MeshStandardMaterial({ color: "#FFE600", roughness: 0.3, metalness: 0.25 });

    const createSpeaker = (x: number, y: number, z: number, rotY: number) => {
      const spk = new THREE.Group();
      spk.position.set(x, y, z);
      spk.rotation.y = rotY;
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.36, 0.24), speakerMat);
      body.castShadow = true;
      spk.add(body);
      const woofer = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.018, 16), coneMat);
      woofer.rotation.x = Math.PI / 2;
      woofer.position.set(0, -0.055, 0.12);
      spk.add(woofer);
      const tweeter = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.018, 16), coneMat);
      tweeter.rotation.x = Math.PI / 2;
      tweeter.position.set(0, 0.085, 0.12);
      spk.add(tweeter);
      return spk;
    };
    projectsGroup.add(createSpeaker(-0.98, 1.66, -0.34, 0.18));
    projectsGroup.add(createSpeaker(1.48, 1.66, -0.22, -0.28));

    // Workstation PC Tower (Cleanly placed on far-left edge — 0.12m gap from Left Speaker!)
    const pcGroup = new THREE.Group();
    pcGroup.position.set(-1.38, 1.88, -0.14);

    const pcCase = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.80, 0.72),
      new THREE.MeshStandardMaterial({ color: "#09090b", roughness: 0.35, metalness: 0.2 })
    );
    pcCase.castShadow = true;
    pcGroup.add(pcCase);

    const pcGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(0.64, 0.70),
      new THREE.MeshStandardMaterial({ color: "#111827", roughness: 0.15, metalness: 0.6 })
    );
    pcGlass.position.set(0.182, 0, 0);
    pcGlass.rotation.y = Math.PI / 2;
    pcGroup.add(pcGlass);

    // 3 Crisp Front Cooling Fan Rings (Neo-Brutalist Canary & Cyan accents)
    const fanColors = ["#FFE600", "#00D2FF", "#00F08B"];
    fanColors.forEach((fc, idx) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.075, 0.012, 10, 24),
        new THREE.MeshBasicMaterial({ color: fc })
      );
      ring.position.set(0, 0.22 - idx * 0.22, 0.364);
      pcGroup.add(ring);
    });
    projectsGroup.add(pcGroup);

    // Mechanical Keyboard, Mouse & Coffee Mug
    const kbMat = new THREE.MeshStandardMaterial({ color: "#18181f", roughness: 0.4 });
    const keyboard = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.032, 0.26), kbMat);
    keyboard.position.set(-0.08, 1.505, 0.16);
    projectsGroup.add(keyboard);

    const kbAccentStrip = new THREE.Mesh(
      new THREE.BoxGeometry(0.66, 0.01, 0.04),
      new THREE.MeshBasicMaterial({ color: "#FFE600" })
    );
    kbAccentStrip.position.set(-0.08, 1.522, 0.06);
    projectsGroup.add(kbAccentStrip);

    const deskMouse = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.028, 0.17), kbMat);
    deskMouse.position.set(0.46, 1.502, 0.16);
    projectsGroup.add(deskMouse);

    const coaster = new THREE.Mesh(
      new THREE.CylinderGeometry(0.10, 0.10, 0.012, 16),
      new THREE.MeshStandardMaterial({ color: "#92400e", roughness: 0.8 })
    );
    coaster.position.set(-0.76, 1.495, 0.22);
    projectsGroup.add(coaster);

    const mug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.072, 0.064, 0.15, 16),
      new THREE.MeshStandardMaterial({ color: "#FFE600", roughness: 0.25 })
    );
    mug.position.set(-0.76, 1.57, 0.22);
    mug.castShadow = true;
    projectsGroup.add(mug);

    // Ergonomic Mesh Office Chair (Properly joined: wheels on floor, spine, T-armrests, headrest posts!)
    const chairGroup = new THREE.Group();
    chairGroup.position.set(-0.05, 0, 0.95);
    chairGroup.rotation.y = 0.18;

    const chairSeatMat = new THREE.MeshStandardMaterial({ color: "#171720", roughness: 0.7 });
    const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.10, 0.72), chairSeatMat);
    chairSeat.position.set(0, 0.86, 0);
    chairSeat.castShadow = true;
    chairGroup.add(chairSeat);

    // Backrest spine bracket joining seat to backrest
    const chairSpine = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.65, 0.06), screenStandMat);
    chairSpine.position.set(0, 1.15, 0.36);
    chairGroup.add(chairSpine);

    const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.88, 0.08), chairSeatMat);
    chairBack.position.set(0, 1.38, 0.32);
    chairBack.castShadow = true;
    chairGroup.add(chairBack);

    // Twin headrest mounting posts (no floating headrest!)
    [-0.10, 0.10].forEach((px) => {
      const hPost = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.16, 8), screenStandMat);
      hPost.position.set(px, 1.88, 0.32);
      chairGroup.add(hPost);
    });

    const chairHeadrest = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.20, 0.08), chairSeatMat);
    chairHeadrest.position.set(0, 2.00, 0.31);
    chairGroup.add(chairHeadrest);

    // Left & Right T-Armrests
    [-0.41, 0.41].forEach((ax) => {
      const armPost = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.32, 0.06), screenStandMat);
      armPost.position.set(ax, 1.02, 0.04);
      chairGroup.add(armPost);

      const armPad = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.04, 0.40), chairSeatMat);
      armPad.position.set(ax, 1.19, 0.02);
      chairGroup.add(armPad);
    });

    // Pneumatic Stem + 5-Star Base + Floor Caster Wheels
    const chairStem = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.055, 0.72, 16), screenStandMat);
    chairStem.position.set(0, 0.46, 0);
    chairGroup.add(chairStem);

    for (let i = 0; i < 5; i++) {
      const angle = (i * Math.PI * 2) / 5;
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.045, 0.42), screenStandMat);
      leg.position.set(Math.sin(angle) * 0.22, 0.10, Math.cos(angle) * 0.22);
      leg.rotation.y = angle;
      chairGroup.add(leg);

      const caster = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.03, 12),
        new THREE.MeshStandardMaterial({ color: "#09090b", roughness: 0.6 })
      );
      caster.rotation.z = Math.PI / 2;
      caster.position.set(Math.sin(angle) * 0.40, 0.04, Math.cos(angle) * 0.40);
      chairGroup.add(caster);
    }
    projectsGroup.add(chairGroup);

    // Interactive Desk Lamp (Placed cleanly in front-left of desk, clear of PC Tower!)
    const deskLampGroup = new THREE.Group();
    deskLampGroup.position.set(-1.38, 1.48, 0.44);
    deskLampGroup.userData = { section: "light", name: "Desk Lamp" };

    const lampBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.13, 0.03, 16),
      new THREE.MeshStandardMaterial({ color: "#09090b", roughness: 0.3 })
    );
    deskLampGroup.add(lampBase);

    const lampArm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.44, 12),
      new THREE.MeshStandardMaterial({ color: "#94a3b8", metalness: 0.8 })
    );
    lampArm.position.set(0.04, 0.22, -0.02);
    lampArm.rotation.z = -0.22;
    deskLampGroup.add(lampArm);

    const lampHead = new THREE.Mesh(
      new THREE.ConeGeometry(0.11, 0.17, 16, 1, true),
      new THREE.MeshStandardMaterial({ color: "#09090b", side: THREE.DoubleSide })
    );
    lampHead.position.set(0.12, 0.43, -0.04);
    lampHead.rotation.z = -Math.PI / 1.3;
    deskLampGroup.add(lampHead);

    const deskBulbMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 12, 12),
      new THREE.MeshBasicMaterial({ color: isLightOn ? "#fbbf24" : "#1f2937" })
    );
    deskBulbMesh.position.set(0.14, 0.40, -0.04);
    deskBulbRef.current = deskBulbMesh;
    deskLampGroup.add(deskBulbMesh);

    projectsGroup.add(deskLampGroup);
    scene.add(projectsGroup);

    // ==========================================
    // INTERACTIVE GROUP 2: MODERN PLATFORM BED & NIGHTSTAND (ABOUT ME — FLUSH AGAINST RIGHT WALL!)
    // ==========================================
    const aboutGroup = new THREE.Group();
    aboutGroup.position.set(3.35, 0, 2.50);
    aboutGroup.rotation.y = -Math.PI / 2; // Headboard backs cleanly against Right Wall (X = 5.0)!
    aboutGroup.userData = { section: "about", name: "Bed & Profile" };

    const bedWoodMat = new THREE.MeshStandardMaterial({ color: "#2b1d15", roughness: 0.55 });
    const bedFabricMat = new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.85 });

    // Platform Frame with 4 Solid Corner Legs
    const bedBase = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.26, 3.10), bedWoodMat);
    bedBase.position.set(0, 0.28, 0);
    bedBase.castShadow = true;
    bedBase.receiveShadow = true;
    aboutGroup.add(bedBase);

    [
      [-1.12, -1.44],
      [1.12, -1.44],
      [-1.12, 1.44],
      [1.12, 1.44],
    ].forEach(([lx, lz]) => {
      const bLeg = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.16, 0.10), steelFrameMat);
      bLeg.position.set(lx, 0.08, lz);
      aboutGroup.add(bLeg);
    });

    // Upholstered Headboard flush against Right Wall
    const headboard = new THREE.Mesh(new THREE.BoxGeometry(2.50, 1.42, 0.14), bedWoodMat);
    headboard.position.set(0, 0.78, -1.52);
    headboard.castShadow = true;
    aboutGroup.add(headboard);

    const headboardCushion = new THREE.Mesh(new THREE.BoxGeometry(2.30, 0.85, 0.06), bedFabricMat);
    headboardCushion.position.set(0, 1.00, -1.43);
    aboutGroup.add(headboardCushion);

    // Warm Architectural Headboard Strip flush along top of headboard
    const headboardHalo = new THREE.Mesh(
      new THREE.BoxGeometry(2.30, 0.03, 0.03),
      new THREE.MeshBasicMaterial({ color: "#FFE600" })
    );
    headboardHalo.position.set(0, 1.50, -1.50);
    aboutGroup.add(headboardHalo);

    // Crisp Layered Mattress
    const mattress = new THREE.Mesh(
      new THREE.BoxGeometry(2.26, 0.34, 2.86),
      new THREE.MeshStandardMaterial({ color: "#f1f5f9", roughness: 0.92 })
    );
    mattress.position.set(0, 0.56, 0.04);
    mattress.castShadow = true;
    aboutGroup.add(mattress);

    // Charcoal Duvet Blanket + Canary Neo-Brutalist Throw Accent at Foot of Bed
    const duvet = new THREE.Mesh(
      new THREE.BoxGeometry(2.30, 0.18, 2.02),
      new THREE.MeshStandardMaterial({ color: "#171720", roughness: 0.85 })
    );
    duvet.position.set(0, 0.72, 0.48);
    duvet.castShadow = true;
    aboutGroup.add(duvet);

    const bedThrow = new THREE.Mesh(
      new THREE.BoxGeometry(2.34, 0.06, 0.52),
      new THREE.MeshStandardMaterial({ color: "#FFE600", roughness: 0.85 })
    );
    bedThrow.position.set(0, 0.81, 1.15);
    aboutGroup.add(bedThrow);

    // Plush Angled Pillows resting cleanly against Headboard
    const pillowMat = new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.92 });
    [-0.56, 0.56].forEach((px) => {
      const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.16, 0.54), pillowMat);
      pillow.position.set(px, 0.82, -1.04);
      pillow.rotation.x = 0.24;
      pillow.castShadow = true;
      aboutGroup.add(pillow);
    });

    // Bedside Nightstand tucked cleanly beside Bed & Flush against Right Wall
    const nightstandGroup = new THREE.Group();
    nightstandGroup.position.set(-1.75, 0, -1.16);

    const nightstandBody = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.62, 0.62), bedWoodMat);
    nightstandBody.position.y = 0.41;
    nightstandBody.castShadow = true;
    nightstandGroup.add(nightstandBody);

    // Nightstand Legs & Drawer Pull
    [
      [-0.28, -0.24],
      [0.28, -0.24],
      [-0.28, 0.24],
      [0.28, 0.24],
    ].forEach(([nx, nz]) => {
      const nLeg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.10, 0.05), steelFrameMat);
      nLeg.position.set(nx, 0.05, nz);
      nightstandGroup.add(nLeg);
    });

    const drawerHandle = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.025, 0.03),
      new THREE.MeshBasicMaterial({ color: "#FFE600" })
    );
    drawerHandle.position.set(0, 0.52, 0.325);
    nightstandGroup.add(drawerHandle);

    // Live Digital LED Bedside Clock
    const now = new Date();
    const clockMat = new THREE.MeshBasicMaterial({
      map: createDigitalClockTexture(now.getHours(), now.getMinutes()),
    });
    const clockMesh = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.17, 0.10), clockMat);
    clockMesh.position.set(0.14, 0.81, 0.12);
    clockMesh.rotation.y = -0.35;
    clockMeshRef.current = clockMesh;
    nightstandGroup.add(clockMesh);

    // Sleek Bedside Table Lamp
    const lampStand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.09, 0.24, 16),
      new THREE.MeshStandardMaterial({ color: "#09090b", metalness: 0.6 })
    );
    lampStand.position.set(-0.15, 0.84, -0.06);
    nightstandGroup.add(lampStand);

    const lampBulb = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.16, 0.24, 20),
      new THREE.MeshBasicMaterial({ color: "#fde68a" })
    );
    lampBulb.position.set(-0.15, 1.06, -0.06);
    nightstandGroup.add(lampBulb);

    aboutGroup.add(nightstandGroup);
    scene.add(aboutGroup);

    // ==========================================
    // INTERACTIVE GROUP 3: WHITEBOARD & BOOKSHELF (SKILLS — BACK WALL RIGHT)
    // ==========================================
    const skillsGroup = new THREE.Group();
    skillsGroup.position.set(0, 0, 0);
    skillsGroup.userData = { section: "skills", name: "Whiteboard & Bookshelf" };

    // 1. Architectural Whiteboard mounted FLAT against Back Wall (X = 1.65, Z = -4.94)
    const boardGroup = new THREE.Group();
    boardGroup.position.set(1.65, 2.75, -4.94);

    const boardFrame = new THREE.Mesh(
      new THREE.BoxGeometry(2.38, 1.58, 0.06),
      new THREE.MeshStandardMaterial({ color: "#09090b", metalness: 0.4, roughness: 0.3 })
    );
    boardFrame.castShadow = true;
    boardGroup.add(boardFrame);

    const boardSurface = new THREE.Mesh(
      new THREE.PlaneGeometry(2.26, 1.46),
      new THREE.MeshBasicMaterial({ map: createWhiteboardTexture() })
    );
    boardSurface.position.set(0, 0, 0.035);
    boardGroup.add(boardSurface);

    // Marker Tray with 3 Colored Markers
    const markerTray = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.03, 0.10),
      new THREE.MeshStandardMaterial({ color: "#18181f", metalness: 0.6 })
    );
    markerTray.position.set(0, -0.79, 0.07);
    boardGroup.add(markerTray);

    ["#FF3366", "#00D2FF", "#00F08B"].forEach((mc, idx) => {
      const marker = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.012, 0.14, 8),
        new THREE.MeshBasicMaterial({ color: mc })
      );
      marker.rotation.z = Math.PI / 2;
      marker.position.set(-0.22 + idx * 0.22, -0.76, 0.08);
      boardGroup.add(marker);
    });
    skillsGroup.add(boardGroup);

    // 2. Modern Open Bookshelf tucked cleanly in Back-Right Corner (X = 3.95, Z = -4.74)
    const shelfGroup = new THREE.Group();
    shelfGroup.position.set(3.95, 0, -4.74);

    const shelfMat = new THREE.MeshStandardMaterial({ color: "#0D0D12", roughness: 0.4 });
    const bookcaseWoodMat = new THREE.MeshStandardMaterial({ color: "#2b1d15", roughness: 0.55 });

    const shelfBack = new THREE.Mesh(new THREE.BoxGeometry(1.50, 3.30, 0.03), shelfMat);
    shelfBack.position.set(0, 1.65, -0.19);
    shelfBack.castShadow = true;
    shelfGroup.add(shelfBack);

    [-0.74, 0.74].forEach((sx) => {
      const sidePanel = new THREE.Mesh(new THREE.BoxGeometry(0.04, 3.30, 0.40), shelfMat);
      sidePanel.position.set(sx, 1.65, 0);
      shelfGroup.add(sidePanel);
    });

    const panelTop = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.05, 0.40), shelfMat);
    panelTop.position.set(0, 3.30, 0);
    shelfGroup.add(panelTop);

    const panelBottom = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.05, 0.40), shelfMat);
    panelBottom.position.set(0, 0.025, 0);
    shelfGroup.add(panelBottom);

    // 4 Horizontal Shelves with Crisp Neo-Brutalist Colored Books
    const bookColors = ["#FFE600", "#00D2FF", "#00F08B", "#FF3366", "#f8fafc", "#334155"];
    for (let sIdx = 0; sIdx < 4; sIdx++) {
      const shelfY = 0.68 + sIdx * 0.72;
      const shelfPlank = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.035, 0.36), bookcaseWoodMat);
      shelfPlank.position.set(0, shelfY, 0);
      shelfGroup.add(shelfPlank);

      for (let b = 0; b < 6; b++) {
        const bookH = 0.36 + (b % 3) * 0.055;
        const bookMesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.075, bookH, 0.25),
          new THREE.MeshStandardMaterial({
            color: bookColors[(sIdx * 2 + b) % bookColors.length],
            roughness: 0.45,
          })
        );
        bookMesh.position.set(-0.56 + b * 0.13, shelfY + bookH / 2 + 0.018, 0.02);
        bookMesh.castShadow = true;
        shelfGroup.add(bookMesh);
      }
    }

    // Golden Trophy on 3rd shelf
    const trophyMat = new THREE.MeshStandardMaterial({ color: "#FFE600", metalness: 0.85, roughness: 0.2 });
    const trophy = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.04, 0.30, 16), trophyMat);
    trophy.position.set(0.45, 2.28, 0.02);
    shelfGroup.add(trophy);

    skillsGroup.add(shelfGroup);
    scene.add(skillsGroup);

    // ==========================================
    // INTERACTIVE GROUP 4: DOOR & CONSOLE HUB (CONTACT — FLUSH AGAINST LEFT WALL)
    // ==========================================
    const contactGroup = new THREE.Group();
    contactGroup.position.set(0, 0, 0);
    contactGroup.userData = { section: "contact", name: "Door & Contact Hub" };

    // Studio Entrance Door flush against Left Wall (X = -4.92, Z = 3.55)
    const doorGroup = new THREE.Group();
    doorGroup.position.set(-4.92, 0, 3.55);

    const doorFrameMat = new THREE.MeshStandardMaterial({ color: "#09090b", roughness: 0.5 });
    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.16, 4.35, 2.05), doorFrameMat);
    doorFrame.position.set(-0.02, 2.175, 0);
    doorFrame.castShadow = true;
    doorGroup.add(doorFrame);

    const doorPanel = new THREE.Mesh(
      new THREE.BoxGeometry(0.10, 4.18, 1.88),
      new THREE.MeshStandardMaterial({ color: "#171c28", roughness: 0.45, metalness: 0.1 })
    );
    doorPanel.position.set(0.03, 2.10, 0);
    doorGroup.add(doorPanel);

    // Clean Recessed Architectural Door Trim + Canary Handle
    const doorInset = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 3.55, 1.38),
      new THREE.MeshStandardMaterial({ color: "#10141d", roughness: 0.5 })
    );
    doorInset.position.set(0.08, 2.12, 0);
    doorGroup.add(doorInset);

    const handle = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, 0.05, 0.28),
      new THREE.MeshBasicMaterial({ color: "#FFE600" })
    );
    handle.position.set(0.12, 1.95, -0.68);
    doorGroup.add(handle);
    contactGroup.add(doorGroup);

    // Sleek Open Console Table flush against Left Wall directly beneath frameProfile (X = -4.68, Z = 1.45)
    const consoleGroup = new THREE.Group();
    consoleGroup.position.set(-4.68, 0, 1.45);

    const tableMat = new THREE.MeshStandardMaterial({ color: "#0D0D12", roughness: 0.45 });
    const consoleTop = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.06, 1.25), tableMat);
    consoleTop.position.set(0, 1.12, 0);
    consoleTop.castShadow = true;
    consoleGroup.add(consoleTop);

    const consoleShelf = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.04, 1.18), bookcaseWoodMat);
    consoleShelf.position.set(0, 0.36, 0);
    consoleGroup.add(consoleShelf);

    [
      [-0.24, -0.58],
      [0.24, -0.58],
      [-0.24, 0.58],
      [0.24, 0.58],
    ].forEach(([cx, cz]) => {
      const cLeg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.10, 0.05), steelFrameMat);
      cLeg.position.set(cx, 0.55, cz);
      cLeg.castShadow = true;
      consoleGroup.add(cLeg);
    });

    // Glowing Smartphone resting cleanly on Console Table
    const phone = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.022, 0.40),
      new THREE.MeshStandardMaterial({ color: "#09090b", metalness: 0.8, roughness: 0.2 })
    );
    phone.position.set(0.04, 1.162, 0);
    const phoneScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.19, 0.36),
      new THREE.MeshBasicMaterial({ color: "#00F08B" })
    );
    phoneScreen.rotation.x = -Math.PI / 2;
    phoneScreen.position.set(0, 0.013, 0);
    phone.add(phoneScreen);
    consoleGroup.add(phone);

    contactGroup.add(consoleGroup);
    scene.add(contactGroup);

    // Collect interactive group references
    interactiveObjectsRef.current = [
      projectsGroup,
      aboutGroup,
      skillsGroup,
      contactGroup,
      ceilingLampGroup,
      ...galleryFrames,
    ];

    setIsLoaded(true);

    // ==========================================
    // RAYCASTER & POINTER INTERACTION
    // ==========================================
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const findInteractiveParent = (obj: THREE.Object3D | null): THREE.Group | null => {
      let curr = obj;
      while (curr) {
        if (curr.userData && curr.userData.section) {
          return curr as THREE.Group;
        }
        curr = curr.parent;
      }
      return null;
    };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      // Non-inverted POV offset: cursor right -> look right (+X), cursor up -> look up (+Y)
      targetPovOffset.current.x = pointer.x;
      targetPovOffset.current.y = pointer.y;

      if (isDraggingRef.current) {
        const dx = e.clientX - lastPointerPos.current.x;
        const dy = e.clientY - lastPointerPos.current.y;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
          hasDraggedRef.current = true;
        }
        dragRotation.current.yaw += dx * 0.0055;
        dragRotation.current.pitch += dy * 0.004;
        dragRotation.current.pitch = Math.max(-1.1, Math.min(1.1, dragRotation.current.pitch));
        lastPointerPos.current = { x: e.clientX, y: e.clientY };
      }

      raycaster.setFromCamera(pointer, camera);

      if (isPreloadingRef.current || Date.now() < clickIgnoreUntilRef.current || activeSectionRef.current !== null) {
        renderer.domElement.style.cursor = "default";
        setHoveredSection(null);
        return;
      }

      const intersects = raycaster.intersectObjects(interactiveObjectsRef.current, true);

      if (intersects.length > 0) {
        const parent = findInteractiveParent(intersects[0].object);
        if (parent && parent.userData.section) {
          const s = parent.userData.section as "projects" | "about" | "skills" | "contact" | "light";
          const meta = SECTION_META[s];
          renderer.domElement.style.cursor = "pointer";
          setHoveredSection({
            section: s,
            title: parent.userData.name || (languageRef.current === "id" ? meta.idTitle : meta.enTitle),
            subtitle: languageRef.current === "id" ? meta.idSub : meta.enSub,
            icon: meta.icon,
            x: e.clientX,
            y: e.clientY,
          });
          return;
        }
      }

      renderer.domElement.style.cursor = "default";
      setHoveredSection(null);
    };

    const handlePointerDown = (e: MouseEvent) => {
      // Only recognize pointer down if it physically originated on the WebGL canvas
      if (e.target !== domElement) {
        isPointerDownOnCanvas.current = false;
        return;
      }
      isPointerDownOnCanvas.current = true;
      pointerDownPos.current = { x: e.clientX, y: e.clientY };
      isDraggingRef.current = true;
      hasDraggedRef.current = false;
      lastPointerPos.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: MouseEvent) => {
      const wasCanvasDown = isPointerDownOnCanvas.current;
      isPointerDownOnCanvas.current = false;
      isDraggingRef.current = false;

      // If dragging camera view or did not start on canvas, do not trigger click
      if (hasDraggedRef.current || !wasCanvasDown) return;

      // Never trigger 3D object interaction if:
      // 1. Preloader is still active
      // 2. Cooldown timer after preloader has not elapsed
      // 3. A modal or menu is already open
      // 4. Pointer up target was NOT the 3D canvas itself (e.g. clicked on UI/HUD)
      if (isPreloadingRef.current) return;
      if (Date.now() < clickIgnoreUntilRef.current) return;
      if (activeSectionRef.current !== null) return;
      if (e.target !== domElement) return;

      // Verify distance moved is tiny (clicks only, not micro-pans)
      const dist = Math.hypot(e.clientX - pointerDownPos.current.x, e.clientY - pointerDownPos.current.y);
      if (dist > 6) return;

      const rect = renderer.domElement.getBoundingClientRect();
      const clickPointer = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );

      raycaster.setFromCamera(clickPointer, camera);
      const intersects = raycaster.intersectObjects(interactiveObjectsRef.current, true);

      if (intersects.length > 0) {
        const parent = findInteractiveParent(intersects[0].object);
        if (parent && parent.userData.section) {
          const sectionKey = parent.userData.section as SectionType;
          if (sectionKey === "light") {
            onToggleLightRef.current();
          } else {
            onSelectSectionRef.current(sectionKey);
          }
        }
      }
    };

    const domElement = renderer.domElement;
    domElement.addEventListener("mousemove", handlePointerMove);
    domElement.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("mouseup", handlePointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // ==========================================
    // ANIMATION, WALKING & POV RENDER LOOP
    // ==========================================
    let animationFrameId: number;
    const startTime = performance.now();
    let lastClockUpdate = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = (performance.now() - startTime) * 0.001;

      // 1. Smoothly interpolate POV mouse-look offset
      currentPovOffset.current.x += (targetPovOffset.current.x - currentPovOffset.current.x) * 0.08;
      currentPovOffset.current.y += (targetPovOffset.current.y - currentPovOffset.current.y) * 0.08;

      // 1b. Continuous 360° Edge Panning (turn continuously when cursor moves to screen borders)
      if (!activeSection && Math.abs(currentPovOffset.current.x) > 0.58) {
        const sign = Math.sign(currentPovOffset.current.x);
        const factor = (Math.abs(currentPovOffset.current.x) - 0.58) / 0.42;
        dragRotation.current.yaw += sign * factor * 0.032;
      }

      // 1c. Keyboard 360° Rotation ([Q] / [ArrowLeft] -> turn left, [E] / [ArrowRight] -> turn right)
      if (!activeSection) {
        const keys = keysPressed.current;
        if (keys["q"] || keys["keyq"] || keys["arrowleft"]) {
          dragRotation.current.yaw -= 0.038;
        }
        if (keys["e"] || keys["keye"] || keys["arrowright"]) {
          dragRotation.current.yaw += 0.038;
        }
      }

      // 2. Compute Yaw (Non-inverted: cursor right -> +yaw -> look right!)
      const baseAngle = -0.35; // Default orientation facing workstation & room interior
      const totalYaw = baseAngle + dragRotation.current.yaw + currentPovOffset.current.x * 0.7;
      const totalPitch = dragRotation.current.pitch + currentPovOffset.current.y * 0.6;

      // 3. First-Person WASD Walking Movement
      if (!activeSection) {
        const keys = keysPressed.current;
        const isFwd = keys["w"] || keys["arrowup"] || keys["keyw"];
        const isBack = keys["s"] || keys["arrowdown"] || keys["keys"];
        const isLeft = keys["a"] || keys["arrowleft"] || keys["keya"];
        const isRight = keys["d"] || keys["arrowright"] || keys["keyd"];

        if (isFwd || isBack || isLeft || isRight) {
          // Direction vectors on horizontal floor plane
          const fwdX = Math.sin(totalYaw);
          const fwdZ = -Math.cos(totalYaw);
          const rightX = Math.cos(totalYaw);
          const rightZ = Math.sin(totalYaw);

          const isSprint = keys["shift"] || keys["shiftleft"] || keys["shiftright"];
          const moveSpeed = isSprint ? 0.085 : 0.05;

          let dirX = 0;
          let dirZ = 0;

          if (isFwd) {
            dirX += fwdX;
            dirZ += fwdZ;
          }
          if (isBack) {
            dirX -= fwdX;
            dirZ -= fwdZ;
          }
          if (isRight) {
            dirX += rightX;
            dirZ += rightZ;
          }
          if (isLeft) {
            dirX -= rightX;
            dirZ -= rightZ;
          }

          const len = Math.hypot(dirX, dirZ);
          if (len > 0.001) {
            dirX = (dirX / len) * moveSpeed;
            dirZ = (dirZ / len) * moveSpeed;

            targetCameraPos.current.x += dirX;
            targetCameraPos.current.z += dirZ;

            // Room collision boundary clamp (keep inside the room)
            targetCameraPos.current.x = Math.max(-4.2, Math.min(4.2, targetCameraPos.current.x));
            targetCameraPos.current.z = Math.max(-4.2, Math.min(4.2, targetCameraPos.current.z));

            // Subtle walking step head-bob
            headBobTimer.current += 0.16;
            targetCameraPos.current.y = STANDING_EYE_HEIGHT + Math.sin(headBobTimer.current) * 0.04;
          }
        } else {
          // Smoothly return to standing eye-level height
          targetCameraPos.current.y = STANDING_EYE_HEIGHT;
        }
      }

      // 4. Smoothly interpolate camera position
      camera.position.lerp(targetCameraPos.current, 0.08);

      // 5. Look Target (Non-inverted: cursor right -> right (+X), up -> up (+Y))
      if (activeSection && activeSection !== "light") {
        const lookX = targetLookAt.current.x + currentPovOffset.current.x * 0.35;
        const lookY = targetLookAt.current.y + currentPovOffset.current.y * 0.25;
        const lookZ = targetLookAt.current.z;
        camera.lookAt(lookX, lookY, lookZ);
      } else {
        const forwardDistance = 6.0;
        const forwardX = Math.sin(totalYaw) * forwardDistance;
        const forwardZ = -Math.cos(totalYaw) * forwardDistance;
        const forwardY = totalPitch * 3.5;

        const lookTarget = new THREE.Vector3(
          camera.position.x + forwardX,
          camera.position.y + forwardY - 0.25,
          camera.position.z + forwardZ
        );

        camera.lookAt(lookTarget);
      }

      // Subtle ambient animations
      if (starsMat) {
        starsMat.opacity = 0.65 + Math.sin(time * 2.5) * 0.25;
      }
      if (monitorGlow) {
        monitorGlow.intensity = 2.8 + Math.sin(time * 4) * 0.4;
      }

      if (cloudsRef.current) {
        cloudsRef.current.position.z = Math.sin(time * 0.2) * 1.5;
      }

      // Update digital bedside clock every 10 seconds
      if (time - lastClockUpdate > 10 && clockMeshRef.current) {
        lastClockUpdate = time;
        const d = new Date();
        const mat = clockMeshRef.current.material as THREE.MeshBasicMaterial;
        mat.map?.dispose();
        mat.map = createDigitalClockTexture(d.getHours(), d.getMinutes());
        mat.needsUpdate = true;
      }

      const posArray = dustGeo.attributes.position.array as Float32Array;
      for (let i = 1; i < dustCount * 3; i += 3) {
        posArray[i] += Math.sin(time + i) * 0.002;
      }
      dustGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // ==========================================
    // CLEANUP
    // ==========================================
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      domElement.removeEventListener("mousemove", handlePointerMove);
      domElement.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("mouseup", handlePointerUp);

      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden select-none">
      {/* 3D WebGL Canvas Container */}
      <div ref={containerRef} className="w-full h-full" />

      {/* Hover Floating Tooltip (Neo-Brutalist Pop Stamp) */}
      {hoveredSection && !activeSection && (
        <div
          className="fixed pointer-events-none z-40 transition-all duration-150 transform -translate-x-1/2 -translate-y-full mb-3"
          style={{
            left: `${hoveredSection.x}px`,
            top: `${hoveredSection.y - 18}px`,
          }}
        >
          <div className="flex items-center gap-3 px-4 py-2.5 bg-[#171720] border-3 border-black shadow-[5px_5px_0px_#000] text-white animate-fade-in">
            <span className="text-2xl">{hoveredSection.icon}</span>
            <div>
              <p className="text-[10px] font-mono font-black uppercase tracking-wider text-[#00F08B]">
                {"//"} {language === "id" ? "INTERAKSI 3D" : "3D INTERACTION"}
              </p>
              <h4 className="text-xs sm:text-sm font-mono font-black text-white leading-tight uppercase">
                {hoveredSection.title}
              </h4>
              <p className="text-[11px] font-mono text-zinc-300">
                {hoveredSection.subtitle}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* POV & Walking Guidance Banner (Neo-Brutalist Caution Strip) */}
      {!activeSection && isLoaded && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="hidden sm:block absolute top-20 left-1/2 -translate-x-1/2 pointer-events-auto">
            <div className="flex items-center gap-2.5 px-4 py-2 bg-[#FFE600] text-black border-2 border-black shadow-[3px_3px_0px_#000] text-xs font-mono font-black uppercase">
              <span className="inline-block w-2 h-2 bg-black rounded-none animate-pulse" />
              <span>
                {language === "id"
                  ? "🎮 PUTAR 360°: DRAG MOUSE / [Q][E] • JALAN: [W][A][S][D] • KLIK OBJEK UNTUK EKSPLORASI"
                  : "🎮 360° VIEW: DRAG MOUSE / [Q][E] • WALK: [W][A][S][D] • CLICK OBJECTS TO EXPLORE"}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
