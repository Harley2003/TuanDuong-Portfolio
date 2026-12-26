import { MapPin, GraduationCap, Layers, Sparkles } from "lucide-react";
import { experiences, personalInfo } from "@/data";

const FOCUS_PILLARS = [
  {
    icon: Layers,
    label: "UI Architecture",
    detail: "Component systems, responsive layout & clean TypeScript.",
  },
  {
    icon: Sparkles,
    label: "UX Craft",
    detail: "Accessibility, crisp typography & fast, smooth interactions.",
  },
];

export default function About() {
  const orderedExperiences = [...experiences].reverse();

  return (
    <section
      id="about"
      className="py-16 sm:py-24 border-b border-border/70 bg-muted/20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-primary">
            02 / Background
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            About &amp; Experience
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left Bento Summary */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-border bg-card p-6 space-y-5">
              <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                {personalInfo.careerObjectives[0]}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {personalInfo.careerObjectives[1]}
              </p>

              <div className="pt-4 border-t border-border/70 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-border/70 bg-muted/40 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground mb-1">
                    <MapPin className="h-3.5 w-3.5" />
                    Location
                  </div>
                  <p className="text-sm font-medium text-foreground">
                    Hanoi, Vietnam
                  </p>
                </div>
                <div className="rounded-lg border border-border/70 bg-muted/40 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground mb-1">
                    <GraduationCap className="h-3.5 w-3.5" />
                    Education
                  </div>
                  <p className="text-sm font-medium text-foreground">
                    FPT University
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FOCUS_PILLARS.map((pillar) => (
                <div
                  key={pillar.label}
                  className="rounded-xl border border-border bg-card p-4 space-y-1.5"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <pillar.icon className="h-4 w-4 text-primary" />
                    {pillar.label}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Experience Timeline Cards */}
          <div className="lg:col-span-7 space-y-4">
            {orderedExperiences.map((exp) => (
              <div
                key={exp.id}
                className="rounded-xl border border-border bg-card p-6 hover:border-foreground/25 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-border bg-muted/50 text-primary">
                      <exp.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold tracking-tight text-foreground">
                        {exp.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {exp.company}
                      </p>
                    </div>
                  </div>
                  <span className="self-start sm:self-center rounded-md border border-border bg-muted/50 px-2.5 py-1 text-[11px] font-mono text-muted-foreground whitespace-nowrap">
                    {exp.year}
                  </span>
                </div>

                <ul className="space-y-1.5 text-sm text-muted-foreground list-disc pl-5 leading-relaxed">
                  {exp.description.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
