"use client";

import { motion } from "framer-motion";
import data from "@/data/portfolio.json";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { LinkPreview } from "./ui/link-preview";

interface Project {
  name: string;
  dates: string;
  associated_with?: string;
  description: string;
  skills: string[] | string;
  link: string | null;
  image?: string;
}

import { Carousel, Card } from "./ui/apple-cards-carousel";
import Image from "next/image";
import { BlurText } from "./ui/blur-text";

export function Projects() {
  const projects = data.projects as Project[];

  const cards = projects.map((project, index) => (
    <Card key={project.name} card={{
      src: project.image || "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Fallback image
      title: project.name,
      category: project.associated_with || project.dates,
      content: (
        <div className="flex flex-col gap-4">
          {/* Description Section */}
          <div className="space-y-3">
            <div className="inline-block px-4 py-2 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/20">
              <span className="text-sm font-medium text-primary">
                {project.associated_with || project.dates}
              </span>
            </div>
            
            <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base leading-relaxed">
              {project.description}
            </p>
          </div>
          
          {/* Skills Section */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
              Technologies Used
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(Array.isArray(project.skills) ? project.skills : (project.skills as string).split(',')).map((skill, i) => (
                <span 
                  key={i} 
                  className="px-2 py-1 rounded-lg bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-800 dark:to-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 text-xs font-medium shadow-sm hover:shadow-md transition-shadow"
                >
                  {skill.trim()}
                </span>
              ))}
            </div>
          </div>


          {/* Project Link Button */}
          {project.link && (
            <LinkPreview url={project.link.startsWith('http') ? project.link : `https://${project.link}`}>
              <Link 
                href={project.link.startsWith('http') ? project.link : `https://${project.link}`} 
                target="_blank" 
                className="inline-flex items-center justify-center gap-2 px-6 py-2 rounded-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-300 w-fit group"
              >
                <span className="text-sm">View Project</span> 
                <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </LinkPreview>
          )}
          
          {/* Project Image */}
          <div className="relative w-full h-48 md:h-64 mt-3 rounded-xl overflow-hidden shadow-xl border border-neutral-200 dark:border-neutral-800">
            <Image
              src={project.image || "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
              alt={project.name}
              fill
              className="object-cover"
            />
          </div>
        </div>
      )
    }} index={index} />
  ));

  return (
    <section id="projects" className="py-24 px-4 bg-background relative overflow-hidden">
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
              Cool Stuff I&apos;ve Built
            </h2>
          </BlurText>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A selection of my recent work and experiments.
          </p>
        </motion.div>

        <Carousel items={cards} />
      </div>
    </section>
  );
}
