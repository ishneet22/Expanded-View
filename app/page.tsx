import SupplyFlow from '@/components/SupplyFlow';

export default function Home() {
  return (
    <main className="p-6">
      <h1 className="mb-4 text-2xl font-bold">
        Scenario Supply Feasibility – Not Feasible ❌
      </h1>
      <SupplyFlow />
    </main>
  );
}
