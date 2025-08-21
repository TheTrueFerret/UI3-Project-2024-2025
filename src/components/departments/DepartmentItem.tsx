import { Department } from "@/models/Department";
import Image from "next/image";
import Link from "next/link";
import { DeleteButton } from "../universal/buttons/DeleteButton";
import { EditButton } from "../universal/buttons/EditButton";
import { useContext } from "react";
import { SecurityContext } from "@/context/SecurityContext";

export interface DepartmentItemProps {
  department: Department;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function DepartmentItem({
  department,
  onEdit,
  onDelete,
}: DepartmentItemProps) {
  const { isAdmin } = useContext(SecurityContext);

  return (
    <div className="group relative">
      <Link href={`/app/departments/${department.id}`} className="block">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-150 hover:bg-gray-100 dark:border-zinc-800 dark:bg-black dark:hover:bg-zinc-900">
          <div className="flex items-start space-x-4">
            <div className="min-w-0 flex-1">
              <div className="h-48 w-full overflow-hidden rounded-xl border border-gray-200 dark:border-zinc-800">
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

      {/* Floating buttons (visible on hover of the whole card) */}

      <div className="pointer-events-none absolute top-3 right-3 z-20 flex flex-col gap-2">
        {isAdmin() && onEdit ? (
          <EditButton onClick={onEdit} ariaLabel={`Edit ${department.name}`} />
        ) : null}

        {isAdmin() && onDelete ? (
          <DeleteButton
            onClick={onDelete}
            ariaLabel={`Delete ${department.name}`}
          />
        ) : null}
      </div>
    </div>
  );
}
