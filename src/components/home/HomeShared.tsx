"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type MotionWrapperProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({
  children,
  className = "",
  delay = 0,
}: MotionWrapperProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SlideFromLeft({
  children,
  className = "",
  delay = 0,
}: MotionWrapperProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, x: -45 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SlideFromRight({
  children,
  className = "",
  delay = 0,
}: MotionWrapperProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, x: 45 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className = "",
}: Omit<MotionWrapperProps, "delay">) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: shouldReduceMotion ? 0 : 0.12,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: Omit<MotionWrapperProps, "delay">) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            ease: "easeOut",
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MotionCard({
  children,
  className = "",
}: Omit<MotionWrapperProps, "delay">) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type ScrollRevealProps = MotionWrapperProps & {
  direction?: "up" | "left" | "right";
  duration?: number;
};

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 0.6,
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  const initialPosition = {
    up: { opacity: 0, y: 25 },
    left: { opacity: 0, x: -45 },
    right: { opacity: 0, x: 45 },
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? false : initialPosition[direction]}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = true,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={`mb-11 max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#719E03]">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-extrabold tracking-tight text-[#264C00] sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm leading-7 text-[#68765A] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

export const sectionShell = "py-16 sm:py-20 lg:py-24";

export const pageContainer = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

export const greenButton =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[linear-gradient(110deg,#83B50B_0%,#679704_48%,#426900_100%)] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(79,118,2,0.18)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(79,118,2,0.25)]";

export const outlineButton =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[#719E03]/35 bg-white px-6 py-3.5 text-sm font-bold text-[#4F7602] transition duration-300 hover:-translate-y-0.5 hover:border-[#719E03] hover:bg-[#F7FAF0]";
