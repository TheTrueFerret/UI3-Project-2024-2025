"use client";

import { useRouter } from "next/navigation";

type ButtonColor = "blue" | "indigo" | "rose" | "amber";

interface SecondaryButtonProps {
  name: string;
  href?: string;
  onClick?: () => void;
  color?: ButtonColor;
  icon?: string;
}

const colorClasses = {
  blue: "border-blue-600 text-blue-600 hover:border-blue-700 hover:bg-blue-700",
  indigo:
    "border-indigo-600 text-indigo-600 hover:border-indigo-700 hover:bg-indigo-700",
  rose: "border-rose-600 text-rose-600 hover:border-rose-700 hover:bg-rose-700",
  amber:
    "border-amber-500 text-amber-500 hover:border-amber-600 hover:bg-amber-600",
};

export function SecondaryButton({
  name,
  href,
  onClick,
  color = "indigo",
  icon,
}: SecondaryButtonProps) {
  const router = useRouter();

  function handleClick() {
    if (href) {
      router.push(href);
    } else {
      onClick && onClick();
    }
  }

  return (
    <button
      type="button"
      className={`flex flex-row gap-2 border-2 ${colorClasses[color]} cursor-pointer rounded-xl px-5 py-3 text-sm font-bold shadow-md transition-colors hover:text-white`}
      onClick={handleClick}
    >
      {icon && <span className={`${icon} h-5 w-5`} />}
      {name}
    </button>
  );
}
