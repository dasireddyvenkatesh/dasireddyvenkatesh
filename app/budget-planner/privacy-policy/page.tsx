import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Budget Planner Privacy Policy | Venkatesh Dasireddy",
  description:
    "Privacy Policy for the Budget Planner Android app by Venkatesh Dasireddy.",
};

const sections = [
  {
    title: "1. Overview and local-first data storage",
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
    title: "2. Information and how it is used",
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
    title: "3. Data sharing and third-party services",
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
    title: "4. Data retention and your choices",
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
    title: "5. Children's privacy",
    body: (
      <p>
        Budget Planner is not designed for or directed at children under 13.
        We do not knowingly collect personal information from children.
      </p>
    ),
  },
  {
    title: "6. Security",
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
    title: "7. Changes to this policy",
    body: (
      <p>
        This Privacy Policy may be updated when the app's features or data
        practices change. The revised policy will be published on this page
        with an updated “Last Updated” date.
      </p>
    ),
  },
  {
    title: "8. Contact",
    body: (
      <>
        <p>
          If you have questions or requests about this Privacy Policy or
          Budget Planner's handling of information, contact:
        </p>
        <div className="rounded-xl border border-border bg-muted/40 p-4">
          <p><strong>Developer:</strong> Venkatesh Dasireddy</p>
          <p>
            <strong>Email:</strong>{" "}
            <a
              href="mailto:dasireddyvenkates@gmail.com"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              dasireddyvenkates@gmail.com
            </a>
          </p>
          <p><strong>App:</strong> Budget Planner (Android)</p>
        </div>
      </>
    ),
  },
];

export default function BudgetPlannerPrivacyPolicyPage() {
  return (
    <main id="top" className="min-h-screen">
      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to portfolio
        </Link>

        <header className="mb-10 border-b border-border pb-8">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
            <ShieldCheck className="size-4" />
            Budget Planner · Privacy
          </div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
            This policy explains how Budget Planner handles information when
            you use the app.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <p><strong className="text-foreground">Effective:</strong> December 4, 2026</p>
            <p><strong className="text-foreground">Last updated:</strong> December 4, 2026</p>
          </div>
        </header>

        <div className="space-y-9">
          {sections.map((section) => (
            <section key={section.title} className="space-y-4">
              <h2 className="text-xl font-semibold tracking-tight">
                {section.title}
              </h2>
              <div className="space-y-4 text-sm leading-7 text-muted-foreground [&_h3]:pt-2 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-foreground [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_p]:leading-7 [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                {section.body}
              </div>
            </section>
          ))}
        </div>

        <footer className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">
          Budget Planner · Developed by Venkatesh Dasireddy
        </footer>
      </div>
    </main>
  );
}
