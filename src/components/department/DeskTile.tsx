import { Desk } from "@/models/Desk";
import { useDrag } from "react-dnd";
import { DragType } from "@/models/DragType";
import { DeleteButton } from "../universal/buttons/DeleteButton";

interface DeskTileProps {
  desk: Desk;
  onSelectDesk: (desk: any) => void;
  onDelete?: () => void;
  editMode: boolean;
  selected: boolean;
}

export function DeskTile({
  desk,
  onSelectDesk,
  onDelete,
  editMode,
  selected,
}: DeskTileProps) {
  const [{ opacity }, dragRef] = useDrag(
    () => ({
      type: DragType.DESK,
      item: { desk, type: DragType.DESK },
      canDrag: () => editMode,
      collect: (monitor) => ({
        opacity: monitor.isDragging() ? 0.5 : 1,
      }),
    }),
    [desk, editMode],
  );

  const isOccupied = Boolean((desk as any).userId);

  return (
    <div
      ref={dragRef} // every ref gives an error for react dnd.. can't figure out why
      onClick={() => onSelectDesk?.(desk)}
      className={
        "group relative flex h-full w-full flex-col items-center justify-center border p-2 text-sm font-medium transition-colors dark:bg-black " +
        (editMode ? "cursor-grab" : "cursor-pointer") +
        (selected
          ? " border-rose-600 bg-rose-100 dark:bg-rose-950 dark:hover:bg-rose-900"
          : " bg-white hover:bg-gray-200 dark:hover:bg-zinc-900") +
        (isOccupied
          ? " border-indigo-600 bg-indigo-100 dark:bg-indigo-950"
          : " ")
      }
      style={{
        gridColumn: `${desk.x} / span ${desk.width}`,
        gridRow: `${desk.y} / span ${desk.height}`,
        opacity,
      }}
      role="group"
      aria-label={desk.identification}
      title={desk.identification}
    >
      <div className="w-full truncate text-center text-sm">
        {desk.identification}
      </div>

      {isOccupied ? (
        <div className="pointer-events-none absolute top-2 left-2 z-20 rounded-full bg-indigo-600/90 px-2 py-0.5 text-xs font-semibold text-white">
          Occupied
        </div>
      ) : null}

      <div className="pointer-events-none absolute top-3 right-3 z-20 flex flex-col gap-2">
        {editMode && onDelete ? (
          <DeleteButton
            onClick={onDelete}
            ariaLabel={`Delete ${desk.identification}`}
          />
        ) : null}
      </div>
    </div>
  );
}
