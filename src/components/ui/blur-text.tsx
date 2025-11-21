"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface BlurTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  blurIntensity?: number;
}

export function BlurText({
  children,
  className,
  delay = 0,
  duration = 0.8,
  blurIntensity = 10,
}: BlurTextProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <motion.div
      ref={ref}
      className={cn("inline-block", className)}
      initial={{ filter: `blur(${blurIntensity}px)`, opacity: 0 }}
      animate={
        isVisible
          ? { filter: "blur(0px)", opacity: 1 }
          : { filter: `blur(${blurIntensity}px)`, opacity: 0 }
      }
      transition={{
        duration,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      {children}
    </motion.div>
  );
}

