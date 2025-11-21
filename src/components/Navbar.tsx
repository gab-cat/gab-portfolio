"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 left-0 right-0 z-50 mx-auto max-w-7xl px-6 py-3 rounded-full bg-background/70 backdrop-blur-sm border border-white/10 shadow-sm flex items-center justify-between"
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
           <span className="text-white font-bold text-lg">G</span>
        </div>
        <span className="text-lg font-bold tracking-tight text-foreground font-heading">
          Gabriel Catimbang
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        <Link href="#experience" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          Experience
        </Link>
        <Link href="#projects" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          Projects
        </Link>
        <Link href="#certifications" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          Certifications
        </Link>
      </div>

      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Button variant="antigravity" size="sm" asChild className="rounded-full">
          <Link href="mailto:contact@gabrielcatimbang.com">
            Contact Me
          </Link>
        </Button>
      </div>
    </motion.nav>
  );
}
