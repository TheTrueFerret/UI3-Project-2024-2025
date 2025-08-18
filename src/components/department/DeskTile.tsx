import { Desk } from "@/models/Desk";
import { useDrag } from "react-dnd";
import { DragType } from "@/models/DragType";

interface DeskTileProps {
  desk: Desk;
}

export function DeskTile({ desk }: DeskTileProps) {
  const occupant = (desk as any).occupant ?? null;

  const [{ opacity }, dragRef] = useDrag(
    () => ({
      type: DragType.DESK,
      item: { desk, type: DragType.DESK },
      collect: (monitor) => ({
        opacity: monitor.isDragging() ? 0.5 : 1,
      }),
    }),
    [],
  );

  return (
    <div
      ref={dragRef}
      className={
        "box-border bg-white flex h-full w-full flex-col items-center justify-center border p-2 text-sm font-medium transition-colors"
      }
      style={{
        gridColumn: `${desk.x} / span ${desk.width}`,
        gridRow: `${desk.y} / span ${desk.height}`,
      }}
      role="group"
      aria-label={desk.id}
      title={desk.id}
    >
      <div className="w-full truncate text-center text-sm">{desk.id}</div>
      <div className="mt-1 text-center text-xs">
        {occupant ? (
          <span className="truncate text-gray-700">{occupant}</span>
        ) : (
          <span className="text-gray-400">Available</span>
        )}
      </div>
      {/* TODO small status badge */}
    </div>
  );
}
