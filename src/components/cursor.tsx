"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function Cursor() {
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Position values for dual cursor system
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Spring physics for smooth ring delay
  const ringX = useSpring(mouseX, { stiffness: 180, damping: 20 });
  const ringY = useSpring(mouseY, { stiffness: 180, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Look for button, link, or elements containing data-cursor-hover
      const interactiveEl = target.closest("a, button, [data-cursor-hover]");
      
      if (interactiveEl) {
        setIsHovered(true);
        const label = (interactiveEl as HTMLElement).getAttribute("data-cursor-label");
        setCursorLabel(label);
      } else {
        setIsHovered(false);
        setCursorLabel(null);
      }
    };

    const handleMouseOut = () => {
      setIsHovered(false);
      setCursorLabel(null);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mouseout", handleMouseOut);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isVisible, mouseX, mouseY]);

  if (typeof window === "undefined" || !isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block">
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-accent rounded-full -translate-x-1/2 -translate-y-1/2"
        style={{
          x: mouseX,
          y: mouseY,
        }}
      />

      {/* Outer Spring Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-accent -translate-x-1/2 -translate-y-1/2 flex items-center justify-center overflow-hidden"
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          width: isHovered ? (cursorLabel ? 80 : 40) : 24,
          height: isHovered ? (cursorLabel ? 80 : 40) : 24,
          backgroundColor: isHovered && cursorLabel ? "var(--accent)" : "rgba(0, 0, 0, 0)",
          borderColor: isHovered ? "var(--accent)" : "var(--foreground)",
          opacity: 0.8,
        }}
        transition={{
          type: "spring",
          stiffness: 220,
          damping: 24,
        }}
      >
        {cursorLabel && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[9px] font-mono font-bold tracking-widest text-background uppercase"
          >
            {cursorLabel}
          </motion.span>
        )}
      </motion.div>
    </div>
  );
}
