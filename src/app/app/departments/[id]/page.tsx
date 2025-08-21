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
import { useUsers } from "@/hooks/useUsers";
import { Desk } from "@/models/Desk";
import { User } from "@/models/User";
import { useSearchParams } from "next/navigation";
import { use, useContext, useEffect, useState } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

export default function DepartmentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const searchParams = useSearchParams();
  const highlightDeskId = searchParams.get("highlightDesk");
  const [editMode, setEditMode] = useState<boolean>(false);
  const { user, isAdmin } = useContext(SecurityContext);
  const { users, updateUser, unassignUsers } = useUsers();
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
    createDesk,
    emptyDesks,
  } = useDesks(resolvedParams.id);

  useEffect(() => {
    if (!desks || desks.length === 0) return;
    if (!highlightDeskId) return;

    const deskToHighlight = desks.find((desk) => desk.id === highlightDeskId);
    if (deskToHighlight) {
      setSelectedDesk(deskToHighlight);
    }
  }, [desks, highlightDeskId]);

  // To make sure the SelectedDesk is actually not having the wrong position and data!!!
  useEffect(() => {
    setSelectedDesk(null);
  }, [editMode]);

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

    const toUpdateUser: User | undefined = users?.find((u) => u.id === user.id);
    if (!toUpdateUser) {
      console.warn("User not found in users list");
      return;
    }

    const updatedUser: User = {
      ...toUpdateUser,
      deskId: updatedDesk.id,
    };

    try {
      await updateDesk(updatedDesk);
      await updateUser(updatedUser);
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

    const toUpdateUser: User | undefined = users?.find(
      (u) => u.id === user?.id,
    );
    if (!toUpdateUser) {
      console.warn("User not found in users list");
      return;
    }

    const updatedUser: User = {
      ...toUpdateUser,
      deskId: null,
    };

    try {
      await updateDesk(updatedDesk);
      await updateUser(updatedUser);
      setSelectedDesk(updatedDesk);
    } catch (err) {
      console.error("updateDesk unassign failed", err);
    }
  }

  // Save edits for a selected desk
  async function handleSaveEdit(
    identification: string,
    widthSize: number,
    heightSize: number,
  ) {
    if (!selectedDesk) return;

    const updated: Desk = {
      ...selectedDesk,
      identification: identification,
      width: widthSize,
      height: heightSize,
    };

    try {
      await updateDesk(updated);
      setSelectedDesk(updated);
    } catch (err) {
      console.error("Failed to update desk", err);
    }
  }

  async function handleEmptyDesks() {
    if (!isAdmin() || !deleteDesk) {
      console.warn("Not authorized or deleteDesk not available");
      return;
    }
    try {
      const nonPermanentDesks = desks.filter((desk) => !desk.isPermanent);

      if (nonPermanentDesks.length === 0) {
        console.log("No non-permanent desks to empty.");
        return;
      }

      const deskIds = nonPermanentDesks.map((d) => d.id);
      await unassignUsers(deskIds);
      await emptyDesks(deskIds);

      if (
        selectedDesk &&
        !selectedDesk.isPermanent &&
        deskIds.includes(selectedDesk.id)
      ) {
        setSelectedDesk(null);
      }
      console.log(`Emptied ${deskIds.length} non-permanent desks`);
    } catch (err) {
      console.error("Failed to empty desks", err);
    }
  }

  async function handleToggleDeskPermanent(desk: Desk, isPermanent: boolean) {
    if (!isAdmin() || !updateDesk) {
      console.warn("Not authorized or updateDesk not available");
      return;
    }
    try {
      const updatedDesk: Desk = {
        ...desk,
        isPermanent: isPermanent,
      };
      await updateDesk(updatedDesk);
      setSelectedDesk(updatedDesk);
      console.log(`Desk ${isPermanent ? "set as" : "removed from"} permanent`);
    } catch (err) {
      console.error("Failed to toggle desk permanent status", err);
    }
  }

  if (isLoadingDepartment) {
    return <LoadingIcon />;
  }

  if (isErrorDepartment || !department) {
    return <ErrorCard />;
  }

  return (
    <MainContent>
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <header className="flex flex-col justify-between gap-4 sm:flex-row">
          <div className="flex w-full flex-row items-center justify-between sm:pr-64">
            <SecondaryButton
              name={"Back"}
              href={`/app/departments`}
              icon={"icon-[material-symbols--arrow-back-rounded]"}
            />
            <h1 className="text-md font-bold sm:text-2xl">
              {editMode ? "Editing" : "Viewing"} Desks for {department.name}
            </h1>
          </div>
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
            selectedDesk={selectedDesk}
          />
          <BottomBar
            editMode={editMode}
            selectedDesk={selectedDesk}
            onClearSelection={() => setSelectedDesk(null)}
            currentUser={user}
            isAdmin={isAdmin()}
            onAssignToDesk={handleAssignToDesk}
            onUnassignDesk={handleUnassignDesk}
            handleSaveEdit={handleSaveEdit}
            onEmptyDesks={handleEmptyDesks}
            onToggleDeskPermanent={handleToggleDeskPermanent}
          />
        </DndProvider>
      </div>
    </MainContent>
  );
}
