"use client";

import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { socialLinks } from "@/data";
import AnimatedAvatar from "@/components/common/AnimatedAvatar";

const CORE_STACK = ["TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js"];

export default function Introduce() {
  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative border-b border-border/70 overflow-hidden"
    >
      {/* Subtle static architectural dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.45] dark:opacity-[0.22]"
        style={{
          backgroundImage:
            "radial-gradient(var(--border) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Editorial Engineer Copy */}
          <div className="lg:col-span-7 order-2 lg:order-1 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-mono text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>Open to Frontend &amp; Full-Stack roles · Hanoi, VN</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-foreground">
                Hi, I&apos;m Harley.
                <span className="block text-muted-foreground font-semibold mt-1">
                  Frontend-focused Full-Stack Engineer.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
                I design and build fast, accessible, and detail-driven web
                interfaces with React, Next.js, and TypeScript — turning complex
                product workflows into clean user experiences.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
              <Button
                size="lg"
                onClick={scrollToProjects}
                className="w-full sm:w-auto h-11 px-6 rounded-lg font-medium cursor-pointer"
              >
                View Selected Work
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                asChild
                className="w-full sm:w-auto h-11 px-5 rounded-lg font-medium bg-card hover:bg-muted"
              >
                <a
                  href="/cv/Fullstack Developer.pdf"
                  download="Fullstack Developer.pdf"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download CV
                </a>
              </Button>

              <div className="flex items-center gap-1.5 sm:ml-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Core Stack Strip */}
            <div className="pt-4 border-t border-border/70 flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground mr-1">
                Core stack:
              </span>
              {CORE_STACK.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded-md border border-border/80 bg-card text-xs font-mono text-foreground/85"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Framed Interactive Avatar Card */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <div className="w-full max-w-[310px] sm:max-w-[360px] rounded-2xl border border-border bg-card p-4 shadow-soft">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-border/70">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                </div>
                <span className="text-[11px] font-mono text-muted-foreground">
                  avatar.tsx
                </span>
              </div>

              <div className="rounded-xl overflow-hidden bg-gradient-to-b from-muted/60 via-muted/40 to-muted/80 dark:from-muted/30 dark:to-muted/60 border border-border/60">
                <AnimatedAvatar />
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                <span>Interactive 2.5D rig</span>
                <span>Hover / click to wave</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
