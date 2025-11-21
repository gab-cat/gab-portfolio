"use client";

import { BlurText } from "./ui/blur-text";
import { LinkPreview } from "./ui/link-preview";

export function Footer() {
  return (
    <footer className="bg-background border-t border-white/5">
      <div className="container mx-auto px-6 py-16">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-20">
          {/* Tagline */}
          <div className="mb-8 md:mb-0">
            <h3 className="text-xl md:text-2xl font-light text-foreground">
              Experience liftoff
            </h3>
          </div>

          {/* Navigation Columns */}
          <div className="flex flex-col md:flex-row gap-12 md:gap-24">
            {/* Product Column */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#projects" className="text-muted-foreground hover:text-foreground transition-colors">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#experience" className="text-muted-foreground hover:text-foreground transition-colors">
                    Experience
                  </a>
                </li>
                <li>
                  <a href="#certifications" className="text-muted-foreground hover:text-foreground transition-colors">
                    Certifications
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">
                    Testimonials
                  </a>
                </li>
              </ul>
            </div>

            {/* Resources Column */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Resources</h4>
              <ul className="space-y-3">
                <li>
                  <LinkPreview url="https://github.com/gab-cat">
                    <a href="https://github.com/gab-cat" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors inline-block">
                      GitHub
                    </a>
                  </LinkPreview>
                </li>
                <li>
                  <LinkPreview url="https://linkedin.com/in/gabrielcatimbang">
                    <a href="https://linkedin.com/in/gabrielcatimbang" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors inline-block">
                      LinkedIn
                    </a>
                  </LinkPreview>
                </li>
                <li>
                  <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Large Brand Text */}
        <div className="mb-20 py-0">
          <BlurText delay={0.2} duration={0.5}>
            <h2 className="text-[clamp(3rem,15vw,12rem)] font-bold leading-[0.9] tracking-tight text-foreground select-none">
              Gabriel Angelo
            </h2>
          </BlurText>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5">
          {/* Logo/Name */}
          <div className="mb-4 md:mb-0">
            <span className="text-lg font-semibold text-foreground">catimbanggabriel@gmail.com</span>
          </div>

          {/* Bottom Links */}
          <div className="flex flex-wrap gap-6 text-sm">
            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
            <a href="#projects" className="text-muted-foreground hover:text-foreground transition-colors">
              Projects
            </a>
            <a href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
