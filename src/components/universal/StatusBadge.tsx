
interface StatusBadgeProps {
  status: "office" | "remote" | "vacation" | "sick";
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusConfig = {
    office: {
      bg: "bg-green-100",
      text: "text-green-800",
      label: "In Office",
    },
    remote: { bg: "bg-blue-100", text: "text-blue-800", label: "Remote" },
    vacation: {
      bg: "bg-orange-100",
      text: "text-orange-800",
      label: "On Vacation",
    },
    sick: { bg: "bg-red-100", text: "text-red-800", label: "Sick Leave" },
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
                ? "bg-orange-500"
                : "bg-red-500"
        }`}
      ></span>
      {config.label}
    </span>
  );
}
