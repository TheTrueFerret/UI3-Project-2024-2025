import { User } from "@/models/User";


interface RoleBadgeProps {
  user: User;
}


export function RoleBadge({ user }: RoleBadgeProps) {
    return (
      <span
        className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ${
          user.role === "admin"
            ? "bg-rose-600 text-rose-100"
            : "bg-indigo-600 text-indigo-100"
        }`}
      >
        {user.role === "admin" ? "👑 Admin" : "👤 User"}
      </span>
    );
}