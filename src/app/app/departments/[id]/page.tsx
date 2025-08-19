"use client";

import { BottomBar } from "@/components/department/BottomBar";
import { DepartmentGrid } from "@/components/department/DepartmentGrid";
import { ErrorCard } from "@/components/universal/ErrorCard";
import { LoadingIcon } from "@/components/universal/LoadingIcon";
import { MainContent } from "@/components/universal/MainContent";
import { SecondaryButton } from "@/components/universal/buttons/SecondaryButton";
import { ToggleButton } from "@/components/universal/buttons/ToggleButton";
import { SecurityContext } from "@/context/SecurityContext";
import { useDepartment } from "@/hooks/useDepartment";
import { useDesks } from "@/hooks/useDesks";
import { Desk } from "@/models/Desk";
import { use, useContext, useEffect, useState } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

export default function DepartmentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const [editMode, setEditMode] = useState<boolean>(false);
  const { user, isAdmin } = useContext(SecurityContext);
  const [selectedDesk, setSelectedDesk] = useState<any | null>(null);

  const {
    department,
    isError: isErrorDepartment,
    isLoading: isLoadingDepartment,
  } = useDepartment(resolvedParams.id);

  const {
    desks = [],
    updateDesk,
    deleteDesk,
    createDesk
  } = useDesks(resolvedParams.id);

  // To make sure the SelectedDesk is actually not having the wrong position and data!!!
  useEffect(() => {
    setSelectedDesk(null);
  }, [editMode]);

  if (isLoadingDepartment) {
    return <LoadingIcon />;
  }

  if (isErrorDepartment || !department) {
    return <ErrorCard />;
  }

  async function handleAssignToDesk(desk: Desk) {
    if (!user) {
      console.warn("No current user available to assign");
      return;
    }

    if (!updateDesk) {
      console.warn("updateDesk not available from useDesks");
      return;
    }

    const updatedDesk: Desk = {
      ...desk,
      userId: user.id as any,
    };

    try {
      await updateDesk(updatedDesk);
      setSelectedDesk(updatedDesk);
    } catch (err) {
      console.error("updateDesk failed", err);
    }
  }

  async function handleUnassignDesk(desk: Desk) {
    if (!user && !isAdmin) {
      console.warn("Not allowed to unassign");
      return;
    }

    if (!updateDesk) {
      console.warn("updateDesk not available from useDesks");
      return;
    }

    const updatedDesk: Desk = {
      ...desk,
      userId: null as any,
    };

    try {
      await updateDesk(updatedDesk);
      setSelectedDesk(updatedDesk);
    } catch (err) {
      console.error("updateDesk unassign failed", err);
    }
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
          <h1 className="text-2xl font-bold">
            {editMode ? "Editing" : "Viewing"} Desks for {department.name}
          </h1>
          {isAdmin() ? (
            <ToggleButton
              checked={editMode}
              onChange={setEditMode}
              labels={["View", "Edit"]}
            />
          ) : (
            <div></div>
          )}
        </header>
        <DndProvider backend={HTML5Backend}>
          <DepartmentGrid
            department={department}
            onSelectDesk={(desk) => setSelectedDesk(desk)}
            editMode={editMode}
            desks={desks}
            updateDesk={updateDesk}
            deleteDesk={deleteDesk}
            createDesk={createDesk}
            />
          <BottomBar
            editMode={editMode}
            selectedDesk={selectedDesk}
            onClearSelection={() => setSelectedDesk(null)}
            currentUser={user}
            isAdmin={isAdmin()}
            onAssignToDesk={handleAssignToDesk}
            onUnassignDesk={handleUnassignDesk}
            />
        </DndProvider>
      </div>
    </MainContent>
  );
}
