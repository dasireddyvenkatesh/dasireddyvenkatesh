import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { CurrentYear } from "@/components/layout/current-year";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          Venkatesh
          <span className="ml-2 font-normal text-muted-foreground">
            © <CurrentYear />
          </span>
        </Link>

        <p className="text-sm text-muted-foreground">
          Built with care, curiosity and code.
        </p>

        <div className="flex items-center gap-5">
          <Link
            href="/projects"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Projects
          </Link>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Contact <ArrowUpRight className="size-3.5" />
          </Link>

          <a
            href="#top"
            aria-label="Back to top"
            className="flex size-9 items-center justify-center rounded-lg border border-border transition-colors hover:bg-accent"
          >
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
