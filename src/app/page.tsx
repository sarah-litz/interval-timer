import IntervalTimerApp from "@/src/components/IntervalTimerApp";

export default function Home() {
  return (
    <main className="mx-auto max-w-md p-4">
      <h1 className="mb-4 text-2xl font-bold">Interval Timer</h1>
      <IntervalTimerApp/>
    </main>
  );
}