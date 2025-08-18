import { Department } from "@/models/Department";
import Image from "next/image";
import Link from "next/link";

export interface DepartmentItemProps {
  department: Department;
}

export function DepartmentItem({ department }: DepartmentItemProps) {
  return (
    <Link href={`/app/departments/${department.id}`} className="block">
      <div className="rounded-2xl border border-gray-200 bg-white dark:bg-black dark:border-zinc-800 p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
        <div className="flex items-start space-x-4">
          <div className="min-w-0 flex-1">
            <div className="h-48 w-full overflow-hidden rounded-xl">
              <Image
                className="h-full w-full object-cover"
                src={`/${department.image}`}
                width={400}
                height={400}
                alt={department.name}
              />
            </div>

            <h3 className="truncate pt-2 text-lg font-semibold">
              {department.name}
            </h3>
            <p className="mt-1 line-clamp-3 text-sm text-neutral-600">
              {department.description}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
