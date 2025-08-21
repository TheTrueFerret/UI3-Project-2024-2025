"use client";

import { ThemeContext } from "@/context/ThemeContext";
import { useContext } from "react";
import { ToggleButton } from "./buttons/ToggleButton";

export function ThemeSwitch() {
  const context = useContext(ThemeContext);

  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-zinc-800 dark:bg-black">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Dark Mode
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Toggle between light and dark theme
            </p>
          </div>
        </div>

        <ToggleButton
          checked={context.isDark}
          onChange={context.toggleTheme}
          labels={["light", "dark"]}
        />
      </div>
    </div>
  );
}
