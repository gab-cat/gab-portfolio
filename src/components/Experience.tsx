"use client";

import data from "@/data/portfolio.json";


interface Role {
  role: string;
  type: string;
  dates: string;
  duration: string;
  location: string | null;
  description: string;
  skills: string[] | string;
}

interface ExperienceItem {
  company: string;
  role?: string;
  type?: string;
  dates?: string;
  duration?: string;
  location?: string;
  description?: string;
  skills?: string[] | string;
  roles?: Role[];
  total_duration?: string;
}

import { Timeline } from "./ui/timeline";

export function Experience() {
  const experience = data.experience as ExperienceItem[];

  return (
    <section id="experience" className="py-24 px-4 bg-background relative">
      <div className="container max-w-4xl mx-auto">
        <Timeline data={experience.map((job) => ({
      title: job.dates || job.company,
      content: (
        <div className="text-sm prose prose-sm dark:prose-invert">
          {job.role && (
            <div className="mb-2">
              <h3 className="text-xl font-bold text-foreground">{job.role}</h3>
              <p className="text-muted-foreground text-xs mb-2">{job.dates} | {job.location}</p>
            </div>
          )}
          {job.roles && job.roles.map((role, idx) => (
            <div key={idx} className="mb-4 pl-4 border-l border-neutral-200 dark:border-neutral-800">
              <h3 className="text-lg font-bold text-foreground">{role.role}</h3>
              <p className="text-muted-foreground text-xs mb-2">{role.dates}</p>
              <p className="text-muted-foreground mb-2">{role.description}</p>
            </div>
          ))}
          {job.description && (
            <p className="text-muted-foreground mb-4 whitespace-pre-line">{job.description}</p>
          )}
          <div className="flex flex-wrap gap-2 mt-4">
            {(() => {
              const skills = job.skills || (job.roles && job.roles[0].skills);
              const skillsArray = typeof skills === 'string' ? skills.split(',') : (skills || []);
              return skillsArray.slice(0, 4).map((skill: string, i: number) => (
                <span key={i} className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary-foreground/80">
                  {skill.trim()}
                </span>
              ));
            })()}
          </div>
        </div>
      ),
    }))} />
      </div>
    </section>
  );
}
