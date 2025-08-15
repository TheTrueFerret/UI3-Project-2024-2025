import { PrimaryButton } from "@/components/universal/PrimaryButton";

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen p-8 bg-neutral-50">
      <div className="max-w-7xl w-full mx-auto">
        <header className="flex flex-row justify-between w-full mb-6">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-sm text-neutral-600 mt-1">
              Welcome to a simple dashboard
            </p>
          </div>
        </header>
        <div>
          <PrimaryButton name="Go to Departments"  />
        </div>
      </div>
    </div>
  );
}
