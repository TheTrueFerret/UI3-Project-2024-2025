import { useEffect, useState } from "react";
import { useDrag } from "react-dnd";
import { DragType } from "@/models/DragType";
import { Desk } from "@/models/Desk";
import { User } from "@/models/User";
import { PrimaryButton } from "../universal/buttons/PrimaryButton";
import { BottomBarView } from "./BottomBarView";
import { BottomBarEdit } from "./BottomBarEdit";
import { on } from "events";
import { is } from "zod/locales";

interface BottomBarProps {
  editMode: boolean;
  selectedDesk: Desk | null;
  onClearSelection: () => void;
  currentUser: User | null;
  isAdmin: boolean;
  onAssignToDesk: (desk: Desk) => Promise<void> | void;
  onUnassignDesk: (desk: Desk) => Promise<void> | void;
  handleSaveEdit: (
    identification: string,
    widthSize: number,
    heightSize: number,
  ) => void;
}

export function BottomBar({
  editMode,
  selectedDesk,
  onClearSelection,
  currentUser,
  isAdmin,
  onAssignToDesk,
  onUnassignDesk,
  handleSaveEdit,
}: BottomBarProps) {
  return (
    <div className="rounded-2xl border bg-white p-6 dark:border-zinc-800 dark:bg-black">
      <div className="flex h-full flex-col">
        <div className="flex items-start justify-between">
          <h2 className="text-lg font-medium">
            {editMode
              ? selectedDesk
                ? "Edit Desk"
                : "Add Desk"
              : "Desk Details"}
          </h2>
        </div>

        <div className="flex h-full">
          {editMode ? (
            <BottomBarEdit
              editMode={editMode}
              selectedDesk={selectedDesk}
              onClearSelection={onClearSelection}
              handleSaveEdit={handleSaveEdit}
            />
          ) : (
            <BottomBarView
              editMode={editMode}
              selectedDesk={selectedDesk}
              onClearSelection={onClearSelection}
              currentUser={currentUser}
              isAdmin={isAdmin}
              onAssignToDesk={onAssignToDesk}
              onUnassignDesk={onUnassignDesk}
            />
          )}
        </div>
      </div>
    </div>
  );
}
