import { useState } from "react";
import { useDrag } from "react-dnd";
import { DragType } from "@/models/DragType";
import { Desk } from "@/models/Desk";
import { User } from "@/models/User";

interface BottomBarProps {
  editMode: boolean;
  selectedDesk: Desk | null;
  onClearSelection: () => void;
  currentUser: User | null;
  isAdmin: boolean;
  onAssignToDesk: (desk: Desk) => Promise<void> | void;
  onUnassignDesk: (desk: Desk) => Promise<void> | void;
}

export function BottomBar({
  editMode,
  selectedDesk,
  onClearSelection,
  currentUser,
  isAdmin,
  onAssignToDesk,
  onUnassignDesk,
}: BottomBarProps) {
  const [id, setId] = useState<string>("");
  const [heightSize, setHeightSize] = useState<
    "medium" | "large" | "extralarge"
  >("medium");
  const [widthSize, setWidthSize] = useState<"small" | "medium" | "large">(
    "medium",
  );

  // explicit mapping from choice to tile spans
  const heightToTiles = {
    medium: 2, // 1.0m => 2 tile
    large: 3, // 1.5m => 2 tile
    extralarge: 4, // 2.0m => 3 tiles
  };

  const widthToTiles = {
    small: 3, // 1.5m => 3 tiles
    medium: 4, // 2.0m => 4 tiles
    large: 5, // 2.5m => 5 tiles
  };

  const template = {
    id,
    label: id,
    width: widthToTiles[widthSize],
    height: heightToTiles[heightSize],
  };

  // drag source for the new desk template
  const [{ isDragging }, dragRef] = useDrag(
    () => ({
      type: DragType.DESK_TEMPLATE,
      item: template,
      canDrag: !!id && editMode, // only draggable if id provided and edit mode
      collect: (monitor) => ({
        isDragging: monitor.isDragging(),
      }),
    }),
    [id, widthSize, heightSize, editMode],
  );

  return (
    <div className="rounded-2xl border bg-white p-6 dark:border-zinc-800 dark:bg-black">
      <div className="flex h-full flex-col gap-2">
        <div className="flex items-start justify-between">
          <h2 className="text-lg font-medium">
            {editMode ? "Add Desk" : "Desk Details"}
          </h2>
        </div>

        <div className="flex h-full">
          {editMode ? (
            <div className="mt-auto flex w-full flex-col gap-6 pt-4">
              <div className="flex gap-2">
                <input
                  placeholder="Desk id (required to drag)"
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  className="w-64 rounded-md border px-2 py-1"
                />

                <div className="flex items-center gap-2">
                  <label className="text-xs">Height</label>
                  <select
                    value={heightSize}
                    onChange={(e) =>
                      setHeightSize(
                        e.target.value as "medium" | "large" | "extralarge",
                      )
                    }
                    className="rounded-md border px-2 py-1"
                  >
                    <option value="medium">Medium (1.0m)</option>
                    <option value="large">Large (1.5m)</option>
                    <option value="extralarge">Extra Large (2.0m)</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <label className="text-xs">Width</label>
                  <select
                    value={widthSize}
                    onChange={(e) =>
                      setWidthSize(
                        e.target.value as "small" | "medium" | "large",
                      )
                    }
                    className="rounded-md border px-2 py-1"
                  >
                    <option value="small">Small (1.5m)</option>
                    <option value="medium">Medium (2.0m)</option>
                    <option value="large">Large (2.5m)</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div
                  ref={dragRef}
                  title={
                    id
                      ? "Drag this onto the grid to create a desk"
                      : "Enter an ID to enable drag"
                  }
                  className={`flex h-12 w-48 cursor-grab items-center justify-center rounded-md border bg-white px-3 py-2 text-sm font-medium transition-colors select-none ${
                    isDragging ? "opacity-50" : "opacity-100"
                  }`}
                >
                  <div className="text-center">
                    <div className="truncate font-semibold">
                      {id || "Enter id…"}
                    </div>
                    <div className="text-xs text-gray-500">
                      {template.width}×{template.height} tiles
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setId("");
                    setHeightSize("medium");
                    setWidthSize("medium");
                  }}
                  className="rounded-md border px-4 py-2"
                >
                  Reset
                </button>

                <div className="text-xs text-gray-500">
                  Drag the tile onto an empty grid cell to create a desk.
                </div>
              </div>
            </div>
          ) : (
            <div className="flex w-full flex-1 flex-col justify-between">
              {selectedDesk ? (
                <>
                  <div className="text-sm text-gray-500">Desk</div>
                  <div className="text-lg font-semibold">
                    {`Desk ${selectedDesk.id ?? ""}`}
                  </div>
                  <div className="flex gap-8 pt-2 text-sm">
                    <div>
                      <div className="text-xs text-gray-400">Position</div>
                      <div>
                        {selectedDesk.x ?? "-"} / {selectedDesk.y ?? "-"}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">Occupant</div>
                      <div>{selectedDesk.userId ?? "Unassigned"}</div>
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
                </>
              ) : (
                <div className="flex w-full items-center justify-center text-gray-500">
                  Click a desk in the grid to see details here.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
