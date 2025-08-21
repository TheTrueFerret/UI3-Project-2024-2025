import { PrimaryButton } from "@/components/universal/buttons/PrimaryButton";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col p-8">
      <div className="mx-auto w-full max-w-7xl">
        <header className="mb-6 flex w-full flex-row justify-between">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="mt-1 text-sm text-neutral-600">
              Welcome to a simple dashboard
            </p>
          </div>
        </header>
        <div className="flex flex-col gap-6 ">
          <PrimaryButton href="/app/departments" name="Go to Departments" />
          <PrimaryButton href="/app/employees" name="Go to Employees" />
        </div>
      </div>
    </div>
  );
}
