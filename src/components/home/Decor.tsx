"use client";

import { motion } from "motion/react";
import type { CSSProperties } from "react";

/** A soft organic blob that slowly morphs. Purely decorative. */
export function Blob({
  color,
  className = "",
  pattern,
  style,
}: {
  color: string;
  className?: string;
  /** Optional texture inside the blob. */
  pattern?: "stripes" | "dots" | "sparkles" | "speckle";
  style?: CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      className={`anim-blob pointer-events-none absolute overflow-hidden ${className}`}
      style={{ background: color, ...style }}
    >
      {pattern === "stripes" && (
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background:
              "repeating-linear-gradient(-55deg, transparent 0 9px, rgb(255 255 255 / .55) 9px 11px)",
          }}
        />
      )}
      {pattern === "dots" && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, #14161F 3.5px, transparent 4px)",
            backgroundSize: "22px 22px",
            backgroundPosition: "6px 60%",
            maskImage: "linear-gradient(200deg, transparent 55%, #000 56%)",
          }}
        />
      )}
      {pattern === "speckle" && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, #FFC62E 1.6px, transparent 2px)",
            backgroundSize: "9px 9px",
            maskImage:
              "radial-gradient(circle at 20% 25%, #000 30%, transparent 55%)",
          }}
        />
      )}
      {pattern === "sparkles" && (
        <svg
          viewBox="0 0 60 40"
          className="absolute top-[30%] left-[30%] w-1/3"
          fill="#fff"
        >
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <path
                key={`${row}-${col}`}
                d="M0-3.5L1 0l-1 3.5L-1 0z M-3.5 0L0 1l3.5-1L0-1z"
                transform={`translate(${8 + col * 14 + (row % 2) * 6} ${8 + row * 12})`}
              />
            )),
          )}
        </svg>
      )}
    </div>
  );
}

/** Four-point sparkle that twinkles. */
export function Sparkle({
  className = "",
  size = 28,
  color = "#14161F",
  delay = 0,
}: {
  className?: string;
  size?: number;
  color?: string;
  delay?: number;
}) {
  return (
    <svg
      viewBox="-12 -12 24 24"
      width={size}
      height={size}
      className={`pointer-events-none absolute ${className}`}
      aria-hidden="true"
    >
      <path
        className="anim-twinkle"
        style={{ animationDelay: `${delay}s` }}
        d="M0-12C1-3 3-1 12 0 3 1 1 3 0 12-1 3-3 1-12 0-3-1-1-3 0-12z"
        fill={color}
      />
    </svg>
  );
}

const ARROWS = {
  /** Loop then arrowhead pointing down-left. */
  curl: {
    viewBox: "0 0 60 90",
    line: "M40 4c18 10 20 30 6 42-8 7-18 8-26 14",
    head: "M26 52l-8 9 11 3",
  },
  /** Zig-zag drop pointing down. */
  zig: {
    viewBox: "0 0 40 110",
    line: "M22 4c-6 20 4 26-2 44-4 14 0 24-4 50",
    head: "M8 88l8 14 8-13",
  },
  /** S-shaped spring pointing down-left. */
  spring: {
    viewBox: "0 0 80 100",
    line: "M60 6c10 14-22 14-12 28 8 10 26-2 18 14-6 12-30 6-34 34",
    head: "M24 72l8 12 9-11",
  },
} as const;

/** A hand-drawn arrow that draws itself when scrolled into view. */
export function SquiggleArrow({
  kind = "curl",
  className = "",
}: {
  kind?: keyof typeof ARROWS;
  className?: string;
}) {
  const a = ARROWS[kind];
  return (
    <svg
      viewBox={a.viewBox}
      className={`pointer-events-none absolute ${className}`}
      fill="none"
      stroke="#14161F"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <motion.path
        d={a.line}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
      />
      <motion.path
        d={a.head}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.35, delay: 1.05 }}
      />
    </svg>
  );
}

/** A long loose doodle line, like a dropped string. */
export function Doodle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 260"
      className={`pointer-events-none absolute ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <motion.path
        d="M-10 6c40 10 70 60 40 110-14 24-40 20-34 2 6-20 40-8 52 30 10 32 30 50 60 60"
        stroke="#14161F"
        strokeWidth="2.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.8, ease: "easeInOut" }}
      />
      <path
        className="anim-float"
        d="M-6 236c14-28 22-30 26-6 4 22 14 18 22-6s18-22 22 4c4 20 14 16 20 2"
        stroke="#F05BB5"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Thin wavy lines used as a corner flourish. */
export function Waves({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 70 26"
      className={`pointer-events-none absolute ${className}`}
      fill="none"
      stroke="#14161F"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M2 8c6-6 10 6 16 0s10 6 16 0 10 6 16 0 10 6 16 0" />
      <path d="M2 18c6-6 10 6 16 0s10 6 16 0 10 6 16 0 10 6 16 0" />
    </svg>
  );
}

/** Fade-and-rise for cards entering the view. */
export function Rise({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      data-reveal
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
