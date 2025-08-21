"use client";

import { useRouter } from "next/navigation";

type ButtonColor = "blue" | "indigo" | "rose" | "amber";

interface PrimaryButtonProps {
  name: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  color?: ButtonColor;
  icon?: string;
}

const colorClasses = {
  blue: "bg-blue-600 border-blue-600 hover:bg-blue-700",
  indigo: "bg-indigo-600 border-indigo-600 hover:bg-indigo-700",
  rose: "bg-rose-600 border-rose-600 hover:bg-rose-700",
  amber: "bg-amber-500 border-amber-500 hover:bg-amber-600",
};

export function PrimaryButton({
  name,
  href,
  onClick,
  type = "button",
  color = "indigo",
  icon,
}: PrimaryButtonProps) {
  const router = useRouter();

  function handleClick() {
    if (href) {
      router.push(href);
    }
    if (onClick) {
      onClick && onClick();
    }
  }

  return (
    <button
      type={type}
      className={`flex flex-row gap-2 ${colorClasses[color]} cursor-pointer rounded-xl border-1 px-5 py-3 text-sm font-bold text-white shadow-md transition-colors`}
      onClick={handleClick}
    >
      {icon && <span className={`${icon} h-5 w-5`} />}
      {name}
    </button>
  );
}
