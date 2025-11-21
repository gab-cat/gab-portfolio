"use client";

import React from "react";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import data from "@/data/portfolio.json";
import { motion } from "framer-motion";
import { BlurText } from "./ui/blur-text";

export function Testimonials() {
  const testimonials = data.testimonials || [];

  return (
    <section id="testimonials" className="py-24 px-4 relative overflow-hidden bg-grid-white/[0.02]">
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <BlurText>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 font-heading tracking-tight">
              Kind Words
            </h2>
          </BlurText>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            What others have to say about working with me.
          </p>
        </motion.div>

        <div className="h-[20rem] rounded-md flex flex-col antialiased items-center justify-center relative overflow-hidden">
          {/* Left gradient overlay */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background via-background/80 to-transparent z-30 pointer-events-none" />
          {/* Right gradient overlay */}
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background via-background/80 to-transparent z-30 pointer-events-none" />
          <InfiniteMovingCards
            items={testimonials}
            direction="right"
            speed="slow"
          />
        </div>
      </div>
    </section>
  );
}
