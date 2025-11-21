"use client";

import { motion } from "framer-motion";
import FlowingMenu from "./ui/flowing-menu";

const menuItems = [
  {
    link: "#projects",
    text: "Projects",
    image: "/splash_code_1_1763742059810.png",
  },
  {
    link: "#experience",
    text: "Experience",
    image: "/splash_tech_1_1763741955123.png",
  },
  {
    link: "#certifications",
    text: "Certifications",
    image: "/splash_tech_2_1763741974914.png",
  },
  {
    link: "#testimonials",
    text: "Testimonials",
    image: "/splash_design_1_1763742080219.png",
  },
  {
    link: "#contact",
    text: "Contact",
    image: "/splash_tech_3_1763741996366.png",
  },
];

export function NavigationMenu() {
  return (
    <section className="py-12 px-0 bg-background relative overflow-hidden">
      <div className="w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full"
        >
          <div className="h-[400px] md:h-[450px] overflow-hidden border-y border-border bg-background">
            <FlowingMenu items={menuItems} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

