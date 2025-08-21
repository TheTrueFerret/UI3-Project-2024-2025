interface StatusBadgeProps {
  status: "office" | "remote" | "vacation" | "sick";
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusConfig = {
    office: {
      bg: "bg-green-800",
      text: "text-green-100",
      label: "In Office",
    },
    remote: { bg: "bg-blue-800", text: "text-blue-100", label: "Remote" },
    vacation: {
      bg: "bg-amber-800",
      text: "text-amber-100",
      label: "On Vacation",
    },
    sick: { bg: "bg-rose-800", text: "text-rose-100", label: "Sick Leave" },
  };

  const config = statusConfig[status as keyof typeof statusConfig];

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${config.bg} ${config.text}`}
    >
      <span
        className={`mr-2 h-2 w-2 rounded-full ${
          status === "office"
            ? "bg-green-500"
            : status === "remote"
              ? "bg-blue-500"
              : status === "vacation"
                ? "bg-amber-500"
                : "bg-rose-500"
        }`}
      ></span>
      {config.label}
    </span>
  );
}
