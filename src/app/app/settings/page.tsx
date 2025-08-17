import { ThemeSwitch } from "@/components/universal/ThemeSwitch";

export default function SettingsPage() {
  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-4xl p-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold dark:text-white">Settings</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your application preferences
          </p>
        </div>

        <div className="space-y-6">
          <ThemeSwitch />
        </div>
      </div>
    </div>
  );
}
