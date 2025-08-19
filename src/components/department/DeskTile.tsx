import { Desk } from "@/models/Desk";
import { useDrag } from "react-dnd";
import { DragType } from "@/models/DragType";
import { DeleteButton } from "../universal/buttons/DeleteButton";

interface DeskTileProps {
  desk: Desk;
  onSelectDesk: (desk: any) => void;
  onDelete?: () => void;
  editMode: boolean;
}

export function DeskTile({
  desk,
  onSelectDesk,
  onDelete,
  editMode,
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

  return (
    <div
      ref={dragRef}
      onClick={() => onSelectDesk?.(desk)}
      className={
        "group relative box-border flex h-full w-full flex-col items-center justify-center border bg-white p-2 text-sm font-medium transition-colors dark:bg-black " +
        (editMode ? "cursor-grab" : "cursor-pointer")
      }
      style={{
        gridColumn: `${desk.x} / span ${desk.width}`,
        gridRow: `${desk.y} / span ${desk.height}`,
        opacity,
      }}
      role="group"
      aria-label={desk.id}
      title={desk.id}
    >
      <div className="w-full truncate text-center text-sm">{desk.id}</div>

      {/* TODO small status badge */}
      <div className="pointer-events-none absolute top-3 right-3 z-20 flex flex-col gap-2">
        {editMode && onDelete ? (
          <DeleteButton onClick={onDelete} ariaLabel={`Delete ${desk.id}`} />
        ) : null}
      </div>
    </div>
  );
}
