"use client";

import { motion } from "framer-motion";
import data from "@/data/portfolio.json";

import { HoverEffect } from "./ui/card-hover-effect";
import { StickyScroll as StickyScrollReveal } from "./ui/sticky-scroll-reveal";
import Image from "next/image";
import { BlurText } from "./ui/blur-text";

export function Certifications() {
  const { certifications, awards } = data;

  const certificationItems = certifications.map((cert) => ({
    title: cert.name,
    description: `${cert.issuer} - ${cert.date}`,
    icon: cert.logo ? (
      <Image src={cert.logo} alt={cert.issuer} width={40} height={40} className="w-10 h-10 object-cover rounded-full" />
    ) : (
      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold">
        {cert.issuer[0]}
      </div>
    )
  }));

  // Available splash images for fallback
  const splashImages = [
    "/splash_code_1_1763742059810.png",
    "/splash_design_1_1763742080219.png",
    "/splash_tech_1_1763741955123.png",
    "/splash_tech_2_1763741974914.png",
    "/splash_tech_3_1763741996366.png",
    "/splash_tech_4_1763742019632.png",
    "/splash_tech_5_1763742040696.png"
  ];

  // Awards content for StickyScrollReveal
  const awardScrollContent = awards.map((award, index) => ({
    title: award.name,
    description: `${award.issuer} - ${award.date}\n\n${award.description}`,
    content: (
      <Image
        src={award.logo || splashImages[index % splashImages.length]}
        alt={award.name}
        width={400}
        height={300}
        className="w-full h-full object-cover rounded-lg"
      />
    )
  }));

  return (
    <section id="certifications" className="py-32 px-4 relative">
      <div className="container max-w-6xl mx-auto">
        
        {/* Certifications Grid */}
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <BlurText>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 font-heading tracking-tight">
                Level Ups & Badges
              </h2>
            </BlurText>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Professional credentials and technical qualifications.
            </p>
          </motion.div>

          <HoverEffect items={certificationItems} className="grid-cols-1 md:grid-cols-2 lg:grid-cols-4" />
        </div>

        {/* Awards List (Creative) */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <BlurText>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 font-heading tracking-tight">
                Hall of Fame
              </h2>
            </BlurText>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Honors and achievements in the field.
            </p>
          </motion.div>

          <StickyScrollReveal content={awardScrollContent} contentClassName="h-96 w-80" />
        </div>

      </div>
    </section>
  );
}
