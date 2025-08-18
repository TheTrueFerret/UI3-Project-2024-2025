import { MainContent } from "@/components/universal/MainContent";
import { ThemeSwitch } from "@/components/universal/ThemeSwitch";

export default function SettingsPage() {
  return (
    <MainContent>
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold dark:text-white">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your application preferences
        </p>
      </div>

      <div className="space-y-6">
        <ThemeSwitch />
      </div>
    </MainContent>
  );
}
