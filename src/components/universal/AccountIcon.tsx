import { User } from "@/models/User";


interface AccountIconProps {
  user: User;
}


export function AccountIcon({ user }: AccountIconProps) {
  const getInitials = (firstName?: string, lastName?: string) => {
    if (!firstName && !lastName) return 'U';
    const first = firstName?.charAt(0).toUpperCase() || '';
    const last = lastName?.charAt(0).toUpperCase() || '';
    return first + last;
  };

  return (
    <div
      className={`
              w-14 h-14 rounded-full flex items-center justify-center text-white font-semibold text-xl
              transition-all duration-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2
              bg-indigo-600 hover:bg-indigo-700
              
            `}
      title={`View ${user.firstname} ${user.lastname}'s profile`}
    >
      {getInitials(user.firstname, user.lastname)}
    </div>
  );
}
