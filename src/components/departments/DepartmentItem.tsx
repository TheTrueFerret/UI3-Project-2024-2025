import { Department } from "@/models/Department";
import Image from "next/image";
import Link from "next/link";

export interface DepartmentItemProps {
  department: Department;
}

export function DepartmentItem({ department }: DepartmentItemProps) {
  return (
    <Link href={`/app/departments/${department.id}`} className="block">
      <div className="bg-white rounded-2xl p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg border border-gray-100">
        <div className="flex items-start space-x-4">
          <div className="flex-1 min-w-0">
           <div className="w-full h-48 rounded-xl overflow-hidden bg-gray-100">
              <Image 
                className="w-full h-full object-cover" 
                src={`/${department.image}`} 
                width={400} 
                height={400} 
                alt={department.name}
              />
            </div>

            <h3 className="pt-2 text-lg font-semibold text-neutral-900 truncate">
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
