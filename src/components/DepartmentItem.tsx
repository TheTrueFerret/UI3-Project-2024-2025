import Link from "next/link";

export interface DepartmentItemProps {
  id: string | null;
  name: string;
  description?: string;
}

export function DepartmentItem({
  id,
  name,
  description = "No description provided.",
}: DepartmentItemProps) {
  return (
    <Link href={`/app/departments/${id}`} className="block">
      <div className="bg-white rounded-2xl p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg">
        <div className="flex items-start space-x-4">
          <div
            aria-hidden
            className="w-12 h-12 flex items-center justify-center rounded-lg bg-neutral-100 text-neutral-700 font-semibold"
          >
            {name.charAt(0).toUpperCase()}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-neutral-900 truncate">
              {name}
            </h3>
            <p className="mt-1 text-sm text-neutral-600 line-clamp-3">
              {description}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
