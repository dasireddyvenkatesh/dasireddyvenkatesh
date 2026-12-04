"use client";

import { useEffect } from "react";

const playStoreUrl =
  "https://play.google.com/store/apps/details?id=com.dasireddyvenkatesh.budgetplanner";

const playStoreIntent =
  "intent://details?id=com.dasireddyvenkatesh.budgetplanner#Intent;scheme=market;package=com.android.vending;S.browser_fallback_url=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.dasireddyvenkatesh.budgetplanner;end";

export default function BudgetPlannerRedirectPage() {
  useEffect(() => {
    if (/Android/i.test(navigator.userAgent)) {
      window.location.href = playStoreIntent;

      const fallbackTimer = window.setTimeout(() => {
        window.location.replace(playStoreUrl);
      }, 1800);

      return () => window.clearTimeout(fallbackTimer);
    }

    window.location.replace(playStoreUrl);
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center px-5 text-center">
      <p className="text-sm text-muted-foreground">
        Opening Budget Planner on Google Play…
      </p>
    </main>
  );
}
