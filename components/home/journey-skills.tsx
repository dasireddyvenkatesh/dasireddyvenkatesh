import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Braces,
  Cloud,
  Code2,
  Database,
  Monitor,
  Smartphone,
  Terminal,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const journey = [
  {
    period: "Add dates",
    role: "Your current role",
    description:
      "Add a short description of your current responsibilities and work.",
    current: true,
  },
  {
    period: "Add dates",
    role: "Previous role",
    description:
      "Describe the projects, applications or systems you worked on.",
    current: false,
  },
  {
    period: "Add dates",
    role: "Earlier experience",
    description:
      "Add details about how you started your software development journey.",
    current: false,
  },
];

const skills = [
  { name: ".NET / C#", icon: Braces },
  { name: "ASP.NET Core", icon: Terminal },
  { name: "React", icon: Code2 },
  { name: "Next.js", icon: Monitor },
  { name: "Azure", icon: Cloud },
  { name: "Android", icon: Smartphone },
  { name: "PostgreSQL", icon: Database },
  { name: "AI & RAG", icon: Bot },
];

export function JourneySkills() {
  return (
    <section
      id="about"
      className="w-full border-t border-border/70 bg-background"
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
        <div className="grid items-start gap-8 xl:grid-cols-[0.82fr_1.35fr_1.15fr] xl:gap-8">
          {/* About and journey introduction */}
          <div className="flex flex-col items-start">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              My Journey
            </p>

            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Your Career
              <br />
              Journey
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
              I build web applications, mobile experiences and cloud-based
              solutions. I enjoy solving practical problems and continuously
              expanding my technical skills.
            </p>

            <Link
              href="/about"
              className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              More About Me
              <ArrowRight className="size-4" />
            </Link>
          </div>

          {/* Career timeline */}
          <div className="min-w-0">
            <Card className="gap-0 border-border/70 bg-card/50 shadow-none">
              <CardHeader className="px-4 pb-3 pt-4 sm:px-5">
                <CardTitle className="text-sm font-semibold">
                  Experience timeline
                </CardTitle>
              </CardHeader>

              <CardContent className="px-4 pb-5 sm:px-5">
                <div className="relative space-y-5">
                  <div className="absolute bottom-4 left-[5px] top-2 w-px bg-border" />

                  {journey.map((item, index) => (
                    <div
                      key={`${item.role}-${index}`}
                      className="relative grid grid-cols-[12px_minmax(0,1fr)] gap-3"
                    >
                      <span
                        className={`relative z-10 mt-1.5 size-[11px] rounded-full ring-4 ring-card ${
                          item.current ? "bg-primary" : "bg-muted-foreground/60"
                        }`}
                      />

                      <div className="min-w-0">
                        <p className="text-xs font-medium text-muted-foreground">
                          {item.period}
                        </p>

                        <h3 className="mt-1 text-sm font-semibold leading-5">
                          {item.role}
                        </h3>

                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Highlighted skills */}
          <div className="min-w-0">
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Skills & Technologies
              </p>

              <Link
                href="/skills"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-primary transition-colors hover:text-foreground"
              >
                View All
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {skills.map((skill) => {
                const Icon = skill.icon;

                return (
                  <div
                    key={skill.name}
                    className="flex min-h-10 min-w-0 items-center gap-2 rounded-lg border border-border/70 bg-card px-2 py-2 transition-colors hover:border-primary/40 hover:bg-accent/50"
                  >
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <Icon
                        className="size-4"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </span>

                    <span className="truncate text-xs font-medium">
                      {skill.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
