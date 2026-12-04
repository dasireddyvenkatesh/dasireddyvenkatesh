import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Budget Planner Privacy Policy | Venkatesh Dasireddy",
  description:
    "Privacy Policy for the Budget Planner Android app by Venkatesh Dasireddy.",
};

const sections = [
  {
    title: "Overview and local-first data storage",
    body: (
      <>
        <p>
          Budget Planner helps you track monthly budgets, record expenses and
          credits, review spending categories, and receive budget or bill
          reminders.
        </p>
        <ul>
          <li>
            <strong>On-device storage:</strong> Your financial records—such as
            budgets, transactions, categories, notes, payment methods, and app
            preferences—are stored locally on your device.
          </li>
          <li>
            <strong>No account required:</strong> You can use the app without
            creating an online account or providing your name, phone number, or
            bank credentials.
          </li>
          <li>
            <strong>Manual entries:</strong> The app does not connect to your
            bank accounts or read your SMS messages. You enter transaction
            details yourself.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "Information and how it is used",
    body: (
      <>
        <h3>Financial and budgeting information</h3>
        <p>
          You may enter budget amounts, currency preferences, transaction
          amounts and dates, categories, payment methods, and optional notes.
          This information is used on your device to calculate spending,
          display summaries and reports, and provide budgeting insights. We do
          not operate a server that receives your personal financial entries.
        </p>
        <h3>Device permissions and features</h3>
        <ul>
          <li>
            <strong>Biometric authentication:</strong> If you enable the app
            lock, Android's biometric authentication system is used to
            authenticate you. The app does not receive or store your
            fingerprint or face data.
          </li>
          <li>
            <strong>Notifications:</strong> If enabled, local notifications
            provide budget alerts, daily reminders, and bill reminders based
            on the schedules you configure.
          </li>
          <li>
            <strong>Backup and restore:</strong> File access is used when you
            explicitly choose to export or import a backup. You choose where
            backup files are stored and whether to share them.
          </li>
        </ul>
        <h3>Diagnostics and Google Play</h3>
        <p>
          Google Play and Android may process technical information such as
          app version, device and operating-system details, and crash or
          diagnostic reports under Google's own policies and your device
          settings. These services help distribute updates and diagnose app
          stability issues. Please refer to Google's privacy information for
          details about its processing.
        </p>
      </>
    ),
  },
  {
    title: "Data sharing and third-party services",
    body: (
      <>
        <p>
          We do not sell, rent, or trade your personal or financial information.
          Budget Planner does not send the financial records you enter to a
          developer-operated backend server.
        </p>
        <p>
          Google Play services may process technical and diagnostic
          information as described above. Any exported backup file that you
          choose to share will be handled by the destination or service you
          select.
        </p>
      </>
    ),
  },
  {
    title: "Data retention and your choices",
    body: (
      <ul>
        <li>
          <strong>Edit or delete:</strong> You can edit or delete transactions
          and manage app data using the controls provided in the app.
        </li>
        <li>
          <strong>Clear app data or uninstall:</strong> Clearing the app's
          storage or uninstalling the app generally removes its locally stored
          data from the device.
        </li>
        <li>
          <strong>Backups:</strong> Exported backup files are separate from the
          app's local data. They remain wherever you saved or shared them until
          you delete those copies.
        </li>
      </ul>
    ),
  },
  {
    title: "Children's privacy",
    body: (
      <p>
        Budget Planner is not designed for or directed at children under 13.
        We do not knowingly collect personal information from children.
      </p>
    ),
  },
  {
    title: "Security",
    body: (
      <p>
        Your budgeting records are stored locally on your device. The app may
        offer an optional biometric lock using Android's built-in
        authentication. No method of storage or security is completely
        guaranteed, so keep your device protected and store exported backup
        files securely.
      </p>
    ),
  },
  {
    title: "Changes to this policy",
    body: (
      <p>
        This Privacy Policy may be updated when the app's features or data
        practices change. The revised policy will be published on this page
        with an updated “Last Updated” date.
      </p>
    ),
  },
  {
    title: "Contact",
    body: (
      <>
        <p>
          If you have questions or requests about this Privacy Policy or
          Budget Planner's handling of information, contact:
        </p>
        <div className="mt-5 rounded-2xl border border-border bg-background/70 p-5 sm:p-6">
          <p><strong>Developer:</strong> Venkatesh Dasireddy</p>
          <p className="mt-2">
            <strong>Email:</strong>{" "}
            <a
              href="mailto:dasireddyvenkates@gmail.com"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              dasireddyvenkates@gmail.com
            </a>
          </p>
          <p className="mt-2"><strong>App:</strong> Budget Planner (Android)</p>
        </div>
      </>
    ),
  },
];

export default function BudgetPlannerPrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main id="top" className="relative min-h-screen overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-primary/10 via-background to-background"
        />

        <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14 lg:px-12">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to portfolio
          </Link>

          <section className="relative mt-10 overflow-hidden rounded-3xl border border-border bg-card/70 p-6 shadow-sm backdrop-blur-sm sm:mt-12 sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-primary/10 blur-3xl"
            />
            <div className="relative max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-2 text-sm font-medium text-primary">
                <ShieldCheck className="size-4" />
                Budget Planner <span className="text-primary/50">/</span> Privacy
              </div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Your privacy matters
              </p>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                Privacy <span className="text-primary">Policy</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                A clear explanation of how Budget Planner handles your
                information, what stays on your device, and the choices
                available to you.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 text-sm">
                <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/70 px-4 py-3 text-muted-foreground">
                  <CalendarDays className="size-4 text-primary" />
                  <span><strong className="font-medium text-foreground">Effective:</strong> December 4, 2026</span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/70 px-4 py-3 text-muted-foreground">
                  <CalendarDays className="size-4 text-primary" />
                  <span><strong className="font-medium text-foreground">Last updated:</strong> December 4, 2026</span>
                </div>
              </div>
            </div>
          </section>

          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-10">
            <div className="space-y-5">
              {sections.map((section, index) => (
                <section
                  key={section.title}
                  className="scroll-mt-24 rounded-2xl border border-border bg-card/60 p-6 shadow-sm transition-colors hover:border-primary/25 sm:p-8"
                >
                  <div className="mb-5 flex items-start gap-4">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-sm font-semibold text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="pt-1 text-lg font-semibold tracking-tight sm:text-xl">
                      {section.title}
                    </h2>
                  </div>
                  <div className="space-y-4 pl-0 text-sm leading-7 text-muted-foreground sm:pl-[3.25rem] [&_h3]:pt-2 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-foreground [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_p]:leading-7 [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-3 [&_ul]:pl-5">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>

            <aside className="h-fit rounded-2xl border border-border bg-card/60 p-6 shadow-sm lg:sticky lg:top-24">
              <p className="text-sm font-semibold">On this page</p>
              <nav aria-label="Privacy policy sections" className="mt-4 space-y-1">
                {sections.map((section, index) => (
                  <a
                    key={section.title}
                    href={`#policy-section-${index + 1}`}
                    className="block rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    {String(index + 1).padStart(2, "0")} · {section.title}
                  </a>
                ))}
              </nav>
              <div className="mt-6 border-t border-border pt-5">
                <p className="text-sm leading-6 text-muted-foreground">
                  Have a question about your privacy or the app?
                </p>
                <a
                  href="mailto:dasireddyvenkates@gmail.com"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  Contact the developer
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </aside>
          </div>

          <div className="mt-10 rounded-2xl border border-primary/20 bg-primary/5 p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold">Budget Planner</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Developed by Venkatesh Dasireddy
                </p>
              </div>
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:opacity-80"
              >
                Explore the portfolio
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
