import { Desk } from "@/models/Desk";
import { User } from "@/models/User";
import { Account } from "../universal/Account";
import { useUser } from "@/hooks/useUser";
import { PrimaryButton } from "../universal/buttons/PrimaryButton";
import { ToggleButton } from "../universal/buttons/ToggleButton";
import { SecondaryButton } from "../universal/buttons/SecondaryButton";

interface BottomBarViewProps {
  editMode: boolean;
  selectedDesk: Desk | null;
  onClearSelection: () => void;
  currentUser: User | null;
  isAdmin: boolean;
  onAssignToDesk: (desk: Desk) => Promise<void> | void;
  onUnassignDesk: (desk: Desk) => Promise<void> | void;
  onEmptyDesks: () => Promise<void> | void;
  onToggleDeskPermanent: (desk: Desk, isPermanent: boolean) => void;
}

export function BottomBarView({
  editMode,
  selectedDesk,
  onClearSelection,
  currentUser,
  isAdmin,
  onAssignToDesk,
  onUnassignDesk,
  onEmptyDesks,
  onToggleDeskPermanent,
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
            <SecondaryButton name="Deselect" onClick={onClearSelection} />
            {!selectedDesk?.userId ? (
              <PrimaryButton
                name={"Assign to me"}
                onClick={() => onAssignToDesk?.(selectedDesk)}
              />
            ) : selectedDesk?.userId == currentUser?.id || isAdmin ? (
              <PrimaryButton
                name={"Unassign"}
                onClick={() => onUnassignDesk?.(selectedDesk)}
                color="rose"
              />
            ) : null}
          </div>
        </div>
      ) : (
        <div className="flex flex-row w-full justify-evenly">
          {isAdmin && (
            <div className="w-full pt-2">
              <PrimaryButton name={"Empty all desks"} onClick={onEmptyDesks} />
            </div>
          )}
          <div className="flex w-full items-center justify-center text-gray-500">
            Click a desk in the grid to see details here.
          </div>
        </div>
      )}
      {user !== undefined && user.id && !editMode && <Account user={user} />}
      {/* Admin: Toggle desk permanent status */}
      {isAdmin && selectedDesk && (
        <div className="flex flex-col gap-2">
          <div className="text-xs text-gray-400">Desk Status</div>
          <ToggleButton
            checked={selectedDesk.isPermanent}
            onChange={(isPermanent) =>
              onToggleDeskPermanent(selectedDesk, isPermanent)
            }
            labels={["TEMP", "Permanent"]}
          />
        </div>
      )}
    </div>
  );
}
