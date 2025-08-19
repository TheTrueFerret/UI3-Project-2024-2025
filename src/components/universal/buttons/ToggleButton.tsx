import { useState } from "react";

interface ToggleButtonProps {
  checked?: boolean; // controlled
  defaultChecked?: boolean; // uncontrolled
  onChange?: (next: boolean) => void;
  labels?: [string, string]; // [offLabel, onLabel]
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
      className="relative inline-flex h-12 w-auto cursor-pointer items-center
                 rounded-2xl p-1 text-sm border border-gray-800 dark:border-zinc-800"
      aria-label="Toggle"
    >
      {/* sliding background */}
      <div
        aria-hidden
        className={`absolute left-0 top-0 h-full w-1/2 rounded-2xl
                    bg-indigo-600 transition-transform duration-200
                    transform ${current ? "translate-x-full" : "translate-x-0"}`}
      />

      {/* interactive halves */}
      <div className="relative z-10 flex w-full select-none">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setVal(false);
          }}
          className={`flex w-20 items-center justify-center rounded-2xl
                      px-4 py-1.5 font-semibold leading-none transition-colors cursor-pointer
                      ${current ? "text-gray-700" : "text-white"}`}
        >
          {labels[0]}
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setVal(true);
          }}
          className={`flex w-20 items-center justify-center rounded-2xl
                      px-4 py-1.5 font-semibold leading-none transition-colors cursor-pointer
                      ${current ? "text-white" : "text-gray-700"}`}
        >
          {labels[1]}
        </button>
      </div>
    </div>
  );
}