"use client";

import { useState, useMemo } from "react";
import { ArrowUpRight, GitBranch, Users, Briefcase } from "lucide-react";
import Image from "next/image";
import { projects, projectCategories } from "@/data";
import type { Project as ProjectType } from "@/types";

const categories = projectCategories.map((cat) => cat.value);

export default function ProjectSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects: ProjectType[] = useMemo(
    () =>
      selectedCategory === "All"
        ? projects
        : projects.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  );

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 border-b border-border/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-widest text-primary">
              01 / Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Featured Projects
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl">
              Production-style web applications built with modern React,
              TypeScript, real-time messaging, and clean component architecture.
            </p>
          </div>

          {/* Crisp Segmented Filter */}
          <div
            role="tablist"
            aria-label="Project categories"
            className="inline-flex self-start md:self-auto items-center rounded-lg border border-border bg-muted/50 p-1"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-mono rounded-md transition-colors cursor-pointer ${
                    active
                      ? "bg-card text-foreground shadow-soft border border-border/70"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center text-sm font-mono text-muted-foreground">
            No projects in this category yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                className="group flex flex-col rounded-xl border border-border bg-card overflow-hidden hover:border-foreground/25 transition-colors"
              >
                {/* Browser Frame Header */}
                <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-border/70 bg-muted/40">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-border" />
                    <span className="h-2 w-2 rounded-full bg-border" />
                    <span className="h-2 w-2 rounded-full bg-border" />
                  </div>
                  <span className="text-[11px] font-mono text-muted-foreground truncate max-w-[170px]">
                    0{idx + 1} · {project.category.toLowerCase()}
                  </span>
                </div>

                {/* Preview Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border/70 bg-muted/30">
                  <Image
                    src={project.image || "/projects/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover object-top"
                  />
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold tracking-tight text-foreground mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>

                  {/* Clean Metadata Row */}
                  <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground mb-4 pb-4 border-b border-border/70">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5" />
                      {project.members}{" "}
                      {project.members === 1 ? "member" : "members"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5" />
                      {project.position}
                    </span>
                  </div>

                  {/* Tech Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[11px] font-mono rounded-md bg-muted text-foreground/80 border border-border/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Always-visible Action Footer */}
                  <div className="flex items-center gap-2 pt-1">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-foreground hover:bg-muted transition-colors"
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                      Source Code
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground hover:opacity-90 transition-opacity"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
