import { Desk } from "@/models/Desk";
import { User } from "@/models/User";
import { Account } from "../universal/Account";
import { useUser } from "@/hooks/useUser";

interface BottomBarViewProps {
  editMode: boolean;
  selectedDesk: Desk | null;
  onClearSelection: () => void;
  currentUser: User | null;
  isAdmin: boolean;
  onAssignToDesk: (desk: Desk) => Promise<void> | void;
  onUnassignDesk: (desk: Desk) => Promise<void> | void;
}

export function BottomBarView({
  editMode,
  selectedDesk,
  onClearSelection,
  currentUser,
  isAdmin,
  onAssignToDesk,
  onUnassignDesk,
}: BottomBarViewProps) {

  const { user } = useUser(selectedDesk?.userId ?? "");
  
  const occupied = Boolean(selectedDesk?.userId);

  return (
    // VIEW mode
    <div className="flex w-full flex-1 flex-row justify-between">
      {selectedDesk ? (
        <div className="flex w-full flex-col">
          <div className="text-sm text-gray-500">Desk</div>
          <div className="text-lg font-semibold">
            {`Desk ${selectedDesk.identification ?? ""}`}
          </div>
          <div className="flex gap-8 pt-2 text-sm">
            <div>
              <div className="text-xs text-gray-400">Position</div>
              <div>
                {selectedDesk.x ?? "-"} / {selectedDesk.y ?? "-"}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-400">Occupied</div>
              <div>{occupied ? "true" : "false"}</div>
            </div>
          </div>

          <div className="mt-auto flex gap-3 pt-4">
            <button
              onClick={() => onClearSelection?.()}
              className="rounded-md border px-4 py-2"
            >
              Deselect
            </button>

            {!selectedDesk?.userId ? (
              <button
                onClick={() => onAssignToDesk?.(selectedDesk)}
                className="rounded-md bg-green-600 px-4 py-2 text-white hover:bg-green-700"
              >
                Assign to me
              </button>
            ) : selectedDesk?.userId == currentUser?.id || isAdmin ? (
              <button
                onClick={() => onUnassignDesk?.(selectedDesk)}
                className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700"
              >
                Unassign
              </button>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="flex w-full items-center justify-center text-gray-500">
          Click a desk in the grid to see details here.
        </div>
      )}
      {user !== undefined && user.id && !editMode && <Account user={user} />}
    </div>
  );
}
