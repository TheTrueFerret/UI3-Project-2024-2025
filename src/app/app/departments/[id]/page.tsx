"use client";

import { DepartmentGrid } from "@/components/department/DepartmentGrid";
import { ErrorCard } from "@/components/universal/ErrorCard";
import { LoadingIcon } from "@/components/universal/LoadingIcon";
import { MainContent } from "@/components/universal/MainContent";
import { SecondaryButton } from "@/components/universal/buttons/SecondaryButton";
import { SecurityContext } from "@/context/SecurityContext";
import { useDepartment } from "@/hooks/useDepartment";
import { use, useContext } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

export default function DepartmentPage({ params }: { params: Promise<{ id: number }> }) {
  const { hasRole } = useContext(SecurityContext);
  const resolvedParams = use(params);

  const {
    department,
    isError: isErrorDepartment,
    isLoading: isLoadingDepartment,
  } = useDepartment(resolvedParams.id);

  if (isLoadingDepartment) {
    return <LoadingIcon />;
  }

  if (isErrorDepartment || !department) {
    return <ErrorCard />;
  }

  return (
    <MainContent>
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <header className="flex flex-row justify-between">
          <SecondaryButton
            name={"Back"}
            href={`/app/departments`}
            icon={"icon-[material-symbols--arrow-back-rounded]"}
          />
          <h1 className="font-bold">Editing Desks for {department.name}</h1>
          
        </header>
        <DndProvider backend={HTML5Backend}>
          <DepartmentGrid department={department} />
        </DndProvider>
      </div>
    </MainContent>
  );
}
