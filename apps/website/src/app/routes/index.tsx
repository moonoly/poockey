import { createFileRoute } from "@tanstack/react-router";
import { HeroSection } from "~/components/hero";
import { generatedMetadata } from "~/libs/shared-metadata";

export const Route = createFileRoute("/")({
  component: RouteComponent,
  head: () => ({
    meta: generatedMetadata({
      description:
        "All in one tools to manage your personal financials, track all expenses, incomes and your own subscriptions",
      title: "Manage Financials, Expenses, Incomes & Subscriptions | Goodie",
    }),
  }),
});

function RouteComponent() {
  return (
    <main className="flex flex-col">
      <HeroSection />
    </main>
  );
}
