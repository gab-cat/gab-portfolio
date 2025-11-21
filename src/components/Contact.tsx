"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { LinkPreview } from "./ui/link-preview";

export function Contact() {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Let&apos;s Connect
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Have a project in mind or just want to chat? I&apos;d love to hear from you.
          </p>
        </div>

        {/* Contact Links */}
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          {/* Email */}
          <a
            href="mailto:catimbanggabriel@gmail.com"
            className="group flex items-center gap-3 px-6 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all duration-300 hover:scale-105 hover:border-white/20"
          >
            <Mail className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
            <div className="text-left">
              <div className="text-xs text-muted-foreground">Email</div>
              <div className="text-sm font-medium text-foreground">catimbanggabriel@gmail.com</div>
            </div>
          </a>

          {/* GitHub */}
          <LinkPreview url="https://github.com/gab-cat" className="w-full">
            <div
              className="group flex items-center gap-3 px-6 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all duration-300 hover:scale-105 hover:border-white/20"
            >
              <Github className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              <div className="text-left">
                <div className="text-xs text-muted-foreground">GitHub</div>
                <div className="text-sm font-medium text-foreground">@gab-cat</div>
              </div>
            </div>
          </LinkPreview>

          {/* LinkedIn */}
          <LinkPreview url="https://linkedin.com/in/gabrielcatimbang" className="w-full">
            <div
              className="group flex items-center gap-3 px-6 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all duration-300 hover:scale-105 hover:border-white/20"
            >
              <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              <div className="text-left">
                <div className="text-xs text-muted-foreground">LinkedIn</div>
                <div className="text-sm font-medium text-foreground">Gabriel Catimbang</div>
              </div>
            </div>
          </LinkPreview>
        </div>
      </div>
    </section>
  );
}
