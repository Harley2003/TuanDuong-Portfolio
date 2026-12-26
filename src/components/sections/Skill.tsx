import { skillCategories } from "@/data/skill";

const DARK_ICON_HEX = new Set(["#000000", "#181717", "#17202C"]);

export default function Skill() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-24 border-b border-border/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-primary">
            03 / Tech Stack
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Skills &amp; Tools
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
            Core technologies I use day-to-day to build responsive frontends,
            scalable APIs, and maintainable full-stack products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, idx) => {
            const isFrontend = idx === 0;
            return (
              <div
                key={category.title}
                className={`rounded-xl border border-border bg-card p-5 sm:p-6 ${
                  isFrontend ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/70">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-semibold tracking-tight text-foreground">
                      {category.title}
                    </h3>
                    {isFrontend && (
                      <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-mono text-primary">
                        Primary Focus
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">
                    {category.skills.length}
                  </span>
                </div>

                <div
                  className={`grid gap-2.5 ${
                    isFrontend
                      ? "grid-cols-2 sm:grid-cols-4"
                      : "grid-cols-2"
                  }`}
                >
                  {category.skills.map((skill) => {
                    const IconComponent = skill.icon;
                    const useForeground = DARK_ICON_HEX.has(skill.color);
                    return (
                      <div
                        key={skill.name}
                        className="flex items-center gap-2.5 rounded-lg border border-border/70 bg-muted/35 px-3 py-2.5 hover:border-foreground/25 hover:bg-muted/70 transition-colors"
                      >
                        <IconComponent
                          className={`h-4 w-4 flex-shrink-0 ${
                            useForeground ? "text-foreground" : ""
                          }`}
                          style={useForeground ? undefined : { color: skill.color }}
                        />
                        <span className="text-xs sm:text-sm font-medium text-foreground/90 truncate">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
