import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Code2,
  ExternalLink,
  Smartphone,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { projects } from "@/data/projects";

const categoryIcons = {
  "Web Application": Blocks,
  "Android App": Smartphone,
  Website: Code2,
  "AI & Cloud": Code2,
  "Personal Project": Code2,
} as const;

const projectThemes = {
  "budget-planner": {
    label: "Personal Finance",
    visual: "from-emerald-500/15 via-teal-500/5 to-transparent",
  },
  xqare: {
    label: "Mentorship Platform",
    visual: "from-violet-500/15 via-indigo-500/5 to-transparent",
  },
} as const;

export function FeaturedProjects() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <section
      id="projects"
      className="border-t border-border/70 bg-secondary/10"
    >
      <div className="mx-auto max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-14">
        <div className="grid items-start gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-7">
          {/* Introduction */}
          <div className="flex flex-col items-start lg:sticky lg:top-24">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Featured Projects
            </p>

            <h2 className="max-w-xs text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Things I’ve
              <br />
              Built
            </h2>

            <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
              A mix of web applications and Android apps that I’m proud of.
            </p>

            <Link
              href="/projects"
              className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              View All Projects
              <ArrowRight className="size-4" />
            </Link>
          </div>

          {/* Automatically adapting project grid */}
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3">
            {featuredProjects.map((project, index) => {
              const Icon = categoryIcons[project.category];
              const theme =
                projectThemes[project.slug as keyof typeof projectThemes];

              return (
                <Card
                  key={project.slug}
                  className="group min-w-0 gap-0 overflow-hidden rounded-xl border-border/80 bg-card transition-colors hover:ring-1 hover:ring-primary/30"
                >
                  {/* Project image */}
                  <div
                    className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${
                      theme?.visual ?? "from-primary/10 to-transparent"
                    }`}
                  >
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={`${project.title} project preview`}
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 45vw, (max-width: 1535px) 35vw, 30vw"
                        className="object-contain p-1 transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Icon
                          className="size-10 text-primary"
                          strokeWidth={1.5}
                        />
                      </div>
                    )}

                    <span className="absolute left-3 top-3 rounded-full border border-border/60 bg-background/90 px-2.5 py-1 text-xs text-muted-foreground backdrop-blur">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Project details */}
                  <CardHeader className="gap-2 px-4 pt-4">
                    <div>
                      <Badge variant="secondary" className="text-[11px]">
                        {project.category}
                      </Badge>
                    </div>

                    <CardTitle className="text-base font-semibold leading-snug tracking-tight">
                      {project.title}
                    </CardTitle>

                    <CardDescription className="line-clamp-3 text-xs leading-[1.65]">
                      {project.summary}
                    </CardDescription>
                  </CardHeader>

                  {/* Technologies */}
                  <CardContent className="px-4 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((technology) => (
                        <Badge
                          key={technology}
                          variant="outline"
                          className="h-6 rounded-md px-2 text-[11px] font-normal"
                        >
                          {technology}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>

                  {/* Actions */}
                  <CardFooter className="mt-4 flex items-center justify-between gap-2 border-t border-border/70 bg-muted/20 px-4 py-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold transition-colors hover:text-primary"
                    >
                      View project
                      <ArrowUpRight className="size-3.5" />
                    </Link>

                    {project.links.live ? (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} website`}
                        className="text-muted-foreground transition-colors hover:text-primary"
                      >
                        <ExternalLink className="size-4" />
                      </a>
                    ) : (
                      <span className="text-[11px] text-muted-foreground">
                        Project details
                      </span>
                    )}
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
