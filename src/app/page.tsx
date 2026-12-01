import PlanBuilder from "@/src/components/PlanBuilder";

export default function Home() {
  return (
    <main className="mx-auto max-w-md p-4">
      <h1 className="mb-4 text-2xl font-bold">Interval Timer</h1>
      <PlanBuilder />
    </main>
  );
}