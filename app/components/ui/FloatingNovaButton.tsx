"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { NovaRobot } from "./NovaRobot";

interface FloatingNovaButtonProps {
  onOpen: () => void;
  unreadCount?: number;
  isOpen?: boolean;
}

// ── Design tokens ─────────────────────────────────────────────────────────────
const C = "#00F5FF"; // cyan
const P = "#8B5CF6"; // purple

// ── Orbiting sparkle particle ─────────────────────────────────────────────────

interface SparkleProps {
  left: string;
  top: string;
  delay: number;
  color: string;
  size?: number;
}

function Sparkle({ left, top, delay, color, size = 6 }: SparkleProps) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ left, top, width: size, height: size, background: color }}
      animate={{ opacity: [0, 0.9, 0], scale: [0, 1.4, 0], y: [0, -12, -26] }}
      transition={{ duration: 2.6, repeat: Infinity, delay, ease: "easeOut" }}
    />
  );
}

// ── Main floating button ───────────────────────────────────────────────────────

export function FloatingNovaButton({
  onOpen,
  unreadCount = 0,
  isOpen = false,
}: FloatingNovaButtonProps) {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Smooth 3-D mouse-follow tilt
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const rotateY   = useSpring(rawMouseX, { stiffness: 120, damping: 16 });
  const rotateX   = useSpring(rawMouseY, { stiffness: 120, damping: 16 });

  // Delay render until paint is stable
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(t);
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    rawMouseX.set((e.clientX - (rect.left + rect.width  / 2)) /  13);
    rawMouseY.set((e.clientY - (rect.top  + rect.height / 2)) / -13);
  }, [rawMouseX, rawMouseY]);

  useEffect(() => {
    if (!hovered) { rawMouseX.set(0); rawMouseY.set(0); return; }
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [hovered, handleMouseMove, rawMouseX, rawMouseY]);

  return (
    <AnimatePresence>
      {visible && !isOpen && (
        <motion.div
          ref={containerRef}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[100]
                     flex flex-col items-center cursor-pointer select-none"
          initial={{ opacity: 0, scale: 0.4, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.4, y: 40 }}
          transition={{ type: "spring", stiffness: 240, damping: 20 }}
          onClick={onOpen}
          onHoverStart={() => setHovered(true)}
          onHoverEnd={() => setHovered(false)}
          role="button"
          tabIndex={0}
          aria-label="Talk to Nova, the SupraCloud assistant"
          onKeyDown={(e: React.KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") onOpen();
          }}
        >
          {/* Tooltip — desktop only */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                className="absolute right-[calc(100%+10px)] top-[35%] -translate-y-1/2
                           hidden sm:flex items-center px-3 py-1.5 rounded-xl
                           text-xs font-semibold text-black bg-[#00F5FF]
                           whitespace-nowrap pointer-events-none z-10"
                style={{ boxShadow: "0 0 18px rgba(0,245,255,0.55)" }}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.14 }}
              >
                Talk to Nova
                <span
                  className="absolute right-[-6px] top-1/2 -translate-y-1/2
                             border-[6px] border-transparent border-l-[#00F5FF]"
                  aria-hidden
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Ambient sparkles — 6 at organic positions */}
          <Sparkle left="110%"  top="16%"  delay={0}    color={C} size={6} />
          <Sparkle left="-22%"  top="36%"  delay={1.05} color={P} size={5} />
          <Sparkle left="114%"  top="60%"  delay={1.85} color={C} size={4} />
          <Sparkle left="-16%"  top="78%"  delay={0.50} color={P} size={5} />
          <Sparkle left="54%"   top="-8%"  delay={2.30} color={C} size={4} />
          <Sparkle left="-10%"  top="55%"  delay={3.10} color={C} size={3} />

          {/* ── Robot ──
              Dual-axis Lissajous float:
              y (3.4 s) + x (5.7 s) at coprime periods = organic non-repeating path.
              rotateX / rotateY add 3-D mouse-follow tilt on top. */}
          <motion.div
            className="relative w-[64px] h-[64px] sm:w-[84px] sm:h-[84px]"
            animate={{
              y: [0, -10, 0, -7, 0],
              x: [0,   3, 0, -3, 0],
            }}
            transition={{
              y: { duration: 3.4, repeat: Infinity, ease: "easeInOut" },
              x: { duration: 5.7, repeat: Infinity, ease: "easeInOut" },
            }}
            style={{ rotateX, rotateY, transformPerspective: 550 }}
          >
            <span className="block sm:hidden"><NovaRobot size={64} state={hovered ? "listening" : "idle"} level={hovered ? 0.5 : 0} decorative /></span>
            <span className="hidden sm:block"><NovaRobot size={84} state={hovered ? "listening" : "idle"} level={hovered ? 0.5 : 0} decorative /></span>

            {/* Unread badge */}
            <AnimatePresence>
              {unreadCount > 0 && (
                <motion.span
                  className="absolute -top-1 -right-1 min-w-[18px] h-[18px]
                             rounded-full bg-red-500 text-white text-[10px]
                             font-bold flex items-center justify-center px-1
                             pointer-events-none"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 18 }}
                  aria-label={`${unreadCount} unread`}
                >
                  {unreadCount > 9 ? "9+" : unreadCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default FloatingNovaButton;
