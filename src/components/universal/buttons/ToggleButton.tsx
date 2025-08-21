import { useState } from "react";

interface ToggleButtonProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (next: boolean) => void;
  labels?: [string, string];
}

export function ToggleButton({
  checked,
  defaultChecked,
  onChange,
  labels = ["Off", "On"],
}: ToggleButtonProps) {
  const isControlled = checked !== undefined;
  const [internal, setInternal] = useState<boolean>(!!defaultChecked);
  const current = isControlled ? checked! : internal;

  const setVal = (v: boolean) => {
    if (!isControlled) setInternal(v);
    onChange?.(v);
  };

  return (
    <div
      role="switch"
      aria-checked={current}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          setVal(!current);
        }
      }}
      className="relative inline-flex h-12 w-auto cursor-pointer items-center rounded-2xl border border-gray-800 p-1 text-sm dark:border-zinc-800"
      aria-label="Toggle"
    >
      {/* sliding background */}
      <div
        aria-hidden
        className={`absolute top-0 left-0 h-full w-1/2 transform rounded-2xl bg-indigo-600 transition-transform duration-200 ${current ? "translate-x-full" : "translate-x-0"}`}
      />

      {/* interactive halves */}
      <div className="relative z-10 flex w-full select-none">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setVal(false);
          }}
          className={`flex w-full cursor-pointer items-center justify-center rounded-2xl px-4 py-1.5 leading-none font-semibold transition-colors sm:w-20 ${current ? "text-gray-700" : "text-white"}`}
        >
          {labels[0]}
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setVal(true);
          }}
          className={`flex w-full cursor-pointer items-center justify-center rounded-2xl px-4 py-1.5 leading-none font-semibold transition-colors sm:w-20 ${current ? "text-white" : "text-gray-700"}`}
        >
          {labels[1]}
        </button>
      </div>
    </div>
  );
}
