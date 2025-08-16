import { Department } from "@/models/Department";
import Link from "next/link";

export interface DepartmentItemProps {
  department: Department;
}

export function DepartmentItem({ department }: DepartmentItemProps) {
  return (
    <Link href={`/app/departments/${department.id}`} className="block">
      <div className="bg-white rounded-2xl p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg">
        <div className="flex items-start space-x-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-neutral-900 truncate">
              {department.name}
            </h3>
            <p className="mt-1 text-sm text-neutral-600 line-clamp-3">
              {department.description}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
