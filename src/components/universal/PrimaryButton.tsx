"use client";

import { useRouter } from "next/navigation";

type ButtonColor = "blue" | "indigo" | "rose" | "amber";

interface PrimaryButtonProps {
  name: string;
  href?: string;
  onClick?: () => void;
  color?: ButtonColor;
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
  color = "indigo",
}: PrimaryButtonProps) {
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
      className={`${colorClasses[color]} cursor-pointer rounded-xl border-1 px-6 py-4 font-bold text-white shadow-xl transition-colors`}
      onClick={handleClick}
    >
      {name}
    </button>
  );
}
