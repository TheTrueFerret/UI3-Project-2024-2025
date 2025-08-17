import { User } from "@/models/User";

interface AccountIconProps {
  user: User;
  large?: boolean;
}

export function AccountIcon({ user, large }: AccountIconProps) {
  const getInitials = (firstName?: string, lastName?: string) => {
    if (!firstName && !lastName) return "U";
    const first = firstName?.charAt(0).toUpperCase() || "";
    const last = lastName?.charAt(0).toUpperCase() || "";
    return first + last;
  };

  return (
    <div
      className={` ${large ? "h-32 w-32 text-5xl" : "h-14 w-14 text-xl"} flex items-center justify-center rounded-full bg-indigo-600 font-semibold text-white transition-all duration-200 hover:shadow-lg focus:ring-2 focus:ring-offset-2 focus:outline-none`}
      title={`View ${user.firstname} ${user.lastname}'s profile`}
    >
      {getInitials(user.firstname, user.lastname)}
    </div>
  );
}
