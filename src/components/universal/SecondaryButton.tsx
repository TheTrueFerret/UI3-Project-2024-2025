"use client";

import { useRouter } from "next/navigation";

type ButtonColor = "blue" | "indigo" | "rose" | "amber";

interface SecondaryButtonProps {
  name: string;
  href?: string;
  onClick?: () => void;
  color?: ButtonColor;
}

const colorClasses = {
  blue: "border-blue-600 text-blue-600 hover:border-blue-700",
  indigo: "border-indigo-600 text-indigo-600 hover:border-indigo-700",
  rose: "border-rose-600 text-rose-600 hover:border-rose-700",
  amber: "border-amber-500 text-amber-500 hover:border-amber-600",
};

export function SecondaryButton({
  name,
  href,
  onClick,
  color = "indigo",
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
      className={`border-2 ${colorClasses[color]} cursor-pointer rounded-xl px-6 py-4 font-bold shadow-xl transition-colors hover:bg-neutral-100`}
      onClick={handleClick}
    >
      {name}
    </button>
  );
}
