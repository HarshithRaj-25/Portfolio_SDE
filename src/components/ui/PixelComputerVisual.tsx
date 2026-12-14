import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Database,
  Laptop,
  Server,
  Terminal,
} from 'lucide-react';
import { HERO_CONSOLE_TABS } from '../../data/portfolio';

const PIPELINE_STEPS = [
  { label: 'Client / UI', sub: 'HTML • CSS • JS', icon: Laptop },
  { label: 'ASP.NET API', sub: 'ADO.NET + SP', icon: Server },
  { label: 'SQL Server', sub: 'T-SQL + JSON', icon: Database },
  { label: 'Validated', sub: 'RBAC & Tuned', icon: CheckCircle2 },
] as const;

const KEYCAPS = [
  'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P',
  'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L',
  'C#', 'SQL', 'API', 'NET',
];

function PixelCoffeeSprite() {
  return (
    <svg viewBox="0 0 16 16" className="h-6 w-6" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="5" y="1" width="1" height="2" fill="#C67D3B" />
      <rect x="8" y="0" width="1" height="2" fill="#C67D3B" />
      <rect x="10" y="1" width="1" height="2" fill="#C67D3B" />
      <rect x="3" y="5" width="9" height="8" fill="#5C3A21" />
      <rect x="4" y="6" width="7" height="1" fill="#D99B52" />
      <rect x="4" y="7" width="7" height="5" fill="#FAF7F2" />
      <rect x="12" y="6" width="2" height="1" fill="#5C3A21" />
      <rect x="13" y="7" width="1" height="3" fill="#5C3A21" />
      <rect x="12" y="10" width="2" height="1" fill="#5C3A21" />
      <rect x="2" y="13" width="11" height="2" fill="#8B5A2B" />
    </svg>
  );
}

function PixelComputerSprite() {
  return (
    <svg viewBox="0 0 16 16" className="h-6 w-6" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="2" y="2" width="12" height="9" fill="#3B271E" />
      <rect x="3" y="3" width="10" height="7" fill="#1C1410" />
      <rect x="4" y="4" width="4" height="1" fill="#D99B52" />
      <rect x="4" y="6" width="6" height="1" fill="#9FD39E" />
      <rect x="4" y="8" width="3" height="1" fill="#F2E4D0" />
      <rect x="6" y="11" width="4" height="2" fill="#8B5A2B" />
      <rect x="4" y="13" width="8" height="2" fill="#5C3A21" />
    </svg>
  );
}

function PixelDatabaseSprite() {
  return (
    <svg viewBox="0 0 16 16" className="h-5 w-5" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="3" y="2" width="10" height="3" fill="#D99B52" />
      <rect x="3" y="6" width="10" height="3" fill="#A06636" />
      <rect x="3" y="10" width="10" height="4" fill="#6B3F1D" />
      <rect x="5" y="7" width="2" height="1" fill="#FAF7F2" />
      <rect x="5" y="11" width="2" height="1" fill="#FAF7F2" />
    </svg>
  );
}

export function PixelComputerVisual() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [activePipelineStep, setActivePipelineStep] = useState(0);
  const [litKeyIndex, setLitKeyIndex] = useState(2);
  const [typedChars, setTypedChars] = useState(0);

  const currentTab = HERO_CONSOLE_TABS[activeTabIndex];

  const { lineOffsets, totalChars } = useMemo(() => {
    let offset = 0;
    const offsets = currentTab.lines.map((line) => {
      const start = offset;
      offset += line.code.length;
      return start;
    });
    return { lineOffsets: offsets, totalChars: offset };
  }, [currentTab]);

  const effectiveChars = prefersReducedMotion ? totalChars : typedChars;
  const isTyping = effectiveChars < totalChars;

  useEffect(() => {
    const pipelineTimer = setInterval(() => {
      setActivePipelineStep((prev) => (prev + 1) % PIPELINE_STEPS.length);
    }, 1750);
    return () => clearInterval(pipelineTimer);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || typedChars >= totalChars) return;
    const typeInterval = setInterval(() => {
      setTypedChars((prev) => {
        if (prev >= totalChars) return prev;
        return Math.min(totalChars, prev + 2);
      });
      setLitKeyIndex((prev) => (prev * 7 + 5) % KEYCAPS.length);
    }, 26);
    return () => clearInterval(typeInterval);
  }, [prefersReducedMotion, typedChars, totalChars]);

  useEffect(() => {
    if (prefersReducedMotion || isTyping) return;
    const idleKeyTimer = setInterval(() => {
      setLitKeyIndex((prev) => (prev * 7 + 5) % KEYCAPS.length);
    }, 520);
    return () => clearInterval(idleKeyTimer);
  }, [prefersReducedMotion, isTyping]);

  const handleSelectTab = (index: number) => {
    setActiveTabIndex(index);
    setTypedChars(0);
  };

  // Find active line index for the typing cursor
  const activeLineIndex = useMemo(() => {
    if (!isTyping) return currentTab.lines.length - 1;
    for (let i = currentTab.lines.length - 1; i >= 0; i--) {
      if (effectiveChars >= lineOffsets[i]) {
        return i;
      }
    }
    return 0;
  }, [currentTab.lines.length, effectiveChars, isTyping, lineOffsets]);

  return (
    <div className="relative">
      {/* Warm Ambient Halo Behind Workstation */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#D99B52]/25 via-[#C67D3B]/15 to-[#8B5A2B]/20 blur-2xl dark:from-[#D99B52]/18 dark:to-[#6B3F1D]/20"
      />

      {/* Floating Pixel Badges */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-5 right-3 z-20 hidden items-center gap-2 rounded-xl border-2 border-[#5C3A21]/25 bg-[#FFFDF9] px-3 py-1.5 shadow-[4px_4px_0px_0px_rgba(92,58,33,0.18)] sm:flex dark:border-[#D99B52]/35 dark:bg-[#241A14]"
      >
        <PixelComputerSprite />
        <div>
          <p className="font-pixel text-[10px] text-[#5C3A21] dark:text-[#F2C58A]">
            .NET WORKSTATION
          </p>
          <p className="font-mono text-[10px] text-[#7B5D4A] dark:text-[#CBB7A3]">
            LIVE BUILD • OK
          </p>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 5.1, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-4 left-3 z-20 hidden items-center gap-2 rounded-xl border-2 border-[#5C3A21]/25 bg-[#FFFDF9] px-3 py-1.5 shadow-[4px_4px_0px_0px_rgba(92,58,33,0.18)] sm:flex dark:border-[#D99B52]/35 dark:bg-[#241A14]"
      >
        <PixelCoffeeSprite />
        <div>
          <p className="font-pixel text-[10px] text-[#5C3A21] dark:text-[#F2C58A]">
            SQL + ESPRESSO
          </p>
          <p className="font-mono text-[10px] text-[#7B5D4A] dark:text-[#CBB7A3]">
            T-SQL • STORED PROCS
          </p>
        </div>
      </motion.div>

      {/* Main Retro-Modern Laptop & Monitor Rig */}
      <div className="relative rounded-2xl border-2 border-[#3B271E]/85 bg-[#241914] p-2.5 shadow-[0_24px_50px_-18px_rgba(45,28,18,0.45)] dark:border-[#D99B52]/30 dark:bg-[#1B130E]">
        {/* Laptop Lid / Monitor Screen */}
        <div className="relative overflow-hidden rounded-xl border border-[#5C3A21] bg-[#16100C] text-[#F5EFE6]">
          {/* Subtle CRT scanlines */}
          <div aria-hidden="true" className="bg-scanlines pointer-events-none absolute inset-0 z-10 opacity-40" />

          {/* Monitor Top Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D99B52]/18 bg-[#211711] px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 bg-[#D99B52]" />
              <span className="h-2.5 w-2.5 bg-[#9FD39E]" />
              <span className="h-2.5 w-2.5 bg-[#E6C79C]/50" />
              <span className="ml-1.5 flex items-center gap-1.5 font-pixel text-[10px] text-[#E8C9A0]">
                <Terminal className="h-3.5 w-3.5 text-[#D99B52]" />
                HARSHITH.DEV
              </span>
            </div>

            {/* Interactive File Tabs */}
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#120C09] p-0.5">
              {HERO_CONSOLE_TABS.map((tab, index) => {
                const active = index === activeTabIndex;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSelectTab(index)}
                    className={`relative rounded-md px-2 py-1 font-mono text-[10.5px] transition-colors ${
                      active
                        ? 'text-[#1E140F]'
                        : 'text-[#CBB7A3] hover:text-[#FAF4EC]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="heroConsoleTab"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-md bg-[#E6C79C]"
                      />
                    )}
                    <span className="relative z-10 font-semibold">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Monitor Telemetry Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D99B52]/12 bg-[#1A120E] px-4 py-2 font-mono text-[10px] text-[#CBB7A3]">
            <span className="inline-flex items-center gap-1.5">
              <PixelDatabaseSprite />
              <span>{currentTab.language}</span>
            </span>
            <div className="flex items-center gap-1.5">
              <span className="font-pixel text-[9px] text-[#9FD39E]">
                {isTyping ? 'TYPING' : 'ONLINE'}
              </span>
              <span className="inline-block h-2 w-2 animate-pixel-blink bg-[#9FD39E]" />
            </div>
          </div>

          {/* Code Viewport with Live Typing */}
          <div className="px-3.5 py-3.5 font-mono text-[11px] leading-relaxed sm:px-4 sm:text-[11.5px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="min-h-[252px] max-h-[268px] overflow-x-auto overflow-y-hidden"
              >
                {currentTab.lines.map((line, idx) => {
                  const startOffset = lineOffsets[idx];
                  const visibleLen = Math.max(
                    0,
                    Math.min(line.code.length, effectiveChars - startOffset)
                  );
                  const hasStartedLine = effectiveChars >= startOffset;
                  const visibleText = line.code.slice(0, visibleLen);
                  const showCursorOnLine = idx === activeLineIndex;

                  const colorClass =
                    line.type === 'keyword'
                      ? 'text-[#F2C58A]'
                      : line.type === 'param'
                        ? 'text-[#9FD39E]'
                        : line.type === 'accent'
                          ? 'text-[#E8A86B]'
                          : line.type === 'success'
                            ? 'text-[#A8DF9E]'
                            : line.type === 'warn'
                              ? 'text-[#F3B07A]'
                              : line.type === 'muted'
                                ? 'text-[#8E7766]'
                                : 'text-[#F5EFE6]';

                  return (
                    <div
                      key={`${currentTab.id}-${line.ln}`}
                      className="flex gap-3 whitespace-pre rounded px-1.5 py-[1px] hover:bg-[#D99B52]/10"
                    >
                      <span
                        className={`w-5 shrink-0 select-none text-right ${
                          hasStartedLine ? 'text-[#6E5646]' : 'text-[#3D2E25]'
                        }`}
                      >
                        {line.ln}
                      </span>
                      <span className={colorClass}>
                        {visibleText}
                        {showCursorOnLine && (
                          <span className="ml-0.5 inline-block h-3 w-1.5 animate-pixel-blink bg-[#D99B52] align-middle" />
                        )}
                      </span>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Animated Execution Pipeline inside Monitor */}
          <div className="border-t border-[#D99B52]/15 bg-[#1D140F] px-3.5 py-3 sm:px-4">
            <div className="mb-2 flex items-center justify-between text-[10px]">
              <span className="inline-flex items-center gap-1.5 font-pixel text-[#E6C79C]">
                <Terminal className="h-3 w-3 text-[#D99B52]" />
                EXECUTION PIPELINE
              </span>
              <span className="font-mono text-[#9FD39E]">HTML5 • ADO.NET • SP</span>
            </div>

            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {PIPELINE_STEPS.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === activePipelineStep;
                return (
                  <div
                    key={step.label}
                    className={`relative overflow-hidden rounded-lg border px-2 py-1.5 transition-all duration-300 ${
                      isActive
                        ? 'border-[#D99B52]/70 bg-[#D99B52]/18 text-[#FAF4EC]'
                        : 'border-[#D99B52]/15 bg-[#150F0B] text-[#A8927E]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="pixelPipelineBar"
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D99B52]"
                      />
                    )}
                    <div className="flex items-center gap-1.5">
                      <Icon
                        className={`h-3 w-3 shrink-0 ${
                          isActive ? 'text-[#F2C58A]' : 'text-[#8B6F5B]'
                        }`}
                      />
                      <span className="truncate text-[10.5px] font-semibold">
                        {step.label}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate font-mono text-[9.5px] opacity-80">
                      {step.sub}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Laptop Hinge */}
        <div className="mx-auto mt-2 h-1.5 w-24 rounded-full bg-[#5C3A21]" />

        {/* Animated Mechanical Laptop Keyboard Deck */}
        <div className="mt-2 rounded-xl border border-[#4E3527] bg-[#2D1F18] p-2.5">
          <div className="flex flex-wrap justify-center gap-1">
            {KEYCAPS.map((keyLabel, idx) => {
              const isLit = idx === litKeyIndex;
              return (
                <motion.span
                  key={keyLabel}
                  animate={isLit ? { y: 1.5, scale: 0.94 } : { y: 0, scale: 1 }}
                  transition={{ duration: 0.14 }}
                  className={`inline-flex h-5 min-w-[22px] items-center justify-center rounded border px-1.5 font-mono text-[9px] font-semibold select-none ${
                    isLit
                      ? 'border-[#F2C58A] bg-[#D99B52] text-[#1D130E] shadow-[0_0_8px_rgba(217,155,82,0.55)]'
                      : 'border-[#5C3A21] bg-[#1D130E] text-[#CBB7A3] shadow-[0_2px_0_#110B08]'
                  }`}
                >
                  {keyLabel}
                </motion.span>
              );
            })}
          </div>
          {/* Trackpad strip */}
          <div className="mx-auto mt-2 h-2.5 w-20 rounded-md border border-[#5C3A21]/70 bg-[#221712]" />
        </div>
      </div>
    </div>
  );
}
