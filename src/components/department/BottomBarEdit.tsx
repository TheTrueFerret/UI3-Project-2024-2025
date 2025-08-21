import { Desk } from "@/models/Desk";
import { PrimaryButton } from "../universal/buttons/PrimaryButton";
import { DragType } from "@/models/DragType";
import { useDrag } from "react-dnd";
import { useState, useEffect } from "react";
import { SecondaryButton } from "../universal/buttons/SecondaryButton";

interface BottomBarEditProps {
  editMode: boolean;
  selectedDesk: Desk | null;
  onClearSelection: () => void;
  handleSaveEdit: (identification: string, widthSize: number, heightSize: number) => void;
}

export function BottomBarEdit({
  editMode,
  selectedDesk,
  onClearSelection,
  handleSaveEdit,
}: BottomBarEditProps) {
  // local state used both for new-template and for editing selected desk
  const [identification, setIdentification] = useState<string>("");
  const [heightSize, setHeightSize] = useState<
    "medium" | "large" | "extralarge"
  >("medium");
  const [widthSize, setWidthSize] = useState<"small" | "medium" | "large">(
    "medium",
  );

  const heightToTiles = {
    medium: 2, // 1.0m => 2 tile
    large: 3, // 1.5m => 3 tile
    extralarge: 4, // 2.0m => 4 tiles
  };

  const widthToTiles = {
    small: 3, // 1.5m => 3 tiles
    medium: 4, // 2.0m => 4 tiles
    large: 5, // 2.5m => 5 tiles
  };

  // helpers to convert tile counts to size enums for pre-filling edit UI
  function tilesToHeightSize(tiles: number | undefined) {
    if (tiles === 4) return "extralarge";
    if (tiles === 3) return "large";
    return "medium";
  }
  function tilesToWidthSize(tiles: number | undefined) {
    if (tiles === 5) return "large";
    if (tiles === 3) return "small";
    return "medium";
  }

  // If a desk is selected while in edit mode, pre-fill the form with its data
  useEffect(() => {
    if (editMode && selectedDesk) {
      setIdentification(selectedDesk.identification ?? "");
      setHeightSize(tilesToHeightSize(selectedDesk.height));
      setWidthSize(tilesToWidthSize(selectedDesk.width));
    }
  }, [editMode, selectedDesk]);

  const template = {
    identification,
    label: identification,
    width: widthToTiles[widthSize],
    height: heightToTiles[heightSize],
  };


  const [{ isDragging }, dragRef] = useDrag(
    () => ({
      type: DragType.DESK_TEMPLATE,
      item: template,
      canDrag: !!identification && editMode && !selectedDesk, // only draggable to create if id provided and edit mode and no desk selected
      collect: (monitor) => ({
        isDragging: monitor.isDragging(),
      }),
    }),
    [identification, widthSize, heightSize, editMode, selectedDesk],
  );

  return (
    selectedDesk ? (
      <div className="mt-auto flex w-full flex-col gap-6 pt-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:gap-2">
          <input
            placeholder="Desk id (required)"
            value={identification}
            onChange={(e) => setIdentification(e.target.value)}
                className="w-full sm:w-64 appearance-none rounded-xl border-2 border-gray-300 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none dark:border-zinc-600 dark:bg-black"
          />

          <div className="flex w-full items-center gap-2">
            <label className="text-xs">Height</label>
            <select
              value={heightSize}
              onChange={(e) =>
                setHeightSize(
                  e.target.value as "medium" | "large" | "extralarge",
                )
              }
                className="w-full appearance-none rounded-xl border-2 border-gray-300 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none dark:border-zinc-600 dark:bg-black"
            >
              <option value="medium">Medium (1.0m)</option>
              <option value="large">Large (1.5m)</option>
              <option value="extralarge">Extra Large (2.0m)</option>
            </select>
          </div>

          <div className="flex w-full items-center gap-2">
            <label className="text-xs">Width</label>
            <select
              value={widthSize}
              onChange={(e) =>
                setWidthSize(e.target.value as "small" | "medium" | "large")
              }
                className="w-full appearance-none rounded-xl border-2 border-gray-300 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none dark:border-zinc-600 dark:bg-black"
            >
              <option value="small">Small (1.5m)</option>
              <option value="medium">Medium (2.0m)</option>
              <option value="large">Large (2.5m)</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <SecondaryButton
            name="Deselect"
            onClick={() => onClearSelection?.()}
          />

          <PrimaryButton
            name="Save"
            onClick={() =>
              handleSaveEdit(
                identification,
                widthToTiles[widthSize],
                heightToTiles[heightSize],
              )
            }
          />

          <div className="text-xs text-gray-500">
            Editing an existing desk. Save to persist changes.
          </div>
        </div>
      </div>
    ) : (
      // original Add Desk template UI (unchanged except drag disabled while a desk selected)
      <div className="mt-auto flex w-full flex-col gap-6 pt-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:gap-2">
          <input
            placeholder="Desk id (required to drag)"
            value={identification}
            onChange={(e) => setIdentification(e.target.value)}
                className="w-full sm:w-64 appearance-none rounded-xl border-2 border-gray-300 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none dark:border-zinc-600 dark:bg-black"
          />

          <div className="flex w-full items-center gap-2">
            <label className="text-xs">Height</label>
            <select
              value={heightSize}
              onChange={(e) =>
                setHeightSize(
                  e.target.value as "medium" | "large" | "extralarge",
                )
              }
                className="w-full appearance-none rounded-xl border-2 border-gray-300 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none dark:border-zinc-600 dark:bg-black"
            >
              <option value="medium">Medium (1.0m)</option>
              <option value="large">Large (1.5m)</option>
              <option value="extralarge">Extra Large (2.0m)</option>
            </select>
          </div>

          <div className="flex w-full items-center gap-2">
            <label className="text-xs">Width</label>
            <select
              value={widthSize}
              onChange={(e) =>
                setWidthSize(e.target.value as "small" | "medium" | "large")
              }
                className="w-full appearance-none rounded-xl border-2 border-gray-300 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none dark:border-zinc-600 dark:bg-black"
            >
              <option value="small">Small (1.5m)</option>
              <option value="medium">Medium (2.0m)</option>
              <option value="large">Large (2.5m)</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <div
            ref={dragRef}
            title={
              identification
                ? "Drag this onto the grid to create a desk"
                : "Enter an ID to enable drag"
            }
            className={`flex h-20 w-48 cursor-grab items-center justify-center border bg-white px-3 py-2 text-sm font-medium transition-colors select-none dark:bg-black ${
              isDragging ? "opacity-50" : "opacity-100"
            }`}
          >
            <div className="text-center">
              <div className="truncate font-semibold">
                {identification || "Enter id…"}
              </div>
              <div className="text-xs text-gray-500">
                {template.width}×{template.height} tiles
              </div>
            </div>
          </div>

          <SecondaryButton
          name="Reset"
          onClick={() => {
              setIdentification("");
              setHeightSize("medium");
              setWidthSize("medium");
          }}
          />
          <div className="text-xs text-gray-500">
            Drag the tile onto an empty grid cell to create a desk.
          </div>
        </div>
      </div>
    )
  );
}
