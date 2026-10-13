import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Braces,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Database,
  Layers3,
  Mail,
  Smartphone,
  Puzzle,
} from "lucide-react";

const contactLinks = {
  github: "https://github.com/dasireddyvenkatesh",
  linkedin: "https://www.linkedin.com/in/dasireddy-venkatesh-056a94148/",
  email: "mailto:dasireddyvenkatesh@gmail.com",
};

const capabilities = [
  {
    title: "Web Development",
    description: [".NET / C#, React / Next.js", "Modern web applications"],
    icon: Code2,
  },
  {
    title: "Android Apps",
    description: ["Android development", "Mobile apps with real-world use"],
    icon: Smartphone,
  },
  {
    title: "Azure & Cloud",
    description: ["Azure, cloud services", "Scalable application solutions"],
    icon: Cloud,
  },
  {
    title: "Data & AI",
    description: ["AI, RAG & data", "Practical AI solutions"],
    icon: Braces,
  },
  {
    title: "Databases",
    description: ["PostgreSQL, SQL Server", "Reliable data solutions"],
    icon: Database,
  },
];

const highlights = [
  {
    value: "6+",
    label: "Years Experience",
    icon: BriefcaseBusiness,
  },
  {
    value: "15+",
    label: "Projects & Apps",
    icon: Layers3,
  },
  {
    value: "3+",
    label: "Cloud Platforms",
    icon: Cloud,
  },
];

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="size-5"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.51-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.76 2.5 3.36 1.9.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.21 1.16-2.99-.12-.28-.5-1.42.11-2.95 0 0 .95-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.1-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.16 1.77 1.16 2.99 0 4.3-2.62 5.25-5.11 5.53.4.35.75 1.02.75 2.06v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="size-5"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.96V9h2.97v9.45ZM6.45 7.71a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12 10.74h-2.96v-4.6c0-1.1-.02-2.52-1.54-2.52-1.55 0-1.79 1.2-1.79 2.44v4.68H9.2V9h2.84v1.29h.04c.4-.75 1.36-1.54 2.8-1.54 3 0 3.57 1.97 3.57 4.54v5.16Z" />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12"
    >
      <div className="grid items-center gap-8 py-10 md:py-12 xl:grid-cols-[0.95fr_1.65fr_0.48fr] xl:gap-5 xl:py-7">
        {/* Introduction */}
        <div className="relative z-10">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Software Engineer
          </p>

          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl 2xl:text-6xl">
            <span className="block whitespace-nowrap">
              Hi, I’m <span className="text-primary">Venkatesh.</span>
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            A .NET developer with 6 years of experience, building web
            applications, Android apps and cloud solutions. I enjoy turning
            ideas into useful, real-world products.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/10 transition-transform hover:-translate-y-0.5"
            >
              View My Work
              <ArrowRight className="size-4" />
            </Link>

            <Link
              href="/resume"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-border px-5 py-3 text-sm font-semibold transition-colors hover:bg-accent"
            >
              <ArrowDownToLine className="size-4" />
              Download Resume
            </Link>
          </div>

          {/* Verified contact destinations */}
          <div className="mt-6 flex items-center gap-5">
            <a
              href={contactLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <GitHubIcon />
            </a>

            <a
              href={contactLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <LinkedInIcon />
            </a>

            <a
              href={contactLinks.email}
              aria-label="Email Venkatesh"
              title="Email"
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="size-5" />
            </a>
          </div>
        </div>

        {/* Developer workspace */}
        <div className="relative min-w-0">
          <div className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-primary/[0.06] blur-2xl" />

          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border/70 bg-card shadow-2xl">
            <Image
              src="/images/developer-workspace.png"
              alt="Developer workspace with a laptop displaying code, technology books and warm desk lighting"
              fill
              priority
              sizes="(max-width: 767px) 100vw, (max-width: 1279px) 90vw, 55vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
          </div>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 xl:grid-cols-1">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="flex items-center gap-4 rounded-xl border border-border/80 bg-card/80 p-4 transition-colors hover:border-primary/40"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" strokeWidth={1.7} />
                </div>

                <div>
                  <p className="text-2xl font-bold tracking-tight">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Capabilities */}
      <div
        id="capabilities"
        className="mb-8 grid overflow-hidden rounded-2xl border border-border/70 bg-card/70 sm:grid-cols-2 lg:grid-cols-3 xl:mb-10 xl:grid-cols-5"
      >
        {capabilities.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`flex items-center gap-3 border-border/60 p-4 sm:p-5 ${
                index !== capabilities.length - 1
                  ? "border-b xl:border-b-0 xl:border-r"
                  : ""
              }`}
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon className="size-6" strokeWidth={1.7} />
              </div>

              <div className="min-w-0">
                <h2 className="text-sm font-semibold">{item.title}</h2>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  {item.description[0]}
                </p>
                <p className="text-xs leading-5 text-muted-foreground">
                  {item.description[1]}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
